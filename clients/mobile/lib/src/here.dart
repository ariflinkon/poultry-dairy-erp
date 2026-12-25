import 'dart:async';
import 'dart:convert';
import 'dart:io';
import 'dart:math';

import 'package:crypto/crypto.dart';
import 'package:farm_core/farm_core.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter/widgets.dart';
import 'package:http/http.dart' as http;

import 'phone.dart';
import 'version.dart';
import 'places.dart';

/// Only a test build goes anywhere else.
final farmAddress = Uri.parse(const String.fromEnvironment('FARM_URL', defaultValue: 'https://geckox.net/farm/'));

enum Stage {
  starting,

  /// Nobody is signed in and the phone is not linked.
  signIn,

  /// A linked phone: choose who you are and give your PIN.
  people,
  ready,
}

typedef Person = ({int id, String name, String role});

/// Who is signed in on this phone, their copy of the farm, and everything the screens share.
class Here extends ChangeNotifier with WidgetsBindingObserver {
  Here(this.phone, {Uri? address, this.web, this.phoneClock}) : address = address ?? farmAddress;

  final Phone phone;
  final Uri address;

  /// For the tests.
  final http.Client? web;
  final int Function()? phoneClock;

  Stage stage = Stage.starting;
  Store? _store;
  Sync? _sync;
  Api? _api;
  StreamSubscription<void>? _line;
  Timer? _again;

  /// The last word of the server. Null while the first sync is still on its way.
  SyncResult? last;
  bool sending = false;

  Store get store => _store!;
  Api get api => _api!;
  Json get farm => store.view!;
  Json get me => farm['me'] as Json;
  String get today => store.today;
  Units get units => Units((farm['farm'] as Json)['settings']);

  /// Why the server takes nothing now.
  String? get why => _sync?.why;

  bool can(String ability) => (me['can'] as List).contains(ability);

  Object? setting(String name) => switch ((farm['farm'] as Json)['settings']) {
    final Map m => m[name],
    _ => null,
  };

  List<Json> list(String name) => (farm[name] as List? ?? const []).cast<Json>();
  Json? find(String name, Object? id) => list(name).where((x) => x['id'] == id).firstOrNull;

  /// What this farm keeps decides which words and pages there are.
  List<String> get kinds => ((farm['farm'] as Json)['kinds'] as List).cast<String>();
  bool get desk => Clients.desk(farm);
  bool get birds => kinds.any(Kinds.birds.contains);
  bool get cattle => kinds.any(Kinds.cattle.contains);

  /// A small farm sees the daily entry, money and vaccines, and turns the rest on one by one (F006).
  bool get simple => (farm['farm'] as Json)['mode'] == 'easy';
  bool has(String extra) => !simple || (setting('extras') as List? ?? const []).contains(extra);

  bool get barnMode => choice('barn') == true;
  bool get voice => choice('voice') == true;
  bool get pictures => choice('pictures') == true;

  // ---- choices of this phone

  Map<String, dynamic> _choices = {};
  late File _choiceFile;

  Object? choice(String name) => _choices[name];

  /// A farm without cattle has no barn.
  String get barnName => cattle ? tr('গোয়াল মোড', 'Barn mode') : tr('শেড মোড', 'Shed mode');

  /// Dawn and night, the hours in which the barn mode is offered.
  bool get darkHour {
    final hour = (store.now + 6 * 3600) % 86400 ~/ 3600;
    return hour < 6 || hour >= 18;
  }

  /// Dark, large, and the screen stays awake while the hands are wet.
  void setBarnMode(bool on) {
    unawaited(phone.stayAwake(on));
    // Chosen against the light outside: then the offer of the other one would only be in the way today.
    if (on != darkHour) _choices['barn_not'] = today;
    choose('barn', on);
  }

  /// The name and the logo that the super admin set, also before signing in. The app has its own when there is none.
  Map<String, dynamic> get face =>
      (_store?.state?['face'] ?? _choices['face'] as Object? ?? const <String, dynamic>{}) as Map<String, dynamic>;

  Future<void> askFace() async {
    try {
      choose('face', await Api(address, '', client: web, app: appIs).get('face'));
    } on ApiError {
      // The one from before stays.
    }
  }

  /// A picture of the look. Its address changes with what is in it, so it is fetched once and kept.
  Future<Uint8List?> facePicture(String url) async {
    final file = File('${_folder.path}/${Uri.parse(url).pathSegments.last}');
    if (file.existsSync()) return file.readAsBytesSync();
    try {
      final got = await (web ?? http.Client()).get(Uri.parse(url)).timeout(const Duration(seconds: 20));
      if (got.statusCode != 200) return null;
      file.writeAsBytesSync(got.bodyBytes);
      return got.bodyBytes;
    } on Exception {
      return null;
    }
  }

