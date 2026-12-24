import 'dart:async';
import 'dart:typed_data';

import 'package:farm_core/farm_core.dart';
import 'package:material_ui/material_ui.dart';

import 'here.dart';
import 'look.dart';
import 'parts.dart';

/// A photo or a few spoken words, joined to a shed, an animal or a day (F015).
Future<void> addNote(BuildContext context, Map<String, String> about) => showModalBottomSheet<void>(
  context: context,
  isScrollControlled: true,
  constraints: roomAbove(context),
  backgroundColor: Look.of(context).sheet,
  builder: (_) => _NoteSheet(about),
);

/// One photo with the camera, kept at once.
Future<void> takePhoto(BuildContext context, Map<String, String> about) async {
  final here = Here.read(context);
  try {
    final body = await here.phone.photo(camera: true);
    if (body == null) return;
    here.addFile('image/jpeg', body, about);
    if (context.mounted) tell(context, tr('ছবি রাখা হয়েছে', 'The photo is kept'));
  } on Exception {
    if (context.mounted) {
      tell(
        context,
        tr(
          'ক্যামেরা খোলা গেল না। ফোনের সেটিংসে অনুমতি দেখুন।',
          'The camera did not open. Look at the permission in the settings of the phone.',
        ),
      );
    }
  }
}

class _NoteSheet extends StatefulWidget {
  const _NoteSheet(this.about);

  final Map<String, String> about;

  @override
  State<_NoteSheet> createState() => _NoteSheetState();
}

class _NoteSheetState extends State<_NoteSheet> {
  static const _most = 120;
  Timer? _clock;
  int _seconds = 0;
  String? _wrong;

  bool get _recording => _clock != null;

  Future<void> _photo({required bool camera}) async {
    final here = Here.read(context);
    try {
      final body = await here.phone.photo(camera: camera);
      if (body != null) _keep(here, 'image/jpeg', body);
    } on Exception {
      if (mounted) {
        setState(
          () => _wrong = tr(
            'ক্যামেরা খোলা গেল না। ফোনের সেটিংসে অনুমতি দেখুন।',
            'The camera did not open. Look at the permission in the settings of the phone.',
          ),
        );
      }
    }
  }

  Future<void> _record() async {
    final here = Here.read(context);
    if (_recording) {
      _clock!.cancel();
      _clock = null;
      final body = await here.phone.stopRecording();
      if (body != null && _seconds > 0) _keep(here, 'audio/mp4', body);
      return;
    }
    if (!await here.phone.startRecording()) {
      if (mounted) {
        setState(
          () => _wrong = tr(
            'মাইকের অনুমতি নেই। ফোনের সেটিংস থেকে দিন।',
            'The microphone is not allowed. Allow it in the settings of the phone.',
          ),
        );
      }
      return;
    }
    if (!mounted) {
      await here.phone.stopRecording();
      return;
    }
    setState(() {
      _wrong = null;
      _seconds = 0;
      _clock = Timer.periodic(const Duration(seconds: 1), (_) {
        setState(() => _seconds++);
        if (_seconds >= _most) unawaited(_record());
      });
    });
  }

  void _keep(Here here, String mime, Uint8List body) {
    here.addFile(mime, body, widget.about);
    if (!mounted) return;
    tell(
      context,
      mime.startsWith('image') ? tr('ছবি যোগ হয়েছে', 'Photo added') : tr('কথা যোগ হয়েছে', 'Spoken note added'),
    );
    Navigator.pop(context);
  }

  @override
  void dispose() {
    if (_recording) {
      _clock!.cancel();
      unawaited(Here.read(context).phone.stopRecording());
    }
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final look = Look.of(context);
    return SafeArea(
      child: SingleChildScrollView(
        padding: const EdgeInsets.fromLTRB(16, 20, 16, 12),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Text(tr('ছবি বা কথা', 'Photo or spoken note'), style: Words.title.copyWith(color: look.ink)),
            const SizedBox(height: 14),
            if (_wrong != null)
              Padding(
                padding: const EdgeInsets.only(bottom: 12),
                child: Semantics(
                  liveRegion: true,
                  child: Text(_wrong!, style: Words.body.copyWith(color: look.alarm)),
                ),
              ),
            if (!_recording) ...[
              Quiet(tr('ছবি তুলুন', 'Take a photo'), () => _photo(camera: true), icon: 'ui/camera'),
              const SizedBox(height: 8),
              Quiet(
                tr('ফোনের ছবি থেকে', 'Choose from the phone'),
                () => _photo(camera: false),
                icon: 'ui/device-mobile',
              ),
              const SizedBox(height: 8),
            ],
            _recording
                ? Go(
                    tr('থামান, ${Say.number(_seconds)} সেকেন্ড', 'Stop, $_seconds seconds'),
                    _record,
                    icon: 'ui/microphone',
                  )
                : Quiet(tr('কথা বলে রাখুন', 'Speak a note'), _record, icon: 'ui/microphone'),
          ],
        ),
      ),
    );
  }
}

