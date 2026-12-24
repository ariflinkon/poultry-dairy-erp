import 'calc.dart';
import 'holds.dart';
import 'owner.dart';
import 'text.dart';
import 'today.dart';

List<Json> _rows(Object? v) => (v as List? ?? const []).cast<Json>();

/// What a batch can tell about the days to come (F025). Everything can be changed by the farmer before it is used.
abstract final class KeepOrSell {
  static const days = 7;

  /// What the last days of this batch say. A value that they do not say stays null and is never invented.
  static Json guess(Json view, Json batch) {
    final f = batch['figures'] as Json, today = view['today'] as String, all = _rows(batch['days']);
    final weighed = [
      for (final d in all)
        if (d['weight_g'] != null) d,
    ];
    final last = weighed.lastOrNull, before = weighed.length > 1 ? weighed[weighed.length - 2] : null;
    int? gain;
    if (last != null && before != null) {
      final apart = Calc.ageDays(placedOn: before['on'] as String, on: last['on'] as String);
      final more = (last['weight_g'] as int) - (before['weight_g'] as int);
      if (apart > 0 && more > 0) gain = Calc.ratio([more], [apart]);
    }
    final since = last == null ? 0 : Calc.ageDays(placedOn: last['on'] as String, on: today);
    final fed = all.where((d) => (d['feed_g'] as int? ?? 0) > 0 && (d['on'] as String).compareTo(today) < 0).toList();
    final three = fed.skip(fed.length > 3 ? fed.length - 3 : 0).toList();
    int sum(Iterable<Json> l, String k) => l.fold(0, (a, d) => a + (d[k] as int? ?? 0));
    final birds = Birds.each(batch, today), left = f['left'] as int;
    final mouths = three.fold(0, (a, d) => a + (birds[d['on']] ?? left));
    final week = all.where((d) => (d['on'] as String).compareTo(Calc.addDays(today, -7)) >= 0);
    final written = week.where((d) => d['written'] == true).length;
    final feedG = sum(three, 'feed_g'), feedP = sum(three, 'feed_p');
    return {
      'birds': left,
      'avg_g': last == null ? null : (last['weight_g'] as int) + (gain ?? 0) * since,
      // The weight of today is an estimate when the last weighing was earlier.
      'weighed_on': last?['on'],
      'gain_g': gain,
      'feed_g': mouths > 0 ? Calc.ratio([feedG], [mouths]) : null,
      'feed_price_p': feedG > 0 && feedP > 0 ? Calc.ratio([feedP, 1000], [feedG]) : null,
      'death_100k': written > 0 && left > 0 ? Calc.ratio([sum(week, 'dead'), 100000], [left, written]) : 0,
      'other_p': 0,
    };
  }

  /// Day by day for a week: what keeping the birds one more day brings, and all of it together. With [step] the price
  /// moves by that much every day. Null when something that is needed is not known.
  static Json? work(Json view, Json batch, Json d) {
    final birds = d['birds'] as int?, avg = d['avg_g'] as int?, gain = d['gain_g'] as int?, feed = d['feed_g'] as int?;
    final feedP = d['feed_price_p'] as int?, price = d['price_p'] as int?;
    if (birds == null || birds < 1 || avg == null || gain == null || feed == null || feedP == null || price == null) {
      return null;
    }
    final death = d['death_100k'] as int? ?? 0, step = d['step_p'] as int? ?? 0, today = view['today'] as String;
    final rows = <Json>[];
    var here = birds, sum = 0, best = 0, most = 0;
    // A lock of a medicine comes before every calculation.
    final free = _freeIn(view, batch, today);
    int? bestFree = free == 0 ? 0 : null;
    var mostFree = 0;
    for (var i = 1; i <= days; i++) {
      final one = Calc.keepOneDay(
        birds: here,
        avgG: avg + gain * (i - 1),
        gainG: gain,
        feedG: feed,
        feedPriceP: feedP,
        otherP: d['other_p'] as int? ?? 0,
        deathPer100k: death,
        priceTodayP: _least(price + step * (i - 1)),
        priceTomorrowP: _least(price + step * i),
      );
      sum += one.gainP;
      here = Calc.ratio([here, 100000 - death], [100000]);
      if (sum > most) (best, most) = (i, sum);
      if (free != null && i >= free && (bestFree == null || sum > mostFree)) (bestFree, mostFree) = (i, sum);
      rows.add({
        'day': i,
        'on': Calc.addDays(today, i),
        'gain_p': one.gainP,
        'sum_p': sum,
        'avg_g': avg + gain * i,
        'price_p': _least(price + step * i),
        'held': free == null || i < free,
      });
    }
    return {
      'rows': rows,
      'best': best,
      'best_p': most,
      'held': free != 0,
      'unknown': free == null,
      'free_in': free,
      // The best day among those on which selling is allowed.
      'best_free': bestFree,
      'value_p': Calc.amount(qty: birds * avg, priceP: price),
      'verdict': (batch['figures'] as Json)['no_loss_price_p'] is int
          ? Calc.saleVerdict(priceP: price, costP: (batch['figures'] as Json)['no_loss_price_p'] as int)
          : null,
    };
  }

