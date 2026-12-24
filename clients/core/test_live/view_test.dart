// What the phone shows before it sends must be what the server says afterwards: the same birds, feed, milk, money and list of today.
import 'dart:io';
import 'dart:math';

import 'package:farm_core/farm_core.dart';
import 'package:test/test.dart';

void main() {
  test('the screens without a network agree with the server', () async {
    final folder = Directory.systemTemp.createTempSync('view');
    addTearDown(() => folder.deleteSync(recursive: true));
    final store = Store.open(File('${folder.path}/farm.db'), 'cd' * 32);
    final sync = Sync(store, Api(Uri.parse(Platform.environment['FARM_URL']!), Platform.environment['FARM_KEY_2']!));
    expect(await sync.run(), SyncResult.done);

    final r = Random(11), sheds = <String>[], batches = <String>[], cows = <String>[], items = <String>[];
    String day(int back) => Calc.addDays(store.today, -back);
    for (var round = 0; round < 4; round++) {
      final shed = Store.newId(), batch = Store.newId(), cow = Store.newId(), item = Store.newId();
      sheds.add(shed);
      batches.add(batch);
      cows.add(cow);
      items.add(item);
      store
        ..write('unit.save', {'id': shed, 'name': 'শেড $round', 'type': 'shed', 'capacity': 900 + round * 100})
        ..write('item.save', {'id': item, 'kind': 'feed', 'name': 'খাদ্য $round', 'pack': 50000})
        ..write('stock.buy', {
          'item_id': item,
          'qty': 500000,
          'cost_p': 3000000 + r.nextInt(9) * 100000,
        }, workDate: day(12))
        ..write('batch.place', {
          'id': batch,
          'unit_id': shed,
          'name': 'ব্যাচ $round',
          'kind': 'broiler',
          'bought': 1000,
          'free': 20,
          'dead_on_way': r.nextInt(5),
          'chick_g': 42, 'price_p': 5500, //
          if (round == 2) 'so_far': {'dead': 9, 'culled': 1, 'feed_g': 120000, 'cost_p': 4000000},
        }, workDate: day(10))
        ..write('animal.save', {
          'id': cow,
          'species': 'cow',
          'sex': 'f',
          'name': 'গাভী $round',
          'state': round == 3 ? 'dry' : 'milking',
          'price_p': 9000000 + round,
          if (round == 1) 'account': 'bkash',
        })
        ..write('milk.order', {'order': cows.reversed.toList()});
      for (var back = 9; back >= 0; back--) {
        if (r.nextInt(5) == 0) continue; // a day nobody wrote
        store.write('batch.daily', {
          'batch_id': batch, 'dead': r.nextInt(6), 'culled': r.nextInt(2),
          'feed': [
            {'item_id': item, 'g': 20000 + r.nextInt(5) * 1000},
          ],
          if (r.nextBool()) 'water_ml': 60000 + r.nextInt(9000),
          if (r.nextBool()) 'temp_c10': 300 + r.nextInt(30), //
        }, workDate: day(back));
        if (round != 3)
          store.write('milk.record', {
            'session': 'am',
            'cows': [
              {'animal_id': cow, 'ml': 5000 + r.nextInt(3000)},
            ],
          }, workDate: day(back));
      }
      store
        ..write('batch.weigh', {
          'batch_id': batch,
          'weights': [for (var i = 0; i < 12; i++) 250 + r.nextInt(60)],
        }, workDate: day(2))
        ..write('purse.move', {'from': round.isEven ? 'owner' : 'cash', 'to': 'bkash', 'amount_p': 700000 + round})
        ..write('expense.add', {'kind': 'litter', 'amount_p': 123457, 'batch_id': batch});
      if (round > 0) {
        store
          ..write('expense.add', {
            'kind': 'power',
            'amount_p': 100001,
            'shares': [
              for (final (i, b) in batches.indexed) {'batch_id': b, 'weight': i + 1},
            ],
          })
          ..write('batch.sell', {'batch_id': batch, 'birds': 50, 'weight_g': 14000 + r.nextInt(999), 'price_p': 17500});
      }
      store
        ..write('task.save', {'id': Store.newId(), 'title': 'কাজ $round', 'due_on': day(round), 'repeat_days': 2})
        ..write('treatment.save', {
          'id': Store.newId(),
          'animal_id': cow,
          'medicine': 'ওষুধ',
          'starts_on': day(6),
          'last_dose_on': day(4),
          'milk_days': 3 + round % 2,
          'meat_days': 9,
          'period_source': 'প্যাকেট', //
        });

      final before = _plain(store.view!);
      expect(
        await sync.run(),
        SyncResult.done,
        reason: '${store.entries(EntryStatus.refused).map((e) => (e.type, e.answer))}',
      );
      expect(store.entries(EntryStatus.refused), isEmpty);
      expect(store.unsent, 0);
      expect(before, _plain(store.view!), reason: 'round $round');
      expect(Today.tasks(store.state!), store.state!['today_tasks']);
    }
    store.close();
  });
}

Object? _plain(Json s) => {
  'today': s['today_tasks'],
  'day': s['day'],
  'units': {
    for (final u in s['units'] as List) u['id']: [u['state'], u['name'], u['capacity']],
  },
  'items': {
    for (final i in s['items'] as List) i['id']: [i['in_store'], i['price_p']],
  },
  'milk': [
    for (final m in s['milk'] as List)
      if ((m['cows'] as Map).isNotEmpty || m['total_ml'] != 0)
        '${m['on']} ${m['session']} ${(m['cows'] as Map).entries.map((e) => '${e.key}${e.value}').toList()..sort()}',
  ]..sort(),
  'purses': {
    for (final e in (s['purses'] as Map? ?? const {}).entries)
      if (e.value != 0) e.key: e.value,
  },
  'order': {for (final a in s['animals'] as List) a['id']: a['milk_order']},
  'batches': {
    for (final b in s['batches'] as List)
      b['id']: {
        for (final k in const ['state', 'placed_on', 'counted_from', 'crowded', 'days']) k: b[k],
        for (final k in const [
          'placed',
          'left',
          'dead',
          'culled',
          'sold',
          'sold_g',
          'feed_g',
          'avg_g',
          'avg_on',
          'basis_on',
          'age_days',
          'missing_days',
          'fcr_x100',
          'epef',
          'death_x10',
          'cost_p',
          'income_p',
          'profit_p',
          'cost_per_kg_p',
          'no_loss_price_p',
          'costs_p',
        ])
          k: (b['figures'] as Map)[k],
      },
  },
};
