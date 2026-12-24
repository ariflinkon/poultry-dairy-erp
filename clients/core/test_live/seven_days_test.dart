// Against the real server: FARM_URL=http://127.0.0.1:8123/ FARM_KEY=$(php artisan dev:farm) (and FARM_KEY_2, FARM_KEY_3: each file has a farm of its own) dart test test_live
import 'dart:io';
import 'dart:math';

import 'package:farm_core/farm_core.dart';
import 'package:http/http.dart' as http;
import 'package:test/test.dart';

/// A bad network: a request may never arrive, or it arrives and the answer is lost.
class Lossy extends http.BaseClient {
  final _inner = http.Client();
  final _random = Random(21);
  int lostAnswers = 0;

  @override
  Future<http.StreamedResponse> send(http.BaseRequest request) async {
    final luck = _random.nextInt(10);
    if (luck < 2) throw http.ClientException('no network');
    final answer = await _inner.send(request);
    if (luck < 5) {
      await answer.stream.drain<void>();
      if (request.method == 'POST') lostAnswers++;
      throw http.ClientException('lost on the way back');
    }
    return answer;
  }
}

void main() {
  test('T21, T23: seven days without a network, then a bad one, and the app is closed in between', () async {
    final folder = Directory.systemTemp.createTempSync('farm');
    final base = Uri.parse(Platform.environment['FARM_URL']!), key = Platform.environment['FARM_KEY']!;
    final start = DateTime.now().millisecondsSinceEpoch ~/ 1000 - 8 * 86400;
    var clock = start;
    Store open() => Store.open(File('${folder.path}/farm.db'), 'ab' * 32, clock: () => clock);
    var store = open();

    final sheds = [for (var i = 0; i < 3; i++) Store.newId()], batches = [for (var i = 0; i < 3; i++) Store.newId()];
    final cows = [for (var i = 0; i < 30; i++) Store.newId()];
    final feed = Store.newId();
    store.write('item.save', {'id': feed, 'kind': 'feed', 'name': 'স্টার্টার'});
    store.write('stock.buy', {'item_id': feed, 'qty': 2000000, 'cost_p': 14000000});
    for (var i = 0; i < 3; i++) {
      store.write('unit.save', {'id': sheds[i], 'name': 'শেড ${i + 1}', 'type': 'shed'});
      store.write('batch.place', {
        'id': batches[i],
        'unit_id': sheds[i],
        'name': 'ব্যাচ',
        'kind': 'broiler',
        'bought': 1000,
      });
    }
    for (var i = 0; i < 30; i++) {
      store.write('animal.save', {'id': cows[i], 'species': 'cow', 'sex': 'f', 'tag': 'G$i', 'state': 'milking'});
    }
    var milk = 0;
    for (var day = 0; day < 7; day++) {
      clock = start + day * 86400;
      for (final b in batches) {
        store.write('batch.daily', {
          'batch_id': b,
          'dead': day + 1,
          'water_ml': 200000,
          'feed': [
            {'item_id': feed, 'g': 50000},
          ],
        });
      }
      for (final session in ['am', 'pm']) {
        for (final (i, cow) in cows.indexed) {
          milk += 4000 + i;
          store.write('milk.record', {
            'session': session,
            'cows': [
              {'animal_id': cow, 'ml': 4000 + i},
            ],
          });
        }
      }
    }
    clock = start + 8 * 86400;
    final written = store.unsent;
    expect(written, 2 + 6 + 30 + 7 * 63);

    final network = Lossy();
    var tries = 0;
    while (true) {
      expect(++tries, lessThan(200));
      if (await Sync(store, Api(base, key, client: network)).run() == SyncResult.done) break;
      store.close(); // the app is closed in the middle, and opened again
      store = open();
    }
    expect(network.lostAnswers, greaterThan(0), reason: 'the bad case has to happen');
    expect(store.unsent, 0);
    expect(store.entries(EntryStatus.done), hasLength(written));

    final state = store.state!;
    expect(state['animals'], hasLength(30));
    for (final b in state['batches'] as List) {
      final f = b['figures'];
      expect([f['left'], f['dead'], f['feed_g']], [1000 - 28, 28, 350000]);
    }
    expect((state['items'] as List).single['in_store'], 2000000 - 21 * 50000);
    // The milk is not in the state; asking for one millilitre more than there is tells the total.
    store.write('milk.use', {'way': 'home', 'ml': milk});
    store.write('milk.use', {'way': 'home', 'ml': 1});
    while (await Sync(store, Api(base, key)).run() != SyncResult.done) {}
    expect(store.entries(EntryStatus.refused).single.answer!['code'], 'not_enough_milk');
    store.close();
    folder.deleteSync(recursive: true);
  }, timeout: const Timeout(Duration(minutes: 3)));
}
