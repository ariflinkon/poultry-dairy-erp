import 'calc.dart';
import 'text.dart';
import 'today.dart';

/// Birds of a company, reared for a fee (F120, F121).
abstract final class Contracts {
  static List<Json> _list(Object? v) => (v as List? ?? const []).cast<Json>();

  static Json? _batch(Json view, Json contract) =>
      [..._list(view['batches']), ..._list(view['past'])].where((b) => b['id'] == contract['batch_id']).firstOrNull;

  /// Feed of the company that came, less what went back.
  static int feed(Json contract) => [
    for (final g in _list(contract['gave']))
      if (g['kind'] == 'feed') g['way'] == 'in' ? g['qty'] as int : -(g['qty'] as int),
  ].fold(0, (a, b) => a + b);

  /// By our own book until today: the birds that are still here count at their last weight. Null without a right to see the fee.
  static Json? ours(Json view, Json contract) {
    if (contract['ours'] case final Json kept) return kept;
    final f = _batch(view, contract)?['figures'] as Json?;
    if (f == null || contract['fee_p'] == null) return null;
    final weight = (f['sold_g'] as int? ?? 0) + (f['live_g'] as int? ?? (f['left'] as int) * (f['avg_g'] as int? ?? 0));
    final pay = Calc.contractPay(
      weightG: weight,
      feeP: contract['fee_p'] as int,
      fcrX100: f['fcr_x100'] as int?,
      deathX10: f['death_x10'] as int?,
      steps: [
        for (final s in _list(contract['steps']))
          (what: s['what'] as String, way: s['way'] as String, at: s['at'] as int, p: s['p'] as int),
      ],
    );
    return {
      'birds': (f['sold'] as int? ?? 0) + (f['left'] as int),
      'weight_g': weight,
      'feed_g': feed(contract),
      'fee_p': pay.feeP,
      'bonus_p': pay.bonusP,
      'cut_p': pay.cutP,
      'amount_p': pay.totalP,
    };
  }

  static String step(Json s) {
    final fcr = s['what'] == 'fcr',
        at = Say.fixed(s['at'] as int, fcr ? 2 : 1),
        p = Say.taka(s['p'] as int, short: true);
    final mark = fcr ? 'FCR $at' : tr('মৃত্যু $at%', 'deaths $at%');
    return s['way'] == 'under'
        ? tr('$mark-এর নিচে হলে কেজিতে $p বোনাস', 'under $mark a bonus of $p a kg')
        : tr('$mark-এর বেশি হলে কেজিতে $p কাটা', 'over $mark a cut of $p a kg');
  }

  /// Our figures and those of the company beside each other. Before the settlement theirs are empty.
  static List<({String name, String? ours, String? theirs, String? difference})> compare(Json view, Json contract) {
    final mine = ours(view, contract), theirs = contract['settled'] as Json?;
    if (mine == null) return const [];
    return [
      for (final (key, name, say) in [
        ('birds', tr('মুরগি', 'Birds'), (int n) => Say.number(n)),
        ('weight_g', tr('মোট ওজন', 'Weight'), Units.kg),
        ('feed_g', tr('কোম্পানির খাদ্য', 'Feed of the company'), Units.kg),
        ('fee_p', tr('পালন ফি', 'Fee'), Say.taka),
        ('bonus_p', tr('বোনাস', 'Bonus'), Say.taka),
        ('cut_p', tr('কাটা', 'Cut'), Say.taka),
        ('amount_p', tr('পাওনা', 'To be paid'), Say.taka),
      ])
        () {
          // What the company did not say is not taken as zero.
          final a = mine[key] as int?, b = (theirs?[key]) as int?, off = a == null || b == null ? 0 : b - a;
          return (
            name: name,
            ours: a == null ? null : say(a),
            theirs: b == null ? null : say(b),
            difference: off == 0
                ? null
                : off > 0
                ? tr('${say(off)} বেশি', '${say(off)} more')
                : tr('${say(-off)} কম', '${say(-off)} less'),
          );
        }(),
    ];
  }
}

/// What a farmer lets a dealer see, and the farms as the dealer sees them (F122, F123).
abstract final class Clients {
  static const parts = ['flocks', 'growth', 'feed', 'sale', 'debt'];

  static ({String title, String about}) part(String p) => switch (p) {
    'flocks' => (
      title: tr('ব্যাচ ও মৃত্যু', 'Batches and deaths'),
      about: tr('বয়স, কতটি আছে, কত মরেছে', 'Age, how many there are, how many died'),
    ),
    'growth' => (
      title: tr('ওজন ও FCR', 'Weight and FCR'),
      about: tr('শেষ ওজন ও খাদ্যে মাংসের হিসাব', 'The last weight, and feed for meat'),
    ),
    'feed' => (
      title: tr('খাদ্যের মজুদ', 'Feed in store'),
      about: tr('কত আছে, কত দিন চলবে', 'How much there is and for how many days'),
    ),
    'sale' => (
      title: tr('কবে বিক্রি', 'Day of sale'),
      about: tr('মুরগি তোলার দিন, যা আপনি ঠিক করেছেন', 'The day on which you want to sell'),
    ),
    _ => (
      title: tr('তার সঙ্গে দেনা-পাওনা', 'Debts with them'),
      about: tr('শুধু তার সঙ্গে আপনার হিসাব', 'Only the account between the two of you'),
    ),
  };