  void choose(String name, Object? value) {
    _choices[name] = value;
    _choiceFile.writeAsStringSync(jsonEncode(_choices));
    Say.inBangla = _choices['locale'] != 'en';
    notifyListeners();
  }

  // ---- signing in and out

  Future<Map<String, dynamic>> _secrets(String name) async =>
      jsonDecode(await phone.secret(name) ?? '{}') as Map<String, dynamic>;

  late Directory _folder;

  Future<void> start() async {
    _folder = await phone.folder();
    _choiceFile = File('${_folder.path}/choices.json');
    if (_choiceFile.existsSync()) _choices = jsonDecode(_choiceFile.readAsStringSync()) as Map<String, dynamic>;
    Say.inBangla = _choices['locale'] != 'en';
    await Places.load();
    if (barnMode) unawaited(phone.stayAwake(true));
    WidgetsBinding.instance.addObserver(this);
    _line = phone.lineChanges.listen((_) => unawaited(sync()));
    final person = _choices['person'] as int?, farms = await _secrets('farms');
    if (await phone.secret('linked') != null) {
      stage = Stage.people;
    } else if (person != null && farms['$person'] != null) {
      _open(person, farms['$person'] as Map<String, dynamic>);
    } else {
      stage = Stage.signIn;
    }
    notifyListeners();
    if (stage == Stage.signIn) unawaited(askFace());
  }

  File _fileOf(int person) => File('${_folder.path}/farm-$person.db');

  void _open(int person, Map<String, dynamic> secrets) {
    _shut();
    final store = _store = Store.open(_fileOf(person), secrets['db'] as String, clock: phoneClock);
    if (store.state == null) {
      _shut();
      stage = Stage.signIn;
      return;
    }
    _api = Api(address, secrets['key'] as String, client: web, app: appIs);
    _sync = Sync(store, _api!);
    stage = Stage.ready;
    last = null;
    _tell();
    unawaited(sync());
  }

  void _shut() {
    _again?.cancel();
    _sync?.stop();
    sending = false;
    _store?.close();
    _store = null;
    _sync = null;
    _api = null;
  }

  static String _random(int bytes) {
    final r = Random.secure();
    return [for (var i = 0; i < bytes; i++) r.nextInt(256).toRadixString(16).padLeft(2, '0')].join();
  }

  Future<String> _device() async {
    var id = await phone.secret('device');
    if (id == null) await phone.keepSecret('device', id = _random(16));
    return id;
  }

  /// Keeps a new key, opens the farm it belongs to and brings its state. What was not sent before stays.
  Future<void> _enter(String key) async {
    final state = await Api(address, key, client: web, app: appIs).state();
    final person = (state['me'] as Json)['id'] as int, farms = await _secrets('farms');
    final mine = {'db': (farms['$person'] as Map?)?['db'] ?? _random(32), 'key': key};
    farms['$person'] = mine;
    await phone.keepSecret('farms', jsonEncode(farms));
    _shut();
    Store.open(_fileOf(person), mine['db'] as String, clock: phoneClock)
      ..keepState(state)
      ..close();
    _choices['person'] = person;
    _choiceFile.writeAsStringSync(jsonEncode(_choices));
    _open(person, mine);
    notifyListeners();
  }

  /// Throws [Stopped] or [ApiError].
  Future<void> signIn() async {
    final secret = _random(32), hash = sha256.convert(utf8.encode(secret)).toString();
    final back = await phone.browse(address.resolve('login?app=$hash'), 'farmbook');
    final code = back.queryParameters['code'];
    if (code == null) throw const ApiError('sign_in');
    final answer = await Api(address, '', client: web, app: appIs).post('app-key', {
      'code': code,
      'secret': secret,
      'device': await _device(),
      'device_name': Platform.isIOS ? 'iPhone' : 'Android',
    });
    await _enter(answer['key'] as String);
  }

  /// The invented farm for everybody to look at (F142). What is written there stays on this phone and goes when they leave.
  Future<void> look() async =>
      _enter((await Api(address, '', client: web, app: appIs).post('sample', const {}))['key'] as String);

  /// `shown` for that farm, `own` for one to try things out on, null for a real one.
  String? get sample => (farm['farm'] as Json)['sample'] as String?;

  /// When everything of this customer goes, because the owner asked for it.
  DateTime? get erasedAt => switch (farm['erase_at']) {
    final int at => DateTime.fromMillisecondsSinceEpoch(at * 1000),
    _ => null,
  };

