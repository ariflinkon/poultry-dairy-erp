// The pictures of docs/design/app: the real screens on the pretend farm of fake.dart.
// Make them again after a change you have looked at: flutter test --update-goldens test/screens_test.dart
import 'dart:io';

import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';

import 'fake.dart';
import 'pages.dart';

const _night = {'today', 'farm', 'money', 'batch', 'animal', 'keep', 'card', 'eggs', 'brood', 'health', 'debts', 'profit'}, _barn = {'today', 'day', 'weigh', 'milk', 'place'};

void main() {
  setUpAll(() async {
    final font = FontLoader('AnekBangla')..addFont(Future.value(ByteData.sublistView(File('fonts/AnekBangla.ttf').readAsBytesSync())));
    await font.load();
  });

  Future<void> shot(WidgetTester tester, String name) async {
    await tester.runAsync(() => Future<void>.delayed(const Duration(milliseconds: 60)));
    await settle(tester);
    await expectLater(find.byType(MaterialApp), matchesGoldenFile('../../../docs/design/app/$name.png'));
  }

  const sizes = {'': Size(360, 640), '-tall': Size(412, 915)};
  for (final name in pages.keys) {
    for (final MapEntry(key: tail, value: size) in sizes.entries) {
      for (final (mark, choices) in [
        ('', {'theme': 'light'}),
        if (tail == '-tall' && _night.contains(name)) ('-night', {'theme': 'dark'}),
        if (tail == '' && _barn.contains(name)) ('-barn', {'barn': true}),
        if (tail == '-tall' && _night.contains(name)) ('-en', {'theme': 'light', 'locale': 'en'}),
      ]) {
        testWidgets('$name$tail$mark', (tester) async {
          await openPage(tester, name, size: size, choices: choices, en: mark == '-en');
          await shot(tester, '$name$tail$mark');
        });
      }
    }
  }
}

