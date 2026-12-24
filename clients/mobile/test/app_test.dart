// The whole app on a pretend phone: what a person taps, what stands on the screen, and what goes to the server.
import 'dart:convert';

import 'package:farm_app/src/farm_tab.dart';
import 'package:farm_app/src/here.dart';
import 'package:farm_app/src/history.dart';
import 'package:farm_app/src/more_tab.dart';
import 'package:farm_app/src/notes.dart';
import 'package:farm_app/src/parts.dart';
import 'package:farm_app/src/people.dart';
import 'package:farm_app/src/work.dart';
import 'package:farm_core/farm_core.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';

import 'fake.dart';

Future<void> go(WidgetTester tester, Widget page) async {
  open(tester.element(find.byType(Scaffold).first), page);
  await settle(tester);
}

Future<void> key(WidgetTester tester, String name) async {
  await tester.tap(find.byKey(ValueKey('key-$name')));
  await settle(tester);
}

/// Every word that stands on the screen, also below the fold.
List<String> words() => [for (final t in find.byType(Text, skipOffstage: false).evaluate()) (t.widget as Text).data ?? ''];

void main() {
  late FakePhone phone;
  setUp(() => phone = FakePhone());

  testWidgets('F010 F013 the day of a shed: number, like yesterday, save, and it is on the server', (tester) async {
    final server = busyFarm(kinds: ['broiler']);
    final here = await openApp(tester, phone, server);
    await tapOn(tester, 'উত্তরের শেড: আজকের হিসাব লিখুন');
    await type(tester, '3');
    await key(tester, 'next');
    await key(tester, 'same'); // nobody was culled yesterday either
    await key(tester, 'same'); // three bags
    await type(tester, '290');
    await key(tester, 'next');
    await type(tester, '31');
    await key(tester, 'next');
    final entry = server.got.single;
    expect((entry['type'], entry['work_date']), ('batch.daily', '2027-02-01'));
    expect(entry['data'], {
      'batch_id': batchId, 'dead': 3, 'culled': 0, 'water_ml': 290000, 'temp_c10': 310, //
      'feed': [
        {'item_id': feed, 'g': 150000},
      ],
    });
    expect(find.text('উত্তরের শেড: আজকের হিসাব লিখুন'), findsNothing);
    expect(here.store.unsent, 0);
    expect(find.text('সব লেখা পাঠানো হয়েছে'), findsOneWidget);
  });

  testWidgets('without a line the entry stands on the phone, is counted at once, and goes by itself later', (tester) async {
    final server = busyFarm(kinds: ['broiler']);
    final here = await openApp(tester, phone, server);
    server.line = false;
    final left = (here.find('batches', batchId)!['figures'] as Map)['left'] as int;
    here.write('batch.daily', {'batch_id': batchId, 'dead': 2, 'culled': 0});
    await settle(tester);
    expect((here.find('batches', batchId)!['figures'] as Map)['left'], left - 2);
    expect(find.textContaining('১টি লেখা এই ফোনে'), findsOneWidget);
    expect(server.got, isEmpty);
    server.line = true;
    await tester.pump(const Duration(seconds: 46));
    await settle(tester);
    expect(server.got.length, 1);
    expect((here.find('batches', batchId)!['figures'] as Map)['left'], left - 2);
  });

  testWidgets('F016 a number far above the day before is asked about once', (tester) async {
    final server = busyFarm(kinds: ['broiler']);
    await openApp(tester, phone, server);
    await go(tester, const DayPage(batchId));
    await type(tester, '95');
    await key(tester, 'next');
    expect(find.textContaining('আজকের সংখ্যাটি কি ঠিক আছে?'), findsOneWidget);
    await tapOn(tester, 'না, আবার লিখি');
    expect(find.text('পরেরটি'), findsOneWidget);
    await key(tester, 'next');
    await tapOn(tester, 'হ্যাঁ, ঠিক আছে');
    expect(find.textContaining('ঠিক আছে?'), findsNothing);
  });

  testWidgets('F014 a missed day is named, opens on that day, and is not guessed', (tester) async {
    final server = busyFarm(kinds: ['broiler']);
    await openApp(tester, phone, server);
    await go(tester, const BatchScreen(batchId));
    expect(words(), contains('তাই নিচের হিসাব আনুমানিক'));
    await tapOn(tester, '১ দিনের হিসাব লেখা নেই');
    expect(find.textContaining('২৮ জানুয়ারি,'), findsOneWidget);
    await key(tester, 'next');
    await key(tester, 'next');
    await key(tester, 'next');
    await key(tester, 'next');
    await key(tester, 'next');
    expect(server.got.single['work_date'], '2027-01-28');
  });

  testWidgets('F011 milk cow after cow, in the own order', (tester) async {
    final server = busyFarm(kinds: ['dairy']);
    await openApp(tester, phone, server);
    await tapOn(tester, 'সকালের দুধ লিখুন');
    await type(tester, '5');
    await key(tester, 'point');
    await type(tester, '4');
    await key(tester, 'next');
    expect(find.textContaining('৩টির মধ্যে ২'), findsOneWidget);
    await key(tester, 'same');
    await type(tester, '6');
    await key(tester, 'next');
    final data = server.got.single['data'] as Map;
    expect(data['session'], 'am');
    expect([for (final c in data['cows'] as List) (c as Map)['ml']], [5400, 6000, 6000]);
    expect([for (final c in data['cows'] as List) (c as Map)['animal_id']], [cowId(0), cowId(1), cowId(2)]);
  });

  testWidgets('milk of a cow under medicine is asked about before it is saved', (tester) async {
    final server = busyFarm(kinds: ['dairy']);
    before(server, 'treatment.save', {
      'id': Store.newId(), 'animal_id': cowId(0), 'medicine': 'ওষুধ', 'starts_on': '2027-01-30', 'last_dose_on': '2027-01-31', 'milk_days': 4, 'period_source': 'প্যাকেট', //
    });
    server.got.clear();
    await openApp(tester, phone, server);
    await go(tester, const MilkPage(session: 'am'));
    expect(find.text('এই দুধ আলাদা রাখুন'), findsOneWidget);
    await type(tester, '5');
    await key(tester, 'next');
    await key(tester, 'next');
    await key(tester, 'next');
    await tapOn(tester, 'ক্যানে মিশে গেছে');
    expect(find.text('পুরো ক্যানের দুধ সন্দেহের মধ্যে'), findsOneWidget);
    await tapOn(tester, 'বুঝেছি');
    expect((server.got.single['data'] as Map)['mixed_held'], true);
  });

  testWidgets('F002 the first setup: a shed and a batch that is already running, in one page', (tester) async {
    final server = FakeServer(emptyFarm(mode: 'easy'));
    final here = await openApp(tester, phone, server);
    expect(find.text('চলুন শুরু করি'), findsOneWidget);
    await tapOn(tester, 'শেডে বাচ্চা তুলুন');
    await tester.enterText(find.byType(TextField).first, 'আমার শেড');
    await tapOn(tester, 'আগে থেকে চলছে');
    Future<void> number(String title, String digits) async {
      await tapOn(tester, title);
      await type(tester, digits);
      await key(tester, 'next');
    }

    await number('কেনা বাচ্চা', '1000');
    await number('মরেছে', '25');
    await number('খাদ্য লেগেছে', '1800');
    await number('মোট খরচ, বাচ্চার দাম বাদে', '95000');
    await tapOn(tester, 'সেভ করুন');
    expect([for (final e in server.got) e['type']], ['unit.save', 'batch.place']);
    final f = here.list('batches').single['figures'] as Map;
    expect((f['left'], f['dead'], f['feed_g'], f['cost_p']), (975, 25, 1800000, 9500000));
    expect(find.text('আমার শেড: আজকের হিসাব লিখুন'), findsOneWidget);
  });

  testWidgets('F001 a farm of birds has no word of cattle, and a dairy none of birds', (tester) async {
    for (final (kinds, never) in [
      (['broiler'], RegExp('গাভী|গরু|দুধ|দোহ')),
      (['dairy'], RegExp('মুরগি|শেড|বাচ্চা|ব্রয়লার|পাখি|ডিম')),
    ]) {
      final p = FakePhone();
      await openApp(tester, p, busyFarm(kinds: kinds), size: const Size(412, 2400));
      final seen = <String>[...words()];
      for (final tab in ['খামার', 'টাকা', 'আরও']) {
        await tester.tap(find.text(tab).last);
        await settle(tester);
        seen.addAll(words());
      }
      await tester.tap(find.bySemanticsLabel('লিখুন').last);
      await settle(tester);
      seen.addAll(words());
      expect(seen.where(never.hasMatch), isEmpty, reason: '$kinds');
      await tester.pumpWidget(const SizedBox());
    }
  });

  testWidgets('a worker sees no money anywhere and no page that is not theirs', (tester) async {
    final here = await openApp(tester, phone, busyFarm(role: 'worker', can: ['daily', 'weigh', 'see.production', 'ask.treat', 'ask.expense']), size: const Size(412, 2400));
    final seen = <String>[...words()];
    expect(find.text('টাকা'), findsNothing);
    for (final tab in ['খামার', 'আরও']) {
      await tester.tap(find.text(tab).last);
      await settle(tester);
      seen.addAll(words());
    }
    await go(tester, const BatchScreen(batchId));
    seen.addAll(words());
    expect(seen.where((w) => RegExp('৳|লোকসান|খরচ|কর্মী ও ফোন|একক').hasMatch(w)), isEmpty);
    expect(eveningWords(here.farm), isNot(contains('৳')));
  });

  testWidgets('F009 own task: right is done, left is later, and a tap offers the same', (tester) async {
    final server = FakeServer(emptyFarm());
    for (final (i, t) in ['চুন দেওয়া', 'বেড়া দেখা', 'বাতি বদল'].indexed) {
      before(server, 'task.save', {'id': cowId(i), 'title': t, 'due_on': '2027-02-01'});
    }
    server.got.clear();
    await openApp(tester, phone, server);
    await tester.drag(find.text('চুন দেওয়া'), const Offset(330, 0));
    await tester.pumpAndSettle();
    await tester.drag(find.text('বেড়া দেখা'), const Offset(-330, 0));
    await tester.pumpAndSettle();
    await tester.pump(const Duration(seconds: 5)); // the word at the bottom goes
    await settle(tester);
    await tapOn(tester, 'বাতি বদল');
    await tapOn(tester, 'কাল মনে করাও');
    expect([for (final e in server.got) ((e['data'] as Map)['task'], (e['data'] as Map)['state'], (e['data'] as Map)['until'])], [
      ('own:${cowId(0)}', 'done', null),
      ('own:${cowId(1)}', 'later', '2027-02-02'),
      ('own:${cowId(2)}', 'later', '2027-02-02'),
    ]);
    expect(find.text('চুন দেওয়া'), findsNothing);
  });

  testWidgets('reminders and the widget follow the list, also without a line', (tester) async {
    final server = busyFarm();
    final here = await openApp(tester, phone, server);
    await here.sync();
    await tester.pump(const Duration(seconds: 1));
    expect(phone.onWidget['count'], '৪টি কাজ বাকি');
    expect(phone.reminders.where((r) => r.day == '2027-02-02').map((r) => (r.time, r.title)), contains(('06:00', 'সকালের দুধ লিখুন')));
    server.line = false;
    await go(tester, const MilkPage(session: 'am'));
    await key(tester, 'same');
    await key(tester, 'same');
    await key(tester, 'same');
    await tester.pump(const Duration(seconds: 1));
    expect(phone.onWidget['count'], '৩টি কাজ বাকি');
    expect(phone.reminders.where((r) => r.day == '2027-02-01' && r.time == '06:00'), isEmpty);
  });

  testWidgets('F017 the evening goes out as words', (tester) async {
    await openApp(tester, phone, busyFarm());
    await tester.tap(find.bySemanticsLabel('আজকের সারাংশ পাঠান'));
    expect(phone.shared.single, hasAll(['রহমান খামার, ১ ফেব্রুয়ারি', 'আজ বাকি:', 'কাল:']));
  });

  testWidgets('F134 a linked phone: QR, name, PIN, and the same PIN again without a line', (tester) async {
    final server = busyFarm(kinds: ['broiler'], role: 'worker', can: ['daily', 'weigh', 'see.production']);
    server.other['phone/link'] = (_, _) => {
      'phone_key': 'pk',
      'people': [
        {'id': 2, 'name': 'করিম', 'role': 'worker'},
      ],
    };
    server.other['phone/people'] = (_, _) => {
      'people': [
        {'id': 2, 'name': 'করিম', 'role': 'worker'},
      ],
    };
    server.other['phone/pin'] = (_, body) => (jsonDecode(body) as Map)['pin'] == '482915' ? {'key': 'key'} : FakeServer.no('pin_wrong', 'PIN মেলেনি। আবার লিখুন।', 422);
    phone.secrets['device'] = 'device-1';
    final here = await openAppSignedOut(tester, phone, server);
    await tapOn(tester, 'কর্মীর ফোন যুক্ত করুন');
    await tapOn(tester, 'scan');
    expect(here.stage, Stage.people);
    Future<void> pin(String digits) async {
      await type(tester, digits);
      await tester.runAsync(() async {
        await tester.tap(find.byKey(const ValueKey('key-next')));
        await Future<void>.delayed(const Duration(milliseconds: 700));
      });
      await settle(tester);
    }

    await tapOn(tester, 'করিম');
    await pin('111111');
    expect(find.text('PIN মেলেনি। আবার লিখুন।'), findsOneWidget);
    await pin('482915');
    expect(here.stage, Stage.ready);
    expect(find.text('উত্তরের শেড: আজকের হিসাব লিখুন'), findsOneWidget);
    expect(phone.secrets.values.join(), isNot(contains('482915')));

    server.line = false;
    here.write('batch.daily', {'batch_id': batchId, 'dead': 1, 'culled': 0});
    await tester.runAsync(here.leave);
    await settle(tester);
    await tapOn(tester, 'করিম');
    await pin('111111');
    expect(here.stage, Stage.people);
    await pin('482915');
    expect(here.stage, Stage.ready);
    expect(here.store.unsent, 1);

    await tester.runAsync(here.leave);
    await settle(tester);
    await tapOn(tester, 'করিম');
    for (var i = 0; i < 5; i++) {
      await pin('000000');
    }
    await pin('482915');
    expect(here.stage, Stage.people, reason: 'five misses lock the phone for 15 minutes, also without a line');
    server.now += 15 * 60 + 1;
    await pin('482915');
    expect(here.stage, Stage.ready);
  });

  testWidgets('T: a removed phone keeps nothing', (tester) async {
    final server = busyFarm();
    final here = await openApp(tester, phone, server);
    server.other['state'] = (_, _) => FakeServer.no('wipe', '', 401);
    await tester.runAsync(here.sync);
    await settle(tester);
    expect(here.stage, Stage.signIn);
    expect(phone.root.listSync().where((f) => f.path.contains('.db')), isEmpty);
    expect(phone.secrets.keys, isNot(contains('farms')));
  });

  testWidgets('F015 a photo is kept without a line and sent when there is one', (tester) async {
    final server = busyFarm(kinds: ['broiler']);
    final here = await openApp(tester, phone, server);
    phone.nextPhoto = base64Decode(_dot);
    server.line = false;
    await go(tester, const BatchScreen(batchId));
    await tester.ensureVisible(find.text('যোগ করুন'));
    await tapOn(tester, 'যোগ করুন');
    await tapOn(tester, 'ছবি তুলুন');
    expect(here.store.unsentFiles, 1);
    expect(find.byType(FarmPhoto), findsOneWidget);
    server.line = true;
    await tester.runAsync(here.sync);
    await settle(tester);
    expect(server.files.length, 1);
    expect(here.store.unsentFiles, 0);
  });

  testWidgets('F004 a shed that is pulled stays where it was put', (tester) async {
    final server = busyFarm();
    await openApp(tester, phone, server, size: const Size(412, 915));
    await go(tester, const ArrangePage());
    await tester.drag(find.text('বড় গোয়াল').last, const Offset(0, 200));
    await settle(tester);
    await tapOn(tester, 'এভাবে রাখুন');
    final moved = server.got.firstWhere((e) => (e['data'] as Map)['id'] == barn)['data'] as Map;
    final place = moved['place'] as Map;
    expect(place['y'], greaterThan(600));
    expect(place.values.every((v) => (v as int) % 20 == 0), true);
  });

  testWidgets('F007 other units, the same grams', (tester) async {
    final server = busyFarm(kinds: ['broiler']);
    final here = await openApp(tester, phone, server);
    final feedG = (here.find('batches', batchId)!['figures'] as Map)['feed_g'];
    await go(tester, const UnitsPage());
    await tapOn(tester, 'কেজি');
    expect((server.got.single['data'] as Map)['settings'], {'feed_unit': 'kg'});
    expect((here.find('batches', batchId)!['figures'] as Map)['feed_g'], feedG);
    await go(tester, const BatchScreen(batchId));
    expect(words(), contains('১৫০ কেজি'));
  });

  testWidgets('F006 easy and full: nothing is lost', (tester) async {
    final server = busyFarm(kinds: ['broiler']);
    final here = await openApp(tester, phone, server);
    await go(tester, const ModePage());
    await tapOn(tester, 'সহজ মোড');
    expect((here.simple, here.has('weigh'), here.has('tasks')), (true, false, false));
    await tapOn(tester, 'নিজের কাজ');
    expect((here.has('weigh'), here.has('tasks')), (false, true));
    await tapOn(tester, 'পূর্ণ মোড');
    expect(here.has('weigh'), true);
    expect(here.list('batches').single['id'], batchId);
  });

  testWidgets('F005 going to another farm brings its own books', (tester) async {
    final server = busyFarm(kinds: ['broiler']);
    final here = await openApp(tester, phone, server);
    server.other['farms'] = (_, _) => {
      'farms': [
        {'person': 1, 'name': 'রহমান খামার', 'role': 'owner', 'here': true, 'birds': 959, 'batches': 1, 'day': {'dead': 0}, 'month': {'cost_p': 100, 'income_p': 0}},
        {'person': 9, 'name': 'দ্বিতীয় খামার', 'role': 'owner', 'here': false, 'birds': 0, 'batches': 0, 'day': {'dead': 0}},
      ],
    };
    await go(tester, const FarmsPage());
    server.state = emptyFarm(kinds: ['dairy'])
      ..['me'] = {'id': 9, 'name': 'রহমান', 'role': 'owner', 'can': everything}
      ..['farm'] = {'name': 'দ্বিতীয় খামার', 'kinds': ['dairy'], 'mode': 'full', 'settings': null};
    await tester.runAsync(() async {
      await tester.tap(find.text('দ্বিতীয় খামার'));
      await Future<void>.delayed(const Duration(milliseconds: 200));
    });
    await settle(tester);
    expect((here.farm['farm'] as Map)['name'], 'দ্বিতীয় খামার');
    expect(here.list('batches'), isEmpty);
    expect(phone.root.listSync().where((f) => f.path.endsWith('.db')).length, 2);
  });

  testWidgets('F137 the history, and taking a mistake back with a reason', (tester) async {
    final server = busyFarm(kinds: ['broiler']);
    server.other['history'] = (_, _) => {
      'more': false,
      'rows': [
        {'id': 71, 'type': 'expense.add', 'work_date': '2027-02-01', 'status': 'done', 'may_undo': true, 'who': 'করিম', 'at': server.now, 'written_at': server.now, 'data': {'kind': 'litter', 'amount_p': 450000}},
      ],
    };
    await openApp(tester, phone, server);
    await go(tester, const HistoryPage());
    expect(find.textContaining('করিম, সকাল ১০:০০'), findsOneWidget);
    await tapOn(tester, 'খরচ');
    await tapOn(tester, 'এটি ভুল, বাতিল করুন');
    expect(tester.widget<Go>(find.widgetWithText(Go, 'বাতিল করুন')).onTap, isNull);
    await tester.enterText(find.byType(TextField), 'দুবার লেখা');
    await settle(tester);
    await tapOn(tester, 'বাতিল করুন');
    expect(server.got.single['data'], {'operation_id': 71, 'reason': 'দুবার লেখা'});
  });

  testWidgets('what the server did not take is told with its reason', (tester) async {
    final server = busyFarm(kinds: ['broiler']);
    final here = await openApp(tester, phone, server);
    server.refuse['batch.daily'] = 'শেডে আছে ৯৫৯টি, লিখেছেন ৫,০০০টি। সংখ্যা মিলিয়ে নিন।';
    here.write('batch.daily', {'batch_id': batchId, 'dead': 5000, 'culled': 0});
    await settle(tester);
    await tapOn(tester, '১টি লেখা নেওয়া হয়নি');
    expect(find.textContaining('সংখ্যা মিলিয়ে নিন'), findsOneWidget);
    expect((here.find('batches', batchId)!['figures'] as Map)['left'], 959);
    await tapOn(tester, 'দেখেছি, তালিকা থেকে সরান');
    expect(here.store.entries(EntryStatus.refused), isEmpty);
  });

  testWidgets('leaving with something unsent warns, and staying keeps it', (tester) async {
    final server = busyFarm(kinds: ['broiler']);
    final here = await openApp(tester, phone, server, size: const Size(412, 2000));
    server.line = false;
    here.write('batch.daily', {'batch_id': batchId, 'dead': 1, 'culled': 0});
    await settle(tester);
    await tester.tap(find.text('আরও'));
    await settle(tester);
    await tapOn(tester, 'বের হন');
    expect(find.text('১টি লেখা এখনও পাঠানো হয়নি'), findsOneWidget);
    await tapOn(tester, 'থাকি');
    expect((here.stage, here.store.unsent), (Stage.ready, 1));
  });

  testWidgets('F012 off until it is turned on, then a sentence fills the day, and only the person saves it', (tester) async {
    final phone = FakePhone(), server = busyFarm(), here = await openApp(tester, phone, server);
    await tester.tap(find.bySemanticsLabel('লিখুন').last);
    await settle(tester);
    expect(find.text('মুখে বলে লিখুন'), findsNothing);
    await tester.tapAt(const Offset(180, 10));
    await settle(tester);
    await tester.tap(find.text('আরও').last);
    await settle(tester);
    await tapOn(tester, 'মুখে বলে লেখা');
    expect(find.textContaining('Google'), findsOneWidget);
    await tapOn(tester, 'চালু করুন');
    expect(here.voice, isTrue);

    phone.says = 'উত্তরের শেডে দুইটা মরেছে, খাদ্য দুই বস্তা, তিন চার লিটার পানি';
    await tester.tap(find.bySemanticsLabel('লিখুন').last);
    await settle(tester);
    await tapOn(tester, 'মুখে বলে লিখুন');
    expect(find.text('২ টি'), findsOneWidget);
    expect(find.text('২ বস্তা'), findsOneWidget);
    expect(find.textContaining('তিন চার'), findsWidgets);
    final before = server.got.length;
    await tapOn(tester, 'ঠিক আছে, দেখে সেভ করি');
    expect(server.got.length, before, reason: 'nothing is saved yet');
    for (var i = 0; i < 4; i++) {
      await tester.tap(find.text('পরেরটি'));
      await settle(tester);
    }
    await tester.tap(find.text('সেভ করুন'));
    await settle(tester);
    await tester.runAsync(here.sync);
    final data = server.got.last['data'] as Map;
    expect((data['dead'], (data['feed'] as List).length, data.containsKey('water_ml')), (2, 1, false));
  });

  testWidgets('F012 a phone that cannot listen says so', (tester) async {
    await openApp(tester, FakePhone(), busyFarm(), choices: {'voice': true});
    await tester.tap(find.bySemanticsLabel('লিখুন').last);
    await settle(tester);
    await tapOn(tester, 'মুখে বলে লিখুন');
    expect(find.textContaining('মাইকের অনুমতি'), findsOneWidget);
    expect(find.text('আবার বলুন'), findsOneWidget);
  });

  testWidgets('another unit for the feed does not lose the dead that were typed', (tester) async {
    final here = await openApp(tester, FakePhone(), busyFarm());
    await tapOn(tester, 'উত্তরের শেড: আজকের হিসাব লিখুন');
    await type(tester, '3');
    await tester.tap(find.text('পরেরটি'));
    await settle(tester);
    await tester.tap(find.text('পরেরটি'));
    await settle(tester);
    await tester.tap(find.bySemanticsLabel(RegExp('একক বদলান')).first);
    await settle(tester);
    await tapOn(tester, 'কেজি');
    await tapOn(tester, 'ঠিক আছে');
    expect(find.text('৩ টি'), findsOneWidget);
    expect(here.store.unsent, 0);
  });

  testWidgets('barn mode offers itself at night, once, and by day the way back', (tester) async {
    final phone = FakePhone(), server = busyFarm()..now = DateTime.utc(2027, 2, 1, 14).millisecondsSinceEpoch ~/ 1000; // 20:00
    final here = await openApp(tester, phone, server);
    await tapOn(tester, 'গোয়াল মোড চালু করুন');
    expect(here.barnMode, isTrue);
    expect(phone.awake, isTrue);
    expect(find.text('গোয়াল মোড চালু করুন'), findsNothing);
    server.now = DateTime.utc(2027, 2, 2, 3).millisecondsSinceEpoch ~/ 1000; // 9:00 the next day
    await tester.runAsync(here.sync);
    await settle(tester);
    await tapOn(tester, 'গোয়াল মোড বন্ধ করুন');
    expect(here.barnMode, isFalse);
    server.now += 12 * 3600;
    await tester.runAsync(here.sync);
    await settle(tester);
    await tester.tap(find.bySemanticsLabel('আজ আর না'));
    await settle(tester);
    expect(find.text('গোয়াল মোড চালু করুন'), findsNothing);
    expect(here.barnMode, isFalse);
  });

  testWidgets('F018 the button of the widget opens the writing list, and signing out empties the widget', (tester) async {
    final phone = FakePhone(), here = await openApp(tester, phone, busyFarm());
    phone.asked.add(null);
    await settle(tester);
    expect(find.text('কী লিখবেন?'), findsOneWidget);
    await tester.runAsync(here.leave);
    await settle(tester);
    expect(phone.onWidget.values.toSet(), {''});
  });

  testWidgets('barn mode is dark, large and awake; pictures read aloud', (tester) async {
    final here = await openApp(tester, phone, busyFarm(), choices: {'theme': 'light'});
    here.setBarnMode(true);
    await settle(tester);
    final context = tester.element(find.byType(Scaffold).first);
    expect((Theme.of(context).brightness, MediaQuery.textScalerOf(context).scale(16), phone.awake), (Brightness.dark, 20, true));
    here.choose('pictures', true);
    await settle(tester);
    await tester.tap(find.bySemanticsLabel('পড়ে শোনান').first);
    expect(phone.spoken.single, contains('উত্তরের শেড'));
  });

  testWidgets('in English no Bangla word is left on the main pages', (tester) async {
    final server = busyFarm();
    await openApp(tester, phone, server, size: const Size(412, 3000), choices: {'locale': 'en'});
    const mine = ['রহমান', 'শেড', 'ব্যাচ ৭', 'গোয়াল', 'ব্রয়লার গ্রোয়ার', 'লক্ষ্মী', 'কাজলী', 'ধলী', 'বাংলা'];
    Iterable<String> bangla() => words().map((w) => mine.fold(w, (a, m) => a.replaceAll(m, ''))).where((w) => RegExp('[ক-হঅ-ঔ০-৯]').hasMatch(w)).where((w) => !w.contains('উত্তরের') && !w.contains('দক্ষিণের') && !w.contains('খামার') && !w.contains('বড়'));
    expect(bangla(), isEmpty);
    for (final tab in ['Farm', 'Money', 'More']) {
      await tester.tap(find.text(tab).last);
      await settle(tester);
      expect(bangla(), isEmpty, reason: tab);
    }
    for (final page in [const DayPage(batchId), const MilkPage(session: 'am'), const BatchScreen(batchId), const PlacePage(), const AnimalPage(), const ExpensePage(), const BuyFeedPage(), const TaskPage(), const UnitPage(), const PersonPage(), const UnitsPage(), const TimesPage(), const ModePage(), const KindsPage(), const PursePage()]) {
      await go(tester, page);
      expect(bangla(), isEmpty, reason: '$page');
      Navigator.of(tester.element(find.byType(Scaffold).last)).pop();
      await settle(tester);
    }
  });
}

Matcher hasAll(List<String> parts) => predicate((s) => parts.every((s! as String).contains), 'has $parts');
const _dot = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';
