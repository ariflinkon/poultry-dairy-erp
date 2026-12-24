import 'package:farm_core/pure.dart';
import 'package:test/test.dart';

final _view = <String, dynamic>{
  'today': '2026-12-24',
  'farm': {
    'name': 'খামার', 'kinds': ['broiler', 'dairy'], 'settings': <String, dynamic>{}, //
  },
  'me': {
    'id': 1, 'role': 'owner',
    'can': [
      'daily',
      'accept',
      'people',
      'look',
      'treat',
      'vaccine.plan',
      'sell',
      'expense',
      'buy',
      'see.money',
      'see.debts',
      'see.health',
      'farm.manage',
      'month.lock',
    ], //
  },
  'batches': [
    {
      'id': 'b',
      'name': 'ব্যাচ ১',
      'unit_id': null,
      'figures': {'left': 950, 'age_days': 20, 'dead': 50},
    },
  ],
  'animals': [
    {'id': 'c', 'name': 'লালি'},
  ],
  'items': [
    {'id': 'maize', 'kind': 'feed', 'name': 'ভুট্টা'},
    {'id': 'drug', 'kind': 'medicine', 'name': 'ওষুধ'},
  ],
  'parties': [
    {'id': 'p', 'name': 'করিম', 'owes_us_p': 50000},
  ],
  'vaccinations': <dynamic>[],
};

const _known = {
  'medicine': [
    {
      'id': '7-0',
      'name': 'টেস্টসিলিন',
      'maker': 'টেস্ট ফার্মা',
      'source': 'শুধু টেস্টের জন্য',
      'values': {'antibiotic': true, 'meat_days': 5, 'milk_days': 0},
    },
  ],
  'nutrient': [
    {
      'id': '8-2',
      'name': 'ভুট্টা',
      'source': 'শুধু টেস্টের জন্য',
      'values': {'protein': 90},
    },
  ],
};

