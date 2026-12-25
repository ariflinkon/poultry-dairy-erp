// Test 31: with letters twice as large on a phone of 360 pixels nothing runs over the edge and no word is cut.
import 'dart:io';

import 'package:flutter/rendering.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';

import 'pages.dart';

void main() {
  setUpAll(() async {
    final font = FontLoader('AnekBangla')..addFont(Future.value(ByteData.sublistView(File('fonts/AnekBangla.ttf').readAsBytesSync())));
    await font.load();
  });

  for (final name in pages.keys) {
    for (final en in [false, true]) {
      testWidgets('T31 $name${en ? ' in English' : ''}', (tester) async {
        tester.platformDispatcher.textScaleFactorTestValue = 2;
        addTearDown(tester.platformDispatcher.clearTextScaleFactorTestValue);
        await openPage(tester, name, size: const Size(360, 640), choices: {'locale': en ? 'en' : 'bn'}, en: en);
        expect(tester.takeException(), isNull);
        final cut = <String>{};
        for (final e in find.byType(RichText, skipOffstage: false).evaluate()) {
          final box = e.renderObject;
          if (box is RenderParagraph && box.hasSize && box.didExceedMaxLines) cut.add(box.text.toPlainText());
        }
        expect(cut, isEmpty);
      });
    }
  }
}
