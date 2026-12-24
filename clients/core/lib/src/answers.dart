import 'ahead.dart';
import 'birds.dart';
import 'calc.dart';
import 'kinds.dart';
import 'said.dart';
import 'text.dart';
import 'today.dart' show Json;

List<Json> _rows(Object? v) => (v as List? ?? const []).cast<Json>();

/// The figures of the farm beside the average of others that agreed to it (F129).
abstract final class Others {
  static String name(String figure) => switch (figure) {
    'lay_x10' => tr('১০০ মুরগিতে দিনে ডিম', 'Eggs a day from 100 hens'),
    'milk_ml' => tr('এক গাভীর দিনে দুধ', 'Milk of one cow in a day'),
    _ => ReportCard.name(figure),
  };

  static String say(String figure, int v) => switch (figure) {
    'lay_x10' => Say.fixed(v, 1),
    'milk_ml' => Units.litre(v),
    _ => ReportCard.say(figure, v),
  };

  /// The answer of the server with names, words, and whether the farm does better.
  static List<Json> rows(List<Json> got) => [
    for (final r in got)
      if ((r['figure'] as String, r['own'] as int, r['others'] as int) case (final f, final own, final others))
        {
          'icon': Kinds.icon(r['kind'] as String),
          'kind': Kinds.name(r['kind'] as String),
          'title': name(f),
          'own': say(f, own),
          'others': say(f, others),
          'better': own == others
              ? null
              : (own < others) == const {'fcr_x100', 'death_x10', 'cost_per_kg_p'}.contains(f),
        },
  ];
}

/// Answers to questions about the farm (F133), by rules and from what is written on it alone. Nothing leaves the device,
/// nothing is learned from it, and every answer names the numbers that it was made of. About illness it sends to the vet.
abstract final class Answers {
  static List<String> examples(Json view) => [
    if (_may(view, 'see.money') && _rows(view['past']).isNotEmpty)
      tr('গত ব্যাচে লাভ কম কেন?', 'Why did the last batch earn less?'),
    if (_running(view).isNotEmpty) tr('৭ দিনে কত মরেছে?', 'How many died in 7 days?'),
    if (_rows(view['items']).any((i) => i['kind'] == 'feed')) tr('খাদ্য কত দিন চলবে?', 'How long will the feed last?'),
    if (_rows(view['milk_days']).isNotEmpty) tr('দুধ কমেছে না বেড়েছে?', 'Is there more milk or less?'),
    if (_running(view).any((b) => (b['figures'] as Json)['lay_from'] != null))
      tr('ডিম কমেছে না বেড়েছে?', 'Are there more eggs or fewer?'),
    if (_may(view, 'see.debts')) tr('কার কাছে কত পাব?', 'Who owes the farm?'),
    if (_may(view, 'see.money')) tr('হাতে কত টাকা আছে?', 'How much money is in hand?'),
    if (_may(view, 'see.money') && _running(view).isNotEmpty) tr('খরচ কোথায় বেশি?', 'Where do the costs go?'),
  ];

