import 'api.dart';
import 'store.dart';

enum SyncResult {
  /// Everything is sent and the newest state is here.
  done,

  /// No network or a busy server. Entries stay on the phone; try again later.
  later,

  /// Sign in again. Entries stay on the phone.
  signedOut,

  /// The package does not cover the app, or a newer version is needed. Entries stay on the phone.
  blocked,

  /// The owner removed this phone, and its copy is gone.
  wiped,
}

/// Sends what was written, in order, then fetches the state. It may stop at any point: the next run goes on, and
/// an entry whose answer was lost is sent again with the same UUID, so that it counts once.
class Sync {
  Sync(this.store, this.api);

  final Store store;
  final Api api;
  static const _most = 50;

  /// False on mobile data when the person wants photos to wait for Wi-Fi. Entries always go.
  bool sendFiles = true;

  /// Why the server takes nothing now, in its own words.
  String? why;

  Future<SyncResult>? _running;
  bool _stopped = false;

  /// The store is about to be closed. What is on its way arrives at the server; its answer is asked for the next time.
  void stop() => _stopped = true;

  Future<T> _heard<T>(Future<T> answer) async {
    final got = await answer;
    if (_stopped) throw const ApiError('network');
    return got;
  }

  Future<SyncResult> run() => _running ??= _run().whenComplete(() {
    _running = null;
  });

  Future<void> _files() async {
    for (final f in store.files(sent: false)) {
      try {
        await _heard(api.upload(f.id, f.mime, store.fileBody(f.id)!, f.about));
        store.fileSent(f.id);
      } on ApiError catch (e) {
        if (_stopped || e.passing || e.status == 401) rethrow;
        // The server does not take this one; it is kept here with the reason and does not stop the next.
        store.fileSent(f.id, problem: e.message ?? e.code);
      }
    }
  }

  Future<SyncResult> _run() async {
    try {
      var size = _most;
      while (true) {
        final batch = store.entries(EntryStatus.waiting, limit: size);
        if (batch.isEmpty) break;
        try {
          final reply = await _heard(api.send([for (final e in batch) e.toServer()]));
          final answers = (reply['answers'] as List).cast<Map<String, dynamic>>();
          final asked = {for (final e in batch) e.uuid};
          if (!answers.any((a) => asked.contains(a['uuid']))) throw const ApiError('network');
          store.keepAnswers(answers, reply['server_time'] as int);
        } on ApiError catch (e) {
          if (_stopped) rethrow;
          // One entry that the server cannot read must not hold up all the others: find it and set it aside.
          if (e.status != 422 && e.status != 413) rethrow;
          if (batch.length > 1) {
            size = (batch.length / 2).ceil();
            continue;
          }
          store.keepAnswers([
            {'uuid': batch.single.uuid, 'status': 'refused', 'code': 'unreadable', 'message': e.message},
          ], 0);
          size = _most;
        }
      }
      store.keepState(await _heard(api.state()));
      if (sendFiles) await _files();
      return SyncResult.done;
    } on ApiError catch (e) {
      if (_stopped) return SyncResult.later;
      if (e.code == 'wipe') {
        store.wipe();
        return SyncResult.wiped;
      }
      if (e.status == 401) return SyncResult.signedOut;
      why = e.message;
      return e.passing ? SyncResult.later : SyncResult.blocked;
    }
  }
}