  static int _least(int p) => p < 0 ? 0 : p;

  /// In how many days the meat is free: 0 today, null when a period is not known.
  static int? _freeIn(Json view, Json batch, String today) {
    var most = 0;
    for (final h in Holds.on(_rows(view['holds']), product: 'meat', date: today, batchId: batch['id'] as String)) {
      final from = Calc.withdrawal(lastDose: h['last_dose_on'] as String, days: h['meat_days'] as int?).freeFrom;
      if (from == null) return null;
      final n = Calc.ageDays(placedOn: today, on: from);
      if (n > most) most = n;
    }
    return most;
  }

  /// One sentence that says what the sum says, and no more than that.
  static String words(Json r) {
    if (r['unknown'] == true) {
      return tr(
        'ওষুধের পর কত দিন বিক্রি বন্ধ, তা জানা নেই। আগে ডাক্তারকে জিজ্ঞেস করে লিখুন।',
        'How long the medicine holds the sale is not known. Ask the vet first and write it down.',
      );
    }
    final best = r['best_free'] as int?;
    if (best == null) {
      return tr(
        'আগামী ৭ দিনের মধ্যে বেচা যাবে না, ওষুধের মেয়াদ চলছে।',
        'No sale within 7 days, a withdrawal period is running.',
      );
    }
    if (best == 0) {
      return tr('হিসাব বলছে, রাখলে লাভ বাড়ে না। আজ বেচা ভালো।', 'By this sum, keeping them brings nothing more.');
    }
    final sum = (r['rows'] as List).cast<Json>()[best - 1]['sum_p'] as int;
    return sum > 0
        ? tr(
            'হিসাব বলছে, ${Say.days(best)} রাখলে প্রায় ${Say.taka(_round(sum), short: true)} বেশি থাকে।',
            'By this sum, ${Say.days(best)} more leave about ${Say.taka(_round(sum), short: true)} more.',
          )
        : tr(
            'ওষুধের মেয়াদ শেষে ${Say.days(best)} পর বেচা যাবে, তাতে প্রায় ${Say.taka(_round(-sum), short: true)} কম থাকে।',
            'They may be sold in ${Say.days(best)}, and that leaves about ${Say.taka(_round(-sum), short: true)} less.',
          );
  }

  /// An estimate is not said to the paisa.
  static int _round(int p) => Calc.ratio([p], [10000]) * 10000;
}

abstract final class Birds {
  /// How many birds there were at the end of each of the last days, worked back from now.
  static Map<String, int> each(Json batch, String today) {
    final days = {for (final d in _rows(batch['days'])) d['on'] as String: d};
    final placed = batch['placed_on'] as String, out = <String, int>{};
    var n = (batch['figures'] as Json)['left'] as int;
    for (var i = 0; i <= 60; i++) {
      final on = Calc.addDays(today, -i);
      if (on.compareTo(placed) < 0) break;
      out[on] = n;
      final d = days[on];
      if (d == null) continue;
      int of(String k) => d[k] as int? ?? 0;
      n += of('dead') + of('culled') + of('sold') + of('moved') - of('came');
    }
    return out;
  }

  /// The last finished batch of the same kind that was weighed, to draw behind this one (F023).
  static Json? before(Json view, Json batch) => _rows(view['past'])
      .where(
        (p) =>
            p['kind'] == batch['kind'] &&
            p['id'] != batch['id'] &&
            ((p['figures'] as Json)['weights'] as List? ?? const []).length > 1,
      )
      .firstOrNull;

