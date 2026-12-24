// The numbers here were worked out by hand from the examples in section 14 of docs/SPEC.md and from small round numbers.
import 'package:farm_core/farm_core.dart';
import 'package:test/test.dart';

const _today = '2027-02-01';

Json _batch({
  List<Json> days = const [],
  Json figures = const {},
  Json plan = const {},
  String kind = 'broiler',
  String placed = '2026-12-28',
}) => {
  'id': 'b1',
  'unit_id': 'u1',
  'name': 'ব্যাচ',
  'kind': kind,
  'placed_on': placed,
  'counted_from': placed,
  'state': 'running',
  'days': days, 'plan': plan,
  'figures': {
    'placed': 1000,
    'left': 1000,
    'dead': 0,
    'culled': 0,
    'sold': 0,
    'moved': 0,
    'sold_g': 0,
    'feed_g': 0,
    'avg_g': null,
    'avg_on': null,
    ...figures,
  }, //
};

Json _view({
  List<Json> batches = const [],
  List<Json> past = const [],
  List<Json> holds = const [],
  List<Json> items = const [],
  List<Json> parties = const [],
}) => {
  'today': _today,
  'farm': <String, dynamic>{'settings': null},
  'batches': batches,
  'past': past,
  'holds': holds,
  'items': items,
  'parties': parties,
};

Json _past(
  String id, {
  String kind = 'broiler',
  String placed = '2026-10-01',
  String? hatchery,
  Json feeds = const {},
  required Json f,
}) => {
  'id': id,
  'kind': kind,
  'placed_on': placed,
  'closed_on': '2026-11-05',
  'hatchery_id': hatchery,
  'figures': {'placed': 1000, 'age_days': 35, 'feeds': feeds, ...f},
};

