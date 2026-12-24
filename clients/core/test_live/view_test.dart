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
        if (round != 3) {
          store.write('milk.record', {
            'session': 'am',
            'cows': [
              {'animal_id': cow, 'ml': 5000 + r.nextInt(3000)},
            ],
          }, workDate: day(back));
        }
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
      // Birds that lay, a buyer who pays later, a hatch, a plan, and a batch that ends (phase 3).
      final hens = Store.newId(),
          buyer = Store.newId(),
          hatch = Store.newId(),
          last = Store.newId(),
          yard = Store.newId();
      store
        ..write('unit.save', {'id': yard, 'name': 'উঠান $round', 'type': 'shed'})
        ..write('party.save', {'id': buyer, 'kind': 'buyer', 'name': 'পাইকার $round'})
        ..write('batch.place', {
          'id': hens, 'unit_id': yard, 'name': 'লেয়ার $round', 'kind': 'layer', 'bought': 500, 'price_p': 4000,
          'party_id': buyer, 'paid_p': 1500000, //
        }, workDate: day(40))
        ..write('batch.daily', {
          'batch_id': hens, 'dead': 4,
          'feed': [
            {'item_id': item, 'g': 30000},
          ], //
        }, workDate: day(5))
        ..write('batch.signs', {
          'batch_id': hens,
          'signs': {'heat': 1 + round % 3, 'unknown': 1, 'legs': 0},
        }, workDate: day(5))
        ..write('batch.brood', {'batch_id': hens, 'sign': 'side', 'temp_c10': 311}, workDate: day(38))
        ..write('eggs.collect', {'batch_id': hens, 'good': 200, 'cracked': round}, workDate: day(4))
        ..write('batch.daily', {
          'batch_id': hens, 'dead': 1,
          'feed': [
            {'item_id': item, 'g': 25000},
          ], //
        }, workDate: day(3))
        ..write('eggs.collect', {'batch_id': hens, 'good': 210}, workDate: day(3))
        ..write('expense.add', {'kind': 'labour', 'amount_p': 40000 + round, 'batch_id': hens}, workDate: day(3))
        ..write('expense.add', {'kind': 'litter', 'amount_p': 90000, 'batch_id': hens}, workDate: day(8))
        ..write('eggs.out', {
          'batch_id': hens, 'grade': 'good', 'pieces': 120, 'way': 'sold', 'price_p': 1050000, 'paid_p': 50000,
          'party_id': buyer, 'account': 'bkash', //
        })
        ..write('eggs.out', {'batch_id': hens, 'grade': 'good', 'pieces': 6, 'way': 'home'})
        ..write('batch.set', {
          'batch_id': hens,
          'plan': {
            'widen': [39, 41],
            'light': [
              {'day': 40, 'min': 660},
            ],
            if (round == 1) 'rear_p': 7777777,
          },
        })
        ..write('hatch.save', {
          'id': hatch, 'species': 'hen', 'eggs': 60, 'days': 21, 'check_day': 7, if (round.isEven) 'batch_id': hens, //
        }, workDate: day(8 + round * 8))
        ..write('plan.save', {
          'id': Store.newId(),
          'kind': 'broiler',
          'birds': 1000,
          'place_on': day(-5),
          'sell_on': day(-40),
          'cost_p': 1, //
        })
        ..write('unit.save', {'id': last, 'name': 'শেষ $round', 'type': 'shed'})
        ..write('batch.place', {
          'id': last,
          'unit_id': last,
          'name': 'শেষ $round',
          'kind': 'sonali',
          'bought': 100,
          'chick_g': 40,
          'price_p': 3000, //
        }, workDate: day(50))
        ..write('batch.daily', {'batch_id': last, 'dead': 3}, workDate: day(20))
        ..write('batch.signs', {
          'batch_id': last,
          'signs': {'weak': 2},
        }, workDate: day(20))
        ..write('batch.weigh', {'batch_id': last, 'avg_g': 700}, workDate: day(2))
        ..write('batch.sell', {'batch_id': last, 'birds': 97, 'weight_g': 70000, 'price_p': 25000})
        ..write('batch.close', {'batch_id': last, 'note': 'ভালো'})
        ..write('unit.state', {'id': last, 'state': 'cleaning'})
        ..write('unit.state', {'id': last, 'state': 'resting', 'rest_days': 10});
      if (round.isOdd) store.write('hatch.check', {'id': hatch, 'clear': 4, 'dead': 1});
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

      // The life of cattle (phase 4).
      final mother = Store.newId(), young = Store.newId(), ox = Store.newId(), straw = Store.newId();
      final first = Store.newId(), second = Store.newId(), calving = Store.newId();
      store
        ..write('animal.save', {
          'id': mother, 'species': 'cow', 'sex': 'f', 'tag': 'ট-$round', 'breed': 'দেশি', 'state': 'open',
          'calved_on': day(500), 'lactation': 1, 'father': 'BLRI 7', //
        })
        ..write('item.save', {'id': straw, 'kind': 'semen', 'name': 'স্ট্র $round'})
        ..write('stock.buy', {'item_id': straw, 'qty': 4, 'cost_p': 120000}, workDate: day(330))
        ..write('cow.serve', {
          'id': first, 'animal_id': mother, 'way': 'straw', 'sire': 'HF-$round', 'item_id': straw, 'cost_p': 30000, //
        }, workDate: day(320))
        ..write('cow.heat', {
          'animal_id': mother, 'time': '05:40', 'signs': ['stands'], //
        }, workDate: day(299))
        ..write('cow.serve', {
          'id': second, 'animal_id': mother, 'way': 'straw', 'sire': 'HF-$round', 'breed': 'দেশি', 'cost_p': 50000,
          'paid_p': 20000, 'technician_id': buyer, //
        }, workDate: day(298));
      if (round != 2) {
        store
          ..write('cow.check', {'service_id': second, 'result': 'pregnant', 'by': 'ডাক্তার'}, workDate: day(250))
          ..write('cow.calve', {
            'id': calving, 'animal_id': mother, 'ease': 'hard', 'placenta': round == 1 ? 'waiting' : 'out',
            'young': [
              {'id': young, 'sex': round == 3 ? 'm' : 'f', 'alive': true, 'weight_g': 23000 + round},
              {'id': Store.newId(), 'sex': 'm', 'alive': false},
            ], //
          }, workDate: day(round == 0 ? 60 : 2))
          ..write('calf.care', {'animal_id': young, 'colostrum_min': 55, 'navel': true}, workDate: day(1))
          ..write('milk.record', {
            'session': 'pm',
            'cows': [
              {'animal_id': mother, 'ml': 7100},
            ], //
          }, workDate: day(1))
          ..write('milk.use', {'way': 'home', 'ml': 900}, workDate: day(1))
          ..write('milk.sell', {'ml': 5000, 'price_p': 6550, 'paid_p': 10000, 'party_id': buyer}, workDate: day(1))
          ..write('cow.udder', {
            'animal_id': mother,
            'quarters': {'lf': 0, 'rf': null, 'lr': 3, 'rr': 1}, //
          });
        if (round == 0) store.write('calf.wean', {'animal_id': young});
        if (round == 3) store.write('cow.dry', {'animal_id': mother});
      } else {
        store.write('cow.lost', {'service_id': second, 'note': 'পিছলে পড়েছে'}, workDate: day(100));
      }
      store
        ..write('animal.save', {
          'id': ox, 'species': 'cow', 'sex': 'm', 'name': 'ষাঁড় $round', 'state': 'bull', 'price_p': 6000000,
          'paid_p': 5000000, 'party_id': buyer, //
        }, workDate: day(70))
        ..write('animal.target', {
          'animals': [ox], 'lot': 'ঈদ', 'target_g': 300000, 'target_on': day(-90), //
        })
        ..write('animal.weigh', {'animal_id': ox, 'girth_cm': 150 + round, 'length_cm': 130}, workDate: day(40))
        ..write('animal.weigh', {'animal_id': ox, 'weight_g': 290000}, workDate: day(3))
        ..write('animal.score', {'animal_id': ox, 'score_x100': 325})
        ..write('herd.feed', {
          'animals': [mother, ox, cow],
          'feed': [
            {'item_id': item, 'g': 7001},
          ], //
        })
        ..write('animal.group', {
          'animals': [cow], 'group': 'low', //
        })
        ..write('expense.add', {'kind': 'vet', 'amount_p': 55500, 'animal_id': cow})
        ..write('milk.test', {'source': 'own', 'fat_x100': 380 + round, 'density_x10': 290});
      if (round == 1) store.write('animal.sell', {'animal_id': ox, 'price_p': 9000000, 'weight_g': 291000});
      if (round == 2) store.write('animal.gone', {'animal_id': ox, 'way': 'stolen', 'reason': 'রাতে'});

      // Health, the store, the small books and money (phase 5).
      final drug = Store.newId(), mix = Store.newId(), shot = Store.newId(), cure = Store.newId();
      final loan = Store.newId(), partner = Store.newId(), plot = Store.newId(), apart = Store.newId();
      store
        ..write('item.save', {
          'id': drug,
          'kind': 'vaccine',
          'name': 'টিকা $round',
          'pack': 1000,
          'low_qty': 1500,
          'cold': true,
        })
        ..write('stock.buy', {
          'item_id': drug,
          'qty': 4000,
          'cost_p': 200000,
          'lot_no': 'L$round',
          'expires_on': day(-20 - 30 * round),
        })
        ..write('vaccine.save', {
          'id': shot,
          'batch_id': batch,
          'name': 'নিজের',
          'due_on': day(1),
          'source': 'ডাক্তার',
          if (round == 1) 'repeat_days': 30, //
        })
        ..write('vaccine.give', {
          'id': shot,
          'count': 900,
          'vials': 1,
          'item_id': drug,
          'cold': true,
          'given_by': 'রহিম',
        })
        ..write('treatment.save', {
          'id': cure,
          'batch_id': batch,
          'medicine': 'ওষুধ',
          'starts_on': day(1),
          'last_dose_on': day(0),
          'item_id': drug,
          'used': 200, //
        })
        ..write('treatment.use', {'treatment_id': cure, 'item_id': drug, 'used': 100})
        ..write('item.save', {'id': mix, 'kind': 'feed', 'name': 'মিশ্রণ $round'})
        ..write('feed.mix', {
          'item_id': mix, 'made_g': 9900, 'extra_p': 5000,
          'lines': [
            {'item_id': item, 'g': 10000},
          ], //
        })
        ..write('stock.count', {'item_id': mix, 'counted': 9000, 'why': 'wet'})
        ..write('loan.save', {
          'id': loan, 'party_id': buyer, 'amount_p': 3000000, if (round == 2) 'before': true,
          'dues': [
            {'on': day(-2), 'p': 1000000},
          ], //
        })
        ..write('loan.pay', {'id': loan, 'amount_p': 400000, 'interest_p': 50000})
        ..write('machine.save', {
          'id': Store.newId(),
          'name': 'ফ্যান',
          'what': 'machine',
          'price_p': 900000,
          'months': 60,
          'paid_p': 300000,
          'party_id': buyer, //
        })
        ..write('partner.save', {'id': partner, 'name': 'ভাই', 'share_x100': 1000})
        ..write('partner.move', {'id': partner, 'way': round.isEven ? 'in' : 'out', 'amount_p': 70000})
        ..write('other.sell', {
          'what': 'litter',
          'amount_p': 150000,
          'paid_p': 50000,
          'party_id': buyer,
          'batch_id': batch,
        })
        ..write('debt.pay', {'party_id': buyer, 'way': 'receive', 'amount_p': 30000, 'account': 'bkash'})
        ..write('debt.pay', {'party_id': buyer, 'way': 'give', 'amount_p': 20000})
        ..write('debt.offset', {'party_id': buyer, 'amount_p': 10000})
        ..write('plot.save', {'id': plot, 'name': 'মাঠ', 'crop': 'নেপিয়ার', 'item_id': mix, 'cut_days': 40})
        ..write('plot.cut', {'id': plot, 'g': 5000})
        ..write('isolate.save', {'id': apart, 'why': 'sick', 'animal_id': cow, 'until': day(-1)})
        ..write('record.end', {'id': apart, 'note': 'সুস্থ'})
        ..write('visitor.save', {'id': Store.newId(), 'what': 'vehicle', 'who': 'ট্রাক', 'other_farm': true})
        ..write('safety.save', {
          'id': Store.newId(), 'checks': {'footbath': true, 'rats': false}, //
        }, workDate: day(8))
        ..write('power.save', {'id': Store.newId(), 'unit_id': shed, 'minutes': 45})
        ..write('purse.count', {'account': 'nagad', 'counted_p': 100 * round});
      if (round == 3) {
        store.write('vaccine.skip', {
          'id': '${store.view!['vaccinations'].firstWhere((v) => v['state'] == 'due' && v['batch_id'] == batch)['id']}',
          'reason': 'দেরি হয়েছে',
        });
      }

      final before = _plain(store.view!);
      expect(
        await sync.run(),
        SyncResult.done,
        reason: '${store.entries(EntryStatus.refused).map((e) => (e.type, e.answer))}',
      );
      expect([for (final e in store.entries(EntryStatus.refused)) (e.type, e.answer)], isEmpty);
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
    for (final u in s['units'] as List) u['id']: [u['state'], u['name'], u['capacity'], u['rest_until']],
  },
  'items': {
    for (final i in s['items'] as List) i['id']: [i['in_store'], i['price_p'], i['expires_on'], i['low_qty']],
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
  'parties': {
    for (final p in s['parties'] as List) p['id']: [p['name'], p['we_owe_p'], p['owes_us_p']],
  },
  // The next one of a repeated vaccine gets its id from the server.
  'vaccines': [
    for (final v in s['vaccinations'] as List)
      [
        for (final k in const ['batch_id', 'name', 'due_on', 'state', 'done_on', 'count', 'vials', 'source', 'reason'])
          v[k],
      ].join('|'),
  ]..sort(),
  'books': {
    for (final MapEntry(:key, :value) in (s['books'] as Map).entries)
      key: {
        for (final r in value as List) r['id']: {...r as Map}..removeWhere((_, v) => v == null),
      },
  },
  'holds': {
    for (final h in s['holds'] as List)
      h['id']: [
        for (final k in const ['batch_id', 'animal_id', 'starts_on', 'last_dose_on', 'milk_days', 'medicine']) h[k],
      ],
  },
  'hatches': {for (final h in s['hatches'] as List) h['id']: h},
  'plans': {for (final p in s['plans'] as List) p['id']: p},
  'past': {
    for (final b in s['past'] as List)
      b['id']: {
        for (final k in const ['name', 'placed_on', 'closed_on', 'kind']) k: b[k],
        // What kinds of feed it had is added by the server.
        for (final e in (b['figures'] as Map).entries)
          if (!const {'feeds', 'costs_p', 'missing_days', 'egg_store'}.contains(e.key))
            e.key: e.value is Map || e.value is List && (e.value as List).isEmpty
                ? '${e.value}'.replaceAll('[]', '{}')
                : e.value,
      },
  },
  'animals': {
    for (final a in (s['animals'] as List).cast<Json>())
      a['id']: {
        for (final k in const [
          'state', 'state_since', 'species', 'sex', 'unit_id', 'name', 'tag', 'chip', 'breed', 'born_on', 'mother_id',
          'father', 'calved_on', 'prev_calved_on', 'lactation', 'group', 'lot', 'target_g', 'target_on', //
        ])
          k: a[k],
        'care': '${a['care']}'.replaceAll('[]', '{}'),
        // Which hour or note was left empty makes no difference.
        'events': [
          for (final e in (a['events'] as List).cast<Map>()) {...e}..removeWhere((_, v) => v == null),
        ],
        'feed_p': (a['month'] as Map)['feed_p'],
        'other_p': (a['month'] as Map)['other_p'],
      },
  },
  'services': {for (final v in s['services'] as List) v['id']: v},
  'calvings': {for (final v in s['calvings'] as List) v['id']: v},
  'gone': {
    for (final a in (s['gone'] as List).cast<Json>()) a['id']: {...a}..removeWhere((k, _) => k == 'cost_p'),
  },
  'milk_days': s['milk_days'],
  'tank': s['tank_ml'],
  'milk_tests': s['milk_tests'],
  'order': {for (final a in s['animals'] as List) a['id']: a['milk_order']},
  'batches': {
    for (final b in s['batches'] as List)
      b['id']: {
        for (final k in const ['state', 'placed_on', 'counted_from', 'crowded', 'days', 'plan', 'hatchery_id']) k: b[k],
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
          'costs_p', 'eggs', 'egg_store', 'lay_from', 'lay_hens', 'rear_p', //
        ])
          k: (b['figures'] as Map)[k],
      },
  },
};