  static Json of(Json view, String text) {
    // Keyboards write য়, ড় and ঢ় as one letter or as two.
    String plain(String t) => t
        .replaceAll('\u09AF\u09BC', '\u09DF')
        .replaceAll('\u09A1\u09BC', '\u09DC')
        .replaceAll('\u09A2\u09BC', '\u09DD');
    final q = ' ${plain(text.toLowerCase()).replaceAll(RegExp(r'[?।,.!]'), ' ')} ';
    bool has(String words) => RegExp(plain(words)).hasMatch(q);
    final money = has('খরচ|টাকা|দাম|cost|money|price');
    // Which illness, which medicine, how much of it: never answered here, however it is asked.
    if (!money &&
        has(
          'ওষুধ|ঔষধ|ডোজ|রোগ|চিকিৎসা|অসুখ|অসুস্থ|জ্বর|টিকা|ভ্যাকসিন|অ্যান্টিবায়োটিক|এন্টিবায়োটিক|লক্ষণ|কী খাওয়াব|কি খাওয়াব|medicine|dose|disease|treat| ill | sick|fever|vaccin|antibiotic|symptom',
        )) {
      return _say(
        tr('এটি ডাক্তারকে জিজ্ঞেস করুন', 'Ask the vet about this'),
        tr(
          'রোগ, ওষুধ বা টিকার প্রশ্নের উত্তর অ্যাপ দেয় না। লক্ষণ ও মৃত্যু লিখে রাখুন, ডাক্তার সেগুলো দেখে বলবেন।',
          'The app does not answer about illness, medicine or vaccines. Write the signs and deaths, and the vet will tell from them.',
        ),
        const [],
        vet: true,
      );
    }
    if (has('লাভ|লোকসান|profit|loss|earn')) return _profit(view);
    if (has('মরে|মরছে|মৃত্যু|মারা|died|dead|death|die ')) return _deaths(view, why: has('কেন|why'));
    if (has('দুধ|milk')) return _milk(view);
    if (has('ডিম|egg')) return _eggs(view);
    if (has('পাব|পাওনা|দেনা|বাকি|দেব|ধার|owe|debt|credit')) return _debts(view);
    if (has('খরচ|cost|spend|spent')) return _costs(view);
    if (has('খাদ্য|খাবার|ফিড|feed')) return _feed(view);
    if (has('হাতে|টাকা|cash|money|purse')) return _cash(view);
    if (has('ওজন|weight|weigh')) return _weights(view);
    return _say(
      tr('এই প্রশ্নের উত্তর জানা নেই', 'There is no answer to this'),
      tr(
        'লাভ, মৃত্যু, খাদ্য, দুধ, ডিম, ওজন, খরচ, দেনা-পাওনা ও হাতের টাকা নিয়ে জিজ্ঞেস করতে পারেন।',
        'You can ask about profit, deaths, feed, milk, eggs, weight, costs, debts and money in hand.',
      ),
      const [],
    );
  }

  /// Paisa say nothing in an answer.
  static String _taka(int p) => Say.taka(Calc.ratio([p], [100]) * 100, short: true);

  static bool _may(Json view, String ability) => ((view['me'] as Json)['can'] as List).contains(ability);
  static List<Json> _running(Json view) => [
    for (final b in _rows(view['batches']))
      if (const {'running', 'selling'}.contains(b['state'])) b,
  ];

  static Json _say(String title, String words, List<Json> lines, {bool vet = false}) => {
    'title': title,
    'words': words,
    'lines': lines,
    'vet': vet,
  };

  static Json _line(String icon, String title, String? under, String value) => {
    'icon': icon,
    'title': title,
    'under': under,
    'value': value,
  };

  static Json get _closed => _say(
    tr('এই হিসাব আপনার দেখার নয়', 'These figures are not open to you'),
    tr('খামারের মালিক চাইলে আপনাকে দেখতে দিতে পারেন।', 'The owner of the farm can let you see them.'),
    const [],
  );

  static Json _nothing(String words) => _say(tr('এখনও লেখা নেই', 'Nothing is written yet'), words, const []);

