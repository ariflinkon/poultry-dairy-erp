import 'dart:convert';
import 'dart:io';
import 'dart:math';

import 'package:farm_core/farm_core.dart';
import 'package:test/test.dart';

void main() {
  final file = jsonDecode(File('../../shared/calc-vectors.json').readAsStringSync());
  for (final v in file['vectors']) {
    test(v['id'], () => expect(calcByName(v['fn'], v['in']), v['out']));
  }

  test('split never loses a paisa', () {
    final r = Random(7);
    for (var n = 0; n < 2000; n++) {
      final amount = r.nextInt(19999998) - 9999999;
      final weights = [1 + r.nextInt(5000), for (var k = r.nextInt(11); k > 0; k--) r.nextInt(5000)];
      final shares = Calc.split(amountP: amount, weights: weights)!;
      expect(shares.fold(0, (a, b) => a + b), amount);
    }
  });
}