/// What was added to this shed, batch or animal: photos in a row, spoken notes under them.
class Notes extends StatelessWidget {
  const Notes({super.key, required this.field, required this.id, this.dairy = false});

  /// Such as `batch_id`.
  final String field, id;
  final bool dairy;

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), look = Look.of(context);
    final known = here.list('files').where((f) => f[field] == id && f['part'] == null).toList();
    final seen = {for (final f in known) f['id']};
    final waiting = [
      for (final f in here.store.files())
        if (f.about[field] == id && f.about['part'] == null && !seen.contains(f.id)) f,
    ];
    final all = [
      for (final f in waiting)
        (id: f.id, day: f.about['work_date']!, photo: f.mime.startsWith('image'), sent: f.sent, problem: f.problem),
      for (final f in known)
        (
          id: f['id'] as String,
          day: f['work_date'] as String,
          photo: f['kind'] == 'photo',
          sent: true,
          problem: null as String?,
        ),
    ];
    final photos = all.where((f) => f.photo).toList(), voices = all.where((f) => !f.photo).toList();
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Over(
          tr('ছবি ও কথা', 'Photos and notes'),
          action: here.can('daily')
              ? TextButton.icon(
                  onPressed: () => addNote(context, {field: id}),
                  style: TextButton.styleFrom(minimumSize: const Size(48, 48)),
                  icon: const Pic('ui/plus', size: 20),
                  label: Text(tr('যোগ করুন', 'Add'), style: Words.strong.copyWith(color: look.ink)),
                )
              : null,
        ),
        if (all.isEmpty)
          Padding(
            padding: const EdgeInsets.fromLTRB(20, 0, 20, 16),
            child: Text(
              tr(
                'অসুস্থ পশুপাখি, ঘা বা বিলের ছবি রাখলে পরে ডাক্তার বা হিসাবে কাজে লাগে।',
                'A photo of a sick animal, a wound or a bill helps the vet and the books later.',
              ),
              style: Words.body.copyWith(color: look.soft),
            ),
          ),
        if (photos.isNotEmpty)
          SizedBox(
            height: 128,
            child: ListView.separated(
              scrollDirection: Axis.horizontal,
              padding: const EdgeInsets.fromLTRB(20, 4, 20, 16),
              itemCount: photos.length,
              separatorBuilder: (_, _) => const SizedBox(width: 10),
              itemBuilder: (context, i) {
                final f = photos[i];
                return Semantics(
                  button: true,
                  label: tr('${Say.when(f.day, here.today)}-এর ছবি', 'Photo of ${Say.when(f.day, here.today)}'),
                  child: InkWell(
                    onTap: () => open(context, PhotoPage(f.id, Say.when(f.day, here.today))),
                    child: ClipRRect(
                      borderRadius: BorderRadius.circular(10),
                      child: SizedBox(
                        width: 108,
                        child: Stack(
                          fit: StackFit.expand,
                          children: [
                            FarmPhoto(f.id, small: true),
                            Align(
                              alignment: Alignment.bottomLeft,
                              child: Container(
                                color: look.sheet.withValues(alpha: .92),
                                padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
                                child: Row(
                                  mainAxisSize: MainAxisSize.min,
                                  children: [
                                    Text(Say.when(f.day, here.today), style: Words.small.copyWith(color: look.ink)),
                                    if (!f.sent) ...[
                                      const SizedBox(width: 4),
                                      Pic(
                                        'ui/cloud-arrow-up',
                                        size: 16,
                                        label: tr('এখনও পাঠানো হয়নি', 'Not sent yet'),
                                      ),
                                    ],
                                  ],
                                ),
                              ),
                            ),
                          ],
                        ),
                      ),
                    ),
                  ),
                );
              },
            ),
          ),
        for (final (i, f) in voices.indexed)
          Line(
            icon: 'ui/speaker-high',
            title: tr('${Say.when(f.day, here.today)}-এর কথা', 'Spoken ${Say.when(f.day, here.today).toLowerCase()}'),
            under: f.problem ?? (f.sent ? null : tr('পাঠানোর অপেক্ষায়', 'Waiting to be sent')),
            last: i == voices.length - 1,
            onTap: () async {
              final body = await fileOf(here, f.id);
              if (body != null) {
                await here.phone.play(body);
              } else if (context.mounted) {
                tell(context, tr('শোনার জন্য নেট লাগবে', 'A network is needed to hear this'));
              }
            },
          ),
      ],
    );
  }
}