  static const signs = [
    'unknown', 'sudden', 'heat', 'crushed', 'weak', 'legs', 'belly', 'droppings', 'breathing', 'injury', 'predator', //
  ];

  static String sign(String s) => switch (s) {
    'sudden' => tr('হঠাৎ মরেছে', 'Died suddenly'),
    'heat' => tr('গরমে হাঁপাচ্ছিল', 'Panting in the heat'),
    'crushed' => tr('চাপা পড়েছে', 'Crushed in a heap'),
    'weak' => tr('দুর্বল, ছোট', 'Weak and small'),
    'legs' => tr('পায়ে সমস্যা', 'Trouble with the legs'),
    'belly' => tr('পেট ফোলা', 'Swollen belly'),
    'droppings' => tr('পাতলা বা রক্ত পায়খানা', 'Loose or bloody droppings'),
    'breathing' => tr('শ্বাসকষ্ট, কাশি', 'Trouble breathing, cough'),
    'injury' => tr('আঘাত বা ঠোকর', 'Injury or pecking'),
    'predator' => tr('শিয়াল, বেজি বা ইঁদুর', 'Fox, mongoose or rat'),
    _ => tr('জানা নেই', 'Not known'),
  };

  static String signIcon(String s) => switch (s) {
    'sudden' => 'ui/lightning',
    'heat' => 'ui/sun',
    'crushed' => 'farm/heap',
    'weak' => 'farm/chick',
    'legs' => 'farm/bird-leg',
    'belly' => 'farm/belly',
    'droppings' => 'ui/drop',
    'breathing' => 'ui/wind',
    'injury' => 'ui/first-aid-kit',
    'predator' => 'farm/fox',
    _ => 'ui/question',
  };

  /// Deaths by what was seen, over the last [back] days: which sign, how many, and in which shed.
  /// What nobody wrote a sign for counts as not known.
  static Json deaths(Json view, {int back = 30, String? batchId}) {
    final from = Calc.addDays(view['today'] as String, -back + 1), all = <String, int>{}, sheds = <Json>[];
    var dead = 0;
    for (final b in _rows(view['batches'])) {
      if (batchId != null && b['id'] != batchId) continue;
      final mine = <String, int>{}, days = <Json>[];
      var sum = 0;
      for (final d in _rows(b['days'])) {
        final n = d['dead'] as int? ?? 0;
        if (n == 0 || (d['on'] as String).compareTo(from) < 0) continue;
        final seen = {
          for (final e in (d['signs'] is Map ? d['signs'] as Map : const {}).entries) e.key as String: e.value as int,
        };
        final rest = n - seen.values.fold<int>(0, (a, x) => a + x);
        if (rest > 0) seen['unknown'] = (seen['unknown'] ?? 0) + rest;
        seen.forEach((k, v) => mine[k] = (mine[k] ?? 0) + v);
        days.add({'on': d['on'], 'dead': n, 'signs': seen});
        sum += n;
      }
      if (sum == 0) continue;
      mine.forEach((k, v) => all[k] = (all[k] ?? 0) + v);
      dead += sum;
      sheds.add({'batch_id': b['id'], 'dead': sum, 'signs': mine, 'days': days});
    }
    final order = all.entries.toList()..sort((a, b) => b.value != a.value ? b.value - a.value : a.key.compareTo(b.key));
    return {
      'dead': dead,
      'signs': [
        for (final e in order) {'sign': e.key, 'n': e.value, 'x10': Calc.partX10(part: e.value, whole: dead)},
      ],
      'sheds': sheds,
    };
  }

  static const broods = ['even', 'huddled', 'far', 'side'];

