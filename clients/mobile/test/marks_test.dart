// Tests 32 and 33: the hard words stand whole in the letters of the app, and every animal is told apart at 24 pixels.
// Look at docs/design/app/marks.png after a change of the font or the icons.
import 'dart:io';

import 'package:farm_app/src/look.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';

void main() {
  testWidgets('T32 T33 words and icons', (tester) async {
    await (FontLoader('AnekBangla')..addFont(Future.value(ByteData.sublistView(File('fonts/AnekBangla.ttf').readAsBytesSync())))).load();
    tester.view
      ..physicalSize = const Size(720, 720)
      ..devicePixelRatio = 2;
    addTearDown(tester.view.reset);
    final names = [for (final f in Directory('assets/icons/farm').listSync()) f.uri.pathSegments.last.split('.').first]..sort();
    await tester.pumpWidget(
      MaterialApp(
        debugShowCheckedModeBanner: false,
        theme: themeOf(Look.light),
        home: Scaffold(
          body: Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                for (final style in [Words.title, Words.body, Words.small])
                  Text('বাচ্চা, ক্ষুরা, স্ত্রী, গর্ভপাত, প্রত্যাহার, র‍্যাশন', style: style),
                const SizedBox(height: 16),
                Wrap(spacing: 16, runSpacing: 16, children: [for (final n in names) Pic('farm/$n', size: 24)]),
              ],
            ),
          ),
        ),
      ),
    );
    await tester.runAsync(() => Future<void>.delayed(const Duration(milliseconds: 300)));
    await tester.pumpAndSettle();
    await expectLater(find.byType(MaterialApp), matchesGoldenFile('../../../docs/design/app/marks.png'));
  });
}