final _files = <String, Future<Uint8List?>>{};

/// From this phone when it is here, or from the server.
Future<Uint8List?> fileOf(Here here, String id) async {
  final mine = here.store.fileBody(id);
  if (mine != null) return mine;
  final found = await (_files[id] ??= here.api
      .download(id)
      .then<Uint8List?>(Uint8List.fromList)
      .catchError((Object _) => null, test: (e) => e is ApiError));
  if (found == null) unawaited(_files.remove(id));
  if (_files.length > 40) _files.remove(_files.keys.first);
  return found;
}

class FarmPhoto extends StatefulWidget {
  const FarmPhoto(this.id, {super.key, this.small = false});

  final String id;
  final bool small;

  @override
  State<FarmPhoto> createState() => _FarmPhotoState();
}

class _FarmPhotoState extends State<FarmPhoto> {
  late Future<Uint8List?> _body = fileOf(Here.read(context), widget.id);

  @override
  Widget build(BuildContext context) {
    final look = Look.of(context);
    return FutureBuilder(
      future: _body,
      builder: (context, got) {
        if (got.connectionState != ConnectionState.done) return ColoredBox(color: look.line);
        final body = got.data;
        if (body == null) {
          return ColoredBox(
            color: look.line,
            child: InkWell(
              onTap: widget.small ? null : () => setState(() => _body = fileOf(Here.read(context), widget.id)),
              child: Center(
                child: widget.small
                    ? Pic('ui/cloud-slash', label: tr('নেট এলে দেখা যাবে', 'Shown when there is a network'))
                    : Padding(
                        padding: const EdgeInsets.all(24),
                        child: Text(
                          tr(
                            'ছবি আনতে নেট লাগবে। চাপ দিয়ে আবার চেষ্টা করুন।',
                            'A network is needed for this photo. Tap to try again.',
                          ),
                          textAlign: TextAlign.center,
                          style: Words.body.copyWith(color: look.ink),
                        ),
                      ),
              ),
            ),
          );
        }
        return Image.memory(
          body,
          fit: widget.small ? BoxFit.cover : BoxFit.contain,
          cacheWidth: widget.small ? 330 : null,
          errorBuilder: (_, _, _) => const Center(child: Pic('ui/warning')),
        );
      },
    );
  }
}

class PhotoPage extends StatelessWidget {
  const PhotoPage(this.id, this.title, {super.key, this.onAgain});

  final String id, title;

  /// Takes a new one in its place.
  final VoidCallback? onAgain;

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), on = Look.of(context).onField;
    final waiting = here.store.files(sent: false).any((f) => f.id == id);
    return Scaffold(
      body: Column(
        children: [
          Field(
            dairy: false,
            child: Padding(
              padding: const EdgeInsets.only(bottom: 12),
              child: PageHead(
                title: title,
                icon: 'ui/camera',
                onBack: () => Navigator.pop(context),
                action: here.can('daily')
                    ? IconButton(
                        constraints: const BoxConstraints(minWidth: 48, minHeight: 48),
                        icon: Pic('ui/trash', color: on, label: tr('সরিয়ে দিন', 'Take away')),
                        onPressed: () async {
                          final yes = await sure(
                            context,
                            title: tr('ছবিটি সরিয়ে দেবেন?', 'Take this photo away?'),
                            words: tr('আর দেখা যাবে না।', 'It will not be shown any more.'),
                            yes: tr('সরিয়ে দিন', 'Take away'),
                          );
                          if (!yes || !context.mounted) return;
                          here.store.dropFile(id);
                          // One that was never sent is only here.
                          waiting ? unawaited(here.sync()) : here.write('file.remove', {'id': id});
                          Navigator.pop(context);
                        },
                      )
                    : null,
              ),
            ),
          ),
          Expanded(
            child: InteractiveViewer(maxScale: 6, child: Center(child: FarmPhoto(id))),
          ),
          if (onAgain != null)
            SafeArea(
              top: false,
              child: Padding(
                padding: const EdgeInsets.fromLTRB(16, 10, 16, 10),
                child: Go(tr('নতুন ছবি তুলুন', 'Take a new one'), () {
                  Navigator.pop(context);
                  onAgain!();
                }, icon: 'ui/camera'),
              ),
            ),
        ],
      ),
    );
  }
}
