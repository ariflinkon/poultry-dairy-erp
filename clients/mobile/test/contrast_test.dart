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

  test('the colours of the super admin are worn, and the built-in ones come back', () {
    Look.wear({
      'look': {
        'on': '#0F3B34',
        'accent': '#8FDCC0',
        'press': ['#9FE1CA', '#89D3B8'],
        'field': ['#BDEADA', '#8FDCC0', '#85CCB2'],
        'night': ['#385044', '#2D3D34', '#222A23'],
      },
    });
    expect(Look.yolk, const Color(0xff8fdcc0));
    expect(Look.onYolk, const Color(0xff0f3b34));
    expect(Look.light.yolkField[1], const Color(0xff8fdcc0));
    expect(Look.night.yolkField.last, const Color(0xff222a23));
    expect(Look.light.milkField[1], const Color(0xffcfe3f5));
    // Something this version does not know changes nothing.
    Look.wear({
      'look': {'accent': 'green'},
    });
    expect(Look.yolk, const Color(0xff8fdcc0));
    Look.wear(const {});
    expect(Look.yolk, const Color(0xffffc21a));
    expect(Look.light.yolkField[1], const Color(0xffffc832));
  });
}
