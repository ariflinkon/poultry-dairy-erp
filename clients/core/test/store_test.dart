import 'dart:io';

import 'package:farm_core/farm_core.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import 'package:test/test.dart';

void main() {
  late Directory folder;
  final key = 'ab' * 32;
  setUp(() => folder = Directory.systemTemp.createTempSync('farm'));
  tearDown(() => folder.deleteSync(recursive: true));
  Store open({int Function()? clock}) => Store.open(File('${folder.path}/farm.db'), key, clock: clock);

  test('the file cannot be read without the key', () {
    open()
      ..write('batch.daily', {'note': 'গোপন-secret-note'})
      ..close();
    for (final f in folder.listSync().whereType<File>()) {
      final text = String.fromCharCodes(f.readAsBytesSync());
      expect(text, isNot(contains('secret-note')));
      expect(text, isNot(startsWith('SQLite format 3')));
    }
    expect(() => Store.open(File('${folder.path}/farm.db'), 'cd' * 32), throwsA(anything));
  });

  test('an entry is there after a restart', () {
    open()
      ..write('batch.daily', {'dead': 3})
      ..close();
    final again = open();
    expect(again.unsent, 1);
    expect(again.entries(EntryStatus.waiting).single.data, {'dead': 3});
    again.close();
  });

  test('T15: a phone clock set back does not open the lock', () {
    var phone = 1799776799; // 12 January 2027, 23:59:59 in Dhaka
    final store = open(clock: () => phone);
    final dose = {
      'batch_id': 'b',
      'animal_id': null,
      'starts_on': '2027-01-03',
      'last_dose_on': '2027-01-05',
      'meat_days': 7,
    };
    bool held() => Holds.on([dose], product: 'meat', date: store.today, batchId: 'b').isNotEmpty;
    expect(held(), isTrue);
    phone++;
    expect(held(), isFalse);
    store.keepState({'server_time': phone});
    phone = 1799000000;
    expect(store.today, '2027-01-13');
    store.close();
  });

  test('T17: an unknown period holds on the phone too', () {
    final dose = {
      'batch_id': null,
      'animal_id': 'c',
      'starts_on': '2027-01-03',
      'last_dose_on': '2027-01-05',
      'milk_days': null,
    };
    expect(Holds.on([dose], product: 'milk', date: '2030-01-01', animalId: 'c'), hasLength(1));
    expect(Holds.on([dose], product: 'milk', date: '2030-01-01', animalId: 'other'), isEmpty);
  });

  Sync sync(Store store, http.Response Function(http.Request) answer) =>
      Sync(store, Api(Uri.parse('http://farm.test/'), 'k', client: MockClient((r) async => answer(r))));

  test('T29: signed out or not in the package, unsent entries stay', () async {
    final store = open()..write('batch.daily', {'dead': 1});
    expect(
      await sync(store, (_) => http.Response('{"error":{"code":"sign_in"}}', 401)).run(),
      SyncResult.signedOut,
    );
    expect(
      await sync(store, (_) => http.Response('{"error":{"code":"app_not_in_package"}}', 403)).run(),
      SyncResult.blocked,
    );
    expect(await sync(store, (_) => http.Response('<html>hotel wifi</html>', 200)).run(), SyncResult.later);
    expect(store.unsent, 1);
    store.close();
  });

  test('a removed phone keeps nothing', () async {
    final store = open()..write('batch.daily', {'dead': 1});
    expect(await sync(store, (_) => http.Response('{"error":{"code":"wipe"}}', 401)).run(), SyncResult.wiped);
    expect(folder.listSync(), isEmpty);
  });

  test('one unreadable entry does not hold up the others', () async {
    final store = open();
    for (var n = 0; n < 9; n++) {
      store.write(n == 4 ? 'broken' : 'batch.daily', {'n': n});
    }
    final result = await sync(store, (r) {
      if (r.method == 'GET') return http.Response('{"server_time":1}', 200);
      if (r.body.contains('broken')) return http.Response('{"message":"no"}', 422);
      final ids = RegExp('"uuid":"([^"]+)"')
          .allMatches(r.body)
          .map((m) => '{"uuid":"${m[1]}","status":"done"}');
      return http.Response('{"server_time":1,"answers":[${ids.join(',')}]}', 200);
    }).run();
    expect(result, SyncResult.done);
    expect(store.unsent, 0);
    expect(store.entries(EntryStatus.refused).single.type, 'broken');
    expect(store.entries(EntryStatus.done), hasLength(8));
    store.close();
  });
}
