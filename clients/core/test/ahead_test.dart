import 'package:farm_core/pure.dart';
import 'package:test/test.dart';

const _today = '2027-02-01';

Json _farm() => {
  'today': _today,
  'purses': {'cash': 1000000, 'bank': 500000},
  'items': [
    // 100 kg last two days; for 10 days 400 kg are missing, that is 8 bags at 60 taka a kilogram.
    {
      'id': 'f',
      'kind': 'feed',
      'name': 'গ্রোয়ার',
      'in_store': 100000,
      'use_per_day': 50000,
      'pack': 50000,
      'price_p': 6000,
    },
    {'id': 'v', 'kind': 'vaccine', 'name': 'টিকা', 'in_store': 0},
  ],
  'parties': [
    {'id': 'p', 'name': 'ব্যাংক', 'we_owe_p': 700000},
    {'id': 'q', 'name': 'জামাল', 'owes_us_p': 90000},
  ],
  'plans': <Json>[],
  'books': {
    'loan': [
      {
        'id': 'l',
        'kind': 'loan',
        'party_id': 'p',
        'open': true,
        'paid_p': 300000,
        'interest_p': 0,
        'on': '2026-12-01', //
        'dues': [
          {'on': '2027-02-05', 'p': 400000},
          {'on': '2027-01-05', 'p': 200000},
          {'on': '2027-03-05', 'p': 400000},
        ],
      },
    ],
  },
};

void main() {
  test('F097 F117 money ahead: feed that runs out, instalments that are left, and the day it runs short', () {
    final a = Ahead.of(_farm(), 10);
    expect(a['cash_p'], 1500000);
    expect((a['needs'] as List).single, {
      'item_id': 'f',
      'name': 'গ্রোয়ার',
      'buy': 400000,
      'packs': 8,
      'cost_p': 2400000,
      'on': '2027-02-03',
    });
    // The first instalment is paid, 1,000 of the second too; March is not in these ten days.
    expect(
      [for (final m in a['moves'] as List) (m['on'], m['p'])],
      [('2027-02-03', -2400000), ('2027-02-05', -300000)],
    );
    expect((a['end_p'], a['short_on']), (-1200000, '2027-02-03'));
    expect((a['we_owe_p'], a['owes_us_p']), (700000, 90000));
  });

  test('what is overdue is due today, and nothing written means no movement', () {
    expect(
      (Ahead.of(
                _farm()
                  ..['books'] = {
                    'loan': [
                      {
                        'id': 'l',
                        'party_id': 'p',
                        'open': true,
                        'paid_p': 0,
                        'interest_p': 0,
                        'dues': [
                          {'on': '2027-01-05', 'p': 200000},
                        ],
                      },
                    ],
                  },
                10,
              )['moves']
              as List)
          .first['on'],
      _today,
    );
    final empty = Ahead.of({
      'today': _today,
      'purses': <String, dynamic>{},
      'items': <Json>[],
      'parties': <Json>[],
      'plans': <Json>[],
      'books': <String, dynamic>{},
    }, 30);
    expect((empty['cash_p'], empty['end_p'], empty['short_on']), (0, 0, null));
    expect(empty['moves'], isEmpty);
  });

  test('F067 a ration by weight, milk and pregnancy; without a weight nothing is worked out', () {
    final s = <String, dynamic>{
      'today': _today, 'services': <Json>[], //
      'milk': [
        {
          'on': '2027-01-31',
          'session': 'am',
          'cows': {'a': 6000},
        },
        {
          'on': '2027-01-31',
          'session': 'pm',
          'cows': {'a': 4000},
        },
      ],
      'animals': [
        {
          'id': 'a',
          'name': 'লালি',
          'sex': 'f',
          'state': 'milking',
          'events': [
            {'kind': 'weight', 'on': '2027-01-20', 'g': 400000},
          ],
        },
        {'id': 'b', 'name': 'কাজলী', 'sex': 'f', 'state': 'milking'},
        {'id': 'c', 'name': 'টুনি', 'sex': 'f', 'state': 'calf'},
      ],
    };
    final rows = Portions.of(s, {
      'for': 'milking', 'morning': 60, //
      'lines': [
        {'name': 'ঘাস', 'per_100kg_g': 5000},
        {'name': 'দানাদার', 'per_litre_g': 400, 'fixed_g': 1000},
      ],
    });
    expect([for (final r in rows) r['animal_id']], ['a', 'b']);
    expect(rows.first['weight_g'], 400000);
    expect(rows.first['milk_ml'], 10000);
    expect([for (final l in rows.first['lines'] as List) l['g']], [20000, 5000]);
    expect((rows.first['g'], rows.first['morning_g']), (25000, 15000));
    expect(rows.last['g'], isNull);
  });

  test('F095 the lines of the dealer against ours, only over the days of the dealer', () {
    final r = DealerBook.compare(
      {
        'lines': [
          {'on': '2027-01-10', 'p': 500000},
          {'on': '2027-01-20', 'p': -200000},
          {'on': '2027-01-25', 'p': 80000},
        ],
      },
      [
        {'on': '2026-11-01', 'account': 'payable', 'p': -999999},
        {'on': '2027-01-12', 'account': 'payable', 'p': -500000},
        {'on': '2027-01-20', 'account': 'payable', 'p': 200000},
        {'on': '2027-01-24', 'account': 'payable', 'p': -70000},
        {'on': '2027-01-24', 'account': 'receivable', 'p': 80000},
      ],
    );
    expect(r.same, 2);
    expect(r.onlyTheirs, [(on: '2027-01-25', p: 80000)]);
    expect(r.onlyOurs, [(on: '2027-01-24', p: 70000)]);
    expect(r.differenceP, 10000);
  });

  test('F064 F096 what a form says before it is saved', () {
    Say.inBangla = false;
    addTearDown(() => Say.inBangla = true);
    expect(Forms.notes(const {}, 'treatment.save', {'medicine': 'Dexamethasone'}).single.stop, isTrue);
    expect(Forms.notes(const {}, 'treatment.save', {'medicine': 'Vitamin'}), isEmpty);
    expect(
      Forms.notes(const {}, 'stock.buy', {'cost_p': 5400000, 'cash_p': 5000000, 'credit_days': 60}).single.words,
      contains('49%'),
    );
    expect(Forms.notes(const {}, 'stock.buy', {'cost_p': 5400000}), isEmpty);
  });

  test('F001 forms ask only about what the farm keeps', () {
    Json farm(List<String> kinds) => {
      'today': _today, 'me': {'can': <String>[]}, 'farm': {'kinds': kinds}, //
    };
    List<String> keys(List<String> kinds) => [for (final a in Forms.of(farm(kinds), 'treatment.save').asks) a.key];
    expect(keys(['broiler']), allOf(contains('egg_days'), isNot(contains('milk_days'))));
    expect(keys(['dairy']), allOf(contains('milk_days'), isNot(contains('egg_days'))));
    expect(keys(['broiler', 'dairy']), allOf(contains('milk_days'), contains('egg_days')));
    expect(Forms.of(farm(['dairy']), 'air.save').title, isNot(contains('শেড')));
  });
}
