import 'dart:math';

import 'package:farm_core/pure.dart';
import 'package:test/test.dart';

Ingredient _i(String id, int price, Map<String, int> holds, [int? most]) =>
    (id: id, priceP: price, holds: holds, mostX10: most);

void main() {
  // Invented numbers that can be checked by hand. They are no advice about any feed.
  final a = _i('a', 3000, {'protein': 800, 'fibre': 200}), b = _i('b', 6000, {'protein': 4400, 'fibre': 700});

  test('F068 two ingredients meet the protein exactly at the least cost', () {
    final r = Mix.cheapest([a, b], least: {'protein': 2000});
    // 800 + 3600 x = 2000, x = 1/3
    expect(r.grams, {'a': 66667, 'b': 33333});
    expect(r.kgP, 4000);
    expect(r.holds['protein'], 2000);
    expect(r.fails, isEmpty);
  });

  test('without a limit the cheapest alone, unless it may only be a part', () {
    expect(Mix.cheapest([a, b]).grams, {'a': 100000});
    expect(
      Mix.cheapest([
        _i('a', 3000, {'protein': 800}, 600),
        b,
      ]).grams,
      {'a': 60000, 'b': 40000},
    );
  });

  test('it says which limit cannot be met, and never gives a mix that breaks one', () {
    expect(Mix.cheapest([a, b], least: {'protein': 5000}).fails, ['protein']);
    expect(Mix.cheapest([a, b], most: {'fibre': 100}).fails, ['fibre']);
    final both = Mix.cheapest([a, b], least: {'protein': 4000}, most: {'fibre': 300});
    expect(both.grams, isEmpty);
    expect(both.fails, unorderedEquals(['protein', 'fibre']));
    expect(Mix.cheapest([_i('a', 1, const {}, 300)]).fails, isNotEmpty);
  });

  test('an unknown value is not zero: that ingredient is left out and named', () {
    final r = Mix.cheapest(
      [
        a,
        b,
        _i('c', 1, {'protein': 9000}),
      ],
      least: {'protein': 1000},
      most: {'fibre': 900},
    );
    expect(r.unknown, ['c']);
    expect(r.grams.keys, isNot(contains('c')));
    expect(Mix.cheapest([_i('c', 1, const {})], least: {'protein': 1}).fails, ['nothing']);
  });

  test('no other mix of the grid is cheaper, and all limits hold', () {
    final r = Random(5);
    var solved = 0;
    for (var round = 0; round < 200; round++) {
      final all = [
        for (final id in ['p', 'q', 'r'])
          _i(id, 1000 + r.nextInt(9000), {
            'energy': 1500 + r.nextInt(2500), 'protein': r.nextInt(5000), 'lysine': r.nextInt(300), //
          }, r.nextBool() ? 300 + r.nextInt(700) : null),
      ];
      final least = {'energy': 2000 + r.nextInt(800), 'protein': 1000 + r.nextInt(1500)},
          most = {'lysine': 100 + r.nextInt(150)};
      final best = Mix.cheapest(all, least: least, most: most);
      int? grid;
      for (var x = 0; x <= 100; x++) {
        for (var y = 0; y <= 100 - x; y++) {
          final part = [x, y, 100 - x - y];
          int of(int Function(Ingredient i) f) => f(all[0]) * part[0] + f(all[1]) * part[1] + f(all[2]) * part[2];
          if ([for (var i = 0; i < 3; i++) part[i] * 10 <= (all[i].mostX10 ?? 1000)].contains(false)) continue;
          if (least.entries.any((e) => of((i) => i.holds[e.key]!) < e.value * 100)) continue;
          if (most.entries.any((e) => of((i) => i.holds[e.key]!) > e.value * 100)) continue;
          final p = of((i) => i.priceP);
          if (grid == null || p < grid) grid = p;
        }
      }
      if (grid != null) {
        expect(best.fails, isEmpty, reason: '$all $least $most');
        expect(best.kgP * 100, lessThanOrEqualTo(grid + 100));
      }
      if (best.fails.isEmpty) {
        solved++;
        expect(best.grams.values.fold(0, (a, b) => a + b), 100000);
        for (final e in least.entries) {
          expect(best.holds[e.key], greaterThanOrEqualTo(e.value - 1));
        }
        for (final e in most.entries) {
          expect(best.holds[e.key], lessThanOrEqualTo(e.value + 1));
        }
      }
    }
    expect(solved, greaterThan(20));
  });
}