  static List<Json> of(Json view) => (view['clients'] as List? ?? const []).cast<Json>();

  static bool desk(Json view) => ((view['farm'] as Json)['kinds'] as List? ?? const []).contains('desk');

  static Json? find(Json view, Object? grant) => of(view).where((c) => c['id'] == grant).firstOrNull;

  static List<Json> batches(Json client) => (client['batches'] as List? ?? const []).cast<Json>();

  /// One batch of a farm, only with what may be seen.
  static List<String> batch(Json b, String today) => [
    Say.days(b['age_days'] as int),
    tr('${Say.number(b['left'] as int)}টি আছে', '${Say.number(b['left'] as int)} birds'),
    if (b['dead'] is int)
      tr(
        '${Say.number(b['dead'] as int)}টি মরেছে (${Say.fixed(b['death_x10'] as int, 1)}%)',
        '${b['dead']} died (${Say.fixed(b['death_x10'] as int, 1)}%)',
      ),
    if (b['avg_g'] is int) tr('গড় ${Units.kg(b['avg_g'] as int)}', 'average ${Units.kg(b['avg_g'] as int)}'),
    if (b['fcr_x100'] is int) 'FCR ${Say.fixed(b['fcr_x100'] as int, 2)}',
    if (b['sell_on'] is String)
      tr('তুলবে ${Say.when(b['sell_on'] as String, today)}', 'to be lifted ${Say.when(b['sell_on'] as String, today)}'),
  ];

  static String? feed(Json client) => switch (client['feed']) {
    final Map f when f['days'] is int => tr(
      'খাদ্য ${Say.days(f['days'] as int)} চলবে',
      'feed for ${Say.days(f['days'] as int)}',
    ),
    final Map f => tr('খাদ্য ${Units.kg(f['g'] as int)}', 'feed ${Units.kg(f['g'] as int)}'),
    _ => null,
  };

  static String? debt(Json client) {
    final gets = client['owes_us_p'] as int? ?? 0, gives = client['we_owe_p'] as int? ?? 0;
    return client['owes_us_p'] == null
        ? null
        : [
            if (gets > 0 || gives == 0)
              tr('পাবেন ${Say.taka(gets, short: true)}', '${Say.taka(gets, short: true)} to get'),
            if (gives > 0) tr('দেবেন ${Say.taka(gives, short: true)}', '${Say.taka(gives, short: true)} to pay'),
          ].join(', ');
  }

  /// The farm that needs a call first: feed for three days or less, then birds that go soon, then the largest debt.
  static List<Json> sorted(Json view) => [...of(view)]
    ..sort((a, b) {
      final by = _rank(view, a).compareTo(_rank(view, b));
      return by != 0 ? by : (b['owes_us_p'] as int? ?? 0).compareTo(a['owes_us_p'] as int? ?? 0);
    });

  /// Feed for three days or less, or birds that go within three days.
  static List<Json> soon(Json view) => [
    for (final c in sorted(view))
      if (_rank(view, c) <= 13) c,
  ];

  static int _rank(Json view, Json c) {
    final days = (c['feed'] as Map?)?['days'] as int?;
    if (days != null && days <= 3) return days;
    final sells = [
      for (final b in batches(c))
        if (b['sell_on'] is String) Calc.ageDays(placedOn: view['today'] as String, on: b['sell_on'] as String),
    ]..sort();
    return sells.isEmpty ? 100000 : 10 + (sells.first < 0 ? 0 : sells.first);
  }

  /// A visit or a planned lifting, as the farmer reads it.
  static ({String icon, String title, String? under, String? value}) note(Json n, String today) {
    final visit = n['kind'] == 'visit';
    final parts = [
      n['flock'] as String?,
      if (visit) n['who'] as String?,
      if (n['avg_g'] is int) tr('ওজন ${Units.kg(n['avg_g'] as int)}', 'weight ${Units.kg(n['avg_g'] as int)}'),
      if (n['dead'] is int) tr('মৃত ${Say.number(n['dead'] as int)}', '${n['dead']} dead'),
      if (n['g'] is int) Units.kg(n['g'] as int),
      n['vehicle'] as String?,
    ].nonNulls.where((p) => p.isNotEmpty).join(', ');
    return (
      icon: visit ? 'ui/note-pencil' : 'ui/truck',
      title: visit
          ? n['advice'] as String? ?? tr('পরিদর্শন', 'A visit')
          : tr(
              '${Say.number(n['birds'] as int)}টি মুরগি তোলা হবে',
              '${Say.number(n['birds'] as int)} birds are to be lifted',
            ),
      under: parts.isEmpty ? null : parts,
      value: Say.when((visit ? n['on'] : n['until']) as String, today),
    );
  }
}
