import 'calc.dart';
import 'today.dart';

/// One day of a batch. [weighed] is false when the weight is drawn between two weighings.
typedef FlockDay = ({int day, int grams, bool weighed, int? fcrX100, int? noLossP});

/// The line of the flock from what is written: known weighings, and estimates only between two of them.
List<FlockDay> flockDays(Json batch) {
  final placed = batch['placed_on'] as String, days = (batch['days'] as List).cast<Json>();
  final known = [
    for (final d in days)
      if (d['weight_g'] != null)
        (day: Calc.ageDays(placedOn: placed, on: d['on'] as String), grams: d['weight_g'] as int),
  ];
  if (known.isEmpty) return const [];
  final f = batch['figures'] as Json, start = f['placed'] as int;
  // For a batch from the middle, or one that is partly sold, the days alone do not say how much feed one kilogram took.
  final whole =
      batch['counted_from'] == placed &&
      (f['sold'] as int? ?? 0) == 0 &&
      (f['moved'] as int? ?? 0) == 0 &&
      (f['age_days'] as int) <= 60;
  int upTo(int day, String key) => days
      .where((d) => Calc.ageDays(placedOn: placed, on: d['on'] as String) <= day)
      .fold(0, (a, d) => a + (d[key] as int? ?? 0));
  return [
    for (var i = 0; i < known.length; i++)
      for (var day = known[i].day; day < (i == known.length - 1 ? known[i].day + 1 : known[i + 1].day); day++)
        () {
          final a = known[i], b = i == known.length - 1 ? a : known[i + 1];
          final grams = day == a.day
              ? a.grams
              : a.grams +
                    Calc.ratio([(b.grams - a.grams).abs(), day - a.day], [b.day - a.day]) *
                        (b.grams < a.grams ? -1 : 1);
          final feed = whole ? upTo(day, 'feed_g') : 0;
          return (
            day: day,
            grams: grams,
            weighed: day == a.day,
            fcrX100: feed == 0
                ? null
                : Calc.fcrX100(feedG: feed, weightG: (start - upTo(day, 'dead') - upTo(day, 'culled')) * grams),
            noLossP: null as int?,
          );
        }(),
  ];
}
