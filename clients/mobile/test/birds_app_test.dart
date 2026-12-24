// The pages of phase 3 on the pretend farm: what is tapped, what stands there, and what reaches the server.
import 'dart:async';

import 'package:farm_app/src/chicks.dart';
import 'package:farm_app/src/farm_tab.dart';
import 'package:farm_app/src/laying.dart';
import 'package:farm_app/src/look.dart';
import 'package:farm_app/src/parts.dart';
import 'package:farm_app/src/plans.dart';
import 'package:farm_app/src/sale.dart';
import 'package:farm_app/src/scale.dart';
import 'package:farm_app/src/work.dart';
import 'package:farm_core/farm_core.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';

import 'fake.dart';

Future<void> go(WidgetTester tester, Widget page) async {
  open(tester.element(find.byType(Scaffold).first), page);
  await settle(tester);
}

/// Opens the line of a number, types it and takes it over.
Future<void> fill(WidgetTester tester, String line, String number) async {
  await tapOn(tester, line);
  await type(tester, number);
  await tester.tap(find.byKey(const ValueKey('key-next')));
  await settle(tester);
}

String words() => [for (final t in find.byType(Text, skipOffstage: false).evaluate()) (t.widget as Text).data ?? ''].join('\n');

void main() {
  late FakePhone phone;
  setUp(() => phone = FakePhone());
  Json data(FakeServer s) => s.got.last['data'] as Json;

  testWidgets('F026 a sale in steps: the sum, the verdict, and a part of the money open with a name', (tester) async {
    final server = birdFarm(), here = await openApp(tester, phone, server, size: const Size(412, 1800));
    await go(tester, const SellPage(batchId));
    await fill(tester, 'কয়টি', '300');
    await fill(tester, 'মোট ওজন', '480.5');
    await fill(tester, '১ কেজির দাম', '165');
    expect(words(), contains('৳৭৯,২৮২.৫০'));
    expect(words(), contains('লোকসান'));
    await tapOn(tester, 'কিছু');
    await fill(tester, 'পেয়েছেন', '50000');
    await tapOn(tester, 'বিক্রি সেভ করুন');
    expect(server.got, isEmpty, reason: 'what is open needs a name');
    await tapOn(tester, 'কে কিনলেন');
    await tapOn(tester, 'জামাল পাইকার');
    await tapOn(tester, 'বিক্রি সেভ করুন');
    expect(server.got.single['type'], 'batch.sell');
    expect(data(server), {
      'batch_id': batchId, 'birds': 300, 'weight_g': 480500, 'price_p': 16500, 'paid_p': 5000000, 'account': 'cash', 'party_id': party(2), //
    });
    expect((here.find('batches', batchId)!['figures'] as Json)['left'], 659);
  });

  testWidgets('F025 the price moves the answer, and the page says that it is no certainty', (tester) async {
    await openApp(tester, phone, birdFarm(), size: const Size(412, 1800));
    await go(tester, const KeepPage(batchId));
    expect(words(), contains('নিশ্চয়তা নয়'));
    final before = words();
    for (var i = 0; i < 5; i++) {
      await tester.tap(find.byWidgetPredicate((w) => w is Pic && w.label == 'এক টাকা কম'));
      await settle(tester);
    }
    expect(words(), isNot(before));
  });

  testWidgets('F027 an empty shed offers to close, and the card stands among the earlier batches', (tester) async {
    final server = birdFarm(), here = await openApp(tester, phone, server, size: const Size(412, 1800));
    here.write('batch.sell', {'batch_id': batchId, 'birds': 959, 'weight_g': 1534400, 'price_p': 19000});
    await go(tester, const BatchScreen(batchId));
    await tapOn(tester, 'ব্যাচ বন্ধ করুন');
    await tapOn(tester, 'ব্যাচ বন্ধ করুন');
    await tapOn(tester, 'হ্যাঁ, বন্ধ করুন');
    expect(server.got.last['type'], 'batch.close');
    expect(here.find('batches', batchId), isNull);
    expect(here.list('past').first['id'], batchId);
  });

  testWidgets('F028 a shed is washed, disinfected, rests as long as the farmer says', (tester) async {
    final server = birdFarm(), here = await openApp(tester, phone, server, size: const Size(412, 1800));
    const id = 'cccccccc-cccc-7ccc-8ccc-cccccccccccc';
    here.write('unit.save', {'id': id, 'name': 'নতুন শেড', 'type': 'shed'});
    await go(tester, const UnitView(id));
    await tapOn(tester, 'পরিষ্কার শুরু হয়েছে');
    await tapOn(tester, 'ধোয়া শেষ, জীবাণুনাশ শুরু');
    await tapOn(tester, 'জীবাণুনাশ শেষ, খালি রাখা শুরু');
    await type(tester, '14');
    await tester.tap(find.byKey(const ValueKey('key-next')));
    await settle(tester);
    expect(data(server), {'id': id, 'state': 'resting', 'rest_days': 14});
    expect(words(), contains('১৫ ফেব্রুয়ারি পর্যন্ত'));
  });

  testWidgets('F019 F030 chicks with their hatchery, a part on credit', (tester) async {
    final server = birdFarm();
    await openApp(tester, phone, server, size: const Size(412, 2400));
    await go(tester, const PlacePage());
    await tapOn(tester, 'উত্তরের শেড');
    await fill(tester, 'কেনা বাচ্চা', '500');
    await fill(tester, 'একটির দাম', '52');
    await tapOn(tester, 'পুরো বাকি');
    await tapOn(tester, 'হ্যাচারি');
    await tapOn(tester, 'সবুজ হ্যাচারি');
    await tapOn(tester, 'সেভ করুন');
    final sent = data(server);
    expect((sent['bought'], sent['price_p'], sent['paid_p'], sent['party_id']), (500, 5200, 0, party(0)));
  });

  testWidgets('F020 the picture that fits, the warmth, and a day to widen', (tester) async {
    final server = birdFarm();
    await openApp(tester, phone, server, size: const Size(412, 1800));
    await go(tester, const BroodPage(batchId));
    await tapOn(tester, 'গাদাগাদি করে আছে');
    expect(words(), contains(Birds.broodMeans('huddled')));
    await fill(tester, 'তাপমাত্রা', '29.5');
    await tapOn(tester, 'সেভ করুন');
    expect(data(server), {'batch_id': batchId, 'sign': 'huddled', 'temp_c10': 295});
  });

  testWidgets('F024 signs never outnumber the dead, and what is not known stays so', (tester) async {
    final server = birdFarm();
    await openApp(tester, phone, server, size: const Size(412, 1800));
    // Three died on that day, two are written.
    await go(tester, const SignsPage(batchId, '2027-01-29'));
    for (var i = 0; i < 4; i++) {
      await tester.tap(find.byKey(const ValueKey('more-legs')));
      await settle(tester);
    }
    await tapOn(tester, 'সেভ করুন');
    expect(data(server)['signs'], {'heat': 1, 'legs': 2});
    await go(tester, const DeathsPage(batch: batchId));
    expect(words(), contains('জানা নেই'));
  });

  testWidgets('F031 eggs in trays and pieces; far more eggs than hens is not taken', (tester) async {
    final server = birdFarm();
    await openApp(tester, phone, server, size: const Size(412, 1800));
    await go(tester, const CollectPage(layers));
    await fill(tester, 'ভালো ডিম, ট্রে', '140');
    await tapOn(tester, 'সেভ করুন');
    expect(server.got, isEmpty);
    await fill(tester, 'ভালো ডিম, ট্রে', '14');
    await fill(tester, 'ভালো ডিম, খোলা', '7');
    await fill(tester, 'ফাটা', '3');
    await tapOn(tester, 'সেভ করুন');
    expect(data(server), {'batch_id': layers, 'good': 427, 'cracked': 3});
  });

  testWidgets('F037 eggs by the tray: the price keeps its paisa, and the store cannot go below nothing', (tester) async {
    final server = birdFarm();
    await openApp(tester, phone, server, size: const Size(412, 1800));
    await go(tester, const EggOutPage(layers));
    await tapOn(tester, 'ট্রে');
    await fill(tester, 'কত', '43');
    await fill(tester, 'এক ট্রের দাম', '330');
    await tapOn(tester, 'সেভ করুন');
    expect(server.got, isEmpty, reason: '43 trays are 1,290 eggs and the store has 1,272');
    await fill(tester, 'কত', '10');
    await tapOn(tester, 'সেভ করুন');
    expect(data(server), {'batch_id': layers, 'grade': 'good', 'pieces': 300, 'way': 'sold', 'price_p': 1100000, 'account': 'cash'});
  });

  testWidgets('F034 F036 the part of rearing joins the cost, and the price says until when it pays', (tester) async {
    final server = birdFarm();
    await openApp(tester, phone, server, size: const Size(412, 2400));
    await go(tester, const LayingPage(layers));
    expect(words(), contains('মুরগির দামের ভাগ এতে নেই'));
    await tapOn(tester, 'ডিমের আগের খরচ');
    await fill(tester, 'কত মাস ডিম দেবে', '15');
    await tapOn(tester, 'সেভ করুন');
    expect(data(server)['plan'], containsPair('lay_months', 15));
    expect(words(), isNot(contains('মুরগির দামের ভাগ এতে নেই')));
    await fill(tester, 'এখন একটি ডিমের দর', '11');
    expect(words(), contains('নিশ্চয়তা নয়'));
  });

  testWidgets('F035 the light comes from the farmer, by weeks', (tester) async {
    final server = birdFarm();
    await openApp(tester, phone, server, size: const Size(412, 1800));
    await go(tester, const LightPage(layers));
    await tapOn(tester, 'ধাপ যোগ করুন');
    await tester.tap(find.byKey(const ValueKey('key-next')));
    await settle(tester);
    await type(tester, '15.5');
    await tester.tap(find.byKey(const ValueKey('key-next')));
    await settle(tester);
    await tapOn(tester, 'সেভ করুন');
    expect((data(server)['plan'] as Map)['light'], [
      {'day': 210, 'min': 930},
    ]);
  });

  testWidgets('F029 a feast gives the day of the chicks, from the own batches', (tester) async {
    final server = birdFarm();
    await openApp(tester, phone, server, size: const Size(412, 1800));
    await go(tester, const PlanPage());
    await tester.tap(find.textContaining('ঈদুল আজহা'));
    await settle(tester);
    await fill(tester, 'কয়টি', '800');
    await tapOn(tester, 'সেভ করুন');
    final sent = data(server);
    expect((sent['kind'], sent['birds'], sent['sell_on']), ('broiler', 800, '2027-05-17'));
    expect(Calc.addDays(sent['place_on'] as String, 34), '2027-05-17');
    expect(sent['cost_p'], greaterThan(0));
  });

  testWidgets('F038 the hatch: the check, then the chicks, and its rate', (tester) async {
    final server = birdFarm();
    await openApp(tester, phone, server, size: const Size(412, 1800));
    await go(tester, const HatchView(hatch));
    await tapOn(tester, 'আলোয় ধরে পরীক্ষা');
    await fill(tester, 'অনুর্বর, ভেতর পরিষ্কার', '12');
    await fill(tester, 'নষ্ট, রক্তের দাগ বা কালো', '3');
    await tapOn(tester, 'সেভ করুন');
    expect(data(server), {'id': hatch, 'clear': 12, 'dead': 3});
    await tapOn(tester, 'ফোটার হিসাব লিখুন');
    await fill(tester, 'কয়টি ফুটেছে', '90');
    await tapOn(tester, 'সেভ করুন');
    expect(data(server), {'id': hatch, 'hatched': 90});
    expect(words(), contains('৭৫.০%'));
  });

  testWidgets('F021 a scale fills the number, the person takes it over; without one the page says what to do', (tester) async {
    final server = birdFarm(), scale = StreamController<int>();
    phone.onScale = scale.stream;
    final here = await openApp(tester, phone, server);
    await go(tester, WeighPage(here.find('batches', batchId)!));
    await tapOn(tester, 'Bluetooth দাঁড়িপাল্লা');
    for (final g in [1840, 1900]) {
      scale
        ..add(700)
        ..add(g);
      await settle(tester);
      await tester.tap(find.byKey(const ValueKey('key-next')));
      await settle(tester);
    }
    await type(tester, '1810');
    await tester.tap(find.byKey(const ValueKey('key-next')));
    await settle(tester);
    scale.addError(ScaleTrouble.lost);
    await settle(tester);
    expect(find.text('সংযোগ কেটে গেছে। আবার চাপ দিন।'), findsOneWidget);
    await tapOn(tester, 'সেভ করুন');
    expect(data(server)['weights'], [1840, 1900, 1810]);
  });

  testWidgets('a worker sees no result, no plan and no price on these pages', (tester) async {
    await openApp(tester, phone, busyFarm(kinds: ['broiler'], role: 'worker', can: const ['daily', 'weigh', 'see.production']), size: const Size(412, 2400));
    await go(tester, const BatchScreen(batchId));
    final all = words();
    expect(all, isNot(contains('৳')));
    expect(all, isNot(contains('মুরগি বিক্রি')));
    expect(all, isNot(contains('আজ বেচব, না রাখব')));
  });
}
