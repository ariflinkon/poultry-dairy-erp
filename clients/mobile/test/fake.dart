// A pretend phone and a pretend server, so that the real screens, store and sync run in the tests.
import 'dart:async';
import 'dart:convert';
import 'dart:io';

import 'package:farm_app/src/here.dart';
import 'package:farm_app/src/home.dart';
import 'package:farm_app/src/phone.dart';
import 'package:farm_core/farm_core.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import 'package:material_ui/material_ui.dart';

class FakePhone implements Phone {
  FakePhone() : root = Directory.systemTemp.createTempSync('phone');

  final Directory root;
  final secrets = <String, String>{};
  final shared = <String>[], spoken = <String>[];
  List<Reminder> reminders = [];
  Map<String, String> onWidget = {};
  Uint8List? nextPhoto;
  bool awake = false;

  @override
  Future<String?> secret(String name) async => secrets[name];
  @override
  Future<void> keepSecret(String name, String? value) async =>
      value == null ? secrets.remove(name) : secrets[name] = value;
  @override
  Future<Directory> folder() async => root;
  @override
  Future<Uri> browse(Uri address, String scheme) async => Uri.parse('$scheme://signed-in?code=ok');
  @override
  Future<bool> freeLine() async => true;
  @override
  Stream<void> get lineChanges => const Stream.empty();
  @override
  Future<Uint8List?> photo({required bool camera}) async => nextPhoto;
  @override
  Future<bool> startRecording() async => true;
  @override
  Future<Uint8List?> stopRecording() async => Uint8List.fromList([1, 2, 3]);
  @override
  Future<void> play(Uint8List sound) async {}
  @override
  Future<void> shareText(String text) async => shared.add(text);
  /// What the person says next. Null when the phone cannot listen.
  String? says;
  @override
  Future<bool> hear({required bool bangla, required void Function(String words, {required bool done}) heard, required void Function() ended}) async {
    if (says case final words?) heard(words, done: true);
    return says != null;
  }

  @override
  Future<void> hush() async {}
  @override
  Future<void> speak(String text, {required bool bangla}) async => spoken.add(text);
  @override
  Future<void> remind(List<Reminder> list, {required String channel}) async => reminders = list;
  @override
  Future<void> widget(Map<String, String> words) async => onWidget = words;
  final asked = StreamController<void>.broadcast();
  @override
  Stream<void> get writeAsked => asked.stream;
  @override
  Future<void> stayAwake(bool on) async => awake = on;
  @override
  Future<void> sendLater() async {}
  @override
  Widget scanner(void Function(String text) found) =>
      Center(child: TextButton(onPressed: () => found('x' * 32), child: const Text('scan')));
}

/// Keeps a farm like the server does, with the phone's own rules, which test_live compares with the real server.
class FakeServer {
  FakeServer(this.state);

  Json state;
  bool line = true;
  final got = <Json>[], files = <String>[];

  /// Answers that the next entries get instead of "done", by their type.
  final refuse = <String, String>{};
  final other = <String, Object Function(http.BaseRequest request, String body)>{};
  int now = DateTime.utc(2027, 2, 1, 4).millisecondsSinceEpoch ~/ 1000;

  late final client = MockClient.streaming((request, bytes) async {
    if (!line) throw http.ClientException('no line');
    final body = utf8.decode(await bytes.toBytes(), allowMalformed: true);
    final path = request.url.path.split('/api/v1/').last;
    Object answer;
    if (other[path] case final special?) {
      answer = special(request, body);
    } else if (path == 'state') {
      answer = {...state, 'server_time': now};
    } else if (path == 'files') {
      files.add(RegExp('name="id"\r\n\r\n([0-9a-f-]+)').firstMatch(body)![1]!);
      answer = {'id': files.last};
    } else if (path == 'entries') {
      final entries = ((jsonDecode(body) as Json)['entries'] as List).cast<Json>();
      answer = {'server_time': now, 'answers': [for (final e in entries) _take(e)]};
    } else if (path == 'app-key' || path == 'farms/switch' || path == 'phone/pin') {
      answer = {'key': 'key'};
    } else {
      return _reply({
        'error': {'code': 'not_found', 'message': 'not in the test: $path'},
      }, 404);
    }
    return answer is http.StreamedResponse ? answer : _reply(answer, 200);
  });

  static http.StreamedResponse no(String code, String message, int status) => _reply({
    'error': {'code': code, 'message': message},
  }, status);

