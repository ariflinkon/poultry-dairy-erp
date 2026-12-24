import 'dart:convert';
import 'dart:io';

import 'package:path/path.dart' as p;
import 'package:sqlite3/sqlite3.dart';
import 'package:uuid/uuid.dart';

import 'calc.dart';

/// Where an entry is: on the phone, taken by the server, or waiting for a person.
enum EntryStatus { waiting, done, review, refused }

class Entry {
  Entry._(Row r)
    : seq = r['seq'] as int,
      uuid = r['uuid'] as String,
      type = r['type'] as String,
      workDate = r['work_date'] as String,
      deviceAt = r['device_at'] as int,
      data = jsonDecode(r['data'] as String) as Map<String, dynamic>,
      status = EntryStatus.values.byName(r['status'] as String),
      answer = r['answer'] == null ? null : jsonDecode(r['answer'] as String) as Map<String, dynamic>;

  final int seq;
  final String uuid, type, workDate;
  final int deviceAt;
  final Map<String, dynamic> data;
  final EntryStatus status;
  final Map<String, dynamic>? answer;

  Map<String, dynamic> toServer() => {
    'uuid': uuid,
    'type': type,
    'work_date': workDate,
    'device_at': deviceAt,
    'data': data,
  };
}

/// The encrypted copy on this phone: what was written here, and the last state the server gave.
/// An entry is on the disk before the screen says "saved".
class Store {
  Store._(this.file, this._db, this._clock) {
    _db.execute('PRAGMA journal_mode = WAL; PRAGMA synchronous = FULL; PRAGMA busy_timeout = 8000;');
    final version = _db.select('PRAGMA user_version').first.values.first as int;
    for (var step = version; step < _steps.length; step++) {
      _db.execute('BEGIN IMMEDIATE; ${_steps[step]} PRAGMA user_version = ${step + 1}; COMMIT;');
    }
  }

  /// [key] is 64 hex digits from the safe place of the phone. [clock] gives the phone's time in seconds.
  factory Store.open(File file, String key, {int Function()? clock}) {
    if (!RegExp(r'^[0-9a-f]{64}$').hasMatch(key)) throw ArgumentError('The key must be 64 hex digits.');
    file.parent.createSync(recursive: true);
    final db = sqlite3.open(file.path);
    // Without the cipher build the file would silently be written in the open.
    if (db.select('PRAGMA cipher').isEmpty) {
      db.close();
      throw StateError('This SQLite cannot encrypt.');
    }
    db.execute("PRAGMA key = '$key'");
    return Store._(file, db, clock ?? () => DateTime.now().millisecondsSinceEpoch ~/ 1000);
  }

  final File file;
  final Database _db;
  final int Function() _clock;

  /// Each step is applied once and never changed afterwards.
  static const _steps = [
    '''
    CREATE TABLE facts (name TEXT PRIMARY KEY, value TEXT NOT NULL);
    CREATE TABLE entries (seq INTEGER PRIMARY KEY AUTOINCREMENT, uuid TEXT NOT NULL UNIQUE, type TEXT NOT NULL, work_date TEXT NOT NULL,
      device_at INTEGER NOT NULL, data TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'waiting', answer TEXT);
    CREATE INDEX entries_status ON entries (status, seq);
    ''',
  ];

  // Time

  /// A clock set back does not open a lock: time never goes before the last time heard from the server.
  int get now =>
      Calc.trustedNow(phoneSeconds: _clock(), lastServerSeconds: int.parse(_fact('server_time') ?? '0'));

  String get today => Calc.dhakaDate(utcSeconds: now);

  // Entries

  static String newId() => const Uuid().v7();

  Entry write(String type, Map<String, dynamic> data, {String? workDate}) {
    final uuid = newId();
    _db.execute('INSERT INTO entries (uuid, type, work_date, device_at, data) VALUES (?, ?, ?, ?, ?)', [
      uuid,
      type,
      workDate ?? today,
      now,
      jsonEncode(data),
    ]);
    return Entry._(_db.select('SELECT * FROM entries WHERE uuid = ?', [uuid]).first);
  }

  List<Entry> entries(EntryStatus status, {int limit = 1000}) => [
    for (final r in _db.select('SELECT * FROM entries WHERE status = ? ORDER BY seq LIMIT ?', [
      status.name,
      limit,
    ]))
      Entry._(r),
  ];

  /// Always shown: how many entries are only on this phone.
  int get unsent =>
      _db.select("SELECT COUNT(*) AS n FROM entries WHERE status = 'waiting'").first['n'] as int;

  void keepAnswers(List<Map<String, dynamic>> answers, int serverTime) => _together(() {
    for (final a in answers) {
      _db.execute('UPDATE entries SET status = ?, answer = ? WHERE uuid = ?', [
        const {'done', 'review', 'refused'}.contains(a['status']) ? a['status'] : 'done',
        jsonEncode(a),
        a['uuid'],
      ]);
    }
    _heard(serverTime);
  });

  // The last state of the server

  Map<String, dynamic>? get state => switch (_fact('state')) {
    final String s => jsonDecode(s) as Map<String, dynamic>,
    null => null,
  };

  void keepState(Map<String, dynamic> state) => _together(() {
    _setFact('state', jsonEncode(state));
    _heard(state['server_time'] as int);
    // Taken entries are in the state now. The last weeks stay for "what did I write".
    _db.execute("DELETE FROM entries WHERE status = 'done' AND device_at < ?", [now - 45 * 86400]);
  });

  void _heard(int serverTime) {
    if (serverTime > int.parse(_fact('server_time') ?? '0')) _setFact('server_time', '$serverTime');
  }

  String? _fact(String name) =>
      _db.select('SELECT value FROM facts WHERE name = ?', [name]).firstOrNull?['value'] as String?;

  void _setFact(String name, String value) => _db.execute(
    'INSERT INTO facts VALUES (?, ?) ON CONFLICT (name) DO UPDATE SET value = excluded.value',
    [name, value],
  );

  void _together(void Function() work) {
    _db.execute('BEGIN IMMEDIATE');
    try {
      work();
      _db.execute('COMMIT');
    } on Object {
      _db.execute('ROLLBACK');
      rethrow;
    }
  }

  void close() => _db.close();

  /// The owner removed this phone: nothing of the farm stays on it.
  void wipe() {
    close();
    for (final end in ['', '-wal', '-shm']) {
      final f = File(p.join(file.parent.path, '${p.basename(file.path)}$end'));
      if (f.existsSync()) f.deleteSync();
    }
  }
}
