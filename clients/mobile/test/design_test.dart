// The pictures of docs/design, with made-up figures that exist only here.
// Make them again after a change you have looked at: flutter test --update-goldens test/design_test.dart
import 'dart:io';
import 'dart:math';

import 'package:farm_app/src/look.dart';
import 'package:farm_app/src/pages/batch_page.dart';
import 'package:farm_app/src/pages/cow_page.dart';
import 'package:farm_app/src/pages/daily_page.dart';
import 'package:farm_app/src/pages/farm_page.dart';
import 'package:farm_app/src/parts.dart';
import 'package:farm_app/src/signs/cow_cycle.dart';
import 'package:farm_app/src/signs/farm_map.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';

const _weights = {0: 42, 7: 178, 14: 452, 21: 905, 28: 1420, 31: 1655};

BatchPage batch() {
  int at(int day) {
    final known = _weights.keys.toList();
    final after = known.firstWhere((k) => k >= day), before = known.lastWhere((k) => k <= day);
    if (after == before) return _weights[day]!;
    return _weights[before]! + (_weights[after]! - _weights[before]!) * (day - before) ~/ (after - before);
  }

  return BatchPage(
    batch: BatchView(
      name: 'ব্যাচ ৭, ব্রয়লার',
      shed: 'উত্তরের শেড',
      icon: 'farm/broiler',
      ageDays: 31,
      left: 962,
      dead: 38,
      noLossP: 16240,
      feedToday: '৩ বস্তা',
      held: true,
      heldThrough: '১২ জানুয়ারি',
      days: [
        for (var d = 0; d <= 31; d++)
          (
            day: d,
            grams: at(d),
            weighed: _weights.containsKey(d),
            fcrX100: d == 0 ? null : 92 + (d * 1.75).round(),
            noLossP: null,
          ),
      ],
      standard: [for (var d = 0; d <= 31; d++) (day: d, grams: (42 + 1.62 * pow(d, 2.02)).round())],
    ),
    onWrite: () {},
    onBack: () {},
    onCosts: () {},
    onSell: () {},
  );
}

DailyPage daily() => DailyPage(
  shed: 'উত্তরের শেড',
  under: 'আজ, ৩১ দিন বয়স',
  icon: 'farm/broiler',
  start: const {'dead': 3},
  asks: const [
    DailyAsk(key: 'dead', title: 'মরেছে', unit: 'টি', icon: 'farm/broiler', yesterday: 2),
    DailyAsk(key: 'culled', title: 'বাতিল', unit: 'টি', icon: 'ui/x', yesterday: 0),
    DailyAsk(key: 'feed', title: 'খাদ্য', unit: 'বস্তা', icon: 'farm/feed-sack', yesterday: 3),
    DailyAsk(key: 'water', title: 'পানি', unit: 'লিটার', icon: 'farm/drinker', yesterday: 290),
    DailyAsk(key: 'temp', title: 'তাপমাত্রা', unit: '°সে', icon: 'ui/thermometer-simple'),
  ],
  onSave: (_) {},
  onBack: () {},
);

CowPage cow() => CowPage(
  name: 'লক্ষ্মী',
  under: 'ট্যাগ ১২, দুধে ১৫২ দিন',
  turn: const CowTurn(today: 152, servedDay: 96),
  milkMl: 11400,
  next: const [
    (icon: 'farm/milk-can', title: 'দুধ শুকানো', day: '১৬ জুন', watch: false, go: null),
    (icon: 'farm/calf', title: 'সম্ভাব্য প্রসব', day: '১৫ আগস্ট', watch: false, go: null),
  ],
  onWrite: () {},
  onBack: () {},
);

CowPage lateCow() => CowPage(
  name: 'কাজলী',
  under: 'ট্যাগ ৪, দুধে ১৩৪ দিন',
  turn: const CowTurn(today: 134),
  milkMl: 8200,
  next: const [(icon: 'ui/warning', title: 'গরম হয়েছে কি না দেখুন', day: 'আজ', watch: true, go: null)],
  onWrite: () {},
  onBack: () {},
);