  static http.StreamedResponse _reply(Object body, int status) =>
      http.StreamedResponse(Stream.value(utf8.encode(jsonEncode(body))), status);

  Json _take(Json e) {
    if (refuse[e['type']] case final String why) {
      return {'uuid': e['uuid'], 'status': 'refused', 'code': 'x', 'message': why};
    }
    got.add(e);
    final folder = Directory.systemTemp.createTempSync('server');
    final store = Store.open(File('${folder.path}/s.db'), 'ef' * 32, clock: () => now)
      ..keepState({...state, 'server_time': now})
      ..write(e['type'] as String, e['data'] as Json, workDate: e['work_date'] as String);
    state = jsonDecode(jsonEncode(store.view)) as Json;
    store.close();
    folder.deleteSync(recursive: true);
    return {'uuid': e['uuid'], 'status': 'done', 'result': <String, dynamic>{}};
  }
}

const everything = [
  'farm.manage', 'daily', 'batch.open', 'batch.close', 'treat', 'hold.override', 'vaccine.plan', 'sell', 'weigh', 'expense', 'buy', //
  'see.money', 'see.debts', 'see.production', 'see.health', 'month.lock', 'people', 'accept',
];

/// The answer of the server for a farm that has just begun.
Json emptyFarm({List<String> kinds = const ['broiler'], String role = 'owner', List<String> can = everything, String mode = 'full', Json? settings}) => {
  'today': '2027-02-01',
  'me': {'id': 1, 'name': 'রহমান', 'role': role, 'can': can},
  'farm': {'name': 'রহমান খামার', 'kinds': kinds, 'mode': mode, 'settings': settings},
  'breeds': <Json>[],
  for (final k in const ['units', 'batches', 'animals', 'milk', 'items', 'tasks', 'marks', 'files', 'holds']) k: <Json>[],
  'standards': <String, dynamic>{},
  if (can.contains('see.debts')) 'parties': <Json>[],
  if (can.contains('see.money')) 'purses': <String, dynamic>{},
  if (can.contains('accept')) 'waiting': <Json>[],
  if (can.contains('people'))
    'people': [
      {'id': 1, 'role': 'owner', 'unit_ids': null, 'extra': null, 'name': 'রহমান', 'phone': null, 'pin': false},
    ],
  if (role != 'worker')
    'day': {'on': '2027-02-01', 'dead': 0, 'culled': 0, 'feed_g': 0, 'eggs': 0, 'milk_ml': 0, 'cost_p': 0, 'income_p': 0},
};

const shed = '11111111-1111-7111-8111-111111111111', batchId = '22222222-2222-7222-8222-222222222222';
const barn = '33333333-3333-7333-8333-333333333333', feed = '44444444-4444-7444-8444-444444444444';
String cowId(int i) => '55555555-5555-7555-8555-55555555555$i';

/// Writes into the server's farm, as somebody did before the test.
void before(FakeServer s, String type, Json data, [String? day]) =>
    s._take({'uuid': Store.newId(), 'type': type, 'data': data, 'work_date': day ?? '2027-02-01'});

final _made = <String, String>{};

/// A shed with 1,000 broilers of 31 days, feed in store, and three cows.
FakeServer busyFarm({List<String> kinds = const ['broiler', 'dairy'], String role = 'owner', List<String> can = everything}) {
  final s = FakeServer(jsonDecode(_made[kinds.join()] ??= jsonEncode(_busy(kinds).state)) as Json);
  if (role != 'owner') {
    s.state['me'] = {'id': 2, 'name': 'করিম', 'role': role, 'can': can};
    if (!can.contains('see.money')) {
      s.state.removeWhere((k, _) => const {'purses', 'parties'}.contains(k));
      (s.state['day'] as Map).removeWhere((k, _) => '$k'.endsWith('_p'));
      for (final b in (s.state['batches'] as List).cast<Map>()) {
        (b['figures'] as Map).removeWhere((k, _) => '$k'.endsWith('_p'));
      }
      for (final i in (s.state['items'] as List).cast<Map>()) {
        i.remove('price_p');
      }
    }
    if (!can.contains('people')) s.state.remove('people');
    if (!can.contains('accept')) s.state.remove('waiting');
    if (role == 'worker') s.state.remove('day');
  }
  return s;
}

