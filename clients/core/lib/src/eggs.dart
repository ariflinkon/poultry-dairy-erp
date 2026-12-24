import 'birds.dart';
import 'calc.dart';
import 'text.dart';
import 'today.dart';

/// A laying flock: its rate, what one egg costs, which eggs to sell first, and until when it pays (F031 to F037).
abstract final class Eggs {
  static const grades = ['good', 'cracked', 'small', 'dirty'];

  static String grade(String g) => switch (g) {
    'cracked' => tr('ফাটা', 'Cracked'),
    'small' => tr('ছোট', 'Small'),
    'dirty' => tr('নোংরা', 'Dirty'),
    _ => tr('ভালো', 'Good'),
  };

  static List<Json> _days(Json batch) => (batch['days'] as List).cast<Json>();
  static int _n(Json d, String k) => d[k] as int? ?? 0;

  static bool lays(Json batch) => (batch['figures'] as Json)['lay_from'] != null;

  /// Of the days on which eggs were written: by the hens alive then, and by the hens at the start.
  static List<Json> rates(Json batch, String today) {
    final hens = Birds.each(batch, today), start = (batch['figures'] as Json)['lay_hens'] as int? ?? 0;
    return [
      for (final d in _days(batch))
        if (_n(d, 'eggs') > 0)
          {
            'on': d['on'],
            'eggs': d['eggs'],
            'alive_x10': Calc.layRateX10(eggs: _n(d, 'eggs'), hens: hens[d['on']] ?? 0),
            'start_x10': Calc.layRateX10(eggs: _n(d, 'eggs'), hens: start),
          },
    ];
  }

  /// The weeks of the line, with the week of life and the rate by living hens, and the standard where there is one.
  static List<Json> weeks(Json batch, Json? standard) {
    final wanted = {
      for (final d in (standard?['days'] as List? ?? const []).cast<Map>())
        if (d['lay_x10'] != null) (d['day'] as int) ~/ 7: d['lay_x10'] as int,
    };
    return [
      for (final w in (batch['lay_weeks'] as List? ?? const []).cast<Json>())
        {
          'week': w['week'],
          'x10': Calc.layRateX10(eggs: w['eggs'] as int, hens: w['hen_days'] as int),
          'standard_x10': wanted[w['week']],
        },
    ];
  }

  /// What one egg cost over the last 30 days: feed, other costs, and the part of rearing the hens.
  static Json? cost(Json batch, String today, {int back = 30}) {
    final f = batch['figures'] as Json, plan = batch['plan'] is Map ? batch['plan'] as Map : const {};
    final lay = f['lay_from'] as String?;
    if (lay == null || f['cost_p'] == null) return null;
    final early = Calc.addDays(today, -back + 1), from = lay.compareTo(early) > 0 ? lay : early;
    final mine = _days(batch).where((d) => (d['on'] as String).compareTo(from) >= 0).toList();
    int sum(String k) => mine.fold(0, (a, d) => a + _n(d, k));
    final eggs = sum('eggs'), days = Calc.ageDays(placedOn: from, on: today) + 1, months = plan['lay_months'] as int?;
    final rear = f['rear_p'] as int? ?? 0;
    final part = months == null
        ? null
        : Calc.rearShare(costP: rear, endP: plan['end_p'] as int? ?? 0, months: months, days: days);
    return {
      'days': days,
      'eggs': eggs,
      'feed_p': sum('feed_p'),
      'other_p': sum('other_p'),
      'rear_p': part,
      'rear_all_p': rear,
      // Null for the part of rearing means that it is not in the sum, and the page says so.
      'each_p': Calc.eggCost(eggs: eggs, feedP: sum('feed_p'), otherP: sum('other_p'), rearP: part ?? 0),
      'feed_each_p': Calc.eggCost(eggs: eggs, feedP: sum('feed_p'), otherP: 0, rearP: 0),
    };
  }

  /// The eggs in store by the day on which they were collected. The oldest go first, so what is left are the newest.
  static List<Json> lots(Json batch) {
    final store = (batch['figures'] as Json)['egg_store'], out = <Json>[];
    if (store is! Map) return out;
    for (final g in grades) {
      var left = store[g] as int? ?? 0;
      for (final d in _days(batch).reversed) {
        if (left <= 0) break;
        final n = (d['grades'] is Map ? d['grades'] as Map : const {})[g] as int? ?? 0;
        if (n <= 0) continue;
        out.add({'grade': g, 'on': d['on'], 'n': n < left ? n : left});
        left -= n;
      }
      // Older than the days that are at hand.
      if (left > 0) out.add({'grade': g, 'on': null, 'n': left});
    }
    out.sort((a, b) => '${a['on'] ?? ''}'.compareTo('${b['on'] ?? ''}'));
    return out;
  }

