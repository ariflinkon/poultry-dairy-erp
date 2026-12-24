import 'calc.dart';

/// One ingredient of a mix: what a kilogram costs, what it holds in hundredths of a percent, and how much of the mix it may be.
typedef Ingredient = ({String id, int priceP, Map<String, int> holds, int? mostX10});

/// The cheapest mix that keeps every limit (F068). The values and the limits come from the farmer with their source; an
/// ingredient whose value for a limit is not known cannot be used, because an unknown value is not zero.
abstract final class Mix {
  static const _tiny = 1e-9;

  /// Grams of each ingredient in 100 kg. When it cannot be done, [fails] names the limits that stand in the way:
  /// those that no mix of these reaches, or all when each alone could be met but not together.
  static ({Map<String, int> grams, int kgP, Map<String, int> holds, List<String> fails, List<String> unknown}) cheapest(
    List<Ingredient> all, {
    Map<String, int> least = const {},
    Map<String, int> most = const {},
  }) {
    final asked = {...least.keys, ...most.keys};
    final use = [
      for (final i in all)
        if (asked.every(i.holds.containsKey)) i,
    ];
    final unknown = [
      for (final i in all)
        if (!use.contains(i)) i.id,
    ];
    ({Map<String, int> grams, int kgP, Map<String, int> holds, List<String> fails, List<String> unknown}) no(
      List<String> fails,
    ) => (grams: const {}, kgP: 0, holds: const {}, fails: fails, unknown: unknown);
    if (use.isEmpty) return no(const ['nothing']);

    List<double>? solve(List<double> cost, Map<String, int> least, Map<String, int> most) {
      final rows = <(List<double>, double, bool)>[];
      void under(double Function(Ingredient i) a, double b) => rows.add(([for (final i in use) a(i)], b, false));
      for (final MapEntry(key: k, value: v) in least.entries) {
        under((i) => -i.holds[k]!.toDouble(), -v.toDouble());
      }
      for (final MapEntry(key: k, value: v) in most.entries) {
        under((i) => i.holds[k]!.toDouble(), v.toDouble());
      }
      for (final x in use) {
        if (x.mostX10 != null) under((i) => identical(i, x) ? 1 : 0, x.mostX10! / 1000);
      }
      rows.add(([for (final _ in use) 1.0], 1, true));
      return _simplex(cost, rows);
    }

    final price = [for (final i in use) i.priceP.toDouble()];
    final part = solve(price, least, most);
    if (part == null) {
      final alone = [
        for (final MapEntry(key: k, value: v) in least.entries)
          if (solve(price, {k: v}, const {}) == null) k,
        for (final MapEntry(key: k, value: v) in most.entries)
          if (solve(price, const {}, {k: v}) == null) k,
      ];
      return no(alone.isNotEmpty ? alone : [...asked, if (asked.isEmpty) 'together']);
    }
    // Whole grams of 100 kg that add up to it; the largest part takes what the rounding leaves.
    final grams = {for (final (n, i) in use.indexed) i.id: (part[n] * 100000).round()}..removeWhere((_, g) => g == 0);
    final big = grams.entries.reduce((a, b) => b.value > a.value ? b : a).key;
    grams[big] = grams[big]! + 100000 - grams.values.fold(0, (a, b) => a + b);
    final by = {for (final i in use) i.id: i};
    int of(int Function(Ingredient i) f) {
      var sum = 0;
      for (final MapEntry(:key, :value) in grams.entries) {
        sum += f(by[key]!) * value;
      }
      return Calc.ratio([sum], [100000]);
    }

    final known = by.values
        .where((i) => grams.containsKey(i.id))
        .map((i) => i.holds.keys.toSet())
        .reduce((a, b) => a.intersection(b));
    return (
      grams: grams,
      kgP: of((i) => i.priceP),
      holds: {for (final k in known) k: of((i) => i.holds[k]!)},
      fails: const [],
      unknown: unknown,
    );
  }

  /// Minimises cost·x with x ≥ 0 under rows (a, b, equal) of a·x ≤ b or a·x = b. Null when nothing fits.
  /// Two phases; always the first column and row that help, so that it cannot run in circles.
  static List<double>? _simplex(List<double> cost, List<(List<double>, double, bool)> rows) {
    final n = cost.length, m = rows.length, width = n + 2 * m;
    final table = <List<double>>[], base = <int>[];
    for (final (r, (a, b, equal)) in rows.indexed) {
      // Rows of very different size (energy beside lysine) are brought to the same.
      final scale = a.fold(b.abs(), (double x, v) => v.abs() > x ? v.abs() : x),
          s = (b < 0 ? -1 : 1) / (scale == 0 ? 1 : scale);
      final row = List.filled(width + 1, 0.0);
      for (var j = 0; j < n; j++) {
        row[j] = a[j] * s;
      }
      if (!equal) row[n + r] = s < 0 ? -1 : 1;
      row[n + m + r] = 1;
      row[width] = b * s;
      table.add(row);
      base.add(n + m + r);
    }
    bool run(List<double> c, int columns) {
      while (true) {
        var enter = -1;
        for (var j = 0; j < columns && enter < 0; j++) {
          var gain = c[j];
          for (var r = 0; r < m; r++) {
            gain -= c[base[r]] * table[r][j];
          }
          if (gain < -_tiny) enter = j;
        }
        if (enter < 0) return true;
        var leave = -1;
        for (var r = 0; r < m; r++) {
          if (table[r][enter] <= _tiny) continue;
          final now = table[r][width] / table[r][enter];
          final best = leave < 0 ? double.infinity : table[leave][width] / table[leave][enter];
          if (now < best - _tiny || (now < best + _tiny && leave >= 0 && base[r] < base[leave])) leave = r;
        }
        if (leave < 0) return false;
        _pivot(table, leave, enter);
        base[leave] = enter;
      }
    }

    double left() {
      var sum = 0.0;
      for (var r = 0; r < m; r++) {
        if (base[r] >= n + m) sum += table[r][width];
      }
      return sum;
    }

    run([...List.filled(n + m, 0.0), ...List.filled(m, 1.0)], n + m);
    if (left() > 1e-7) return null;
    // A helper that stayed in the base at zero is swapped for a real column where there is one.
    for (var r = 0; r < m; r++) {
      if (base[r] < n + m) continue;
      for (var j = 0; j < n + m; j++) {
        if (table[r][j].abs() > 1e-7) {
          _pivot(table, r, j);
          base[r] = j;
          break;
        }
      }
    }
    final most = cost.fold(1.0, (double a, v) => v > a ? v : a);
    run([for (final c in cost) c / most, ...List.filled(2 * m, 0.0)], n + m);
    final x = List.filled(n, 0.0);
    for (var r = 0; r < m; r++) {
      if (base[r] < n) x[base[r]] = table[r][width];
    }
    return x;
  }

  static void _pivot(List<List<double>> table, int row, int column) {
    final p = table[row][column];
    for (var j = 0; j < table[row].length; j++) {
      table[row][j] /= p;
    }
    for (var r = 0; r < table.length; r++) {
      final f = table[r][column];
      if (r == row || f == 0) continue;
      for (var j = 0; j < table[r].length; j++) {
        table[r][j] -= f * table[row][j];
      }
    }
  }
}