  /// Where the chicks lie on a round of 100 by 100 with the heat in the middle, for the picture.
  static List<List<int>> broodDots(String sign) => switch (sign) {
    'huddled' => const [
      [50, 50],
      [42, 46],
      [57, 44],
      [46, 57],
      [57, 56],
      [36, 53],
      [50, 39],
      [64, 51],
      [51, 65],
      [41, 63],
      [61, 64],
      [38, 40],
      [63, 39], [32, 60], //
    ],
    'far' => const [
      [50, 8],
      [68, 12],
      [83, 23],
      [92, 39],
      [93, 57],
      [85, 75],
      [70, 88],
      [51, 93],
      [32, 89],
      [16, 77],
      [7, 59],
      [8, 40],
      [17, 23], [32, 12], //
    ],
    'side' => const [
      [84, 34],
      [90, 45],
      [92, 57],
      [86, 68],
      [77, 77],
      [80, 45],
      [82, 56],
      [76, 66],
      [72, 36],
      [71, 55],
      [68, 80],
      [66, 69],
      [78, 26], [68, 46], //
    ],
    _ => const [
      [50, 26],
      [70, 20],
      [30, 21],
      [84, 40],
      [16, 40],
      [70, 46],
      [31, 47],
      [50, 70],
      [68, 66],
      [30, 68],
      [84, 62],
      [15, 62],
      [62, 86], [38, 87], //
    ],
  };

  static String brood(String sign) => switch (sign) {
    'huddled' => tr('গাদাগাদি করে আছে', 'Huddled together'),
    'far' => tr('তাপ থেকে দূরে ছড়ানো', 'Far from the heat'),
    'side' => tr('এক পাশে জড়ো', 'All on one side'),
    _ => tr('সমান ছড়ানো', 'Spread evenly'),
  };

  static String broodMeans(String sign) => switch (sign) {
    'huddled' => tr('ঠান্ডা লাগছে। তাপ বাড়ান বা ব্রুডার নামান।', 'They are cold. More heat, or the brooder lower.'),
    'far' => tr('বেশি গরম। তাপ কমান বা ব্রুডার তুলুন।', 'Too warm. Less heat, or the brooder higher.'),
    'side' => tr(
      'এক দিক থেকে বাতাস আসছে, বা আলো সমান নয়। পর্দা দেখুন।',
      'A draught, or uneven light. See to the curtains.',
    ),
    _ => tr('তাপ ঠিক আছে।', 'The warmth is right.'),
  };
}

/// How a finished batch did, beside the earlier ones of the same kind (F027).
abstract final class ReportCard {
  static const _few = 5;

  /// [batch] is one of the closed batches, or a running one whose birds are all gone.
  static Json of(Json view, Json batch) {
    final f = batch['figures'] as Json, placed = f['placed'] as int;
    final earlier = _rows(view['past'])
        .where(
          (p) =>
              p['kind'] == batch['kind'] &&
              p['id'] != batch['id'] &&
              (p['placed_on'] as String).compareTo(batch['placed_on'] as String) < 0,
        )
        .take(_few)
        .toList();
    int? each(Json g, String key) => switch (key) {
      'profit_each_p' => g['profit_p'] is int ? Calc.ratio([g['profit_p'] as int], [g['placed'] as int]) : null,
      _ => g[key] as int?,
    };
    final lines = <Json>[];
    for (final (key, low) in const [
      ('profit_each_p', false),
      ('fcr_x100', true),
      ('death_x10', true),
      ('epef', false),
      ('cost_per_kg_p', true),
      ('age_days', null),
    ]) {
      final mine = each(f, key);
      if (mine == null) continue;
      final others = [for (final p in earlier) ?each(p['figures'] as Json, key)];
      final avg = others.isEmpty ? null : Calc.ratio([others.fold(0, (a, b) => a + b)], [others.length]);
      lines.add({
        'key': key,
        'value': mine,
        'before': avg,
        'better': avg == null || low == null || avg == mine ? null : (mine < avg) == low,
      });
    }
    final costs = f['costs_p'] is Map ? f['costs_p'] as Map : const {};
    final top = costs.entries.where((e) => (e.value as int) > 0).toList()
      ..sort((a, b) => (b.value as int).compareTo(a.value as int));
    return {
      'lines': lines,
      'earlier': earlier.length,
      'costs': [
        for (final e in top)
          {'kind': e.key, 'p': e.value, 'x10': Calc.partX10(part: e.value as int, whole: f['cost_p'] as int)},
      ],
      'next': _next(batch, lines, placed),
    };
  }

