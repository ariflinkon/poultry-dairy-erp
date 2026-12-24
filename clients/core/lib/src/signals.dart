import 'calc.dart';

/// Early signals of a flock (F072, F079): the last written day against the flock's own seven days before it, for each
/// living bird. A signal is no disease. The server works out the same (app/Farm/Signals.php).
abstract final class Signals {
  /// Fewer dead than this in one day are no signal, however few there were before.
  static const _deadLeast = 5, _deadTimes = 3;

  static Map<String, dynamic>? flock(Map<String, dynamic> batch, String today, int limit) {
    final all = {for (final d in (batch['days'] as List? ?? const []).cast<Map>()) d['on'] as String: d};
    final days = {
      for (final MapEntry(key: on, value: d) in all.entries)
        if (d['written'] == true || d['eggs'] != null) on: d,
    };
    final on = days.containsKey(today) ? today : Calc.addDays(today, -1);
    final left = (batch['figures'] as Map?)?['left'] as int?;
    if (!days.containsKey(on) || left == null) return null;
    int n(Map? d, String what) => d?[what] as int? ?? 0;

    // The birds at the start of each day, counted back from now. Fewer birds eat less, and that is no signal.
    final birds = <String, int>{}, first = Calc.addDays(on, -7);
    var count = left;
    for (var d = today; d.compareTo(first) >= 0; d = Calc.addDays(d, -1)) {
      final day = all[d];
      count += n(day, 'dead') + n(day, 'culled') + n(day, 'sold') + n(day, 'moved') - n(day, 'came');
      birds[d] = count;
    }
    int? each(String d, String what) {
      final v = days[d]?[what] as int?;
      return v != null && birds[d]! > 0 ? Calc.ratio([v, 1000], [birds[d]!]) : null;
    }

    List<int?> line(int? Function(String on) of) => [for (var i = 7; i > 0; i--) of(Calc.addDays(on, -i))];
    final change = <String, int>{};
    var estimated = false;
    for (final (field, name) in const [('feed_g', 'feed'), ('water_ml', 'water'), ('eggs', 'eggs')]) {
      final now = each(on, field);
      if (now == null) continue;
      final trend = Calc.trend(today: now, last7: line((d) => each(d, field)), limitPercent: limit);
      if (trend.signal != 'low') continue;
      change[name] = trend.changeX10!;
      estimated = estimated || trend.estimated;
    }
    // Water for each kilogram of feed: a flock that suddenly drinks more is looked at as well.
    int? thirst(String d) {
      final water = days[d]?['water_ml'] as int?, feed = n(days[d], 'feed_g');
      return water != null && feed > 0 ? Calc.ratio([water, 1000], [feed]) : null;
    }

    final now = change.containsKey('feed') ? null : thirst(on);
    if (now != null) {
      final trend = Calc.trend(today: now, last7: line(thirst), limitPercent: 2 * limit);
      if (trend.signal == 'high') {
        change['water_high'] = trend.changeX10!;
        estimated = estimated || trend.estimated;
      }
    }
    final dead = n(days[on], 'dead');
    final before = [...line((d) => days.containsKey(d) ? n(days[d], 'dead') : null).whereType<int>()];
    if (dead >= _deadLeast &&
        before.length >= 3 &&
        dead * before.length >= _deadTimes * before.fold(0, (a, b) => a + b)) {
      change['dead'] = dead;
    }
    return change.isEmpty
        ? null
        : {
            'on': on,
            'what': [...change.keys],
            'change': change,
            'estimated': estimated,
          };
  }
}
