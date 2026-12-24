// Words must be readable in the sun: at least 4.5 against everything they stand on.
import 'dart:math';

import 'package:farm_app/src/look.dart';
import 'package:flutter/painting.dart';
import 'package:flutter_test/flutter_test.dart';

double contrast(Color a, Color b) {
  final x = a.computeLuminance(), y = b.computeLuminance();
  return (max(x, y) + .05) / (min(x, y) + .05);
}

void main() {
  for (final look in [Look.light, Look.night]) {
    test('words can be read, ${look.dark ? 'night' : 'day'}', () {
      final weak = <String>[];
      void check(String what, Color ink, Color ground) {
        final c = contrast(ink, ground);
        if (c < 4.5) weak.add('$what ${c.toStringAsFixed(2)}');
      }

      for (final (name, ground) in [('sheet', look.sheet), ('ground', look.ground)]) {
        check('ink on $name', look.ink, ground);
        check('soft on $name', look.soft, ground);
        check('watch on $name', look.watch, ground);
      }
      for (final dairy in [true, false]) {
        for (final colour in look.field(dairy: dairy).colors) {
          check('onField on ${dairy ? 'milk' : 'yolk'} $colour', look.onField, colour);
        }
      }
      for (final colour in look.field(dairy: true).colors) {
        check('watch on milk $colour', look.watch, colour);
      }
      for (final colour in Look.yolkButton.colors) {
        check('button $colour', Look.onYolk, colour);
      }
      expect(weak, isEmpty);
    });
  }
}