void main() {
  setUp(() => Say.inBangla = false);
  tearDown(() => Say.inBangla = true);

  group('F025 sell today or keep', () {
    const same = {
      'birds': 1000,
      'avg_g': 1900,
      'gain_g': 60,
      'feed_g': 150,
      'feed_price_p': 7800,
      'death_100k': 0,
      'other_p': 0,
    };

    test('one more day pays while the gain is worth more than the feed', () {
      // 60 g at ৳140 is ৳8.40, 150 g of feed at ৳78 is ৳11.70: every day costs ৳3,300.
      final r = KeepOrSell.work(_view(), _batch(), {...same, 'price_p': 14000})!;
      expect([for (final x in r['rows'] as List) (x as Json)['gain_p']], List.filled(7, -330000));
      expect([r['best'], r['best_free'], r['value_p']], [0, 0, 26600000]);
      expect(KeepOrSell.words(r), contains('nothing more'));
      // At ৳200 the gain is ৳12.00, and each day leaves ৳300.
      final s = KeepOrSell.work(_view(), _batch(), {...same, 'price_p': 20000})!;
      expect([s['best'], s['best_p']], [7, 7 * 30000]);
      expect(KeepOrSell.words(s), contains('৳2,100 more'));
    });

    test('a price that falls tomorrow turns the advice around', () {
      final r = KeepOrSell.work(_view(), _batch(), {...same, 'price_p': 20000, 'step_p': -200})!;
      expect(r['best'], 0);
    });

    test('birds that die are gone on the next day too', () {
      final r = KeepOrSell.work(_view(), _batch(), {...same, 'price_p': 20000, 'death_100k': 10000})!;
      // Day 2 begins with 900 birds that weigh 1,960 g.
      final two = Calc.keepOneDay(
        birds: 900,
        avgG: 1960,
        gainG: 60,
        feedG: 150,
        feedPriceP: 7800,
        otherP: 0,
        deathPer100k: 10000,
        priceTodayP: 20000,
        priceTomorrowP: 20000,
      );
      expect(((r['rows'] as List)[1] as Json)['gain_p'], two.gainP);
    });

    test('a medicine comes before the sum: no day before it is free, and none when the period is not known', () {
      Json hold(int? days) => {
        'id': 'h',
        'batch_id': 'b1',
        'animal_id': null,
        'starts_on': '2027-01-28',
        'last_dose_on': '2027-01-30',
        'meat_days': days,
      };
      final r = KeepOrSell.work(_view(holds: [hold(4)]), _batch(), {...same, 'price_p': 14000})!;
      // Last dose 30 January and 4 days: free from 4 February, in 3 days.
      expect([r['best'], r['free_in'], r['best_free']], [0, 3, 3]);
      expect([for (final x in r['rows'] as List) (x as Json)['held']], [true, true, false, false, false, false, false]);
      expect(KeepOrSell.words(r), contains('৳9,900 less'));
      final u = KeepOrSell.work(_view(holds: [hold(null)]), _batch(), {...same, 'price_p': 20000})!;
      expect([u['best_free'], u['unknown']], [null, true]);
      final far = KeepOrSell.work(_view(holds: [hold(20)]), _batch(), {...same, 'price_p': 20000})!;
      expect([far['best_free'], KeepOrSell.words(far)], [null, contains('No sale within 7 days')]);
    });

    test('what the batch says, and what it does not say stays open', () {
      final b = _batch(
        days: [
          {'on': '2027-01-20', 'written': true, 'weight_g': 1300},
          {'on': '2027-01-27', 'written': true, 'weight_g': 1720, 'feed_g': 100000, 'feed_p': 780000, 'dead': 4},
          {'on': '2027-01-30', 'written': true, 'feed_g': 150000, 'feed_p': 1170000, 'dead': 2},
          {'on': '2027-01-31', 'written': true, 'feed_g': 153000, 'feed_p': 1193400},
        ],
        figures: {'left': 1000},
      );
      final g = KeepOrSell.guess(_view(), b);
      expect([g['gain_g'], g['avg_g'], g['weighed_on'], g['feed_price_p']], [60, 1720 + 5 * 60, '2027-01-27', 7800]);
      // 403 kg for 1,002 + 1,000 + 1,000 birds.
      expect(g['feed_g'], 134);
      // 6 deaths in 3 written days among 1,000: 0.2% a day.
      expect(g['death_100k'], 200);
      final none = KeepOrSell.guess(_view(), _batch());
      expect([none['avg_g'], none['gain_g'], none['feed_g'], none['feed_price_p']], [null, null, null, null]);
      expect(KeepOrSell.work(_view(), _batch(), {...none, 'price_p': 14000}), isNull);
    });
  });

  test('F024 deaths by sign, and what was not written is not known', () {
    final b = _batch(
      days: [
        {
          'on': '2027-01-31',
          'written': true,
          'dead': 5,
          'signs': {'heat': 3},
        },
        {'on': '2027-02-01', 'written': true, 'dead': 3},
        {'on': '2026-12-29', 'written': true, 'dead': 50},
      ],
    );
    final d = Birds.deaths(_view(batches: [b]));
    expect(d['dead'], 8);
    expect(d['signs'], [
      {'sign': 'unknown', 'n': 5, 'x10': 625},
      {'sign': 'heat', 'n': 3, 'x10': 375},
    ]);
    expect(((d['sheds'] as List).single as Json)['signs'], {'heat': 3, 'unknown': 5});
  });

  group('F027 the report card', () {
    test('stands beside the average of the earlier batches of the same kind', () {
      final view = _view(
        past: [
          _past(
            'now',
            placed: '2026-11-20',
            f: {
              'fcr_x100': 160,
              'death_x10': 60,
              'profit_p': 900000,
              'signs': {'heat': 30, 'unknown': 60},
              'cost_p': 100,
              'costs_p': {'feed': 75, 'chick': 25},
            },
          ),
          _past('a', f: {'fcr_x100': 150, 'death_x10': 40, 'profit_p': 1000000}),
          _past('b', f: {'fcr_x100': 156, 'death_x10': 30, 'profit_p': 0}),
          _past('other', kind: 'sonali', f: {'fcr_x100': 300, 'death_x10': 10, 'profit_p': 5}),
          _past('later', placed: '2026-12-20', f: {'fcr_x100': 100, 'death_x10': 1, 'profit_p': 5}),
        ],
      );
      final card = ReportCard.of(view, (view['past'] as List).first as Json);
      expect(card['earlier'], 2);
      final lines = {for (final l in card['lines'] as List) (l as Json)['key']: (l['value'], l['before'], l['better'])};
      expect(lines['fcr_x100'], (160, 153, false));
      expect(lines['death_x10'], (60, 35, false));
      expect(lines['profit_each_p'], (900, 500, true));
      expect(lines['age_days'], (35, 35, null));
      expect((card['costs'] as List).first, {'kind': 'feed', 'p': 75, 'x10': 750});
      expect((card['next'] as List).first, contains('panting in the heat (30)'));
    });

    test('the first batch has nothing to be better or worse than', () {
      final view = _view(
        past: [
          _past('a', f: {'fcr_x100': 150, 'death_x10': 40}),
        ],
      );
      final card = ReportCard.of(view, (view['past'] as List).first as Json);
      expect([for (final l in card['lines'] as List) (l as Json)['better']], everyElement(isNull));
      expect(card['next'], isEmpty);
    });
  });

  test('F030 fewer than three batches say nothing', () {
    List<Json> of(String h, int n, int profit) => [
      for (var i = 0; i < n; i++)
        _past('$h$i', hatchery: h, feeds: {'f$h': 100}, f: {'fcr_x100': 150, 'death_x10': 40, 'profit_p': profit}),
    ];
    final names = [
      {'id': 'x', 'name': 'এক'},
      {'id': 'y', 'name': 'দুই'},
    ];
    final few = Compare.by(
      _view(past: [...of('x', 3, 1000), ...of('y', 2, 9000)], parties: names),
      'hatchery',
      'broiler',
    );
    expect(
      [
        few['enough'],
        [for (final r in few['rows'] as List) (r as Json)['name']],
      ],
      [
        false,
        ['এক', 'দুই'],
      ],
    );
    final full = Compare.by(
      _view(past: [...of('x', 3, 1000), ...of('y', 3, 9000)], parties: names),
      'hatchery',
      'broiler',
    );
    expect(
      [
        full['enough'],
        ((full['rows'] as List).first as Json)['name'],
        ((full['rows'] as List).first as Json)['profit_each_p'],
      ],
      [true, 'দুই', 9],
    );
    final feed = Compare.by(
      _view(
        past: of('x', 1, 0),
        items: [
          {'id': 'fx', 'name': 'স্টার্টার', 'maker': 'কোম্পানি'},
        ],
      ),
      'feed',
      'broiler',
    );
    expect(((feed['rows'] as List).single as Json)['name'], 'কোম্পানি');
  });

  group('F029 planning', () {
    test('from the own batches', () {
      final view = _view(
        past: [
          _past('a', f: {'cost_p': 25000000}),
          _past('b', f: {'age_days': 33, 'cost_p': 27000000}),
        ],
      );
      final p = BatchPlans.suggest(view, kind: 'broiler', sellOn: '2027-03-20', birds: 2000);
      expect(
        [p['days'], p['place_on'], p['each_p'], p['cost_p'], p['late']],
        [34, '2027-02-14', 26000, 52000000, false],
      );
    });
    test('without an own batch nothing is guessed', () {
      final p = BatchPlans.suggest(_view(), kind: 'broiler', sellOn: '2027-03-20', birds: 2000);
      expect([p['days'], p['place_on'], p['cost_p']], [null, null, null]);
    });
    test('the feasts to come, in order', () {
      final f = BatchPlans.feasts('2026-01-10');
      expect(
        [for (final x in f.take(3)) (x['what'], x['on'])],
        [('ramadan', '2026-02-18'), ('fitr', '2026-03-20'), ('adha', '2026-05-27')],
      );
    });
  });

  group('eggs', () {
    final hens = _batch(
      kind: 'layer',
      placed: '2026-08-01',
      plan: {
        'lay_months': 14,
        'end_p': 20000000,
        'light': [
          {'day': 126, 'min': 720},
          {'day': 190, 'min': 840},
        ],
      },
      days: [
        {
          'on': '2027-01-20',
          'eggs': 800,
          'grades': {'good': 780, 'cracked': 20},
          'feed_p': 400000,
          'other_p': 10000,
          'dead': 1,
        },
        {
          'on': '2027-01-30',
          'eggs': 860,
          'grades': {'good': 850, 'cracked': 10},
          'feed_p': 410000,
          'dead': 10,
        },
        {
          'on': '2027-02-01',
          'eggs': 890,
          'grades': {'good': 890},
          'feed_p': 420000,
        },
      ],
      figures: {
        'left': 989,
        'lay_from': '2027-01-20',
        'lay_hens': 1000,
        'rear_p': 60000000,
        'cost_p': 1,
        'egg_store': {'good': 1000, 'cracked': 5},
      },
    );

    test('F032 the rate by the hens alive and by the hens at the start', () {
      expect(Eggs.rates(hens, _today).last, {'on': '2027-02-01', 'eggs': 890, 'alive_x10': 900, 'start_x10': 890});
      expect(Eggs.rates(hens, _today)[1]['alive_x10'], 870); // 860 of 989
    });
    test('F033 and F034 one egg', () {
      final c = Eggs.cost(hens, _today)!;
      // From 20 January: 13 days, 2,550 eggs. (600,000 − 200,000) ৳ over 14 months of 365/12 days.
      expect([c['days'], c['eggs'], c['feed_p'], c['other_p']], [13, 2550, 1230000, 10000]);
      expect(c['rear_p'], 1221135); // 40,000,000 × 13 × 12 ÷ (14 × 365)
      expect(c['each_p'], 965); // 2,461,135 ÷ 2,550
      final open = Eggs.cost({...hens, 'plan': <String, dynamic>{}}, _today)!;
      expect([open['rear_p'], open['each_p']], [null, 486]);
    });
    test('F037 the oldest eggs are sold first, so the newest are left', () {
      expect(Eggs.lots(hens), [
        {'grade': 'good', 'on': '2027-01-30', 'n': 110},
        {'grade': 'cracked', 'on': '2027-01-30', 'n': 5},
        {'grade': 'good', 'on': '2027-02-01', 'n': 890},
      ]);
    });
    test('F035 the light of today and the next step', () {
      expect(Eggs.light(hens, _today), {'now_min': 720, 'next_min': 840, 'next_on': '2027-02-07'});
    });
    test('F036 the day on which the eggs no longer pay the feed', () {
      final days = [
        for (var i = 0; i <= 34; i++) {'on': Calc.addDays(_today, -i), 'eggs': i < 7 ? 872 : 900, 'feed_p': 700000},
      ];
      final c = Eggs.cull({...hens, 'days': days.reversed.toList()}, _today, 1000)!;
      // 700 eggs of ৳10 pay ৳7,000 of feed. From 900 to 872 in 28 days is one egg a day.
      expect([c['need_x100'], c['eggs_x100'], c['days']], [70000, 87200, 172]);
      expect(Eggs.cull({...hens, 'days': days.take(7).toList()}, _today, 1000)!['days'], isNull);
      expect(Eggs.cull({...hens, 'days': days.take(7).toList()}, _today, 700)!['days'], 0);
      expect(Eggs.cull(hens, _today, 1000), isNull, reason: 'two days are not enough');
    });
  });

  test('F038 the rates of a hatch', () {
    final h = Hatching.of({
      'set_on': '2027-01-04',
      'days': 28,
      'check_day': 7,
      'eggs': 1000,
      'clear': 100,
      'dead': 10,
      'hatched': 850,
    });
    expect(
      [h['check_on'], h['out_on'], h['fertile_x10'], h['of_all_x10'], h['of_fertile_x10'], h['left']],
      ['2027-01-11', '2027-02-01', 900, 850, 944, 890],
    );
  });

  test('F022 how the numbers come about uses the same numbers', () {
    final b = _batch(
      days: [
        {'on': '2026-12-28', 'weight_g': 42},
        {'on': '2027-02-01', 'weight_g': 1900},
      ],
      figures: {
        'left': 955,
        'dead': 45,
        'avg_g': 1900,
        'avg_on': '2027-02-01',
        'basis_on': '2027-02-01',
        'feed_g': 2750000,
        'live_g': 1814500,
        'age_days': 35,
        'fcr_x100': 152,
        'epef': 342,
        'cost_p': 30850000,
        'income_p': 0,
      },
    );
    expect((How.of(b, 'fcr_x100')['lines'] as List).map((l) => (l as Json)['value']), ['2,750 kg', '1,814.5 kg']);
    expect((How.of(b, 'epef')['lines'] as List).map((l) => (l as Json)['value']), ['1.81 kg', '35 days', '1.52 kg']);
    expect(How.gainX10(b), 531); // 1,858 g in 35 days
    for (final k in How.keys) {
      expect(How.of(b, k)['rule'], isNotEmpty);
    }
  });
}
