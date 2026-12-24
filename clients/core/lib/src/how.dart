import 'birds.dart';
import 'calc.dart';
import 'text.dart';
import 'today.dart';

/// "How did this number come about": the same numbers that the calculation used, one under the other (F022).
abstract final class How {
  static const keys = ['fcr_x100', 'epef', 'death_x10', 'gain_x10', 'cost_per_kg_p', 'no_loss_price_p'];

  static String name(String key) =>
      key == 'no_loss_price_p' ? tr('এর নিচে বেচলে লোকসান, ১ কেজি', 'Below this a loss, 1 kg') : ReportCard.name(key);

  /// Average growth in a day until the last weighing, in tenths of a gram.
  static int? gainX10(Json batch) {
    final f = batch['figures'] as Json, avg = f['avg_g'] as int?, on = f['avg_on'] as String?;
    if (avg == null || on == null) return null;
    final first = [
      for (final d in (batch['days'] as List? ?? const []).cast<Json>())
        if (d['weight_g'] != null) d,
    ].firstOrNull;
    if (first == null || first['on'] == on) return null;
    return Calc.ratio([avg - (first['weight_g'] as int), 10], [Calc.ageDays(placedOn: first['on'] as String, on: on)]);
  }

  static int? value(Json batch, String key) =>
      key == 'gain_x10' ? gainX10(batch) : (batch['figures'] as Json)[key] as int?;

  static String say(String key, int v) => key == 'no_loss_price_p' ? Say.taka(v) : ReportCard.say(key, v);

  /// Lines of what went in, and the rule in words.
  static Json of(Json batch, String key) {
    final f = batch['figures'] as Json;
    int n(String k) => f[k] as int? ?? 0;
    final basis = f['basis_on'] as String?, left = n('left'), avg = n('avg_g');
    int after(String k) => basis == null
        ? 0
        : (batch['days'] as List)
              .cast<Json>()
              .where((d) => (d['on'] as String).compareTo(basis) > 0)
              .fold(0, (a, d) => a + (d[k] as int? ?? 0));
    final feed = n('feed_g') - after('feed_g'), birds = left + after('dead') + after('culled');
    final weight = n('sold_g') + birds * avg;
    final placed = batch['placed_on'] as String;
    final days = basis == null ? n('age_days') : Calc.ageDays(placedOn: placed, on: basis);
    ({String what, String value}) line(String bangla, String english, String value) =>
        (what: tr(bangla, english), value: value);
    final till = basis == null ? '' : tr(' (${Say.date(basis)} পর্যন্ত)', ' (until ${Say.date(basis)})');
    final weights = [
      if (n('sold_g') > 0) line('বিক্রি হওয়া ওজন', 'Weight sold', Units.kg(n('sold_g'))),
      if (birds > 0 && avg > 0)
        line(
          'শেডের ওজন: ${Say.number(birds)}টি × ${Say.number(avg)} গ্রাম',
          'In the shed: ${Say.number(birds)} × ${Say.number(avg)} g',
          Units.kg(birds * avg),
        ),
    ];
    final (lines, rule) = switch (key) {
      'fcr_x100' => (
        [line('মোট খাদ্য$till', 'All feed$till', Units.kg(feed)), ...weights],
        tr('মোট খাদ্য ÷ মোট ওজন। যত কম, তত ভালো।', 'All feed ÷ all weight. Lower is better.'),
      ),
      'epef' => (
        [
          line(
            'বেঁচে থাকা ও বিক্রির ওজন, তোলা প্রতি মুরগিতে',
            'Weight for each bird placed',
            '${Say.fixed(Calc.ratio([weight], [n('placed') < 1 ? 1 : n('placed'), 10]), 2)} ${tr('কেজি', 'kg')}',
          ),
          line('বয়স$till', 'Age$till', Say.days(days)),
          if (weight > 0)
            line(
              '১ কেজিতে খাদ্য',
              'Feed for 1 kg',
              ReportCard.say('fcr_x100', Calc.fcrX100(feedG: feed, weightG: weight)!),
            ),
        ],
        tr(
          'তোলা প্রতি মুরগির ওজন (কেজি) × ১০,০০০ ÷ (বয়স × ১ কেজিতে খাদ্য)। যত বেশি, তত ভালো।',
          'Weight for each bird placed (kg) × 10,000 ÷ (age × feed for 1 kg). Higher is better.',
        ),
      ),
      'death_x10' => (
        [line('মরেছে', 'Died', Say.number(n('dead'))), line('তোলা হয়েছিল', 'Placed', Say.number(n('placed')))],
        tr('মরেছে ÷ তোলা হয়েছিল × ১০০। বাতিল এতে নেই।', 'Died ÷ placed × 100. Culled birds are not in it.'),
      ),
      'gain_x10' => (
        [
          for (final d in (batch['days'] as List? ?? const []).cast<Json>().where((d) => d['weight_g'] != null))
            (what: Say.date(d['on'] as String), value: '${Say.number(d['weight_g'] as int)} ${tr('গ্রাম', 'g')}'),
        ],
        tr('(শেষ ওজন − প্রথম ওজন) ÷ মাঝের দিন।', '(Last weight − first weight) ÷ the days between.'),
      ),
      'cost_per_kg_p' => (
        [
          line('মোট খরচ', 'All costs', Say.taka(n('cost_p'), short: true)),
          if (n('sold_g') > 0) line('বিক্রি হওয়া ওজন', 'Weight sold', Units.kg(n('sold_g'))),
          if (n('live_g') > 0) line('শেডের ওজন', 'Weight in the shed', Units.kg(n('live_g'))),
        ],
        tr('মোট খরচ ÷ মোট ওজন।', 'All costs ÷ all weight.'),
      ),
      _ => (
        [
          line('মোট খরচ', 'All costs', Say.taka(n('cost_p'), short: true)),
          line('বিক্রি থেকে এসেছে', 'Came in from sales', Say.taka(n('income_p'), short: true)),
          line('শেডের ওজন', 'Weight in the shed', Units.kg(n('live_g'))),
        ],
        tr(
          '(মোট খরচ − বিক্রির টাকা) ÷ শেডের ওজন। এখন পর্যন্ত যা খরচ হয়েছে তার হিসাব, সামনের খাদ্য এতে নেই।',
          '(All costs − money from sales) ÷ weight in the shed. Costs until now; the feed to come is not in it.',
        ),
      ),
    };
    return {
      'value': value(batch, key),
      'lines': [
        for (final l in lines) {'what': l.what, 'value': l.value},
      ],
      'rule': rule,
    };
  }
}
