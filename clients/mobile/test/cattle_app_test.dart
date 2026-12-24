// The pages of phase 4 on the pretend barn: what is tapped, what stands there, and what reaches the server.
import 'dart:async';
import 'dart:convert';

import 'package:farm_app/src/cattle.dart';
import 'package:farm_app/src/cattle_forms.dart';
import 'package:farm_app/src/fatten.dart';
import 'package:farm_app/src/herd_rules.dart';
import 'package:farm_app/src/milk.dart';
import 'package:farm_app/src/papers.dart';
import 'package:farm_app/src/parts.dart';
import 'package:farm_core/farm_core.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:material_ui/material_ui.dart';

import 'fake.dart';

const tall = Size(412, 2200);

Future<void> go(WidgetTester tester, Widget page) async {
  open(tester.element(find.byType(Scaffold).first), page);
  await settle(tester);
}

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

  testWidgets('F050 F054 the tasks of the barn open the page on which they are done, and then go', (tester) async {
    final server = cattleFarm(), here = await openApp(tester, phone, server, size: tall);
    expect(find.textContaining('মায়া: দুধ শুকানোর সময়'), findsOneWidget);
    await tapOn(tester, 'মায়া: দুধ শুকানোর সময়');
    await tapOn(tester, 'শেষ দোহানো হয়ে গেছে');
    expect(server.got.last['type'], 'cow.dry');
    expect(data(server)['animal_id'], cowId(3));
    expect(here.find('animals', cowId(3))!['state'], 'dry');
    expect(find.textContaining('মায়া: দুধ শুকানোর সময়'), findsNothing);

    await tapOn(tester, 'কাজলী: গর্ভ পরীক্ষার সময়');
    await tapOn(tester, 'গাভিন');
    await tapOn(tester, 'সেভ করুন');
    expect(data(server), {'service_id': oldId(1), 'result': 'pregnant'});
    expect(Herd.standing(here.farm, here.find('animals', cowId(1))!), 'pregnant');
  });

  testWidgets('F052 a bull that is her father is asked about before it is written', (tester) async {
    final server = cattleFarm();
    await openApp(tester, phone, server, size: tall);
    await go(tester, ServePage(cowId(1)));
    await tapOn(tester, 'ষাঁড়');
    await tapOn(tester, 'রাজা');
    expect(words(), contains('এই ষাঁড় তার বাবা'));
    await tapOn(tester, 'সেভ করুন');
    await tapOn(tester, 'ফিরে যাই');
    expect(server.got, isEmpty);
    await tapOn(tester, 'সেভ করুন');
    await tapOn(tester, 'দেওয়া হয়ে গেছে, লিখে রাখি');
    expect(server.got.single['type'], 'cow.serve');
    expect((data(server)['sire_id'], data(server)['way']), (bullId, 'bull'));
  });

  testWidgets('F051 heat tells when to serve, and says that the last service did not take', (tester) async {
    final server = cattleFarm(), here = await openApp(tester, phone, server, size: tall);
    await go(tester, HeatPage(cowId(1)));
    // It is ten in the morning in Dhaka; twelve hours later is ten in the evening.
    expect(words(), contains('রাত ১০:০০'));
    expect(words(), contains('আগের বীজ ধরেনি'));
    await tapOn(tester, 'স্বচ্ছ লালা');
    await tapOn(tester, 'সেভ করুন');
    expect(data(server), {'animal_id': cowId(1), 'time': '10:00', 'signs': ['mucus']});
    expect(Herd.running(here.farm, cowId(1)), isNull);
  });

  testWidgets('F054 a calving with twins makes two calves of this mother', (tester) async {
    final server = cattleFarm(), here = await openApp(tester, phone, server, size: tall);
    final before = here.list('animals').length;
    await go(tester, CalvePage(cowId(3)));
    expect(words(), contains('০১৭০০০০০০০০'));
    await tapOn(tester, 'বাচ্চা হয়েছে, লিখুন');
    await tapOn(tester, 'আরও একটি বাচ্চা');
    await tapOn(tester, 'সেভ করুন');
    expect((data(server)['young'] as List).length, 2);
    expect(here.list('animals').length, before + 2);
    expect(here.list('animals').where((a) => a['mother_id'] == cowId(3)).length, 2);
    expect(here.find('animals', cowId(3))!['lactation'], 3);
  });

  testWidgets('F060 by tape in inches: the formula, and that it is a guess', (tester) async {
    final server = cattleFarm(), here = await openApp(tester, phone, server, size: tall);
    await go(tester, const AnimalWeighPage(bullId));
    await fill(tester, 'ক: বুকের বেড়', '64');
    await fill(tester, 'খ: শরীরের দৈর্ঘ্য', '54');
    expect(words(), contains('আনুমানিক'));
    await tapOn(tester, 'সেভ করুন');
    expect(server.got.last['type'], 'animal.weigh');
    // 64 x 64 x 54 / 300 = 737 pounds = 334 kg.
    final g = Herd.growth(here.farm, here.find('animals', bullId)!)['last_g'] as int;
    expect(g, inInclusiveRange(333000, 336000));
  });

  testWidgets('F045 an ill quarter shows what to do and the number of the vet', (tester) async {
    final server = cattleFarm();
    await openApp(tester, phone, server, size: tall);
    await go(tester, UdderPage(cowId(0)));
    await tapOn(tester, 'পেছনে বাঁ');
    await tapOn(tester, '++');
    await tapOn(tester, 'চারটিই ভালো');
    expect(words(), contains('প্রদাহের লক্ষণ'));
    await tapOn(tester, 'সেভ করুন');
    expect(data(server)['quarters'], {'lf': 0, 'rf': 0, 'lr': 3, 'rr': 0});
  });

  testWidgets('F104 the price follows the fat when the farm has said how', (tester) async {
    final server = cattleFarm();
    await openApp(tester, phone, server, size: tall);
    await go(tester, const HerdRulesPage());
    await fill(tester, 'দুধের মূল দাম, লিটারে', '60');
    await fill(tester, 'প্রতি ০.১ ফ্যাটে দাম বাড়ে-কমে', '0.5');
    await fill(tester, 'কত দিন পর পর গরম হয়', '99');
    expect(words(), contains('২১ দিন'), reason: 'what the server would refuse is not taken');
    await go(tester, const SellMilkPage());
    await fill(tester, 'কত লিটার', '20');
    await fill(tester, 'ফ্যাট', '4.2');
    expect(words(), contains('৳১,২২০'));
    await tapOn(tester, 'সেভ করুন');
    expect(server.got.last['type'], 'milk.sell');
    expect((data(server)['ml'], data(server)['price_p']), (20000, 6100));
  });

  testWidgets('F047 the feed of a whole group is one entry', (tester) async {
    final server = cattleFarm();
    await openApp(tester, phone, server, size: tall);
    await go(tester, const GroupFeedPage('high'));
    await tapOn(tester, 'দুধের দানাদার');
    await type(tester, '9');
    await tester.tap(find.byKey(const ValueKey('key-next')));
    await settle(tester);
    await tapOn(tester, 'সেভ করুন');
    expect(server.got.single['type'], 'herd.feed');
    expect(data(server)['feed'], [{'item_id': feed, 'g': 9000}]);
    expect(data(server)['animals'], isNotEmpty);
  });

  testWidgets('F040 a tag held to the phone opens its animal', (tester) async {
    final tags = StreamController<String>.broadcast();
    phone.onTags = tags.stream;
    final server = cattleFarm(), here = await openApp(tester, phone, server, size: tall);
    findByTag(tester.element(find.byType(Scaffold).first));
    await settle(tester);
    await tapOn(tester, 'NFC ট্যাগ');
    tags.add('${Herd.tagMark}${cowId(2)}');
    await settle(tester);
    expect(find.byType(AnimalView), findsOneWidget);
    expect(words(), contains('ধলী'));
    expect(here.list('animals').length, 7);
    await tags.close();
  });

  testWidgets('F049 a paper comes from the server, and without a line the reason is said', (tester) async {
    final server = cattleFarm();
    server.other['papers/animal/${cowId(0)}'] = (_, _) => http.StreamedResponse(Stream.value(utf8.encode('%PDF-1.4')), 200);
    await openApp(tester, phone, server, size: tall);
    final at = tester.element(find.byType(Scaffold).first);
    unawaited(sharePaper(at, 'animal/${cowId(0)}', 'cow.pdf'));
    await settle(tester);
    expect(phone.files, ['cow.pdf']);
    server.line = false;
    unawaited(sharePaper(at, 'animal/${cowId(0)}', 'cow.pdf'));
    await settle(tester);
    expect(phone.files.length, 1);
    await tester.pump(const Duration(seconds: 6));
  });

  testWidgets('F063 the card for sale is made on the server and its address is shared', (tester) async {
    final server = cattleFarm();
    Json? asked;
    server.other['shares'] = (_, body) {
      asked = jsonDecode(body) as Json;
      return {'id': asked!['id'], 'url': 'https://farm.test/s/abc'};
    };
    await openApp(tester, phone, server, size: tall);
    await go(tester, const SaleCardPage(bullId));
    await fill(tester, 'দাম', '125000');
    await tester.runAsync(() async {
      await tester.tap(find.text('লিংক বানিয়ে পাঠান'));
      await Future<void>.delayed(const Duration(milliseconds: 300));
    });
    await settle(tester);
    expect((asked!['animal_id'], asked!['price_p'], asked!['weight_g'], asked!['days']), (bullId, 12500000, 264000, 15));
    expect(phone.shared.last, contains('https://farm.test/s/abc'));
  });

  testWidgets('F062 an animal that is sold leaves the barn and stands among those that left', (tester) async {
    final server = cattleFarm(), here = await openApp(tester, phone, server, size: tall);
    await go(tester, const LeavePage(bullId));
    await fill(tester, 'দাম', '120000');
    await tapOn(tester, 'সেভ করুন');
    await tapOn(tester, 'হ্যাঁ, সেভ করুন');
    expect(server.got.last['type'], 'animal.sell');
    expect(here.find('animals', bullId), isNull);
    expect(here.list('gone').single['id'], bullId);
  });

  testWidgets('a worker sees no money of a cow and cannot sell one', (tester) async {
    await openApp(tester, phone, cattleFarm(role: 'worker', can: const ['daily', 'look', 'weigh', 'see.production']), size: tall);
    await go(tester, AnimalView(cowId(0)));
    expect(words(), isNot(contains('৳')));
    await go(tester, const LeavePage(bullId));
    expect(find.text('বিক্রি'), findsNothing);
  });

  testWidgets('of a goat no day is made up', (tester) async {
    await openApp(tester, phone, cattleFarm(), size: tall);
    await go(tester, const ServePage(goatId));
    expect(find.text('গর্ভ ধরলে সম্ভাব্য প্রসব'), findsNothing);
    await go(tester, const HeatPage(goatId));
    expect(words(), contains('চক্রের দিন লেখা নেই'));
  });
}