  static Json _profit(Json view) {
    if (!_may(view, 'see.money')) return _closed;
    final past = _rows(view['past']);
    if (past.isEmpty) {
      return _nothing(
        tr('একটি ব্যাচ শেষ হলে তার লাভ এখানে বলা যাবে।', 'Once a batch has ended, its profit can be told here.'),
      );
    }
    final b = past.first, card = ReportCard.of(view, b), lines = _rows(card['lines']);
    final each = lines.where((l) => l['key'] == 'profit_each_p').firstOrNull;
    final worse = [
      for (final l in lines)
        if (l['better'] == false && l['key'] != 'profit_each_p') ReportCard.name(l['key'] as String),
    ];
    final profit = (b['figures'] as Json)['profit_p'] as int;
    return _say(
      profit < 0
          ? tr('${b['name']}: লোকসান ${_taka(-profit)}', '${b['name']}: a loss of ${_taka(-profit)}')
          : tr('${b['name']}: লাভ ${_taka(profit)}', '${b['name']}: a profit of ${_taka(profit)}'),
      [
        if (card['earlier'] == 0)
          tr('তুলনার জন্য এর আগের শেষ হওয়া ব্যাচ নেই।', 'There is no earlier finished batch to compare with.')
        else if (each?['better'] == false && worse.isNotEmpty)
          tr(
            'আগের ${Say.number(card['earlier'] as int)}টি ব্যাচের গড়ের চেয়ে লাভ কম। যা আগের চেয়ে খারাপ: ${worse.join(', ')}।',
            'Less than the average of the ${card['earlier']} batches before. What was worse: ${worse.join(', ')}.',
          )
        else if (each?['better'] == false)
          tr(
            'আগের গড়ের চেয়ে লাভ কম, কিন্তু খাদ্য, মৃত্যু বা খরচ খারাপ হয়নি। বিক্রির দর মিলিয়ে দেখুন।',
            'Less than the average before, though feed, deaths and costs were not worse. Compare the prices of the sales.',
          )
        else if (each?['better'] == true)
          tr('আগের ব্যাচগুলোর গড়ের চেয়ে লাভ বেশি।', 'More than the average of the batches before.'),
        ..._strings(card['next']),
      ].join(' '),
      [
        for (final l in lines)
          _line(
            l['better'] == false ? 'ui/warning' : 'ui/check-circle',
            ReportCard.name(l['key'] as String),
            l['before'] == null
                ? null
                : tr(
                    'আগের গড় ${ReportCard.say(l['key'] as String, l['before'] as int)}',
                    'before: ${ReportCard.say(l['key'] as String, l['before'] as int)}',
                  ),
            ReportCard.say(l['key'] as String, l['value'] as int),
          ),
      ],
    );
  }

  static List<String> _strings(Object? v) => (v as List).cast<String>();

  static Json _deaths(Json view, {required bool why}) {
    if (_running(view).isEmpty) {
      return _nothing(tr('এখন কোনো ব্যাচ চলছে না।', 'No batch is running now.'));
    }
    final d = Birds.deaths(view, back: 7), signs = _rows(d['signs']).where((s) => s['sign'] != 'unknown');
    return _say(
      tr('৭ দিনে মরেছে ${Say.number(d['dead'] as int)}টি', '${Say.number(d['dead'] as int)} died in 7 days'),
      [
        if (signs.isEmpty)
          tr('কী দেখা গেছে তা লেখা নেই।', 'What was seen is not written.')
        else
          tr(
            'বেশি লেখা হয়েছে: ${Birds.sign('${signs.first['sign']}')} (${Say.number(signs.first['n'] as int)}টি)।',
            'Written most: ${Birds.sign('${signs.first['sign']}').toLowerCase()} (${signs.first['n']}).',
          ),
        if (why) tr('কেন মরছে তা ডাক্তার দেখে বলবেন।', 'Why they die is for the vet to say.'),
      ].join(' '),
      [
        for (final b in _running(view))
          _line(
            Kinds.icon('${b['kind']}'),
            '${b['name']}',
            tr(
              'শুরু থেকে ${Say.fixed((b['figures'] as Json)['death_x10'] as int, 1)}%',
              '${Say.fixed((b['figures'] as Json)['death_x10'] as int, 1)}% since the start',
            ),
            Say.number(
              _rows(d['sheds']).where((s) => s['batch_id'] == b['id']).fold(0, (a, s) => a + (s['dead'] as int)),
            ),
          ),
      ],
      vet: why,
    );
  }

  /// The last seven full days beside the seven before them, by a sum of each day. Null when a day of either is not written.
  static (int, int)? _weeks(Json view, Map<String, int> days) {
    int? sum(int from) {
      var all = 0;
      for (var i = from; i < from + 7; i++) {
        final v = days[Calc.addDays(view['today'] as String, -i)];
        if (v == null) return null;
        all += v;
      }
      return all;
    }

    final now = sum(1), before = sum(8);
    return now == null || before == null ? null : (now, before);
  }

