import 'package:farm_core/pure.dart';
import 'package:test/test.dart';

Json cow(String id, [Json more = const {}]) => {
  'id': id, 'species': 'cow', 'sex': 'f', 'name': id, 'state': 'milking', 'events': <dynamic>[], 'care': {}, ...more, //
};

Json farm({
  List<Json> animals = const [],
  List<Json> services = const [],
  Json settings = const {},
  Json more = const {},
}) => {
  'today': '2027-02-01',
  'farm': {'settings': settings},
  'animals': animals,
  'services': services,
  ...more,
};

Json served(String cow, String on, String state, {String? ended, String? sire, String? by}) => {
  'id': '$cow$on', 'animal_id': cow, 'served_on': on, 'state': state, 'sire': sire, 'technician_id': by, //
  'ended_on': ended ?? (state == 'returned' || state == 'calved' ? on : null),
};

void main() {
  test('F050 T06 the turn of a cow from her service on', () {
    final a = cow('c', {'calved_on': '2026-10-20'});
    final t = Herd.turn(farm(animals: [a], services: [served('c', '2027-01-10', 'waiting')]), a);
    expect(
      [t['return_on'], t['dry_on'], t['calving_on'], t['served_day'], t['since'], t['lost']],
      ['2027-01-31', '2027-08-21', '2027-10-20', 82, 104, 0],
    );
    expect(Herd.standing(farm(animals: [a], services: [served('c', '2027-01-10', 'waiting')]), a), 'served');
  });

  test('F051 the next heat follows from the last one that was seen', () {
    final a = cow('c', {
      'calved_on': '2026-11-01',
      'events': [
        {'on': '2027-01-20', 'kind': 'heat'},
      ],
    });
    expect(Herd.turn(farm(animals: [a]), a)['heat_on'], '2027-02-10');
  });

  test('F059 a goat has no days until somebody wrote them', () {
    final a = cow('g', {'species': 'goat', 'calved_on': '2026-10-20'});
    final t = Herd.turn(farm(animals: [a], services: [served('g', '2027-01-10', 'waiting')]), a);
    expect([t['calving_on'], t['return_on'], t['lost']], [null, null, null]);
    final set = {
      'species': {
        'goat': {'gestation_days': 150},
      },
    };
    expect(
      Herd.turn(farm(animals: [a], services: [served('g', '2027-01-10', 'waiting')], settings: set), a)['calving_on'],
      '2027-06-09',
    );
  });

  test('F056 empty days beyond one calf a year, and what they cost', () {
    final cows = [
      cow('a', {
        'calved_on': '2026-10-01',
        'month': {'ml': 1, 'days': 30, 'feed_p': 900000, 'other_p': 0},
      }),
      cow('b', {'calved_on': '2026-10-01'}),
      cow('c', {'calved_on': '2027-01-01'}),
    ];
    final s = farm(animals: cows, services: [served('b', '2027-01-25', 'pregnant')]);
    // 123 days open, 82 are the goal; 300 taka of feed a day.
    expect(Herd.late(s), [
      {'id': 'a', 'name': 'a', 'open': 123, 'lost': 41, 'loss_p': 41 * 30000},
    ]);
    expect(Herd.late(farm(animals: cows, settings: {'open_day_p': 50000}))[0]['loss_p'], 41 * 50000);
  });

  test('F056 a cow that came back three times since her calving', () {
    final s = farm(
      animals: [
        cow('a', {'calved_on': '2026-09-01'}),
        cow('b', {'calved_on': '2026-12-20'}),
      ],
      services: [
        for (final id in ['a', 'b'])
          for (final on in ['2026-10-20', '2026-11-11', '2026-12-02']) served(id, on, 'returned'),
      ],
    );
    expect(Herd.repeats(s).map((x) => (x['id'], x['times'])), [('a', 3)]);
  });

  test('F057 a rate from few services says that they are few', () {
    final s = farm(
      services: [
        served('a', '2026-01-01', 'returned', sire: 'BLRI-12'),
        served('a', '2026-02-01', 'calved', sire: 'blri ১২'),
        served('b', '2026-02-01', 'pregnant', sire: 'BLRI 12'),
        served('c', '2026-02-01', 'waiting', sire: 'BLRI 12'),
      ],
    );
    expect(Herd.results(s, 'sire'), [
      {'name': 'BLRI-12', 'served': 4, 'took': 2, 'not': 1, 'x10': 667, 'few': true},
    ]);
    expect(Herd.results(s, 'technician'), isEmpty);
  });

  test('F052 close relatives', () {
    final mother = cow('m', {'father': 'রাজা'}), her = cow('her', {'mother_id': 'm', 'father': 'HF-7'});
    final bull = cow('bull', {'sex': 'm', 'name': 'বাহাদুর', 'mother_id': 'm'});
    final son = cow('son', {'sex': 'm', 'mother_id': 'her'});
    final far = cow('far', {'sex': 'm', 'father': 'অন্য'});
    final s = farm(animals: [mother, her, bull, son, far]);
    expect(Herd.kin(s, her, sire: 'hf 7'), 'father');
    expect(Herd.kin(s, her, sire: 'রাজা'), 'grandfather');
    expect(Herd.kin(s, her, sireId: 'bull'), 'brother');
    expect(Herd.kin(s, her, sireId: 'son'), 'son');
    expect(Herd.kin(s, her, sireId: 'far'), null);
    expect(Herd.kin(s, cow('x'), sire: ''), null, reason: 'nothing known is no relation');
  });

  test('F047 the group follows from the animal until somebody chooses one', () {
    final milk = [
      for (final on in ['2027-01-30', '2027-01-31'])
        {
          'on': on,
          'session': 'am',
          'cows': {'a': 9000, 'b': 3000},
        },
    ];
    final cows = [
      cow('a'),
      cow('b'),
      cow('c', {'state': 'heifer'}),
      cow('d', {'state': 'dry', 'group': 'high'}),
      cow('e', {'state': 'bull', 'sex': 'm'}),
    ];
    String of(Json s) => [for (final a in cows) Herd.group(s, a)].join(' ');
    expect(of(farm(animals: cows, more: {'milk': milk})), 'milk milk heifer high fattening');
    expect(
      of(farm(animals: cows, more: {'milk': milk}, settings: {'high_ml': 8000})),
      'high low heifer high fattening',
    );
  });

  test('F060 F062 growth, its cost and what is needed until the day', () {
    final ox = cow('o', {
      'sex': 'm', 'target_g': 300000, 'target_on': '2027-05-12', 'gain_p': 660000, //
      'events': [
        {'on': '2026-12-01', 'kind': 'weight', 'g': 200000, 'guess': false},
        {'on': '2027-01-01', 'kind': 'weight', 'g': 231000, 'guess': false},
        {'on': '2027-02-01', 'kind': 'weight', 'g': 233000, 'guess': true},
      ],
    });
    final g = Herd.growth(farm(animals: [ox]), ox);
    expect(
      [g['gain_g'], g['gain_all_g'], g['stalled'], g['kg_cost_p'], g['days_left'], g['need_g'], g['guess']],
      [65, 532, true, 20000, 100, 670, true],
    );
    expect(Herd.growth(farm(), cow('n')), {'last_g': null});
  });

  test('T13 F042 three litres are not accounted for, and it says so', () {
    final s = farm(
      more: {
        'milk_days': [
          {'on': '2027-02-01', 'milked': 120000, 'sold': 100000, 'calf': 12000, 'home': 5000, 'wasted': 0, 'held': 0},
        ],
      },
    );
    expect(Herd.where(s)['unexplained'], 3000);
  });

  test('F044 a cow that does not pay for her feed stands first', () {
    Json with30(int ml, int feed) => {
      'month': {'ml': ml, 'days': 30, 'feed_p': feed, 'other_p': 10000},
    };
    final s = farm(
      animals: [cow('good', with30(300000, 900000)), cow('bad', with30(60000, 900000))],
      more: {'milk_price_p': 6000},
    );
    expect(Herd.profits(s).map((p) => (p['id'], p['profit_p'])), [('bad', -550000), ('good', 890000)]);
  });

  test('F064 steroids and hormones are stopped at, other medicine is not', () {
    for (final bad in ['Dexamethasone inj', 'ডেক্সামেথাসন', 'গরু মোটাতাজা ট্যাবলেট', 'Growth Promoter']) {
      expect(Herd.banned(bad), isNotNull, reason: bad);
    }
    for (final fine in ['Albendazole', 'অক্সিটেট্রাসাইক্লিন', 'ক্যালসিয়াম', 'হজমের গুঁড়া']) {
      expect(Herd.banned(fine), isNull, reason: fine);
    }
  });

  test('F040 a tag is found by its QR, its chip and as it is written', () {
    final s = farm(
      animals: [
        cow('id-1', {'tag': 'A-012', 'chip': '982 000123456789'}),
      ],
    );
    for (final text in ['animal:id-1', '982000123456789', 'a ০১২']) {
      expect(Herd.byTag(s, text)?['id'], 'id-1', reason: text);
    }
    expect(Herd.byTag(s, 'A-01'), isNull);
    expect(Herd.byTag(s, ' '), isNull);
  });

  test('F039 the whole life, the newest first', () {
    final a = cow('c', {
      'born_on': '2024-01-01',
      'events': [
        {'on': '2026-10-20', 'kind': 'calve', 'ease': 'easy', 'alive': 1},
        {'on': '2027-01-20', 'kind': 'udder', 'lf': 0, 'rf': 3, 'lr': 0, 'rr': 0},
      ],
    });
    final life = Herd.life(farm(animals: [a], services: [served('c', '2026-01-10', 'calved')]), a);
    expect(life.map((e) => e['title']), ['ওলান পরীক্ষা', 'প্রসব', 'বীজ দেওয়া', 'জন্ম']);
    expect(life[0]['under'], 'সামনে ডান ++');
  });
}