FakeServer _busy(List<String> kinds) {
  final s = FakeServer(emptyFarm(kinds: kinds));
  String day(int back) => Calc.addDays('2027-02-01', -back);
  if (kinds.contains('broiler')) {
    before(s, 'unit.save', {'id': shed, 'name': 'উত্তরের শেড', 'type': 'shed', 'capacity': 1200});
    before(s, 'unit.save', {'id': shed.replaceAll('1', '6'), 'name': 'দক্ষিণের শেড', 'type': 'shed'});
    before(s, 'item.save', {'id': feed, 'kind': 'feed', 'name': 'ব্রয়লার গ্রোয়ার', 'pack': 50000});
    before(s, 'stock.buy', {'item_id': feed, 'qty': 3000000, 'cost_p': 19500000}, day(31));
    before(s, 'batch.place', {'id': batchId, 'unit_id': shed, 'name': 'ব্যাচ ৭', 'kind': 'broiler', 'bought': 1000, 'chick_g': 42, 'price_p': 5500}, day(31));
    for (var i = 30; i >= 1; i--) {
      if (i == 4) continue;
      before(s, 'batch.daily', {
        'batch_id': batchId, 'dead': const [2, 1, 0, 3, 1][i % 5], 'culled': 0, 'water_ml': (300 - i * 6) * 1000, 'temp_c10': 320, //
        'feed': [
          {'item_id': feed, 'g': i > 20 ? 50000 : (i > 10 ? 100000 : 150000)},
        ],
      }, day(i));
    }
    for (final (age, g) in const [(7, 178), (14, 452), (21, 905), (28, 1420)]) {
      before(s, 'batch.weigh', {'batch_id': batchId, 'avg_g': g}, day(31 - age));
    }
    before(s, 'purse.move', {'from': 'owner', 'to': 'cash', 'amount_p': 30000000}, day(31));
    before(s, 'expense.add', {'kind': 'litter', 'amount_p': 450000, 'batch_id': batchId}, day(30));
    before(s, 'expense.add', {'kind': 'power', 'amount_p': 220000, 'batch_id': batchId}, day(5));
  }
  if (kinds.contains('dairy')) {
    before(s, 'unit.save', {'id': barn, 'name': 'বড় গোয়াল', 'type': 'barn'});
    for (final (i, name) in const ['লক্ষ্মী', 'কাজলী', 'ধলী'].indexed) {
      before(s, 'animal.save', {'id': cowId(i), 'species': 'cow', 'sex': 'f', 'name': name, 'tag': '${i + 11}', 'unit_id': barn, 'state': 'milking', 'milk_order': i});
      for (var back = 9; back >= 1; back--) {
        before(s, 'milk.record', {
          'session': 'am',
          'cows': [
            {'animal_id': cowId(i), 'ml': 5000 + i * 700 + back % 3 * 300},
          ],
        }, day(back));
      }
    }
  }
  return s;
}

Future<void> settle(WidgetTester tester) async {
  for (var i = 0; i < 12; i++) {
    await tester.pump(const Duration(milliseconds: 60));
  }
}

/// The app after signing in with the browser.
Future<Here> openApp(WidgetTester tester, FakePhone phone, FakeServer server, {Size size = const Size(360, 640), Map<String, Object?> choices = const {}, bool signIn = true}) async {
  tester.view
    ..physicalSize = size * 2
    ..devicePixelRatio = 2;
  addTearDown(tester.view.reset);
  final here = Here(phone, address: Uri.parse('http://farm.test/farm/'), web: server.client, phoneClock: () => server.now);
  Say.inBangla = true;
  await tester.runAsync(() async {
    File('${phone.root.path}/choices.json').writeAsStringSync(jsonEncode(choices));
    await here.start();
    if (signIn) await here.signIn();
    if (signIn) await here.sync();
  });
  addTearDown(() {
    here.dispose();
    Say.inBangla = true;
    if (phone.root.existsSync()) phone.root.deleteSync(recursive: true);
  });
  await tester.pumpWidget(FarmApp(here));
  await settle(tester);
  return here;
}

Future<Here> openAppSignedOut(WidgetTester tester, FakePhone phone, FakeServer server) =>
    openApp(tester, phone, server, signIn: false);

Future<void> type(WidgetTester tester, String digits) async {
  for (final d in digits.split('')) {
    await tester.tap(find.byKey(ValueKey('key-$d')));
    await tester.pump();
  }
}

Future<void> tapOn(WidgetTester tester, String words) async {
  final it = find.text(words);
  await Scrollable.maybeOf(tester.element(it.last))?.position.ensureVisible(tester.renderObject(it.last), alignment: .5);
  await tester.pump();
  await tester.tap(it.last);
  await settle(tester);
}
