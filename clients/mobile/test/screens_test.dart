// The pictures of docs/design/app: the real screens on the pretend farm of fake.dart.
// Make them again after a change you have looked at: flutter test --update-goldens test/screens_test.dart
import 'dart:io';

import 'package:farm_app/src/farm_tab.dart';
import 'package:farm_app/src/hear.dart';
import 'package:farm_app/src/more_tab.dart';
import 'package:farm_app/src/parts.dart';
import 'package:farm_app/src/people.dart';
import 'package:farm_app/src/work.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';

import 'fake.dart';

const _night = {'today', 'farm', 'money', 'batch', 'animal'}, _barn = {'today', 'day', 'milk', 'place'};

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
  final pages = <String, Widget Function()?>{
    'today': null,
    'farm': null,
    'money': null,
    'more': null,
    'day': () => const DayPage(batchId),
    'milk': () => const MilkPage(session: 'am'),
    'batch': () => const BatchScreen(batchId),
    'costs': () => const CostsPage(batchId),
    'animal': () => AnimalView(cowId(0)),
    'place': () => const PlacePage(),
    'hear': () => const HearPage(),
    'expense': () => const ExpensePage(),
    'people': () => const PeopleAndPhonesPage(),
    'purse': () => const PursePage(),
    'units': () => const UnitsPage(),
    'arrange': () => const ArrangePage(),
  };
  for (final MapEntry(key: name, value: page) in pages.entries) {
    for (final MapEntry(key: tail, value: size) in sizes.entries) {
      for (final (mark, choices) in [
        ('', {'theme': 'light'}),
        if (tail == '-tall' && _night.contains(name)) ('-night', {'theme': 'dark'}),
        if (tail == '' && _barn.contains(name)) ('-barn', {'barn': true}),
        if (tail == '-tall' && _night.contains(name)) ('-en', {'theme': 'light', 'locale': 'en'}),
      ]) {
        testWidgets('$name$tail$mark', (tester) async {
          await openApp(tester, FakePhone()..says = 'উত্তরের শেডে পাঁচটা মরেছে, খাদ্য চার বস্তা', busyFarm(), size: size, choices: choices);
          if (page != null) {
            open(tester.element(find.byType(Scaffold).first), page());
          } else if (name != 'today') {
            final en = mark == '-en';
            await tester.tap(find.text(switch (name) { 'farm' => en ? 'Farm' : 'খামার', 'money' => en ? 'Money' : 'টাকা', _ => en ? 'More' : 'আরও' }).last);
          }
          await settle(tester);
          await shot(tester, '$name$tail$mark');
        });
      }
    }
  }
}

