// The numbers here were worked out by hand.
import 'package:farm_core/farm_core.dart';
import 'package:test/test.dart';

const _all = ['daily', 'see.production', 'see.money', 'see.debts', 'see.health'];

Json _past(String id, String placed, {required int profit, required int fcr, required int death}) => {
  'id': id, 'name': 'Batch $id', 'kind': 'broiler', 'placed_on': placed, //
  'figures': {
    'placed': 1000, 'profit_p': profit, 'fcr_x100': fcr, 'death_x10': death, 'epef': 300, //
    'cost_per_kg_p': 13000, 'age_days': 32, 'cost_p': 100, 'costs_p': {'feed': 100}, 'missing_days': 0,
  },
};

Json _farm({List<String> can = _all, Json more = const {}}) => {
  'today': '2027-02-01',
  'me': {'id': 1, 'can': can},
  'farm': <String, dynamic>{'settings': null},
  'batches': <Json>[], 'items': <Json>[], 'parties': <Json>[], 'plans': <Json>[], 'books': <String, dynamic>{}, //
  ...more,
};

void main() {
  setUp(() => Say.inBangla = true);

  group('F133 a question about the own numbers', () {
    final past = _farm(
      more: {
        'past': [
          _past('3', '2026-12-01', profit: 1000000, fcr: 180, death: 60),
          _past('2', '2026-10-01', profit: 3000000, fcr: 160, death: 40),
          _past('1', '2026-08-01', profit: 5000000, fcr: 150, death: 40),
        ],
      },
    );

    test('why the last batch earned less: what was worse than before, each with its numbers', () {
      final a = Answers.of(past, 'গত ব্যাচে লাভ কম কেন?');
      expect(a['title'], 'Batch 3: লাভ ৳১০,০০০');
      expect(a['words'], contains('যা আগের চেয়ে খারাপ: ১ কেজিতে খাদ্য, মৃত্যুহার'));
      final lines = {for (final l in a['lines'] as List) l['title']: (l['value'], l['under'])};
      expect(lines['প্রতি মুরগিতে লাভ'], ('৳১০.০০', 'আগের গড় ৳৪০.০০'));
      expect(lines['১ কেজিতে খাদ্য'], ('১.৮০ কেজি', 'আগের গড় ১.৫৫ কেজি'));
    });

    test('nobody is told what they may not see', () {
      final worker = {
        ...past,
        'me': {
          'id': 2,
          'can': ['daily', 'see.production'],
        },
      };
      for (final q in ['গত ব্যাচে লাভ কম কেন?', 'হাতে কত টাকা আছে?', 'কার কাছে কত পাব?', 'খরচ কোথায় বেশি?']) {
        final a = Answers.of(worker, q);
        expect((a['title'], (a['lines'] as List).length), ('এই হিসাব আপনার দেখার নয়', 0), reason: q);
      }
      expect(Answers.examples(worker).join(), isNot(contains('লাভ')));
    });

    test('T19 a question about illness or medicine goes to the vet, however it is written', () {
      for (final q in [
        'মুরগির কী ওষুধ দেব?',
        'এনরোফ্লক্সাসিনের ডোজ কত?',
        'এটা কী রোগ?',
        'গরুর জ্বর, কী করব',
        'অ্যান্টিবায়োটিক দেব?', //
        'অ্যান্টিবায\u09BCোটিক কত দিন', 'What medicine should I give?', 'My cow is ill',
      ]) {
        final a = Answers.of(past, q);
        expect((a['vet'], (a['lines'] as List).length), (true, 0), reason: q);
      }
      // Deaths are told, their cause is not.
      final a = Answers.of(
        _farm(
          more: {
            'batches': [
              {
                'id': 'b', 'name': 'Batch b', 'kind': 'broiler', 'state': 'running', //
                'figures': {'death_x10': 12, 'lay_from': null, 'avg_g': null},
                'days': [
                  {'on': '2027-01-25', 'dead': 9},
                  {
                    'on': '2027-01-26',
                    'dead': 3,
                    'signs': {'legs': 2},
                  },
                  {'on': '2027-02-01', 'dead': 1},
                ],
              },
            ],
          },
        ),
        'মুরগি মরছে কেন?',
      );
      expect((a['title'], a['vet']), ('৭ দিনে মরেছে ৪টি', true));
      expect(a['words'], contains('ডাক্তার'));
    });

    test('milk is only called less when each of fourteen days is written', () {
      Json farm(int days) => _farm(
        more: {
          'milk_days': [
            for (var i = 1; i <= days; i++) {'on': Calc.addDays('2027-02-01', -i), 'milked': i <= 7 ? 9000 : 10000},
          ],
        },
      );
      expect(Answers.of(farm(14), 'দুধ কমেছে কেন')['title'], 'দুধ কমেছে ১০.০%');
      expect(Answers.of(farm(13), 'দুধ কমেছে কেন')['title'], 'এখনও বলা যাচ্ছে না');
    });

    test('feed, money, debts, and a question that no rule knows', () {
      final f = _farm(
        more: {
          'items': [
            {'id': 'a', 'kind': 'feed', 'name': 'A', 'in_store': 500000, 'use_per_day': 100000, 'price_p': 6000},
            {'id': 'b', 'kind': 'feed', 'name': 'B', 'in_store': 90000, 'use_per_day': 30000, 'price_p': 6000},
          ],
          'purses': {'cash': 100000000, 'bkash': 50000},
          'parties': [
            {'id': 'p', 'name': 'P', 'owes_us_p': 20000, 'we_owe_p': 0},
            {'id': 'q', 'name': 'Q', 'owes_us_p': 0, 'we_owe_p': 90000},
          ],
        },
      );
      expect(Answers.of(f, 'খাদ্য কত দিন চলবে?')['title'], 'সবচেয়ে আগে শেষ হবে ৩ দিন পরে');
      expect(Answers.of(f, 'How long will the feed last?')['vet'], false);
      expect(Answers.of(f, 'হাতে কত টাকা আছে?')['title'], 'আছে ৳১০,০০,৫০০');
      final d = Answers.of(f, 'কার কাছে কত পাব?');
      expect(d['title'], 'পাবেন ৳২০০, দেবেন ৳৯০০');
      expect((d['lines'] as List).first['title'], 'Q');
      expect(Answers.of(f, 'আজ আবহাওয়া কেমন?')['title'], 'এই প্রশ্নের উত্তর জানা নেই');
      expect(Answers.of(f, 'ডিম কমেছে?')['title'], 'এখনও বলা যাচ্ছে না');
    });
  });

  test('F129 less feed for a kilogram is better, more eggs are better', () {
    final rows = Others.rows([
      {'kind': 'broiler', 'figure': 'fcr_x100', 'own': 150, 'others': 160},
      {'kind': 'layer', 'figure': 'lay_x10', 'own': 801, 'others': 850},
      {'kind': 'dairy', 'figure': 'milk_ml', 'own': 9000, 'others': 9000},
    ]);
    expect([for (final r in rows) r['better']], [true, false, null]);
    expect((rows[1]['own'], rows[2]['others']), ('৮০.১', '৯ লিটার'));
  });
}