  static Json _twoWeeks(Json view, String icon, String what, Map<String, int> days, String Function(int) say) {
    final w = _weeks(view, days);
    if (w == null) {
      return _say(
        tr('এখনও বলা যাচ্ছে না', 'It cannot be told yet'),
        tr(
          'শেষ ১৪ দিনের প্রতিদিনের $what লেখা থাকলে কমেছে না বেড়েছে তা বলা যায়।',
          'It can be told once the $what of each of the last 14 days is written.',
        ),
        [
          for (final on in (days.keys.toList()..sort()).reversed.take(7))
            _line(icon, Say.date(on), null, say(days[on]!)),
        ],
      );
    }
    final (now, before) = w;
    final x10 = before == 0 ? 0 : Calc.ratio([(now - before).abs(), 1000], [before]);
    return _say(
      now == before
          ? tr('$what একই আছে', 'The $what is the same')
          : now < before
          ? tr('$what কমেছে ${Say.fixed(x10, 1)}%', '${Say.fixed(x10, 1)}% less $what')
          : tr('$what বেড়েছে ${Say.fixed(x10, 1)}%', '${Say.fixed(x10, 1)}% more $what'),
      tr('শেষ ৭ পুরো দিন আর তার আগের ৭ দিন মিলিয়ে।', 'The last 7 full days beside the 7 before them.'),
      [
        _line(icon, tr('শেষ ৭ দিন', 'Last 7 days'), null, say(now)),
        _line(icon, tr('তার আগের ৭ দিন', 'The 7 days before'), null, say(before)),
      ],
    );
  }

  static Json _milk(Json view) => _twoWeeks(view, 'farm/milk-can', tr('দুধ', 'milk'), {
    for (final d in _rows(view['milk_days'])) d['on'] as String: d['milked'] as int? ?? 0,
  }, Units.litre);

  static Json _eggs(Json view) {
    final days = <String, int>{};
    for (final b in _running(view)) {
      for (final d in _rows(b['days'])) {
        if (d['eggs'] case final int n) days[d['on'] as String] = (days[d['on']] ?? 0) + n;
      }
    }
    return _twoWeeks(view, 'farm/egg', tr('ডিম', 'eggs'), days, Say.number);
  }

  static Json _feed(Json view) {
    final feeds = [
      for (final i in _rows(view['items']))
        if (i['kind'] == 'feed' && ((i['in_store'] as int) != 0 || (i['use_per_day'] as int? ?? 0) > 0)) i,
    ];
    if (feeds.isEmpty) {
      return _nothing(tr('খাদ্য কেনা লিখলে কত দিন চলবে তা বলা যাবে।', 'Write the feed that is bought to know.'));
    }
    final units = Units((view['farm'] as Json)['settings']);
    int? left(Json i) => Calc.daysLeft(stock: i['in_store'] as int, perDay: i['use_per_day'] as int? ?? 0);
    final first = feeds.map(left).nonNulls.fold<int?>(null, (a, d) => a == null || d < a ? d : a);
    return _say(
      first == null
          ? tr('কত দিন চলবে বলা যাচ্ছে না', 'It cannot be told how long it lasts')
          : tr('সবচেয়ে আগে শেষ হবে ${Say.days(first)} পরে', 'The first to run out lasts ${Say.days(first)}'),
      tr('শেষ ৭ দিনে দিনে যত লেগেছে তা ধরে।', 'By what was used a day in the last 7 days.'),
      [
        for (final i in feeds)
          _line(
            'farm/feed-sack',
            '${i['name']}',
            tr(
              'আছে ${units.feed(i['in_store'] as int)}, দিনে লাগে ${units.feed(i['use_per_day'] as int? ?? 0)}',
              '${units.feed(i['in_store'] as int)} left, ${units.feed(i['use_per_day'] as int? ?? 0)} a day',
            ),
            left(i) == null ? '–' : Say.days(left(i)!),
          ),
      ],
    );
  }