  /// When the eggs of a day no longer pay the feed of that day, if the laying goes on falling as in the last four weeks.
  static Json? cull(Json batch, String today, int? priceP) {
    if (priceP == null || priceP < 1) return null;
    int? mean(int back, String key, {int times = 1}) {
      final from = Calc.addDays(today, -back - 6), to = Calc.addDays(today, -back);
      final l = _days(batch).where((d) {
        final on = d['on'] as String;
        return on.compareTo(from) >= 0 && on.compareTo(to) <= 0 && _n(d, key) > 0;
      }).toList();
      return l.length < 3 ? null : Calc.ratio([l.fold(0, (a, d) => a + _n(d, key)), times], [l.length]);
    }

    final now = mean(0, 'eggs', times: 100), before = mean(28, 'eggs', times: 100), feed = mean(0, 'feed_p');
    if (now == null || feed == null) return null;
    final need = Calc.ratio([feed, 100], [priceP]);
    return {
      'eggs_x100': now,
      'need_x100': need,
      'feed_p': feed,
      'income_p': Calc.ratio([now, priceP], [100]),
      'known': before != null,
      'days': before == null && now > need
          ? null
          : Calc.daysUntil(before: before ?? now, now: now, apart: 28, need: need),
    };
  }

  /// Words for [cull].
  static String cullWords(Json c, String today) {
    final days = c['days'] as int?;
    if (days == 0) {
      return tr(
        'এখনই ডিমের আয় খাদ্যের খরচের সমান বা নিচে। বাতিলের কথা ভাবার সময়।',
        'The eggs already bring no more than the feed costs. Time to think of selling the hens.',
      );
    }
    if (days == null) {
      return c['known'] == true
          ? tr(
              'ডিম কমছে না, আর আয় খাদ্যের খরচের ওপরে। এখন বাতিলের কারণ নেই।',
              'The laying is not falling and pays the feed. No reason to sell the hens now.',
            )
          : tr(
              'আয় খাদ্যের খরচের ওপরে। কত দিন থাকবে তা বলতে আরও চার সপ্তাহের হিসাব লাগবে।',
              'The eggs pay the feed. For how long can be said after four more weeks.',
            );
    }
    return days > 365
        ? tr('এক বছরের মধ্যে আয় খাদ্যের খরচের নিচে নামবে না।', 'It stays above the cost of feed for more than a year.')
        : tr(
            'এভাবে কমলে ${Say.date(Calc.addDays(today, days))}-এর দিকে ডিমের আয় খাদ্যের খরচের নিচে নামবে।',
            'Falling like this, the eggs stop paying the feed around ${Say.date(Calc.addDays(today, days))}.',
          );
  }

  /// Hours of light: the step that holds on this day of life, and the next one (F035).
  static Json? light(Json batch, String today) {
    final plan = batch['plan'], age = Calc.ageDays(placedOn: batch['placed_on'] as String, on: today);
    final steps = [...(plan is Map ? plan['light'] as List? ?? const [] : const []).cast<Map>()]
      ..sort((a, b) => (a['day'] as int).compareTo(b['day'] as int));
    if (steps.isEmpty) return null;
    final now = steps.where((s) => (s['day'] as int) <= age).lastOrNull,
        next = steps.where((s) => (s['day'] as int) > age).firstOrNull;
    return {
      'now_min': now?['min'],
      'next_min': next?['min'],
      'next_on': next == null ? null : Calc.addDays(batch['placed_on'] as String, next['day'] as int),
    };
  }

  static String hours(int min) => min % 60 == 0
      ? tr('${Say.number(min ~/ 60)} ঘণ্টা', '${min ~/ 60} hours')
      : tr('${Say.number(min ~/ 60)} ঘণ্টা ${Say.number(min % 60)} মিনিট', '${min ~/ 60} h ${min % 60} min');
}

/// The small hatchery (F038).
abstract final class Hatching {
  /// Days from setting to hatching, as a start that the farmer can change.
  static const days = {'hen': 21, 'duck': 28, 'quail': 18, 'other': 21};
  static const species = ['hen', 'duck', 'quail', 'other'];

  static String name(String s) => switch (s) {
    'hen' => tr('মুরগি', 'Hen'),
    'duck' => tr('হাঁস', 'Duck'),
    'quail' => tr('কোয়েল', 'Quail'),
    _ => tr('অন্য পাখি', 'Other birds'),
  };

  static Json of(Json h) {
    final eggs = h['eggs'] as int,
        clear = h['clear'] as int?,
        dead = h['dead'] as int? ?? 0,
        out = h['hatched'] as int?;
    return {
      'check_on': Calc.addDays(h['set_on'] as String, h['check_day'] as int),
      'out_on': Calc.addDays(h['set_on'] as String, h['days'] as int),
      'fertile_x10': clear == null ? null : Calc.partX10(part: eggs - clear, whole: eggs),
      'of_all_x10': out == null ? null : Calc.partX10(part: out, whole: eggs),
      'of_fertile_x10': out == null || clear == null ? null : Calc.partX10(part: out, whole: eggs - clear),
      'left': eggs - (clear ?? 0) - dead,
    };
  }
}
