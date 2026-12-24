// F120 to F125 on the phone: birds of a company, whom the farmer lets look, and the panel of a dealer.
import 'dart:convert';

import 'package:farm_app/src/books.dart';
import 'package:farm_app/src/dealers.dart';
import 'package:farm_app/src/entry_page.dart';
import 'package:farm_app/src/here.dart';
import 'package:farm_app/src/more_tab.dart';
import 'package:farm_app/src/parts.dart';
import 'package:farm_app/src/people.dart';
import 'package:farm_app/src/sale.dart';
import 'package:farm_core/farm_core.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';

import 'fake.dart';

void main() {
  const tall = Size(412, 3200);
  late FakePhone phone;
  setUp(() => phone = FakePhone());

  Future<void> go(WidgetTester tester, Widget page) async {
    open(tester.element(find.byType(Scaffold).last), page);
    await settle(tester);
  }

  /// What is asked of the server needs the real clock.
  Future<void> press(WidgetTester tester, String words) async {
    await tapOn(tester, words);
    await tester.runAsync(() => Future<void>.delayed(const Duration(milliseconds: 150)));
    await settle(tester);
  }

  Future<void> number(WidgetTester tester, String title, String digits) async {
    await tapOn(tester, title);
    await type(tester, digits);
    await tapOn(tester, 'ঠিক আছে');
  }

  List<Json> sent(FakeServer s, String type) => [
    for (final e in s.got)
      if (e['type'] == type) e['data'] as Json,
  ];

  testWidgets('F120 birds of a company are sold to the company without a price', (tester) async {
    final server = contractFarm();
    final here = await openApp(tester, phone, server, size: tall);
    await go(tester, const SellPage(batchId));
    expect(find.text('সবুজ কোম্পানি'), findsWidgets);
    expect(find.text('১ কেজির দাম'), findsNothing);
    await number(tester, 'কয়টি', '900');
    await number(tester, 'মোট ওজন', '1500');
    await tapOn(tester, 'বিক্রি সেভ করুন');
    await tester.runAsync(here.sync);
    final d = sent(server, 'batch.sell').single;
    expect([d['price_p'], d['party_id'], d.containsKey('paid_p')], [0, party(0), false]);
  });

  testWidgets('F121 the account of the company stands beside ours, with every difference', (tester) async {
    final here = await openApp(tester, phone, contractFarm(), size: tall);
    final left = (here.find('batches', batchId)!['figures'] as Json)['left'] as int;
    here.write('batch.sell', {'batch_id': batchId, 'birds': left, 'weight_g': 1500000, 'price_p': 0, 'party_id': party(0)});
    await settle(tester);
    await go(tester, const RecordPage('contract', contractId));
    expect(find.text('আজ পর্যন্ত আপনার হিসাব'), findsOneWidget);
    await tapOn(tester, 'কোম্পানির হিসাব মেলান');
    await number(tester, 'মোট ওজন', '1480');
    await tapOn(tester, 'সেভ করুন');
    expect(find.text('আপনার হিসাব ও কোম্পানির হিসাব'), findsOneWidget);
    expect(find.text('কোম্পানি ধরেছে ২০ কেজি কম'), findsOneWidget);
    expect(find.textContaining('null'), findsNothing);
  });

  testWidgets('T25 F123 the farmer chooses what is seen, sends the link, reads the visit and ends it', (tester) async {
    final server = contractFarm(), asked = <String, Json>{};
    server.other['grants'] = (_, body) => {'id': (asked['grants'] = jsonDecode(body) as Json)['id'], 'url': 'http://farm.test/farm/join/${'a' * 40}'};
    server.other['grants/end'] = (_, body) => {'ok': (asked['end'] = jsonDecode(body) as Json).isNotEmpty};
    await openApp(tester, phone, server, size: tall);
    await go(tester, const GrantsPage());
    await tapOn(tester, 'সবুজ কোম্পানি');
    expect(find.text('পর্দা নামিয়ে রাখুন'), findsOneWidget);
    expect(find.text('৯০০টি মুরগি তোলা হবে'), findsOneWidget);
    await tapOn(tester, 'দেখা বন্ধ করুন');
    await press(tester, 'বন্ধ করুন');
    expect(asked['end'], {'id': grantId});

    await tapOn(tester, 'আরেকজনকে দেখতে দিন');
    await tapOn(tester, 'ডিলার');
    await tapOn(tester, 'সবুজ কোম্পানি');
    await tapOn(tester, 'খাদ্যের মজুদ');
    await tapOn(tester, 'কবে বিক্রি');
    await press(tester, 'লিঙ্ক বানিয়ে পাঠান');
    expect(asked['grants']!['sees'], ['flocks', 'sale']);
    expect(asked['grants']!['party_id'], party(0));
    expect(phone.shared.single, contains('/join/'));
  });

  testWidgets('F122 the desk puts the farm that runs out of feed first, and shows only what it may see', (tester) async {
    await openApp(tester, phone, deskFarm(), size: tall);
    expect(find.text('আগে যাদের খোঁজ নেবেন'), findsOneWidget);
    expect(find.text('একটি খামারে যাওয়ার কথা'), findsNothing);
    expect(find.text('খামারে যাওয়ার কথা'), findsOneWidget);
    await tapOn(tester, 'খামারিরা');
    final y = [for (final n in const ['সালমা ফার্ম', 'রহিম পোল্ট্রি', 'হক এগ্রো']) tester.getTopLeft(find.text(n)).dy];
    expect(y, [...y]..sort());
    await tapOn(tester, 'হক এগ্রো');
    expect(find.text('পাবেন ৳৩০,০০০'), findsOneWidget);
    expect(find.textContaining('null'), findsNothing);
  });

  testWidgets('F124 F125 field staff writes a visit about one flock', (tester) async {
    final server = deskFarm(role: 'field', can: const ['daily', 'visit', 'see.production']);
    final here = await openApp(tester, phone, server, size: tall);
    expect(Forms.may(here.farm, 'lift.save'), isFalse);
    await go(tester, const EntryPage('visit.save'));
    await tapOn(tester, 'কোন খামার');
    await tapOn(tester, 'সালমা ফার্ম, ব্যাচ ২');
    await number(tester, 'গড় ওজন', '120');
    await tapOn(tester, 'সেভ করুন');
    await tester.runAsync(here.sync);
    final d = sent(server, 'visit.save').last;
    expect([d['grant_id'], d['flock'], d['avg_g'], d.containsKey('client')], [oldId(1), 'ব্যাচ ২', 120, false]);
  });

  testWidgets('a desk has field staff and no shed worker, and every page opens with large letters', (tester) async {
    final here = await openApp(tester, phone, deskFarm(), choices: const {'barn': true});
    await go(tester, const PersonPage());
    expect(find.text('মাঠকর্মী'), findsOneWidget);
    expect(find.text('ডাক্তার'), findsNothing);
    for (final page in <Widget>[const ClientsTab(), const ClientPage(grantId), const TakePage(), const GrantsPage(), const GrantPage(), const MoreTab(), const ShelfPage('clients'), for (final b in const ['visit', 'lift']) for (final r in Shelf.of(here.farm, b)) RecordPage(b, r['id'] as String)]) {
      await go(tester, page is MoreTab || page is ClientsTab ? Scaffold(body: page) : page);
      expect(tester.takeException(), isNull, reason: '$page');
      expect(find.textContaining('null'), findsNothing, reason: '$page');
      Navigator.pop(tester.element(find.byType(Scaffold).last));
      await settle(tester);
    }
  });
}
