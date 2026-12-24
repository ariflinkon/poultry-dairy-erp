// The numbers here were worked out by hand.
import 'package:farm_core/farm_core.dart';
import 'package:test/test.dart';

const _today = '2027-02-01';

Json _batch(Json figures, {List<Json> days = const [], String id = 'b1', String kind = 'broiler'}) => {
  'id': id,
  'unit_id': 'u1',
  'name': 'Batch $id',
  'kind': kind,
  'placed_on': '2027-01-04',
  'counted_from': '2027-01-04', //
  'state': 'running', 'days': days, 'plan': <String, dynamic>{},
  'figures': {
    'placed': 1000,
    'left': 1000,
    'age_days': 28,
    'income_p': 0,
    'lay_from': null,
    'rear_p': null,
    'cost_p': 0,
    ...figures, //
  },
};

Json _farm(Json more) => {
  'today': _today,
  'farm': <String, dynamic>{'settings': null},
  ...more,
};

Json _cow(String id, {Json month = const {}, String state = 'milking', String? calved}) => {
  'id': id, 'name': id, 'species': 'cow', 'sex': 'f', 'state': state, 'calved_on': calved, 'events': <Json>[], //
  'month': {'ml': 0, 'days': 30, 'feed_p': 0, 'other_p': 0, ...month},
};

