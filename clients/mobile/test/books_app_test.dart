// Phase 5 on the phone: health, the store, debts, the small books, reports and what is around the farm.
import 'dart:convert';
import 'dart:io';

import 'package:farm_app/src/around.dart';
import 'package:farm_app/src/asking.dart';
import 'package:farm_app/src/books.dart';
import 'package:farm_app/src/cattle.dart';
import 'package:farm_app/src/debts.dart';
import 'package:farm_app/src/entry_page.dart';
import 'package:farm_app/src/here.dart';
import 'package:farm_app/src/history.dart';
import 'package:farm_app/src/lessons.dart';
import 'package:farm_app/src/more_tab.dart';
import 'package:farm_app/src/owner.dart';
import 'package:farm_app/src/parts.dart';
import 'package:farm_app/src/reports.dart';
import 'package:farm_app/src/sale.dart';
import 'package:farm_app/src/stock.dart';
import 'package:farm_app/src/support.dart';
import 'package:farm_app/src/take.dart';
import 'package:farm_app/src/version.dart';
import 'package:farm_app/src/vet_links.dart';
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

  Future<void> number(WidgetTester tester, String title, String digits) async {
    await tapOn(tester, title);
    await type(tester, digits);
    await tapOn(tester, 'ঠিক আছে');
  }

  bool ready(WidgetTester tester) => tester.widget<Go>(find.widgetWithText(Go, 'সেভ করুন').last).onTap != null;
  List<Json> sent(FakeServer s, String type) => [
    for (final e in s.got)
      if (e['type'] == type) e['data'] as Json,
  ];

  testWidgets('every book of every shelf opens with what is in it, and each line too', (tester) async {
    final here = await openApp(tester, phone, bookFarm(), size: tall);
    for (final s in Shelf.shelves(here.farm)) {
      await go(tester, ShelfPage(s.shelf));
      for (final b in s.books) {
        expect(find.text(Shelf.book(b).title), findsWidgets, reason: b);
        await go(tester, bookPage(b));
        expect(tester.takeException(), isNull, reason: b);
        Navigator.pop(tester.element(find.byType(Scaffold).last));
        await settle(tester);
        for (final r in Shelf.of(here.farm, b)) {
          await go(tester, RecordPage(b, r['id'] as String));
          expect(tester.takeException(), isNull, reason: b);
          expect(find.textContaining('null'), findsNothing, reason: b);
          Navigator.pop(tester.element(find.byType(Scaffold).last));
          await settle(tester);
        }
      }
    }
  });

  testWidgets('F126 the owner sees the largest loss first, and a line opens what it speaks about', (tester) async {
    final here = await openApp(tester, phone, bookFarm(), size: tall);
    await tester.tap(find.bySemanticsLabel('এক নজরে'));
    await settle(tester);
    final lines = (Watch.of(here.farm)['lines'] as List).cast<Json>();
    expect(lines, isNotEmpty);
    double at(Json l) => tester.getTopLeft(find.text(l['title'] as String)).dy;
    for (var i = 1; i < lines.length; i++) {
      expect(at(lines[i - 1]), lessThan(at(lines[i])));
    }
    for (final l in lines) {
      await tapOn(tester, l['title'] as String);
      expect(tester.takeException(), isNull, reason: '${l['key']}');
      expect(find.text('এক নজরে'), findsNothing, reason: '${l['key']} opens a page');
      Navigator.pop(tester.element(find.byType(Scaffold).last));
      await settle(tester);
    }
  });

  testWidgets('F136 everybody is marked at once, and a day that is changed stays that day', (tester) async {
    final server = bookFarm();
    await openApp(tester, phone, server, size: tall);
    await go(tester, const BookPage('attend'));
    await tapOn(tester, 'নতুন লিখুন');
    expect(ready(tester), isFalse);
    await tester.tap(find.text('না').first);
    await settle(tester);
    await tester.tap(find.text('এসেছেন').last);
    await tester.tap(find.text('আধা দিন').first);
    await settle(tester);
    await tapOn(tester, 'সেভ করুন');
    expect(sent(server, 'attend.save').single['marks'], {handId: 1, milkerId: 2});
    await tapOn(tester, '1 জন এসেছেন'.replaceFirst('1', '১'));
    await tapOn(tester, 'বদলান');
    await tester.tap(find.text('এসেছেন').first);
    await settle(tester);
    await tapOn(tester, 'সেভ করুন');
    final last = server.got.last;
    expect((last['type'], last['work_date']), ('attend.save', '2027-01-31'));
    expect((last['data'] as Json)['marks'], {handId: 2, milkerId: 2});
  });

  testWidgets('F136 the wage of the month before is worked out, and the advance goes off it', (tester) async {
    final server = bookFarm();
    await openApp(tester, phone, server, size: tall);
    await go(tester, const RecordPage('hand', handId));
    expect(find.text('যা দেওয়া হয়েছে'), findsOneWidget);
    await tapOn(tester, 'বেতন দিন');
    // 12,400 taka for 31 days, one of them away: 12,000, of which 2,000 was taken before.
    expect(find.textContaining('হিসাবে হয় ৳১২,০০০'), findsOneWidget);
    expect(find.text('হাতে দেবেন ৳১০,০০০।'), findsOneWidget);
    await tapOn(tester, 'সেভ করুন');
    expect(sent(server, 'wage.pay').single, {
      'id': handId,
      'what': 'wage',
      'month': '2027-01',
      'amount_p': 1200000,
      'less_p': 200000,
      'account': 'cash',
    });
  });

  testWidgets('F138 a worker with a fever sees whom to tell', (tester) async {
    final server = bookFarm();
    await openApp(tester, phone, server, size: tall);
    await go(tester, const BookPage('ill'));
    await tapOn(tester, 'অসুস্থ হলে কাকে জানাবে');
    await tester.enterText(find.byType(TextField).first, 'ডা. করিম');
    await tester.enterText(find.byType(TextField).last, '01711111111');
    await settle(tester);
    await tapOn(tester, 'সেভ করুন');
    expect(sent(server, 'farm.save').last['settings'], {'ill_name': 'ডা. করিম', 'ill_phone': '01711111111'});
    await tapOn(tester, 'নতুন লিখুন');
    expect(find.textContaining('আগে জানান: ডা. করিম, 01711111111'), findsOneWidget);
    expect(ready(tester), isFalse);
  });

  testWidgets('F127 no profit is told without a price, and a cell of the table moves the sum', (tester) async {
    final here = await openApp(tester, phone, bookFarm(), size: tall);
    await go(tester, const WhatIfPage());
    expect(find.textContaining('লাভ থাকবে'), findsNothing);
    expect(find.textContaining('লোকসান হবে'), findsNothing);
    final d = WhatIf.subjects(here.farm).first;
    await number(tester, '১ কেজির দর', '200');
    String shown(int up, int down) {
      final r = WhatIf.work({...d, 'price_p': 20000}, feedUpP: up, priceDownP: down, bagG: here.units.bagG)!;
      return Say.taka(Calc.ratio([(r['profit_p'] as int).abs()], [100]) * 100, short: true);
    }

    expect(find.text(shown(10000, 0)), findsWidgets);
    await tester.tap(find.bySemanticsLabel(RegExp('খাদ্যে ৳২০০, দরে ৳২০:')));
    await settle(tester);
    expect(find.descendant(of: find.byType(MainNumber), matching: find.text(shown(20000, 2000))), findsOneWidget);
  });

  testWidgets('F128 F132 batches by season, the calendar, and this time a year ago', (tester) async {
    await openApp(tester, phone, bookFarm(), size: tall);
    await go(tester, const ComparePage());
    await tapOn(tester, 'মৌসুম');
    expect(tester.takeException(), isNull);
    await go(tester, const CalendarPage());
    expect(find.text('ঈদুল ফিতর'), findsOneWidget);
    expect(find.text('ঈদুল আজহা'), findsNothing);
    await tapOn(tester, 'এক বছর');
    expect(find.text('ঈদুল আজহা'), findsWidgets);
    expect(find.text('৪৭'), findsOneWidget);
    expect(find.text('৬১২ লিটার'), findsOneWidget);
  });

  testWidgets('F130 a report of the chosen days is taken as PDF or Excel, and asked for on its day', (tester) async {
    final server = bookFarm(), asked = <Uri>[];
    server.other['papers/report'] = (request, _) {
      asked.add(request.url);
      return 'file';
    };
    server.other['papers/all'] = (request, _) => 'all of it';
    final here = await openApp(tester, phone, server, size: tall);
    await go(tester, const TakeReport());
    // The papers for an office are drawn on the web.
    expect(find.text('অফিসের জন্য কাগজ'), findsNothing);
    await tapOn(tester, 'শেষ ৭ দিন');
    await tapOn(tester, 'Excel');
    await tapOn(tester, 'খাদ্য');
    final q = asked.single.queryParameters;
    expect((q['what'], q['from'], q['to'], q['as']), ('feed', Calc.addDays(here.today, -6), here.today, 'xlsx'));
    expect(phone.files.single, endsWith('.xlsx'));
    // F140: everything of the farm, in one file.
    await tapOn(tester, 'সব তথ্য এক Excel ফাইলে');
    expect(phone.files.last, 'farm-${here.today}.xlsx');
    await tapOn(tester, 'প্রতি মাসে');
    expect(sent(server, 'farm.save').single, {
      'settings': {
        'report': {'every': 'month', 'day': 1},
      },
    });
    expect(Today.tasks(here.farm).map((t) => t['task']), contains('report:month'));
  });

  testWidgets('F142 the sample farm opens without an account, keeps nothing, and an own one goes with one press', (tester) async {
    final server = bookFarm(), asked = <String>[];
    (server.state['farm'] as Json)['sample'] = 'shown';
    server.other['sample'] = (_, _) => {'key': 'key'};
    server.other['farms'] = (_, _) => {'farms': [{'person': 1, 'name': 'খামার', 'sample': false, 'role': 'owner', 'here': true}]};
    server.other['farms/sample'] = (_, _) {
      asked.add('make');
      server.state['farm'] = {...server.state['farm'] as Json, 'sample': 'own'};
      server.state['me'] = {...server.state['me'] as Json, 'id': 9};
      return {'person': 1};
    };
    server.other['farms/sample/end'] = (_, _) {
      asked.add('end');
      server.state['farm'] = {...server.state['farm'] as Json, 'sample': null};
      server.state['me'] = {...server.state['me'] as Json, 'id': 1};
      return {'key': 'key'};
    };
    final here = await openAppSignedOut(tester, phone, server);
    await tapOn(tester, 'আগে নমুনা খামার ঘুরে দেখুন');
    expect((here.stage, here.sample), (Stage.ready, 'shown'));
    await tapOn(tester, 'আরও');
    await tapOn(tester, 'নমুনা খামার থেকে বের হন');
    expect(here.stage, Stage.signIn);

    (server.state['farm'] as Json)['sample'] = null;
    await tester.runAsync(here.signIn);
    await settle(tester);
    await go(tester, const FarmsPage());
    await tapOn(tester, 'নমুনা খামারে চর্চা করুন');
    expect(here.sample, 'own');
    await tapOn(tester, 'আরও');
    await tapOn(tester, 'নমুনা খামার মুছে ফেলুন');
    await tapOn(tester, 'মুছে ফেলুন');
    expect(asked, ['make', 'end']);
    expect((here.stage, here.sample), (Stage.ready, null));
  });

  testWidgets('the owner has everything deleted, may call it off, and after the day it is gone from the phone', (tester) async {
    final server = bookFarm(), asked = <Object?>[];
    server.other['account/leave'] = (_, body) {
      final on = (jsonDecode(body) as Json)['on'] as bool;
      asked.add(on);
      server.state['erase_at'] = on ? DateTime.now().add(const Duration(days: 7)).millisecondsSinceEpoch ~/ 1000 : null;
      return {'at': server.state['erase_at']};
    };
    final here = await openApp(tester, phone, server);
    await tapOn(tester, 'আরও');
    await tapOn(tester, 'অ্যাকাউন্ট ও সব তথ্য মুছুন');
    await tapOn(tester, '৭ দিন পরে সব মুছুন');
    await tapOn(tester, 'মোছা বাতিল করতে চাপুন');
    expect((here.erasedAt, asked.join(' ')), (null, 'true false'));

    server.state['erase_at'] = DateTime.now().subtract(const Duration(hours: 1)).millisecondsSinceEpoch ~/ 1000;
    await tester.runAsync(here.sync);
    server.other['state'] = (_, _) => FakeServer.no('sign_in', '', 401);
    server.other['entries'] = server.other['state']!;
    await tester.runAsync(here.sync);
    await settle(tester);
    expect(here.stage, Stage.signIn);
  });

  testWidgets('F138 F141 F143 a lesson opens beside its form and with the help, and is read aloud', (tester) async {
    final server = bookFarm();
    server.state['lessons'] = [
      {'id': 1, 'topic': 'worker', 'title': 'কর্মীর সুরক্ষা', 'words': 'দস্তানা পরুন।\nজ্বর হলে মালিককে জানান।'},
      {'id': 2, 'topic': 'app', 'title': 'ভুল লিখলে কী করব?', 'words': 'ইতিহাস খুলুন।'},
    ];
    await openApp(tester, phone, server, size: tall);
    await go(tester, const EntryPage('ill.save'));
    await tapOn(tester, 'কর্মীর সুরক্ষা');
    expect(find.text('জ্বর হলে মালিককে জানান।'), findsOneWidget);
    await tapOn(tester, 'পড়ে শোনাও');
    expect(phone.spoken.last, contains('দস্তানা পরুন।'));
    await go(tester, const SupportPage());
    await tapOn(tester, 'ভুল লিখলে কী করব?');
    expect(find.text('ইতিহাস খুলুন।'), findsOneWidget);
    await go(tester, const LearnPage());
    expect(find.text('অ্যাপ নিয়ে প্রশ্ন'), findsOneWidget);
  });

  testWidgets('F129 the average of others is asked for only after joining', (tester) async {
    final server = bookFarm();
    var asked = 0;
    server.other['books/others'] = (_, _) {
      asked++;
      return {
        'joined': true,
        'on': '2027-01-29',
        'rows': [
          {'kind': 'broiler', 'figure': 'fcr_x100', 'own': 165, 'others': 158},
        ],
      };
    };
    await openApp(tester, phone, server, size: tall);
    await go(tester, const OthersPage());
    expect((find.text('যোগ দিলে দেখা যাবে').evaluate().length, asked), (1, 0));
    await tapOn(tester, 'হ্যাঁ, যোগ দিন');
    expect(sent(server, 'farm.save').single, {
      'settings': {'share_figures': true},
    });
    await settle(tester);
    expect(find.text('অন্যদের গড় ১.৫৮ কেজি'), findsOneWidget);
  });

  testWidgets('F133 the page of questions is there once it is turned on, and answers without a line', (tester) async {
    final server = bookFarm();
    // What a day takes is worked out on the server.
    (server.state['items'] as List).cast<Map>().firstWhere((i) => i['kind'] == 'feed')['use_per_day'] = 50000;
    await openApp(tester, phone, server, size: tall);
    await tapOn(tester, 'আরও');
    expect(find.text('নিজের তথ্যকে প্রশ্ন'), findsNothing);
    await go(tester, const ModePage());
    await tapOn(tester, 'চালু');
    expect(sent(server, 'farm.save').single, {
      'settings': {'ask_own': true},
    });
    server.line = false;
    await go(tester, const AskPage());
    await tester.enterText(find.byType(TextField), 'খাদ্য কত দিন চলবে?');
    await tester.testTextInput.receiveAction(TextInputAction.search);
    await settle(tester);
    expect(find.textContaining('সবচেয়ে আগে শেষ হবে'), findsOneWidget);
    await tester.enterText(find.byType(TextField), 'কী ওষুধ দেব?');
    await tester.testTextInput.receiveAction(TextInputAction.search);
    await settle(tester);
    await tapOn(tester, 'লক্ষণ লিখে ডাক্তারকে পাঠান');
    expect(find.byType(BookPage), findsOneWidget);
  });

  testWidgets('every form opens on a small phone with large letters and cannot be saved empty', (tester) async {
    final here = await openApp(tester, phone, bookFarm(), choices: const {'barn': true});
    for (final type in Forms.types) {
      if (!Forms.may(here.farm, type)) continue;
      await go(tester, EntryPage(type));
      expect(tester.takeException(), isNull, reason: type);
      if (type != 'vaccine.give') expect(ready(tester), isFalse, reason: type);
      Navigator.pop(tester.element(find.byType(Scaffold).last));
      await settle(tester);
    }
  });

  testWidgets('T07 F077 a medicine is written, and the milk of that cow is held until its day', (tester) async {
    final server = bookFarm();
    final here = await openApp(tester, phone, server, size: tall);
    await go(tester, AnimalView(cowId(0)));
    await tapOn(tester, 'ওষুধ');
    await tapOn(tester, 'ওষুধ দেওয়া লিখুন');
    await tester.enterText(find.byType(TextField).first, 'টেস্টসিলিন');
    await settle(tester);
    await number(tester, 'দুধ বিক্রি বন্ধ', '3');
    // Days without the place where they are written are not taken.
    expect(ready(tester), isFalse);
    await tester.enterText(find.byType(TextField).last, 'বোতলের লেবেল');
    await settle(tester);
    await tapOn(tester, 'সেভ করুন');
    final data = sent(server, 'treatment.save').single;
    expect(
      (data['animal_id'], data['medicine'], data['milk_days'], data['period_source']),
      (cowId(0), 'টেস্টসিলিন', 3, 'বোতলের লেবেল'),
    );
    expect(Holds.on(here.list('holds'), product: 'milk', date: here.today, animalId: cowId(0)), isNotEmpty);
    // Meat was not answered: unknown is held, not free.
    expect(Holds.on(here.list('holds'), product: 'meat', date: '2027-12-31', animalId: cowId(0)), isNotEmpty);
  });

  testWidgets('F077 a medicine from the approved list brings its days and its source', (tester) async {
    final server = bookFarm();
    server.state['known'] = {
      'medicine': [
        {'id': '7-0', 'name': 'টেস্টসিলিন', 'maker': 'টেস্ট ফার্মা', 'source': 'শুধু টেস্টের জন্য', 'values': {'antibiotic': true, 'milk_days': 3}},
        {'id': '7-1', 'name': 'অন্য ওষুধ', 'maker': null, 'source': 'শুধু টেস্টের জন্য', 'values': {'meat_days': 9}},
      ],
    };
    await openApp(tester, phone, server, size: tall);
    await go(tester, AnimalView(cowId(0)));
    await tapOn(tester, 'ওষুধ');
    await tapOn(tester, 'ওষুধ দেওয়া লিখুন');
    await tapOn(tester, 'অনুমোদিত তালিকা থেকে');
    await tester.enterText(find.byType(TextField).last, 'টেস্ট');
    await settle(tester);
    expect(find.text('অন্য ওষুধ'), findsNothing);
    await tapOn(tester, 'টেস্টসিলিন');
    expect(find.text('টেস্টসিলিন, টেস্ট ফার্মা'), findsOneWidget);
    await tapOn(tester, 'সেভ করুন');
    final data = sent(server, 'treatment.save').single;
    expect((data['milk_days'], data['period_source'], data['antibiotic']), (3, 'শুধু টেস্টের জন্য', true));
    expect(data.containsKey('meat_days') || data.containsKey('known'), isFalse);
  });

  testWidgets('T29 a reminder by SMS is only there when that channel is on, and asks before it goes out', (tester) async {
    final server = bookFarm(), asked = <Json>[];
    server.other['messages'] = (_, body) {
      asked.add(jsonDecode(body) as Json);
      return {'id': asked.last['id'], 'state': 'sent'};
    };
    await openApp(tester, phone, server, size: tall);
    await go(tester, PartyPage(party(1)));
    expect(find.textContaining('SMS'), findsNothing);
    expect(find.text('WhatsApp-এ নিজে যাবে'), findsNothing);

    server.state['channels'] = {
      'share': {'mode': 'on', 'left': null},
      'sms': {'mode': 'on', 'left': 12},
    };
    ((server.state['parties'] as List).firstWhere((p) => (p as Map)['id'] == party(1)) as Map)['phone'] = '01700000000';
    await tester.runAsync(Here.read(tester.element(find.byType(Scaffold).last)).sync);
    await settle(tester);
    expect(find.text('WhatsApp-এ নিজে যাবে'), findsNothing);
    await tapOn(tester, 'SMS করে মনে করান');
    expect(asked, isEmpty);
    await tester.runAsync(() async {
      await tester.tap(find.text('পাঠান'));
      await Future<void>.delayed(const Duration(milliseconds: 100));
    });
    await settle(tester);
    expect((asked.single['channel'], asked.single['party_id']), ('sms', party(1)));
  });

  testWidgets('F143 the owner lets the support look for a day and ends it', (tester) async {
    final server = bookFarm(), asked = <Object?>[];
    server.other['support'] = (_, body) {
      asked.add((jsonDecode(body) as Json)['on']);
      return {'until': asked.last == true ? server.now + 86400 : null};
    };
    await openApp(tester, phone, server, size: tall);
    await go(tester, const SupportPage());
    expect(find.text('WhatsApp-এ সাপোর্টকে লিখুন'), findsNothing);
    for (final words in const ['সাপোর্টকে ২৪ ঘণ্টা দেখতে দিন', 'সাপোর্ট এখন দেখতে পারে']) {
      await tester.runAsync(() async {
        await tester.tap(find.text(words));
        await Future<void>.delayed(const Duration(milliseconds: 100));
      });
      await settle(tester);
    }
    expect(asked, [true, false]);
    expect(find.text('সাপোর্টকে ২৪ ঘণ্টা দেখতে দিন'), findsOneWidget);
  });

  test('the version that the server hears is the one of the package', () {
    final said = RegExp(r'^version: ([\d.]+)\+(\d+)', multiLine: true).firstMatch(File('pubspec.yaml').readAsStringSync())!;
    expect((appVersion, '$appBuild'), (said[1], said[2]));
  });

  testWidgets('F064 a steroid is stopped at while it is written', (tester) async {
    await openApp(tester, phone, bookFarm(), size: tall);
    await go(tester, const EntryPage('treatment.save'));
    expect(find.textContaining('নিষিদ্ধ'), findsNothing);
    await tester.enterText(find.byType(TextField).first, 'Dexamethasone');
    await settle(tester);
    expect(find.textContaining('নিষিদ্ধ'), findsOneWidget);
  });

  testWidgets('F074 a vaccine that is due is done only by writing it, with the vials that are needed', (tester) async {
    final server = bookFarm();
    final here = await openApp(tester, phone, server, size: tall);
    await tapOn(
      tester,
      TaskWords.of(here.farm, Today.tasks(here.farm).firstWhere((t) => t['kind'] == 'vaccine')).title,
    );
    expect(find.text('রানীক্ষেত টিকা'), findsOneWidget);
    expect(find.text('২টি ভায়াল'), findsOneWidget);
    await tapOn(tester, 'দেওয়া হয়েছে, লিখুন');
    await tapOn(tester, 'সেভ করুন');
    expect(sent(server, 'vaccine.give').single['id'], vaccineId);
    expect(Today.tasks(here.farm).where((t) => t['kind'] == 'vaccine'), isEmpty);
  });

  testWidgets('F096 buying on credit shows what it really costs', (tester) async {
    final server = bookFarm();
    await openApp(tester, phone, server, size: tall);
    await go(
      tester,
      const EntryPage(
        'stock.buy',
        given: {'item_id': maizeId, 'qty': 1000000, 'cost_p': 5400000, 'cash_p': 5000000, 'credit_days': 60},
      ),
    );
    expect(find.textContaining('৪,০০০ বেশি'), findsOneWidget);
    expect(find.textContaining('৪৯%'), findsOneWidget);
  });

  testWidgets('F103 the milk round writes the usual to all houses, and only the other house is touched', (
    tester,
  ) async {
    final server = bookFarm();
    await openApp(tester, phone, server, size: tall);
    await go(tester, const MilkRoundPage());
    await tapOn(tester, 'সকাল');
    await number(tester, 'সালমা বেগম', '1');
    await tapOn(tester, 'সেভ করুন');
    final lines = (sent(server, 'milk.round').single['lines'] as List).cast<Json>();
    expect({for (final l in lines) l['party_id']: l['ml']}, {party(2): 1000, party(3): 2000});
  });

  testWidgets('F095 the dealer’s book beside our own shows the line that differs', (tester) async {
    await openApp(tester, phone, bookFarm(), size: tall);
    await go(tester, const RecordPage('statement', statementId));
    expect(find.text('শুধু ডিলারের খাতায়'), findsOneWidget);
    expect(find.text('শুধু আমাদের খাতায়'), findsOneWidget);
    expect(find.text('৳১,০০০'), findsOneWidget);
  });

  testWidgets('F106 a debt is reminded of politely from one’s own phone, and money that came lowers it', (
    tester,
  ) async {
    final server = bookFarm();
    final here = await openApp(tester, phone, server, size: tall);
    await go(tester, const PartiesPage());
    await tapOn(tester, 'জামাল পাইকার');
    await tapOn(tester, 'ভদ্রভাবে মনে করিয়ে দিন');
    expect(phone.shared.single, contains('২৬,০০০'));
    await tapOn(tester, 'টাকা পেলাম');
    await number(tester, 'কত টাকা', '10000');
    await tapOn(tester, 'সেভ করুন');
    expect(sent(server, 'debt.pay').single, containsPair('amount_p', 1000000));
    expect(here.find('parties', party(1))!['owes_us_p'], 1600000);
  });

  testWidgets('F115 F117 profit opens to its parts, and money ahead says on which day it runs short', (tester) async {
    await openApp(tester, phone, bookFarm(), size: tall);
    await go(tester, const ProfitPage());
    await tapOn(tester, 'ডিসেম্বর ২০২৬');
    expect(find.text('৳৩,২৪,০০০'), findsOneWidget);
    await go(tester, const AheadPage());
    expect(find.textContaining('কিস্তি, গ্রামীণ ব্যাংক'), findsWidgets);
    await go(tester, const BalancePage());
    expect(find.text('৳৪,৫০,০০০'), findsOneWidget);
    for (final page in const [BuyersPage(), FeedsPage(), AntibioticsPage()]) {
      await go(tester, page);
      expect(tester.takeException(), isNull);
      expect(find.text('আবার চেষ্টা করুন'), findsNothing);
    }
  });

  testWidgets('F115 without a line the report says so and can be asked for again', (tester) async {
    final server = bookFarm();
    await openApp(tester, phone, server, size: tall);
    server.line = false;
    await go(tester, const ProfitPage());
    expect(find.text('এখন দেখা যাচ্ছে না'), findsOneWidget);
    server.line = true;
    await tapOn(tester, 'আবার চেষ্টা করুন');
    expect(find.text('ডিসেম্বর ২০২৬'), findsOneWidget);
  });

  testWidgets('F068 the cheapest mix keeps the limits and becomes a recipe', (tester) async {
    final server = bookFarm();
    await openApp(tester, phone, server, size: tall);
    await go(tester, const CheapestPage());
    expect(find.text('১০০ কেজিতে'), findsOneWidget);
    await tapOn(tester, 'রেসিপি হিসেবে রাখুন');
    await tapOn(tester, 'ব্রয়লার গ্রোয়ার');
    await tapOn(tester, 'সেভ করুন');
    final lines = (sent(server, 'recipe.save').single['lines'] as List).cast<Json>();
    expect(lines.fold(0, (a, l) => a + (l['g'] as int)), 100000);
  });

  testWidgets('F090 F107 the district is found by typing, and an old price says that it is old', (tester) async {
    final server = bookFarm();
    final here = await openApp(tester, phone, server, size: tall);
    await go(tester, const AroundPage());
    expect(find.textContaining('পুরোনো'), findsOneWidget);
    await tapOn(tester, 'জেলা ও উপজেলা');
    await tester.enterText(find.byType(TextField), 'যশোর');
    await settle(tester);
    await tapOn(tester, 'যশোর');
    await tapOn(tester, 'উপজেলা দেব না');
    expect(sent(server, 'farm.save').last, {'district': 'Jessore', 'upazila': null});
    expect((here.farm['farm'] as Json)['district'], 'Jessore');
  });

  testWidgets('F081 a link for the vet is made, sent from one’s own phone, and ended', (tester) async {
    final server = bookFarm();
    server.other['vet-links'] = (_, body) {
      final d = jsonDecode(body) as Json;
      server.state['links'] = [
        {'id': d['id'], 'name': d['name'], 'until': '2027-02-08'},
      ];
      return {'id': d['id'], 'url': 'http://farm.test/farm/d/secret'};
    };
    server.other['shares/end'] = (_, _) {
      server.state['links'] = <Json>[];
      return {'ended': true};
    };
    await openApp(tester, phone, server, size: tall);
    await go(tester, const VetLinksPage());
    await tester.enterText(find.byType(TextField), 'ডা. করিম');
    await settle(tester);
    await tester.runAsync(() async {
      await tester.tap(find.text('লিঙ্ক বানিয়ে পাঠান'));
      await Future<void>.delayed(const Duration(milliseconds: 100));
    });
    await settle(tester);
    expect(phone.shared.single, contains('/d/secret'));
    await tapOn(tester, 'ডা. করিম');
    await tester.runAsync(() async {
      await tester.tap(find.text('বন্ধ করুন'));
      await Future<void>.delayed(const Duration(milliseconds: 100));
    });
    await settle(tester);
    expect(find.text('চলছে'), findsNothing);
  });

  testWidgets('F092 a device for the air is added, its key goes out once, and what it reads stands in the book', (
    tester,
  ) async {
    final server = bookFarm();
    late Json sent;
    server.other['sensors'] = (_, body) {
      sent = jsonDecode(body) as Json;
      server.state['sensors'] = [
        {
          'id': sent['id'],
          'name': sent['name'],
          'unit_id': sent['unit_id'],
          'at': 1801476000,
          'wrong': 'hot',
          'last': {'temp_c10': 341},
        },
      ];
      return {'id': sent['id'], 'url': 'http://farm.test/farm/api/v1/sensor', 'key': 'secret-key'};
    };
    await openApp(tester, phone, server, size: tall);
    await go(tester, const BookPage('air'));
    await tapOn(tester, 'নিজে মাপে এমন যন্ত্র যোগ করুন');
    await tester.enterText(find.byType(TextField).first, 'থার্মোমিটার');
    await settle(tester);
    final units = (server.state['units'] as List).cast<Json>();
    if (units.length > 1) await tapOn(tester, '${units.first['name']}');
    await tester.runAsync(() async {
      await tester.tap(find.text('চাবি বানিয়ে পাঠান'));
      await Future<void>.delayed(const Duration(milliseconds: 100));
    });
    await settle(tester);
    expect(sent['unit_id'], units.first['id']);
    expect(phone.shared.last, contains('Bearer secret-key'));
    expect(find.textContaining('৩৪.১°C'), findsOneWidget);
  });

  testWidgets('F079 signals: what to look at, the vet, and no name of a disease', (tester) async {
    await openApp(tester, phone, bookFarm(), size: tall);
    await go(
      tester,
      const SignalPage({
        'task': 'signal:$batchId',
        'kind': 'signal',
        'about': batchId,
        'due_on': '2027-02-01',
        'what': ['feed', 'water'],
        'change': {'feed': -220, 'water': -180},
      }),
    );
    expect(find.text('কী কী দেখবেন'), findsOneWidget);
    expect(find.textContaining('এর মানে রোগ নয়'), findsOneWidget);
  });

  testWidgets('F003 the easy mode has health and debts, and the rest only when wanted', (tester) async {
    final server = bookFarm();
    (server.state['farm'] as Json)['mode'] = 'easy';
    await openApp(tester, phone, server, size: tall);
    await tester.tap(find.text('খামার').last);
    await settle(tester);
    expect(find.text('স্বাস্থ্য'), findsOneWidget);
    expect(find.text('খাদ্য ও মজুদ'), findsNothing);
    await tester.tap(find.text('টাকা').last);
    await settle(tester);
    expect(find.text('দেনা-পাওনা'), findsOneWidget);
    expect(find.text('অংশীদার'), findsNothing);
  });

  testWidgets('a worker finds no price, no debt and no report', (tester) async {
    final server = bookFarm();
    server.state['me'] = {
      'id': 2,
      'name': 'করিম',
      'role': 'worker',
      'can': ['daily', 'weigh', 'see.production', 'ask.treat'],
    };
    server.state.removeWhere(
      (k, _) => const {
        'purses',
        'parties',
        'people',
        'links',
        'waiting',
        'day',
        'past',
        'plans',
        'hatches',
        'holds',
      }.contains(k),
    );
    for (final i in (server.state['items'] as List).cast<Json>()) {
      i.removeWhere((k, _) => k.endsWith('_p'));
    }
    (server.state['books'] as Json).removeWhere((k, _) => !const {'visitor', 'safety'}.contains(k));
    final here = await openApp(tester, phone, server, size: tall);
    await tester.tap(find.text('খামার').last);
    await settle(tester);
    for (final s in Shelf.shelves(here.farm)) {
      expect(s.shelf, isNot('money'));
      await go(tester, ShelfPage(s.shelf));
      expect(find.textContaining('৳'), findsNothing);
      expect(find.text('কম খরচে মিশ্রণ'), findsNothing);
    }
  });

  testWidgets('F104 the receipt of a sale goes out from the history', (tester) async {
    final server = bookFarm();
    server.other['history'] = (_, _) => {
      'more': false,
      'rows': [
        {
          'id': 88,
          'type': 'milk.sell',
          'work_date': '2027-02-01',
          'status': 'done',
          'may_undo': false,
          'who': 'রহমান',
          'at': server.now,
          'written_at': server.now,
          'data': {'ml': 5000, 'price_p': 8000},
        },
      ],
    };
    server.other['papers/sale/88'] = (_, _) => 'pdf';
    await openApp(tester, phone, server, size: tall);
    await go(tester, const HistoryPage());
    await tapOn(tester, 'দুধ বিক্রি');
    expect(find.text('এটি ভুল, বাতিল করুন'), findsNothing);
    await tester.runAsync(() async {
      await tester.tap(find.text('রসিদ পাঠান (PDF)'));
      await Future<void>.delayed(const Duration(milliseconds: 100));
    });
    expect(phone.files, ['receipt.pdf']);
  });
}