  static String name(String key) => switch (key) {
    'profit_each_p' => tr('প্রতি মুরগিতে লাভ', 'Profit of one bird'),
    'fcr_x100' => tr('১ কেজিতে খাদ্য', 'Feed for 1 kg'),
    'death_x10' => tr('মৃত্যুহার', 'Deaths'),
    'epef' => tr('ব্যাচের নম্বর (EPEF)', 'Score of the batch (EPEF)'),
    'cost_per_kg_p' => tr('১ কেজির খরচ', 'Cost of 1 kg'),
    'gain_x10' => tr('দিনে বেড়েছে', 'Gain in a day'),
    _ => tr('কত দিন ছিল', 'Days'),
  };

  static String say(String key, int v) => switch (key) {
    'profit_each_p' || 'cost_per_kg_p' => Say.taka(v),
    'fcr_x100' => '${Say.fixed(v, 2)} ${tr('কেজি', 'kg')}',
    'death_x10' => '${Say.fixed(v, 1)}%',
    'age_days' => Say.days(v),
    'gain_x10' => '${Say.fixed(v, 1)} ${tr('গ্রাম', 'g')}',
    _ => Say.number(v),
  };

  /// What to look at in the next batch: only what the numbers of this one show.
  static List<String> _next(Json batch, List<Json> lines, int placed) {
    final f = batch['figures'] as Json, out = <String>[];
    bool worse(String key) => lines.any((l) => l['key'] == key && l['better'] == false);
    final signs = (f['signs'] is Map ? f['signs'] as Map : const {}).entries.where((e) => e.key != 'unknown').toList()
      ..sort((a, b) => (b.value as int).compareTo(a.value as int));
    if (worse('death_x10')) {
      out.add(
        signs.isEmpty
            ? tr(
                'মৃত্যু আগের চেয়ে বেশি, আর লক্ষণ লেখা নেই। পরের ব্যাচে কী দেখে মরছে তা লিখুন।',
                'More died than before, and no signs were written. Write them in the next batch.',
              )
            : tr(
                'মৃত্যু আগের চেয়ে বেশি। বেশি লেখা হয়েছে: ${Birds.sign('${signs.first.key}')} (${Say.number(signs.first.value as int)}টি)।',
                'More died than before. Seen most: ${Birds.sign('${signs.first.key}').toLowerCase()} (${signs.first.value}).',
              ),
      );
    }
    if (worse('fcr_x100')) {
      out.add(
        tr(
          '১ কেজি ওজনে খাদ্য বেশি লেগেছে। খাদ্যের পাত্রের উচ্চতা, অপচয় আর ওজন নেওয়ার দিন মিলিয়ে দেখুন।',
          'One kilogram took more feed. Look at the height of the feeders, at waste, and weigh more often.',
        ),
      );
    }
    if (worse('cost_per_kg_p') && !worse('fcr_x100')) {
      out.add(
        tr(
          '১ কেজির খরচ বেড়েছে, কিন্তু খাদ্যের পরিমাণ বাড়েনি। বাচ্চা, খাদ্যের দাম আর অন্য খরচ মিলিয়ে দেখুন।',
          'One kilogram cost more, though not for more feed. Compare the price of chicks, of feed and the other costs.',
        ),
      );
    }
    if ((f['missing_days'] as int? ?? 0) > 0) {
      out.add(
        tr(
          'কিছু দিনের হিসাব লেখা হয়নি, তাই ফল আনুমানিক।',
          'Some days were not written, so the figures are estimates.',
        ),
      );
    }
    return out;
  }
}

/// Which hatchery, feed, shed or season did better on this farm, from its own finished batches (F030, F128).
abstract final class Compare {
  /// Fewer batches than this say nothing.
  static const least = 3;