  /// Asks for that, or calls it off.
  Future<void> leaveForGood(bool on) async {
    await api.post('account/leave', {'on': on});
    await sync();
  }

  /// Throws away the farm that was for trying things out, and goes back to the real one.
  Future<void> endSample() async {
    final key = (await api.post('farms/sample/end', const {}))['key'] as String;
    await _forget(wipe: true);
    await _enter(key);
  }

  // ---- a phone of the farm, for the workers

  List<Person> people = [];

  static List<Person> _people(Object? list) => [
    for (final p in (list as List? ?? const []).cast<Map>())
      (id: p['id'] as int, name: p['name'] as String, role: p['role'] as String),
  ];

  Future<void> link(String code, String name) async {
    final answer = await Api(
      address,
      '',
      client: web,
      app: appIs,
    ).post('phone/link', {'code': code, 'device': await _device(), 'name': name});
    await phone.keepSecret('linked', answer['phone_key'] as String);
    choose('people', answer['people']);
    stage = Stage.people;
    notifyListeners();
  }

  Future<void> refreshPeople() async {
    people = _people(_choices['people']);
    notifyListeners();
    try {
      final answer = await Api(
        address,
        await phone.secret('linked') ?? '',
        client: web,
        app: appIs,
      ).get('phone/people');
      choose('people', answer['people']);
      people = _people(answer['people']);
      notifyListeners();
    } on ApiError catch (e) {
      if (e.code == 'phone_not_linked') {
        await phone.keepSecret('linked', null);
        stage = Stage.signIn;
        notifyListeners();
      }
    }
  }

  static const _tries = 5, _locked = 15 * 60;

  static String _pinHash(String pin, String salt) {
    // Slow on purpose. The number itself is never kept.
    final mac = Hmac(sha256, utf8.encode(pin));
    var block = mac.convert([...utf8.encode(salt), 0, 0, 0, 1]).bytes;
    final out = [...block];
    for (var i = 1; i < 20000; i++) {
      block = mac.convert(block).bytes;
      for (var k = 0; k < out.length; k++) {
        out[k] ^= block[k];
      }
    }
    return base64.encode(out);
  }

  int get _now => phoneClock?.call() ?? DateTime.now().millisecondsSinceEpoch ~/ 1000;

  /// With a network the server decides. In a shed without one, a person who was here before gets in with the same PIN.
  Future<void> pin(Person person, String pin) async {
    final pins = await _secrets('pins'), mine = pins['${person.id}'] as Map<String, dynamic>?;
    Future<void> keep(Map<String, dynamic>? row) async {
      row == null ? pins.remove('${person.id}') : pins['${person.id}'] = row;
      await phone.keepSecret('pins', jsonEncode(pins));
    }

    try {
      final answer = await Api(
        address,
        await phone.secret('linked') ?? '',
        client: web,
        app: appIs,
      ).post('phone/pin', {'person': person.id, 'pin': pin});
      await _enter(answer['key'] as String);
      final salt = _random(16);
      await keep({'salt': salt, 'hash': _pinHash(pin, salt), 'misses': 0, 'until': 0});
    } on ApiError catch (e) {
      if (!e.passing) {
        if (e.code == 'pin_wrong') await keep(null);
        rethrow;
      }
      final farms = await _secrets('farms');
      if (mine == null || farms['${person.id}'] == null) rethrow;
      if ((mine['until'] as int) > _now) throw const ApiError('pin_locked');
      if (_pinHash(pin, mine['salt'] as String) != mine['hash']) {
        final misses = (mine['misses'] as int) + 1;
        await keep({...mine, 'misses': misses >= _tries ? 0 : misses, if (misses >= _tries) 'until': _now + _locked});
        throw ApiError(misses >= _tries ? 'pin_locked' : 'pin_wrong');
      }
      await keep({...mine, 'misses': 0});
      _choices['person'] = person.id;
      _open(person.id, farms['${person.id}'] as Map<String, dynamic>);
      notifyListeners();
    }
  }

  /// On a linked phone the next person can come in, and nothing unsent is lost. Otherwise the copy of the farm goes.
  Future<void> leave() async {
    if (await phone.secret('linked') != null) {
      _shut();
      stage = Stage.people;
      notifyListeners();
      return;
    }
    await _forget(wipe: true);
  }