void main() {
  setUp(() => Say.inBangla = false);
  tearDown(() => Say.inBangla = true);

  group('F126 where money went away', () {
    test('the dead of a week by what each had cost, and a hen by what rearing her cost', () {
      final days = [
        {'on': '2027-01-25', 'dead': 90}, // eight days ago, no longer counted
        {'on': '2027-01-26', 'dead': 6},
        {'on': '2027-02-01', 'dead': 3, 'culled': 1},
      ];
      final w = Watch.of(
        _farm({
          'batches': [
            _batch({'cost_p': 12000000}, days: days),
            _batch(
              {'cost_p': 99000000, 'rear_p': 50000000, 'lay_from': '2026-10-01'},
              days: days,
              id: 'b2',
              kind: 'layer',
            ),
          ],
        }),
      );
      // 10 birds of 120 taka, 10 hens of 500 taka.
      expect([for (final l in w['lines'] as List) (l['id'], l['loss_p'])], [('b2', 500000), ('b1', 120000)]);
      expect(w['loss_p'], 620000);
    });

    test('milk only when as many milkings were written, and only of cows milked in both weeks', () {
      Json m(int back, Json cows) => {'on': Calc.addDays(_today, -back), 'session': 'am', 'cows': cows};
      Json farm(List<Json> milk) =>
          _farm({'milk_price_p': 6000, 'milk': milk, 'milk_days': <Json>[], 'animals': <Json>[]});
      final full = [
        for (var i = 1; i <= 7; i++) m(i, {'a': 8000, 'new': 5000}),
        for (var i = 8; i <= 14; i++) m(i, {'a': 10000, 'dry': 9000}),
      ];
      final lines = Watch.of(farm(full))['lines'] as List;
      expect([for (final l in lines) (l['key'], l['loss_p'])], [('milk', 84000)]); // 14 litres at 60 taka
      expect(Watch.of(farm(full.skip(1).toList()))['lines'], isEmpty);
    });

    test('what cannot be used before it expires, and what waits with a buyer comes last without a loss', () {
      final w = Watch.of(
        _farm({
          'items': [
            {
              'id': 'i',
              'name': 'Starter',
              'kind': 'feed',
              'in_store': 500000,
              'use_per_day': 10000,
              'price_p': 7000,
              'expires_on': '2027-02-11',
            },
            {
              'id': 'j',
              'name': 'Used in time',
              'kind': 'feed',
              'in_store': 90000,
              'use_per_day': 10000,
              'price_p': 7000,
              'expires_on': '2027-02-11',
            },
          ],
          'parties': [
            {
              'id': 'p', 'name': 'Karim', 'owes_us_p': 900000, //
              'age': {
                'leftP': 900000,
                'to30': 500000,
                'to60': 400000,
                'to90': 0,
                'over90': 0,
                'oldestOn': '2026-12-20',
              },
            },
          ],
        }),
      );
      // 400 kg stay at 70 taka; of the debt only what is older than 30 days.
      expect(
        [for (final l in w['lines'] as List) (l['id'], l['loss_p'], l['stuck_p'])],
        [('i', 2800000, null), ('p', 0, 400000)],
      );
      expect(w['loss_p'], 2800000);
    });

    test('cows that do not pay their feed count with the seven days, and never more than five lines', () {
      final w = Watch.of(
        _farm({
          'milk_price_p': 6000, 'milk_days': <Json>[],
          'animals': [
            _cow('bad', month: {'ml': 60000, 'feed_p': 900000, 'other_p': 60000}),
          ], //
          'batches': [
            for (var i = 0; i < 7; i++)
              _batch(
                {'cost_p': 10000000},
                days: [
                  {'on': _today, 'dead': i + 1},
                ],
                id: 'b$i',
              ),
          ],
        }),
      );
      final lines = (w['lines'] as List).cast<Json>();
      // 600 taka less than 3,600 less: 600,000 paisa lost in 30 days, 140,000 in seven.
      expect(lines.first['id'], 'bad');
      expect(lines.first['loss_p'], 140000);
      expect(lines.length, 5);
    });

    test('nothing is said when nothing is known', () => expect(Watch.of(_farm({}))['lines'], isEmpty));
  });

  group('F127 what if', () {
    test('a batch for meat goes on to the usual age', () {
      final s = _farm({
        'batches': [
          _batch(
            {'cost_p': 15000000},
            days: [
              {'on': '2027-01-29', 'weight_g': 1000, 'feed_g': 100000, 'feed_p': 700000, 'written': true},
              {'on': '2027-01-30', 'feed_g': 100000, 'feed_p': 700000, 'written': true},
              {'on': '2027-01-31', 'weight_g': 1120, 'feed_g': 100000, 'feed_p': 700000, 'written': true},
            ],
          ),
        ],
        'past': [
          {
            'id': 'p',
            'kind': 'broiler',
            'figures': {'age_days': 33},
          },
        ],
      });
      final d = WhatIf.subjects(s).single;
      // Five days more: today 1,180 g, and 60 g a day; 100 g of feed a day each at 70 taka.
      expect([d['days'], d['qty'], d['feed_g'], d['feed_price_p']], [5, 1480000, 500000, 7000]);
      expect(WhatIf.work(d, feedUpP: 0, priceDownP: 0, bagG: 50000), isNull);
      final r = WhatIf.work({...d, 'price_p': 15000}, feedUpP: 10000, priceDownP: 1000, bagG: 50000)!;
      // 222,000 of sales, less 150,000 and 35,000: 37,000 taka. Dearer feed takes 1,000 and the price 14,800.
      expect([r['base_p'], r['change_p'], r['profit_p']], [3700000, -1580000, 2120000]);
      // 36,000 taka over 1,480 kg are 24.32 taka.
      expect(r['floor_p'], 15000 - 2432);
    });

    test('milk asks for the kilograms of feed, and a flock without weights says nothing', () {
      final s = _farm({
        'milk_price_p': 6000,
        'animals': [
          _cow('a', month: {'ml': 300000, 'feed_p': 900000, 'other_p': 100000}),
        ],
        'batches': [
          _batch({'cost_p': 100}),
        ],
      });
      final [meat, milk] = WhatIf.subjects(s);
      expect(meat['qty'], isNull);
      expect(milk['feed_g'], isNull);
      final r = WhatIf.work({...milk, 'feed_g': 200000}, feedUpP: 5000, priceDownP: 0, bagG: 50000)!;
      expect([r['base_p'], r['profit_p']], [800000, 780000]);
    });
  });

  test('F128 the season is that of the day on which the chicks came', () {
    expect(
      [
        for (final d in ['2026-02-28', '2026-03-01', '2026-06-01', '2026-10-31', '2026-11-01']) Seasons.of(d),
      ],
      [
        'winter', 'summer', 'rains', 'rains', 'winter', //
      ],
    );
    Json p(String placed, int fcr, {String unit = 'u1'}) => {
      'kind': 'broiler', 'placed_on': placed, 'unit_id': unit, //
      'figures': {'placed': 100, 'fcr_x100': fcr, 'death_x10': 30, 'profit_p': 100000, 'epef': 250},
    };
    final s = _farm({
      'units': [
        {'id': 'u1', 'name': 'Shed 1'},
      ],
      'past': [p('2026-11-05', 160), p('2026-12-05', 170), p('2027-01-02', 150), p('2026-06-05', 190, unit: 'gone')],
    });
    final r = (Compare.by(s, 'season', 'broiler')['rows'] as List).cast<Json>();
    expect(
      [for (final x in r) (x['name'], x['batches'], x['fcr_x100'], x['enough'])],
      [
        ('Winter', 3, 160, true), ('Rains', 1, 190, false), //
      ],
    );
    expect((Compare.by(s, 'shed', 'broiler')['rows'] as List).first['name'], 'Shed 1');
  });

  test('F132 the year ahead, and the houses one year ago', () {
    final s = _farm({
      'plans': [
        {'place_on': '2027-02-10', 'birds': 500, 'title': null},
      ],
      'vaccinations': [
        {'state': 'due', 'due_on': '2027-02-05', 'name': 'ND'},
        {'state': 'done', 'due_on': '2027-02-06', 'name': 'IBD'},
      ],
      'past': [
        {'id': 'in', 'placed_on': '2026-01-15', 'closed_on': '2026-02-18'},
        {'id': 'before', 'placed_on': '2025-12-01', 'closed_on': '2026-01-05'},
      ],
    });
    final a = Seasons.ahead(s, days: 60);
    expect(
      [for (final x in a) (x['on'], x['what'])],
      containsAllInOrder([
        ('2027-02-05', 'vaccine'), ('2027-02-10', 'plan'), ('2027-03-01', 'season'), //
      ]),
    );
    expect(a.any((x) => x['what'] == 'feast'), isTrue);
    expect([for (final p in Seasons.yearAgo(s)) p['id']], ['in']);
  });

  test('F135 who left what undone: the sheds of a worker, and what was given to somebody', () {
    final s = _farm({
      'me': {
        'id': 1,
        'can': ['daily', 'accept'],
      },
      'units': [
        {'id': 'u1', 'name': 'Shed 1', 'state': 'empty'}, {'id': 'u2', 'name': 'Shed 2', 'state': 'empty'}, //
      ],
      'people': [
        {'id': 1, 'name': 'Owner', 'role': 'owner', 'unit_ids': null},
        {
          'id': 2,
          'name': 'Rahim',
          'role': 'worker',
          'unit_ids': ['u1'],
        },
        {
          'id': 3,
          'name': 'Karim',
          'role': 'worker',
          'unit_ids': ['u2'],
        },
        {'id': 4, 'name': 'Salam', 'role': 'manager', 'unit_ids': null},
      ],
      'tasks': [
        {'id': 'a', 'title': 'Net', 'unit_id': 'u1', 'due_on': '2027-01-30', 'for_id': null},
        {'id': 'b', 'title': 'Lamp', 'unit_id': 'u1', 'due_on': '2027-02-01', 'for_id': null},
        // Given to one person, though it is in the shed of another.
        {'id': 'c', 'title': 'Pump', 'unit_id': 'u1', 'due_on': '2027-02-01', 'for_id': 4},
      ],
    });
    expect(
      [for (final d in Duty.of(s)) (d.name, d.open, d.late, d.under)],
      [('Rahim', 2, 1, 'Not done: Net'), ('Salam', 1, 0, 'Pump'), ('Karim', 0, 0, 'Shed 2')],
    );
  });
}
