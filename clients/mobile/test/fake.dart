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
  Stream<int> onScale = const Stream.empty();
  bool awake = false;

  @override
  Future<String?> secret(String name) async => secrets[name];
  @override
  Stream<int> scale() => onScale;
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
  final files = <String>[];
  @override
  Future<void> shareFile(String name, String mime, Uint8List body) async => files.add(name);

  /// Tags that are held to the phone. Null when it cannot read them.
  Stream<String>? onTags;
  @override
  Future<Stream<String>?> tags({required String words}) async => onTags;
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
  'see.money', 'see.debts', 'see.production', 'see.health', 'month.lock', 'people', 'accept', 'look',
];

/// The answer of the server for a farm that has just begun.
Json emptyFarm({List<String> kinds = const ['broiler'], String role = 'owner', List<String> can = everything, String mode = 'full', Json? settings}) => {
  'today': '2027-02-01',
  'me': {'id': 1, 'name': 'রহমান', 'role': role, 'can': can},
  'farm': {'name': 'রহমান খামার', 'kinds': kinds, 'mode': mode, 'settings': settings},
  'breeds': <Json>[],
  for (final k in const ['units', 'batches', 'animals', 'milk', 'items', 'tasks', 'marks', 'files', 'holds']) k: <Json>[],
  'standards': <String, dynamic>{},
  if (can.contains('see.debts') || can.contains('sell') || can.contains('buy')) 'parties': <Json>[],
  if (role != 'worker')
    for (final k in const ['past', 'plans', 'hatches']) k: <Json>[],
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
    if (role == 'worker') s.state.removeWhere((k, _) => const {'day', 'past', 'plans', 'hatches'}.contains(k));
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

const layers = '77777777-7777-7777-8777-777777777777', hatch = '88888888-8888-7888-8888-888888888888';
String oldId(int i) => '99999999-9999-7999-8999-99999999999$i';
String party(int i) => 'aaaaaaaa-aaaa-7aaa-8aaa-aaaaaaaaaaa$i';

/// The busy shed, three batches before it from two hatcheries, layers of 30 weeks, a hatch and a plan.
FakeServer birdFarm() => FakeServer(jsonDecode(_made['birds'] ??= jsonEncode(_birds().state)) as Json);

FakeServer _birds() {
  const t = '2027-02-01';
  final s = FakeServer(emptyFarm(kinds: const ['broiler', 'layer'])), south = shed.replaceAll('1', '6');
  before(s, 'party.save', {'id': party(0), 'kind': 'hatchery', 'name': 'সবুজ হ্যাচারি'});
  before(s, 'party.save', {'id': party(1), 'kind': 'hatchery', 'name': 'নদী হ্যাচারি'});
  before(s, 'party.save', {'id': party(2), 'kind': 'buyer', 'name': 'জামাল পাইকার'});
  before(s, 'unit.save', {'id': shed, 'name': 'উত্তরের শেড', 'type': 'shed', 'capacity': 1200});
  before(s, 'item.save', {'id': feed, 'kind': 'feed', 'name': 'ব্রয়লার গ্রোয়ার', 'pack': 50000});
  before(s, 'stock.buy', {'item_id': feed, 'qty': 30000000, 'cost_p': 195000000}, Calc.addDays(t, -400));
  before(s, 'purse.move', {'from': 'owner', 'to': 'cash', 'amount_p': 300000000}, Calc.addDays(t, -400));
  for (final (i, ago, grams, dead) in const [(0, 190, 1790, 5), (1, 140, 1900, 2), (2, 90, 1850, 3)]) {
    final placed = Calc.addDays(t, -ago), id = oldId(i);
    before(s, 'batch.place', {'id': id, 'unit_id': shed, 'name': 'ব্যাচ ${Say.number(i + 4)}', 'kind': 'broiler', 'bought': 1000, 'chick_g': 42, 'price_p': 5000 + i * 200, 'party_id': party(i % 2)}, placed);
    for (var age = 1; age <= 32; age++) {
      before(s, 'batch.daily', {
        'batch_id': id, 'dead': age % 7 == 0 ? dead : 1, 'culled': 0, //
        'feed': [
          {'item_id': feed, 'g': 12000 + age * 5200},
        ],
      }, Calc.addDays(placed, age));
      if (age % 7 == 0) before(s, 'batch.weigh', {'batch_id': id, 'avg_g': const {7: 170, 14: 440, 21: 880, 28: 1380}[age]! + i * 25}, Calc.addDays(placed, age));
    }
    final left = 1000 - 28 - dead * 4;
    before(s, 'batch.sell', {'batch_id': id, 'birds': left, 'weight_g': left * grams, 'price_p': 16200 + i * 900, 'party_id': party(2)}, Calc.addDays(placed, 33));
    before(s, 'batch.close', {'batch_id': id, if (i == 2) 'note': 'গরমের দুপুরে পানি আরও ঠান্ডা রাখব'}, Calc.addDays(placed, 34));
  }
  final busy = _busy(const ['broiler']);
  for (final b in (busy.state['batches'] as List).cast<Json>()) {
    (s.state['batches'] as List).add(b);
  }
  (s.state['units'] as List).cast<Json>().single['state'] = 'running';
  for (final (back, signs) in const [(1, {'heat': 1}), (3, {'heat': 1, 'legs': 1}), (5, {'sudden': 1}), (8, {'heat': 2})]) {
    before(s, 'batch.signs', {'batch_id': batchId, 'signs': signs}, Calc.addDays(t, -back));
  }
  before(s, 'unit.save', {'id': south, 'name': 'লেয়ার শেড', 'type': 'shed', 'capacity': 600});
  before(s, 'batch.place', {'id': layers, 'unit_id': south, 'name': 'লেয়ার ১', 'kind': 'layer', 'bought': 500, 'price_p': 6000}, Calc.addDays(t, -210));
  for (var back = 60; back >= 1; back--) {
    before(s, 'batch.daily', {
      'batch_id': layers, 'dead': back % 20 == 0 ? 1 : 0, 'culled': 0, //
      'feed': [
        {'item_id': feed, 'g': 55000},
      ],
    }, Calc.addDays(t, -back));
    before(s, 'eggs.collect', {'batch_id': layers, 'good': 250 + (60 - back) * 3, 'cracked': back % 5}, Calc.addDays(t, -back));
    if (back > 3) before(s, 'eggs.out', {'batch_id': layers, 'grade': 'good', 'pieces': 250 + (60 - back) * 3, 'way': 'sold', 'price_p': 1050000}, Calc.addDays(t, -back));
  }
  // The server counts the weeks.
  (s.state['batches'] as List).cast<Json>().last['lay_weeks'] = [
    for (final (i, x) in const [512, 640, 731, 790, 822, 841, 852, 860].indexed) {'week': 21 + i, 'eggs': x * 350, 'hen_days': 350000},
  ];
  before(s, 'hatch.save', {'id': hatch, 'species': 'duck', 'eggs': 120, 'days': 28, 'check_day': 7}, Calc.addDays(t, -8));
  before(s, 'plan.save', {'id': hatch.replaceAll('8', 'b'), 'kind': 'broiler', 'birds': 1000, 'title': 'ঈদুল ফিতর', 'place_on': '2027-02-04', 'sell_on': '2027-03-10', 'unit_id': shed});
  return s;
}

const calfId = 'dddddddd-dddd-7ddd-8ddd-dddddddddddd', bullId = 'eeeeeeee-eeee-7eee-8eee-eeeeeeeeeeee', goatId = 'ffffffff-ffff-7fff-8fff-ffffffffffff';

/// A barn with cows at every place of their turn, a calf, a fattening bull and a goat.
FakeServer cattleFarm({List<String> can = everything, String role = 'owner'}) {
  final s = FakeServer(jsonDecode(_made['cattle'] ??= jsonEncode(_cattle().state)) as Json);
  if (role != 'owner') s.state['me'] = {'id': 2, 'name': 'করিম', 'role': role, 'can': can};
  return s;
}

FakeServer _cattle() {
  const t = '2027-02-01';
  String day(int back) => Calc.addDays(t, -back);
  final s = FakeServer({
    ...emptyFarm(kinds: const ['dairy', 'fattening', 'goat'], settings: {'vet_phone': '01700000000', 'high_ml': 6500}),
    'services': <Json>[], 'calvings': <Json>[], 'gone': <Json>[], 'milk_days': <Json>[], 'tank_ml': 0, 'milk_tests': <Json>[], 'shares': <Json>[], 'milk_price_p': 7000, //
  });
  before(s, 'unit.save', {'id': barn, 'name': 'বড় গোয়াল', 'type': 'barn'});
  before(s, 'item.save', {'id': feed, 'kind': 'feed', 'name': 'দুধের দানাদার', 'pack': 40000});
  before(s, 'stock.buy', {'item_id': feed, 'qty': 800000, 'cost_p': 4000000}, day(30));
  before(s, 'purse.move', {'from': 'owner', 'to': 'cash', 'amount_p': 30000000}, day(31));
  before(s, 'party.save', {'id': party(0), 'kind': 'technician', 'name': 'হাসান টেকনিশিয়ান'});
  before(s, 'party.save', {'id': party(1), 'kind': 'buyer', 'name': 'জামাল পাইকার'});
  for (final (i, name, calved, state) in [(0, 'লক্ষ্মী', day(152), 'milking'), (1, 'কাজলী', day(134), 'milking'), (2, 'ধলী', day(20), 'milking'), (3, 'মায়া', day(330), 'milking')]) {
    before(s, 'animal.save', {
      'id': cowId(i), 'species': 'cow', 'sex': 'f', 'name': name, 'tag': '${i + 11}', 'unit_id': barn, 'state': state, 'milk_order': i, 'breed': 'ফ্রিজিয়ান', 'born_on': day(1600 + i * 90), //
      'calved_on': calved, 'lactation': 2, if (i == 1) 'father': 'রাজা',
    });
  }
  before(s, 'cow.heat', {'animal_id': cowId(0), 'time': '06:00', 'signs': ['stands']}, day(57));
  before(s, 'cow.serve', {'id': oldId(0), 'animal_id': cowId(0), 'time': '17:00', 'way': 'straw', 'sire': 'HF-204', 'technician_id': party(0)}, day(56));
  before(s, 'cow.check', {'service_id': oldId(0), 'result': 'pregnant'}, day(18));
  before(s, 'cow.serve', {'id': oldId(3), 'animal_id': cowId(3), 'way': 'straw', 'sire': 'HF-310'}, day(230));
  before(s, 'cow.check', {'service_id': oldId(3), 'result': 'pregnant'}, day(190));
  before(s, 'cow.serve', {'id': oldId(1), 'animal_id': cowId(1), 'way': 'straw', 'sire': 'HF-204'}, day(40));
  for (var back = 20; back >= 1; back--) {
    before(s, 'milk.record', {
      'session': 'am',
      'cows': [for (var i = 0; i < 4; i++) {'animal_id': cowId(i), 'ml': 5600 + i * 500 + back % 3 * 200}],
    }, day(back));
  }
  before(s, 'milk.sell', {'ml': 110000, 'price_p': 7000}, day(1));
  before(s, 'milk.use', {'way': 'calf', 'ml': 21000}, day(1));
  before(s, 'animal.save', {'id': calfId, 'species': 'cow', 'sex': 'f', 'name': 'টুনি', 'unit_id': barn, 'state': 'calf', 'born_on': day(2), 'mother_id': cowId(2)});
  before(s, 'animal.save', {'id': bullId, 'species': 'cow', 'sex': 'm', 'name': 'রাজা', 'unit_id': barn, 'state': 'bull', 'born_on': day(900)});
  before(s, 'animal.save', {'id': goatId, 'species': 'goat', 'sex': 'f', 'name': 'মিনি', 'unit_id': barn, 'state': 'open', 'calved_on': day(200), 'lactation': 1});
  before(s, 'animal.weigh', {'animal_id': bullId, 'weight_g': 240000}, day(40));
  before(s, 'animal.weigh', {'animal_id': bullId, 'weight_g': 264000}, day(10));
  before(s, 'animal.target', {'animals': [bullId], 'lot': 'কোরবানি ২০২৭', 'target_g': 340000, 'target_on': '2027-05-16'}, day(9));
  before(s, 'cow.udder', {'animal_id': cowId(0), 'quarters': {'lf': 0, 'rf': 0, 'lr': 3, 'rr': null}}, day(5));
  before(s, 'animal.score', {'animal_id': cowId(0), 'score_x100': 275}, day(5));
  before(s, 'herd.feed', {'animals': [for (var i = 0; i < 4; i++) cowId(i)], 'group': 'high', 'feed': [{'item_id': feed, 'g': 20000}]}, day(3));
  (s.state['animals'] as List).cast<Json>().first['laps'] = [
    {'from': day(152), 'weeks': [for (var w = 0; w < 21; w++) [w, 9000 + (w < 6 ? w * 900 : 5400 - (w - 6) * 260)]]},
    {'from': day(520), 'weeks': [for (var w = 0; w < 40; w++) [w, 8000 + (w < 7 ? w * 700 : 4900 - (w - 7) * 180)]]},
  ];
  return s;
}

const maizeId = '12121212-1212-7212-8212-121212121212', soyId = '13131313-1313-7313-8313-131313131313', vialId = '14141414-1414-7414-8414-141414141414';
const loanId = '15151515-1515-7515-8515-151515151515', orderId = '16161616-1616-7616-8616-161616161616', statementId = '17171717-1717-7717-8717-171717171717';
const handId = '21212121-2121-7121-8121-212121212121', milkerId = '22222222-3333-7333-8333-222222222222', illId = '23232323-2323-7323-8323-232323232323', paperId = '24242424-2424-7424-8424-242424242424';
const vaccineId = '18181818-1818-7818-8818-181818181818', medicineId = '19191919-1919-7919-8919-191919191919', sickId = '20202020-2020-7020-8020-202020202020';

/// The busy farm with something in every small book: vaccines, a medicine, a store, debts, a loan and houses with daily milk.
FakeServer bookFarm() {
  final s = FakeServer(jsonDecode(_made['books'] ??= jsonEncode(_books().state)) as Json);
  // What the server works out when a page is opened.
  Json row(String key, String? name, Map<String, int> income, Map<String, int> cost) {
    final p = income.values.fold(0, (a, b) => a + b) - cost.values.fold(0, (a, b) => a + b);
    return {'key': key, 'name': name, 'income': income, 'cost': cost, 'own_p': 300000, 'wear_p': 0, 'profit_p': p, 'with_own_p': p - 300000};
  }

  s.other['books/profit'] = (r, _) => {
    'rows': switch (r.url.queryParameters['by']) {
      'batch' => [row(batchId, 'ব্যাচ ৭', const {}, const {'feed': 14950000, 'chick': 5500000}), row(oldId(1), 'ব্যাচ ৬', const {'birds': 32400000}, const {'feed': 19800000, 'chick': 5400000})],
      _ => [row('2026-12', null, const {'birds': 32400000, 'eggs': 2100000}, const {'feed': 21400000, 'medicine': 640000, 'labour': 1200000}), row('2027-01', null, const {'milk': 1890000}, const {'feed': 9100000, 'power': 220000})],
    },
  };
  s.other['books/balance'] = (_, _) => {
    'has': {'cash': 8400000, 'bank': 25000000, 'receivable': 3500000, 'store': 6100000, 'machines': 45000000},
    'owes': {'payable': 9800000, 'loan': 20000000},
    'owner': {'put_in': 50000000, 'result': 8200000},
    'living': null,
  };
  s.other['books/party'] = (_, _) => {
    'lines': [
      {'on': '2027-01-08', 'account': 'payable', 'p': -5000000, 'type': 'stock.buy', 'operation_id': 5, 'item': 'ভুট্টা', 'qty': 1000000},
      {'on': '2027-01-20', 'account': 'payable', 'p': 2000000, 'type': 'debt.pay', 'operation_id': 6, 'item': null, 'qty': null},
      {'on': '2027-01-24', 'account': 'payable', 'p': -6800000, 'type': 'stock.buy', 'operation_id': 7, 'item': 'সয়াবিন খৈল', 'qty': 800000},
    ],
  };
  s.other['books/buyers'] = (_, _) => {
    'rows': [
      {'name': 'জামাল পাইকার', 'what': 'birds', 'price_p': 17200, 'times': 4, 'days_to_pay': 12},
      {'name': 'রফিক ট্রেডার্স', 'what': 'birds', 'price_p': 16800, 'times': 2, 'days_to_pay': 0},
    ],
  };
  s.other['books/feeds'] = (_, _) => {
    'rows': [
      {'maker': 'সবুজ ফিড', 'batches': 3, 'fcr_x100': 162, 'feed_kg_p': 6500, 'meat_kg_p': 10530},
    ],
  };
  s.other['books/ago'] = (_, _) => {
    'from': '2026-01-17', 'to': '2026-02-15',
    'was': {'dead': 41, 'culled': 6, 'feed_g': 1950000, 'eggs': 0, 'milk_ml': 612000, 'cost_p': 13850000, 'income_p': 29900000},
  };
  s.other['books/antibiotics'] = (_, _) => {
    'months': [
      {'month': '2026-11', 'times': 4, 'days': 14, 'without_vet': 1},
      {'month': '2026-12', 'times': 2, 'days': 8, 'without_vet': 0},
      {'month': '2027-01', 'times': 1, 'days': 5, 'without_vet': 0},
    ],
  };
  return s;
}

FakeServer _books() {
  const t = '2027-02-01';
  String day(int n) => Calc.addDays(t, n);
  final s = busyFarm();
  s.state.addAll({'books': <String, dynamic>{}, 'vaccinations': <Json>[], 'vaccine_plans': <Json>[], 'links': <Json>[], 'services': <Json>[], 'milk_days': <Json>[], 'tank_ml': 0});
  (s.state['farm'] as Json).addAll({'district': 'Bogra', 'upazila': 'Sherpur', 'settings': <String, dynamic>{'vet_phone': '01700000000', 'hot_c10': 340}});
  s.state['around'] = {
    'weather': {
      'source': 'MET Norway', 'at': 1, //
      'days': [for (final (i, low, high) in const [(0, 142, 268), (1, 151, 279), (2, 163, 291)]) {'on': day(i), 'low_c10': low, 'high_c10': high, 'humid': 70}],
    },
    'market': [
      {'what': 'broiler', 'low_p': 16500, 'high_p': 17500, 'on': day(-1), 'source': 'জেলা বাজার', 'district': 'Bogra'},
      {'what': 'eggs', 'low_p': 980, 'high_p': 1050, 'on': day(-6), 'source': 'জেলা বাজার', 'district': 'Bogra'},
    ],
    'farmers': <Json>[], 'alerts': <Json>[], 'services': <Json>[], //
  };
  before(s, 'party.save', {'id': party(0), 'kind': 'dealer', 'name': 'করিম ফিড হাউস', 'phone': '01711111111'});
  before(s, 'party.save', {'id': party(1), 'kind': 'buyer', 'name': 'জামাল পাইকার', 'phone': '01722222222', 'credit_limit_p': 2000000});
  before(s, 'party.save', {'id': party(2), 'kind': 'buyer', 'name': 'সালমা বেগম'});
  before(s, 'party.save', {'id': party(3), 'kind': 'buyer', 'name': 'হক সাহেব'});
  before(s, 'party.save', {'id': party(4), 'kind': 'lender', 'name': 'গ্রামীণ ব্যাংক'});
  before(s, 'item.save', {'id': maizeId, 'kind': 'feed', 'name': 'ভুট্টা', 'pack': 50000});
  before(s, 'item.save', {'id': soyId, 'kind': 'feed', 'name': 'সয়াবিন খৈল', 'pack': 50000});
  before(s, 'item.save', {'id': vialId, 'kind': 'vaccine', 'name': 'রানীক্ষেত টিকা', 'pack': 500, 'cold': true, 'low_qty': 1000});
  before(s, 'stock.buy', {'item_id': maizeId, 'qty': 1000000, 'cost_p': 5000000, 'paid_p': 0, 'party_id': party(0)}, day(-24));
  before(s, 'stock.buy', {'item_id': soyId, 'qty': 800000, 'cost_p': 6800000, 'paid_p': 0, 'party_id': party(0)}, day(-8));
  before(s, 'stock.buy', {'item_id': vialId, 'qty': 500, 'cost_p': 60000, 'expires_on': day(18)}, day(-5));
  before(s, 'debt.pay', {'party_id': party(0), 'way': 'give', 'amount_p': 2000000, 'account': 'cash'}, day(-12));
  before(s, 'other.sell', {'what': 'litter', 'amount_p': 2600000, 'paid_p': 0, 'party_id': party(1)}, day(-40));
  before(s, 'vaccine.save', {'id': vaccineId, 'batch_id': batchId, 'name': 'রানীক্ষেত (লাসোটা)', 'due_on': t, 'way': 'পানিতে', 'source': 'ডা. করিম'});
  before(s, 'vaccine.save', {'id': vaccineId.replaceAll('8', '9'), 'batch_id': batchId, 'name': 'গামবোরো', 'due_on': day(6), 'source': 'ডা. করিম'});
  before(s, 'treatment.save', {
    'id': medicineId, 'animal_id': cowId(1), 'medicine': 'টেস্টমাইসিন', 'reason': 'ওলান ফোলা', 'advised_by': 'ডা. করিম', 'antibiotic': true, 'starts_on': day(-3), 'last_dose_on': day(-1), //
    'milk_days': 4, 'meat_days': 10, 'period_source': 'লেবেল',
  }, day(-3));
  before(s, 'sick.save', {'id': sickId, 'batch_id': batchId, 'signs': ['cough'], 'note': 'রাতে শব্দ হয়', 'count': 12}, day(-1));
  before(s, 'visitor.save', {'id': oldId(5), 'what': 'vehicle', 'who': 'খাদ্যের ট্রাক', 'other_farm': true, 'cleaned': true}, day(-2));
  before(s, 'loan.save', {
    'id': loanId, 'party_id': party(4), 'amount_p': 20000000, 'account': 'bank', //
    'dues': [for (final n in const [2, 32, 62]) {'on': day(n), 'p': 1900000}],
  }, day(-28));
  before(s, 'machine.save', {'id': oldId(6), 'what': 'machine', 'name': 'জেনারেটর', 'price_p': 8500000, 'months': 60, 'account': 'bank'}, day(-200));
  before(s, 'nutrient.save', {'id': oldId(7), 'item_id': maizeId, 'source': 'পুষ্টিবিদ', 'values': {'protein': 850, 'energy': 3350}});
  before(s, 'nutrient.save', {'id': oldId(8), 'item_id': soyId, 'source': 'পুষ্টিবিদ', 'values': {'protein': 4400, 'energy': 2230}});
  before(s, 'order.save', {'id': orderId, 'party_id': party(0), 'until': day(1), 'lines': [{'item_id': maizeId, 'name': 'ভুট্টা', 'qty': 500000}]}, day(-1));
  before(s, 'statement.save', {
    'id': statementId, 'party_id': party(0), //
    'lines': [{'on': day(-24), 'p': 5000000}, {'on': day(-12), 'p': -2000000}, {'on': day(-8), 'p': 6900000}],
  });
  for (final (i, am, pm) in const [(2, 1500, 0), (3, 2000, 1000)]) {
    before(s, 'customer.save', {'id': oldId(i), 'party_id': party(i), 'am_ml': am, 'pm_ml': pm, 'price_p': 8000});
  }
  before(s, 'hand.save', {'id': handId, 'name': 'রহিম মিয়া', 'work': 'শেড ১', 'pay': 'month', 'rate_p': 1240000, 'from': '2026-10-01', 'bonus_p': 100}, day(-120));
  before(s, 'hand.save', {'id': milkerId, 'name': 'করিমন', 'work': 'দুধ দোহানো', 'pay': 'day', 'rate_p': 50000, 'from': day(-20)}, day(-20));
  before(s, 'attend.save', {'id': '25252525-2525-7525-8525-252525252525', 'marks': {handId: 0, milkerId: 2}}, day(-1));
  before(s, 'attend.save', {'id': '26262626-2626-7626-8626-262626262626', 'marks': {handId: 2, milkerId: 1}}, day(-2));
  before(s, 'wage.pay', {'id': handId, 'what': 'wage', 'month': '2026-12', 'amount_p': 1240000, 'account': 'cash'}, day(-28));
  before(s, 'wage.pay', {'id': handId, 'what': 'advance', 'amount_p': 200000, 'account': 'cash'}, day(-10));
  before(s, 'ill.save', {'id': illId, 'who': 'রহিম মিয়া', 'fever': true, 'near': true}, day(-1));
  before(s, 'paper.save', {'id': paperId, 'what': 'registration', 'name': 'খামার নিবন্ধন', 'number': '৪৫/২৬', 'office': 'উপজেলা প্রাণিসম্পদ দপ্তর', 'until': day(20)}, day(-300));
  before(s, 'ration.save', {'id': oldId(9), 'name': 'দুধের গাভী', 'for': 'milking', 'source': 'ডা. করিম', 'lines': [{'item_id': maizeId, 'name': 'ভুট্টা', 'per_100kg_g': 500, 'per_litre_g': 200}]});
  before(s, 'farm.save', {'settings': {'mix_limits': [{'name': 'লেয়ার', 'source': 'পুষ্টিবিদ', 'least': {'protein': 1700, 'energy': 2700}, 'most': {'protein': 1900}}]}});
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
  for (final d in digits.replaceAll('.', '#').split('').map((c) => c == '#' ? 'point' : c)) {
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

const contractId = '21212121-2121-7121-8121-212121212121', grantId = '23232323-2323-7323-8323-232323232323';

/// The busy shed, reared for a company, and a dealer who may look.
FakeServer contractFarm() {
  final s = busyFarm(kinds: const ['broiler']);
  s.state.addAll({'books': <String, dynamic>{...?(s.state['books'] as Map?)?.cast<String, dynamic>()}, 'grants': <Json>[]});
  before(s, 'party.save', {'id': party(0), 'kind': 'company', 'name': 'সবুজ কোম্পানি'});
  before(s, 'contract.save', {
    'id': contractId, 'batch_id': batchId, 'party_id': party(0), 'fee_p': 1650, //
    'steps': [
      {'what': 'fcr', 'way': 'under', 'at': 155, 'p': 100},
      {'what': 'death', 'way': 'over', 'at': 50, 'p': 50},
    ],
  }, '2027-01-01');
  before(s, 'contract.give', {'id': contractId, 'way': 'in', 'kind': 'feed', 'name': 'কোম্পানির গ্রোয়ার', 'qty': 2500000}, '2027-01-02');
  s.state['grants'] = [
    {
      'id': grantId, 'party_id': party(0), 'name': 'সবুজ কোম্পানি', 'sees': ['flocks', 'growth'], 'until': null, 'taken': 'সবুজ অফিস', //
      'notes': [
        {'kind': 'visit', 'on': '2027-01-30', 'until': '2027-02-05', 'open': true, 'who': 'রাসেল', 'avg_g': 1500, 'advice': 'পর্দা নামিয়ে রাখুন', 'flock': 'ব্যাচ ৭'},
        {'kind': 'lift', 'on': '2027-01-31', 'until': '2027-02-03', 'open': true, 'who': 'রাসেল', 'birds': 900, 'g': 1500000, 'vehicle': 'ঢাকা মেট্রো ১১', 'flock': 'ব্যাচ ৭'},
      ],
    },
  ];
  return s;
}

/// The panel of a dealer: three farms, one of which runs out of feed.
FakeServer deskFarm({String role = 'owner', List<String> can = const [...everything, 'visit', 'lift']}) {
  final s = FakeServer(emptyFarm(kinds: const ['desk'], can: can, role: role));
  Json flock(int i, String name, int left, int age, {String? sell}) => {
    'id': cowId(i), 'name': name, 'kind': 'broiler', 'breed': 'কব ৫০০', 'placed_on': Calc.addDays('2027-02-01', -age), 'state': 'running', 'age_days': age, 'left': left, //
    'placed': left + 40, 'dead': 40, 'culled': 0, 'death_x10': 38, 'avg_g': 1420, 'avg_on': '2027-01-30', 'fcr_x100': 158, 'sell_on': sell,
  };
  s.state.addAll({
    'books': <String, dynamic>{},
    'clients': [
      {'id': grantId, 'sees': Clients.parts, 'until': null, 'name': 'রহিম পোল্ট্রি', 'district': 'Bogra', 'upazila': 'Sherpur', 'batches': [flock(0, 'ব্যাচ ৩', 960, 29, sell: '2027-02-06')], 'feed': {'g': 900000, 'days': 9}, 'owes_us_p': 12500000, 'we_owe_p': 0},
      {'id': oldId(1), 'sees': ['flocks', 'feed'], 'until': '2027-06-30', 'name': 'সালমা ফার্ম', 'district': 'Bogra', 'upazila': 'Dhunat', 'batches': [flock(1, 'ব্যাচ ১', 1960, 18), flock(2, 'ব্যাচ ২', 500, 4)], 'feed': {'g': 150000, 'days': 2}},
      {'id': oldId(2), 'sees': ['debt'], 'until': null, 'name': 'হক এগ্রো', 'district': 'Bogra', 'upazila': null, 'owes_us_p': 3000000, 'we_owe_p': 0},
    ],
  });
  before(s, 'visit.save', {'id': oldId(3), 'grant_id': grantId, 'flock': 'ব্যাচ ৩', 'avg_g': 1400, 'dead': 2, 'seen': 'লিটার ভেজা', 'advice': 'লিটার উল্টে দিন', 'until': '2027-02-01'}, '2027-01-28');
  before(s, 'lift.save', {'id': oldId(4), 'grant_id': grantId, 'flock': 'ব্যাচ ৩', 'until': '2027-02-06', 'birds': 950, 'g': 1700000, 'vehicle': 'ঢাকা মেট্রো ১১', 'buyer': 'জামাল পাইকার'}, '2027-01-31');
  return s;
}