  static Json by(Json view, String what, String kind) {
    final groups = <String, List<Json>>{};
    for (final p in _rows(view['past']).where((p) => p['kind'] == kind)) {
      final key = switch (what) {
        'hatchery' => p['hatchery_id'] as String?,
        'shed' => p['unit_id'] as String?,
        'season' => Seasons.of(p['placed_on'] as String),
        _ => _feed(view, p),
      };
      if (key != null) (groups[key] ??= []).add(p['figures'] as Json);
    }
    String? name(String id) => switch (what) {
      'feed' => id,
      'season' => Seasons.name(id),
      _ =>
        _rows(view[what == 'shed' ? 'units' : 'parties']).where((x) => x['id'] == id).firstOrNull?['name'] as String?,
    };
    int? mean(List<Json> l, int? Function(Json) of) {
      final v = [for (final f in l) ?of(f)];
      return v.isEmpty ? null : Calc.ratio([v.fold(0, (a, b) => a + b)], [v.length]);
    }

    final rows = <Json>[
      for (final e in groups.entries)
        {
          'key': e.key,
          'name': name(e.key) ?? tr('নাম নেই', 'No name'),
          'batches': e.value.length,
          'enough': e.value.length >= least,
          'fcr_x100': mean(e.value, (f) => f['fcr_x100'] as int?),
          'death_x10': mean(e.value, (f) => f['death_x10'] as int?),
          'profit_each_p': mean(
            e.value,
            (f) => f['profit_p'] is int ? Calc.ratio([f['profit_p'] as int], [f['placed'] as int]) : null,
          ),
        },
    ];
    final ready = rows.where((r) => r['enough'] == true).toList();
    int score(Json r) => r['profit_each_p'] as int? ?? -(r['fcr_x100'] as int? ?? 1 << 30);
    rows.sort((a, b) => a['enough'] != b['enough'] ? (a['enough'] == true ? -1 : 1) : score(b).compareTo(score(a)));
    return {'rows': rows, 'enough': ready.length >= 2, 'least': least};
  }

  /// The feed that a batch ate most of, by its maker, or by its name when no maker is written.
  static String? _feed(Json view, Json p) {
    final feeds = (p['figures'] as Json)['feeds'], sums = <String, int>{};
    if (feeds is! Map) return null;
    for (final e in feeds.entries) {
      final item = _rows(view['items']).where((i) => i['id'] == e.key).firstOrNull;
      if (item == null) continue;
      final key = (item['maker'] ?? item['name']) as String;
      sums[key] = (sums[key] ?? 0) + (e.value as int);
    }
    return sums.isEmpty ? null : sums.entries.reduce((a, b) => b.value > a.value ? b : a).key;
  }
}

/// When to put chicks in for a day on which one wants to sell, and what that takes (F029).
abstract final class BatchPlans {
  static Json suggest(Json view, {required String kind, required String sellOn, required int birds, int? days}) {
    final mine = _rows(view['past']).where((p) => p['kind'] == kind).take(5).map((p) => p['figures'] as Json).toList();
    int? mean(Iterable<int> v) => v.isEmpty ? null : Calc.ratio([v.fold(0, (a, b) => a + b)], [v.length]);
    final age = days ?? mean(mine.map((f) => f['age_days'] as int));
    final each = mean([
      for (final f in mine)
        if (f['cost_p'] is int && (f['placed'] as int) > 0) Calc.ratio([f['cost_p'] as int], [f['placed'] as int]),
    ]);
    return {
      'days': age,
      'batches': mine.length,
      'place_on': age == null ? null : Calc.addDays(sellOn, -age),
      'late': age != null && Calc.addDays(sellOn, -age).compareTo(view['today'] as String) < 0,
      'each_p': each,
      'cost_p': each == null ? null : each * birds,
    };
  }

  /// The feasts of the coming year and a half, by the table of the moon calendar.
  static List<Json> feasts(String today) {
    final year = Calc.ageDays(placedOn: '0622-07-19', on: today) * 10000 ~/ 3543671;
    final list = <Json>[
      for (var y = year; y <= year + 3; y++)
        for (final (what, month, day) in const [('ramadan', 9, 1), ('fitr', 10, 1), ('adha', 12, 10)])
          {'what': what, 'on': Calc.moonDay(year: y, month: month, day: day)},
    ];
    final last = Calc.addDays(today, 540);
    return [
      for (final f in list)
        if ((f['on'] as String).compareTo(today) > 0 && (f['on'] as String).compareTo(last) <= 0)
          {...f, 'name': feast(f['what'] as String)},
    ];
  }

  static String feast(String what) => switch (what) {
    'ramadan' => tr('রমজান শুরু', 'Ramadan begins'),
    'fitr' => tr('ঈদুল ফিতর', 'Eid al-Fitr'),
    _ => tr('ঈদুল আজহা', 'Eid al-Adha'),
  };
}
