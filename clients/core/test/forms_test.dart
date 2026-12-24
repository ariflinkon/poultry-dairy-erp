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
    final answers = {...Forms.start(view, 'treatment.save', {'batch_id': 'b'}), ...filled}..removeWhere((_, v) => v == null);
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
}