void main() {
  setUp(() => Say.inBangla = true);
  tearDown(() => Say.inBangla = true);

  test('F077 a line of the approved list fills the form with its source, and what it does not say stays unknown', () {
    bool has(Map<String, dynamic> view, String type) => Forms.of(view, type).asks.any((q) => q.kind == 'known');
    expect(has(_view, 'treatment.save'), isFalse);
    final view = {..._view, 'known': _known};
    expect(has(view, 'treatment.save') && has(view, 'nutrient.save'), isTrue);

    final filled = Forms.fill(view, 'treatment.save', '7-0');
    expect(filled, containsPair('medicine', 'টেস্টসিলিন, টেস্ট ফার্মা'));
    expect((filled['meat_days'], filled['milk_days'], filled['egg_days']), (5, 0, null));
    expect(filled['egg_days'], isNull);
    expect(filled.containsKey('egg_days'), isTrue, reason: 'days of the medicine before are cleared');
    expect(filled['period_source'], 'শুধু টেস্টের জন্য');
    final answers = {
      ...Forms.start(view, 'treatment.save', {'batch_id': 'b'}),
      ...filled,
    }..removeWhere((_, v) => v == null);
    final data = Forms.data(view, 'treatment.save', answers);
    expect(data.containsKey('known') || data.containsKey('egg_days'), isFalse);
    expect((data['meat_days'], data['milk_days']), (5, 0));

    final feed = Forms.fill(view, 'nutrient.save', '8-2');
    expect((feed['values.protein'], feed['source']), (90, 'শুধু টেস্টের জন্য'));
    expect(Forms.fill(view, 'treatment.save', ''), {'known': null});
  });

  test('every form has words in both languages and knows what is missing', () {
    for (final type in Forms.types) {
      final bangla = Forms.of(_view, type);
      // Only "the vaccine was given" is a whole answer by itself.
      expect(
        Forms.lacks(_view, type, Forms.start(_view, type, {})),
        type == 'vaccine.give' ? isNull : isNotNull,
        reason: type,
      );
      Say.inBangla = false;
      final english = Forms.of(_view, type);
      expect(english.title, isNot(bangla.title), reason: type);
      for (final (i, q) in english.asks.indexed) {
        expect(
          q.title == '' ? q.kind : q.title,
          q.title == '' ? 'pay' : isNot(bangla.asks[i].title),
          reason: '$type ${q.key}',
        );
      }
      Say.inBangla = true;
    }
  });

  test('a withdrawal period without a source is not taken, and an unknown one is left out', () {
    final a = Forms.start(_view, 'treatment.save', {'about': 'b', 'medicine': 'ক'});
    expect(Forms.lacks(_view, 'treatment.save', a), isNull);
    expect(Forms.data(_view, 'treatment.save', a, id: 'x'), {
      'id': 'x', 'batch_id': 'b', 'medicine': 'ক', 'starts_on': '2026-12-24', 'last_dose_on': '2026-12-24', //
    });
    expect(Forms.lacks(_view, 'treatment.save', {...a, 'meat_days': 7}), 'এই দিনগুলো কোথায় লেখা');
    expect(Forms.lacks(_view, 'treatment.save', {...a, 'meat_days': 7, 'period_source': 'লেবেল'}), isNull);
    expect(Forms.lacks(_view, 'treatment.save', {...a, 'item_id': 'drug'}), 'কতটুকু লেগেছে');
    expect(Forms.lacks(_view, 'treatment.save', {...a, 'last_dose_on': '2026-12-20'}), 'শেষ ডোজের দিন');
  });

  test('a debt needs a name, and what was not asked is not written', () {
    final a = Forms.start(_view, 'machine.save', {'what': 'machine', 'name': 'ফ্যান', 'price_p': 500000, 'months': 60});
    expect(Forms.data(_view, 'machine.save', a, id: 'm')['account'], 'cash');
    final open = {
      ...a, 'pay': {'way': 'none'}, //
    };
    expect(Forms.lacks(_view, 'machine.save', open), 'কার কাছে বাকি');
    expect(Forms.data(_view, 'machine.save', {...open, 'before': true}, id: 'm').keys, isNot(contains('paid_p')));
  });

  test('nested values, lines and the side of a dealer’s line', () {
    final n = Forms.data(_view, 'nutrient.save', {
      'item_id': 'maize',
      'source': 'লেবেল',
      'values.protein': 850,
      'values.energy': 3300,
    }, id: 'n');
    expect(n['values'], {'energy': 3300, 'protein': 850});
    final mix = {
      'item_id': 'mix',
      'made_g': 3000,
      'account': 'cash',
      'lines': [
        {'item_id': 'maize', 'g': 1000}, {'item_id': 'maize', 'g': 1500}, //
      ],
    };
    expect(Forms.lacks(_view, 'feed.mix', mix), 'উপকরণের চেয়ে বেশি তৈরি হতে পারে না');
    expect(Forms.data(_view, 'feed.mix', {...mix, 'made_g': 2500})['lines'], [
      {'item_id': 'maize', 'g': 2500},
    ]);
    final s = {
      'party_id': 'p',
      'lines': [
        {'on': '2026-12-01', 'side': 'took', 'p': 9000}, {'on': '2026-12-02', 'side': 'paid', 'p': 4000}, //
      ],
    };
    final said = Forms.data(_view, 'statement.save', s, id: 's');
    expect([for (final l in said['lines'] as List) (l as Map)['p']], [9000, -4000]);
    expect(Forms.start(_view, 'statement.save', said)['lines'], s['lines']);
  });

  test('F080 the summary for the vet says what was seen and names no disease', () {
    final words = Shelf.forVet(_view, {
      'batch_id': 'b',
      'signs': ['breathing', 'droppings'],
      'since': '2026-12-22',
      'count': 12,
    });
    expect(words, contains('ব্যাচ ১'));
    expect(words, contains('শ্বাসকষ্ট, কাশি'));
    expect(words, contains('১২টির'));
  });

  test('nobody is shown a book that they may not read', () {
    final worker = {
      ..._view,
      'me': {
        'id': 2,
        'role': 'worker',
        'can': ['daily', 'look', 'see.production'],
      }, //
    };
    final books = [for (final s in Shelf.shelves(worker)) ...s.books];
    expect(books, containsAll(['visitor', 'sick', 'vaccines']));
    expect(
      books,
      isNot(
        anyOf(contains('loan'), contains('parties'), contains('medicines'), contains('partner'), contains('stock')),
      ),
    );
    expect(Forms.may(worker, 'loan.save'), isFalse);
  });

  test('F075 an opened vial is used up', () {
    expect(Shelf.vials(_view, {'batch_id': 'b'}, {'pack': 500}), 2);
    expect(Shelf.vials(_view, {'batch_id': 'b'}, {'pack': 950}), 1);
  });

  group('F136', () {
    final view = {
      ..._view,
      'today': '2026-12-24',
      'past': [
        {
          'id': 'old',
          'name': 'ব্যাচ ০',
          'figures': {'sold': 900},
        },
      ],
      'books': {
        'hand': [
          {
            'id': 'm',
            'kind': 'hand',
            'open': true,
            'on': '2026-11-01',
            'name': 'রহিম',
            'from': '2026-11-11',
            'pay': 'month', //
            'rate_p': 1500000, 'bonus_p': 150, 'advance_p': 200000,
            'paid': [
              {'what': 'advance', 'amount_p': 200000, 'on': '2026-12-01'},
              {'what': 'wage', 'amount_p': 400000, 'month': '2026-11', 'on': '2026-12-01'},
            ],
          },
          {
            'id': 'd',
            'kind': 'hand',
            'open': true,
            'on': '2026-12-01',
            'name': 'করিম',
            'from': '2026-12-01',
            'pay': 'day', //
            'rate_p': 60000,
          },
          {'id': 'gone', 'kind': 'hand', 'open': false, 'on': '2026-10-01', 'name': 'আগের জন', 'from': '2026-10-01'},
        ],
        'attend': [
          {
            'id': 'x', 'kind': 'attend', 'open': false, 'on': '2026-12-24', //
            'marks': {'m': 0, 'd': 1},
          },
          {
            'id': 'y', 'kind': 'attend', 'open': false, 'on': '2026-12-23', //
            'marks': {'m': 2, 'd': 2},
          },
          // Before they worked here: it does not count.
          {
            'id': 'z', 'kind': 'attend', 'open': false, 'on': '2026-11-10', //
            'marks': {'m': 0},
          },
        ],
      },
    };

    test('a month counts from the first day of work to today, and days away go off', () {
      final m = Staff.hand(view, 'm')!, d = Staff.hand(view, 'd')!;
      // Twenty of the thirty days of November: two thirds of the wage, of which 4,000 was paid.
      final november = Staff.of(view, m, '2026-11');
      expect((november.earnedP, november.paidP, november.leftP, november.absentX2), (1000000, 400000, 600000, 0));
      // 24 days of 31, one of them away.
      expect(Staff.of(view, m, '2026-12').earnedP, Calc.ratio([1500000, 23], [31]));
      expect(Staff.of(view, d, '2026-12').earnedP, 90000);
      expect(Staff.of(view, m, '2026-10').earnedP, 0);
    });

    test('the form pays the oldest open month first and takes the advance off', () {
      final given = Shelf.next(view, Staff.hand(view, 'm')!).first.given;
      expect(given, {'id': 'm', 'what': 'wage', 'month': '2026-11', 'amount_p': 600000, 'less_p': 200000});
      final a = Forms.start(view, 'wage.pay', given);
      expect(Forms.lacks(view, 'wage.pay', a), isNull);
      expect(Forms.data(view, 'wage.pay', a, id: 'new'), {...given, 'account': 'cash'});
      expect([for (final n in Forms.notes(view, 'wage.pay', a)) n.words].last, 'হাতে দেবেন ৳৪,০০০।');
      expect(Forms.lacks(view, 'wage.pay', {...a, 'less_p': 200001}), 'এত অগ্রিম নেওয়া নেই');
      expect(
        Forms.data(view, 'wage.pay', {...a, 'what': 'advance'}).keys,
        isNot(anyOf(contains('less_p'), contains('month'))),
      );
      expect(
        [
          for (final n in Forms.notes(view, 'wage.pay', {'id': 'm', 'what': 'bonus', 'batch_id': 'old'})) n.words,
        ].first,
        'বিক্রি ৯০০টি × ৳১.৫০ = ৳১,৩৫০',
      );
    });

    test('everybody is marked at once, beginning with what stands there today', () {
      final a = Forms.start(view, 'attend.save', const {});
      expect(a, {'marks.m': '0', 'marks.d': '1', 'all': false});
      expect(Forms.data(view, 'attend.save', a, id: 'n'), {
        'marks': {'m': 0, 'd': 1},
        'id': 'n',
      });
      // Nobody was marked yet: the form does not say on its own that they came.
      final fresh = {...view, 'today': '2026-12-25'}, none = Forms.start(fresh, 'attend.save', const {});
      expect(none, isEmpty);
      expect(Forms.lacks(fresh, 'attend.save', none), 'সবাই এসেছেন?');
      expect(Forms.lacks(fresh, 'attend.save', {'all': false}), 'রহিম');
      expect(Forms.data(fresh, 'attend.save', {'all': true})['marks'], {'m': 2, 'd': 2});
      final day = Shelf.of(view, 'attend')[1], again = Shelf.again(view, day)!;
      expect(again.containsKey('id'), isFalse);
      expect(Forms.start(view, 'attend.save', again)['marks.m'], '2');
      expect(Forms.lacks({...view, 'books': <String, dynamic>{}}, 'attend.save', {}), isNotNull);
    });

    test('what is open is told for all months since the worker stands in the book, and not before', () {
      final m = Staff.hand(view, 'm')!, december = Staff.of(view, m, '2026-12').leftP;
      expect(Staff.line(view, m).value, 'বাকি ${Say.taka(600000 + december, short: true)}');
      expect(Staff.line(view, {...m, 'on': '2026-12-20'}).value, 'বাকি ${Say.taka(december, short: true)}');
    });

    test('who may not see money sees who came and nothing of what they are paid', () {
      final h = {...Staff.hand(view, 'm')!}
        ..removeWhere((k, _) => const {'pay', 'rate_p', 'advance_p', 'paid', 'bonus_p'}.contains(k));
      final l = Staff.line(view, h);
      expect(l.value, isNull);
      expect(l.under, ['এ মাসে কাজ ১ দিন', 'অনুপস্থিত ১ দিন']);
    });
  });
}