  static Json _debts(Json view) {
    if (!_may(view, 'see.debts')) return _closed;
    final all = [
      for (final p in _rows(view['parties']))
        if ((p['owes_us_p'] as int? ?? 0) != 0 || (p['we_owe_p'] as int? ?? 0) != 0) p,
    ];
    int net(Json p) => (p['owes_us_p'] as int? ?? 0) - (p['we_owe_p'] as int? ?? 0);
    int sum(String k) => all.fold(0, (a, p) => a + (p[k] as int? ?? 0));
    all.sort((a, b) => net(b).abs().compareTo(net(a).abs()));
    return _say(
      tr(
        'পাবেন ${_taka(sum('owes_us_p'))}, দেবেন ${_taka(sum('we_owe_p'))}',
        'Owed to you ${_taka(sum('owes_us_p'))}, you owe ${_taka(sum('we_owe_p'))}',
      ),
      tr('যা বাকি লেখা আছে তা ধরে, বড়টি আগে।', 'By what is written as open, the largest first.'),
      [
        for (final p in all.take(10))
          _line(
            'ui/user',
            '${p['name']}',
            net(p) >= 0 ? tr('পাব', 'owes you') : tr('দেব', 'you owe'),
            _taka(net(p).abs()),
          ),
      ],
    );
  }

  static Json _costs(Json view) {
    if (!_may(view, 'see.money')) return _closed;
    final by = <String, int>{};
    for (final b in _running(view)) {
      final costs = (b['figures'] as Json)['costs_p'];
      if (costs is Map) costs.forEach((k, v) => by['$k'] = (by['$k'] ?? 0) + (v as int));
    }
    final top = by.entries.where((e) => e.value > 0).toList()..sort((a, b) => b.value.compareTo(a.value));
    if (top.isEmpty) return _nothing(tr('চলতি ব্যাচে কোনো খরচ লেখা নেই।', 'No cost is written for a running batch.'));
    final all = top.fold(0, (a, e) => a + e.value);
    return _say(
      tr(
        'বেশি খরচ: ${MoneyWords.line(top.first.key)}',
        'Most goes to: ${MoneyWords.line(top.first.key).toLowerCase()}',
      ),
      tr(
        'চলতি সব ব্যাচের শুরু থেকে মোট ${_taka(all)}।',
        '${_taka(all)} in all running batches since they began.',
      ),
      [
        for (final e in top)
          _line(
            'ui/receipt',
            MoneyWords.line(e.key),
            '${Say.fixed(Calc.partX10(part: e.value, whole: all) ?? 0, 1)}%',
            _taka(e.value),
          ),
      ],
    );
  }

  static Json _cash(Json view) {
    if (!_may(view, 'see.money')) return _closed;
    final a = Ahead.of(view, 30), purses = view['purses'];
    return _say(
      tr('আছে ${_taka(a['cash_p'] as int)}', '${_taka(a['cash_p'] as int)} in hand'),
      a['short_on'] == null
          ? tr('লেখা খরচ ধরলে ৩০ দিনে টান পড়বে না।', 'By what is written, it lasts for 30 days.')
          : tr(
              'লেখা খরচ ধরলে ${Say.date(a['short_on'] as String)} টাকায় টান পড়বে।',
              'By what is written, it runs short on ${Say.date(a['short_on'] as String)}.',
            ),
      [
        if (purses is Map)
          for (final e in purses.entries)
            _line('ui/wallet', MoneyWords.purse('${e.key}'), null, _taka(e.value as int)),
      ],
    );
  }

  static Json _weights(Json view) {
    final all = [
      for (final b in _running(view))
        if ((b['figures'] as Json)['avg_g'] != null) b,
    ];
    if (all.isEmpty) {
      return _nothing(tr('ব্যাচের ওজন লিখলে এখানে বলা যাবে।', 'Weigh a batch, and it can be told here.'));
    }
    return _say(
      tr('চলতি ব্যাচের গড় ওজন', 'Average weight of the running batches'),
      tr('শেষ যেদিন ওজন লেখা হয়েছে সেদিনের।', 'On the day it was last written.'),
      [
        for (final b in all)
          if (b['figures'] case final Map f)
            _line(
              'farm/weigh',
              '${b['name']}',
              Say.date('${f['avg_on']}'),
              '${Say.number(f['avg_g'] as int)} ${tr('গ্রাম', 'g')}',
            ),
      ],
    );
  }
}