  Future<void> _forget({required bool wipe}) async {
    final person = _choices.remove('person'), farms = await _secrets('farms');
    if (wipe) _store?.wipe();
    _store = null;
    _shut();
    farms.remove('$person');
    await phone.keepSecret('farms', farms.isEmpty ? null : jsonEncode(farms));
    unawaited(phone.remind(const [], channel: ''));
    unawaited(
      phone.widget({
        for (final k in const ['title', 'count', 'line0', 'line1', 'line2', 'write']) k: '',
      }),
    );
    _choiceFile.writeAsStringSync(jsonEncode(_choices));
    stage = await phone.secret('linked') == null ? Stage.signIn : Stage.people;
    notifyListeners();
  }

  Future<void> trySample() async => goToFarm((await api.post('farms/sample', const {}))['person'] as int);

  Future<void> goToFarm(int person) async =>
      _enter((await api.post('farms/switch', {'person': person}))['key'] as String);

  // ---- writing and sending

  /// It is on the disk when this returns. Sending follows by itself.
  Entry write(String type, Map<String, dynamic> data, {String? day}) {
    final entry = store.write(type, data, workDate: day);
    _changed();
    return entry;
  }

  /// The person has read why it was not taken.
  void dropRefused(String uuid) {
    store.dropRefused(uuid);
    notifyListeners();
  }

  /// The key does not work any more. What was written stays in its file and goes after signing in again.
  Future<void> signInAgain() async {
    final linked = await phone.secret('linked') != null;
    _shut();
    stage = linked ? Stage.people : Stage.signIn;
    notifyListeners();
  }

  String addFile(String mime, Uint8List body, Map<String, String> about) {
    final id = Store.newId();
    store.addFile(id, mime, body, about);
    _changed();
    return id;
  }

  void _changed() {
    notifyListeners();
    _tell();
    unawaited(sync());
  }

  Future<void>? _syncing;

  Future<void> sync() => sending ? _syncing ?? Future.value() : _syncing = _send();

  Future<void> _send() async {
    final sync = _sync;
    if (sync == null) return;
    sending = true;
    sync.sendFiles = _choices['wifi_only'] != true || await phone.freeLine();
    if (sync != _sync) return;
    notifyListeners();
    final result = await sync.run();
    if (sync != _sync) return;
    sending = false;
    last = result;
    // The day has come on which the owner wanted everything gone, so it goes from this phone too.
    final gone = result == SyncResult.signedOut && (erasedAt?.isBefore(DateTime.now()) ?? false);
    if (result == SyncResult.wiped || gone) {
      await _forget(wipe: gone);
      return;
    }
    _again?.cancel();
    if (store.unsent > 0 && result != SyncResult.blocked && result != SyncResult.signedOut) {
      // Something was written while the last run was on its way, or the line is gone.
      _again = Timer(
        result == SyncResult.done ? Duration.zero : const Duration(seconds: 45),
        () => unawaited(this.sync()),
      );
    }
    notifyListeners();
    _tell();
  }

  Timer? _telling;

  /// Reminders and the widget follow the farm. A short wait, so that ten entries are not ten changes.
  void _tell() {
    _telling?.cancel();
    _telling = Timer(const Duration(milliseconds: 600), () {
      final store = _store;
      if (store == null) return;
      final view = store.view!, tasks = Today.tasks(view);
      unawaited(phone.remind(Reminders.plan(view), channel: tr('খামারের কাজ', 'Work on the farm')));
      unawaited(
        phone.widget({
          'title': (view['farm'] as Json)['name'] as String,
          'count': tasks.isEmpty
              ? tr('আজকের সব কাজ শেষ', 'All done for today')
              : tr('${Say.number(tasks.length)}টি কাজ বাকি', '${tasks.length} open'),
          for (var i = 0; i < 3; i++) 'line$i': i < tasks.length ? TaskWords.of(view, tasks[i]).title : '',
          'write': tr('লিখুন', 'Write'),
        }),
      );
    });
  }

  @override
  void didChangeAppLifecycleState(AppLifecycleState state) {
    if (state == AppLifecycleState.paused && _store != null && store.unsent + store.unsentFiles > 0) {
      unawaited(phone.sendLater());
    }
    if (state == AppLifecycleState.resumed && stage == Stage.ready) {
      notifyListeners();
      unawaited(sync());
    }
  }

  @override
  void dispose() {
    WidgetsBinding.instance.removeObserver(this);
    unawaited(_line?.cancel());
    _telling?.cancel();
    _shut();
    super.dispose();
  }

  static Here of(BuildContext context) => context.dependOnInheritedWidgetOfExactType<HereScope>()!.notifier!;

  /// Without listening, for what happens after a tap.
  static Here read(BuildContext context) => context.getInheritedWidgetOfExactType<HereScope>()!.notifier!;
}

class HereScope extends InheritedNotifier<Here> {
  const HereScope({required Here here, required super.child, super.key}) : super(notifier: here);
}