HerdPage herd() {
  final r = Random(4);
  return HerdPage(
    onCow: (_) {},
    onBack: () {},
    first: const [
      (icon: 'ui/warning', title: '৪ নম্বর: গরম দেখুন', day: '৪৯ দিন দেরি', watch: true, go: null),
      (icon: 'farm/semen-straw', title: '৯ নম্বর: ফেরার দিন', day: 'কাল', watch: false, go: null),
      (icon: 'farm/calf', title: '১৭ নম্বর: প্রসব', day: '৬ দিন পরে', watch: false, go: null),
    ],
    cows: [
      for (var i = 1; i <= 24; i++)
        (
          id: '$i',
          name: '$i'.replaceAllMapped(RegExp('[0-9]'), (m) => '০১২৩৪৫৬৭৮৯'[int.parse(m[0]!)]),
          turn: switch (i) {
            4 => const CowTurn(today: 134),
            11 => const CowTurn(today: 102),
            17 => const CowTurn(today: 365, servedDay: 88),
            _ when i % 5 == 0 => CowTurn(today: 10 + r.nextInt(70)),
            _ => CowTurn(today: 95 + r.nextInt(265), servedDay: 70 + r.nextInt(24)),
          },
        ),
    ],
  );
}

FarmPage farm() {
  const stall = 'farm/cow';
  return FarmPage(
    name: 'রহমান খামার',
    under: '৩টি শেড, ১টি গোয়াল',
    onOpen: (_) {},
    bar: FarmBar(at: 1, onGo: (_) {}, onWrite: () {}),
    notes: const [
      Line(
        icon: 'ui/warning',
        title: 'দক্ষিণের শেডে পানি কমেছে',
        under: 'গত ৭ দিনের চেয়ে ১৮% কম। কী দেখবেন, খুলুন',
        last: true,
        onTap: _nothing,
      ),
    ],
    houses: [
      const MapHouse(
        id: '1',
        name: 'উত্তরের শেড',
        place: Rect.fromLTWH(50, 50, 560, 215),
        ageDays: 31,
        deadToday: 3,
        held: true,
      ),
      const MapHouse(
        id: '2',
        name: 'দক্ষিণের শেড',
        place: Rect.fromLTWH(50, 330, 560, 215),
        ageDays: 12,
        deadToday: 9,
        alarm: true,
      ),
      const MapHouse(
        id: '3',
        name: 'ছোট শেড',
        place: Rect.fromLTWH(670, 50, 280, 215),
        state: 'পরিষ্কার চলছে',
      ),
      MapHouse(
        id: '4',
        name: 'গোয়াল',
        barn: true,
        place: const Rect.fromLTWH(50, 620, 900, 350),
        stalls: [
          for (var i = 0; i < 14; i++)
            (
              name: '$i',
              icon: i > 11 ? 'farm/calf' : (i == 10 ? 'farm/heifer' : stall),
              watch: i == 3,
              held: i == 6,
            ),
        ],
      ),
    ],
  );
}

void _nothing() {}

void main() {
  setUpAll(() async {
    final font = FontLoader('AnekBangla')
      ..addFont(Future.value(ByteData.sublistView(File('fonts/AnekBangla.ttf').readAsBytesSync())));
    await font.load();
  });

  final pages = <String, Widget Function()>{
    'batch': batch,
    'daily': daily,
    'cow': cow,
    'cow-late': lateCow,
    'herd': herd,
    'farm': farm,
  };
  Future<void> shoot(
    WidgetTester tester,
    String name,
    Widget page,
    Look look,
    Size size,
    double words,
  ) async {
    tester.view
      ..physicalSize = size * 2
      ..devicePixelRatio = 2;
    addTearDown(tester.view.reset);
    await tester.pumpWidget(
      MaterialApp(
        debugShowCheckedModeBanner: false,
        theme: themeOf(look),
        builder: (context, child) => MediaQuery(
          data: MediaQuery.of(context)
              .copyWith(textScaler: TextScaler.linear(words), padding: const EdgeInsets.only(top: 24)),
          child: child!,
        ),
        home: page,
      ),
    );
    await tester.runAsync(() => Future<void>.delayed(const Duration(milliseconds: 150)));
    await tester.pumpAndSettle();
    await expectLater(find.byType(MaterialApp), matchesGoldenFile('../../../docs/design/$name.png'));
  }

  for (final MapEntry(key: name, value: page) in pages.entries) {
    testWidgets('$name by day', (tester) async {
      await shoot(tester, '$name-light', page(), Look.light, const Size(412, 915), 1);
    });
    testWidgets(
      '$name by night',
      (tester) async => shoot(tester, '$name-night', page(), Look.night, const Size(412, 915), 1),
    );
    // A small phone, and letters twice as large: nothing may be cut off.
    testWidgets(
      '$name small and large letters',
      (tester) async => shoot(tester, '$name-large', page(), Look.light, const Size(360, 640), 2),
    );
  }
}
