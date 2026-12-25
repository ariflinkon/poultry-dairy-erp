// Test 27: with the phone alone a flock goes from chicks to its report card, and a cow from the day she comes to the bill of her milk.
import 'package:farm_app/src/debts.dart';
import 'package:farm_app/src/milk.dart';
import 'package:farm_app/src/parts.dart';
import 'package:farm_app/src/sale.dart';
import 'package:farm_app/src/work.dart';
import 'package:farm_core/farm_core.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';

import 'fake.dart';

const _tall = Size(412, 1900);

Future<void> _go(WidgetTester tester, Widget page) async {
  open(tester.element(find.byType(Scaffold).first), page);
  await settle(tester);
}

Future<void> _key(WidgetTester tester, String name) async {
  await tester.tap(find.byKey(ValueKey('key-$name')));
  await settle(tester);
}

Future<void> _fill(WidgetTester tester, String line, String number) async {
  await tapOn(tester, line);
  await type(tester, number);
  await _key(tester, 'next');
}

void main() {
  late FakePhone phone;
  setUp(() => phone = FakePhone());

  testWidgets('T27 on the phone alone: a flock from the first chick to its report card', (tester) async {
    final server = FakeServer(emptyFarm()), here = await openApp(tester, phone, server, size: _tall);
    await tapOn(tester, 'শেডে বাচ্চা তুলুন');
    await tester.enterText(find.byType(TextField).first, 'আমার শেড');
    await _fill(tester, 'কেনা বাচ্চা', '1000');
    await _fill(tester, 'একটির দাম', '50');
    await tapOn(tester, 'সেভ করুন');
    final id = here.list('batches').single['id'] as String;

    here.write('item.save', {'id': feed, 'kind': 'feed', 'name': 'গ্রোয়ার', 'pack': 50000});
    here.write('stock.buy', {'item_id': feed, 'qty': 500000, 'cost_p': 3500000, 'account': 'cash', 'paid_p': 3500000});
    server.now += 30 * 86400;
    await tester.runAsync(here.sync);
    await settle(tester);

    await tester.pump(const Duration(seconds: 4)); // until the word that it is saved has gone
    await settle(tester);
    await _go(tester, DayPage(id));
    await type(tester, '40');
    await _key(tester, 'next');
    while (find.byType(DayPage).evaluate().isNotEmpty) {
      await _key(tester, 'next');
      if (find.text('সেভ করুন').evaluate().isNotEmpty) await tapOn(tester, 'সেভ করুন');
      if (find.text('হ্যাঁ, ঠিক আছে').evaluate().isNotEmpty) await tapOn(tester, 'হ্যাঁ, ঠিক আছে');
    }
    expect((here.find('batches', id)!['figures'] as Json)['left'], 960);

    await _go(tester, SellPage(id));
    await _fill(tester, 'কয়টি', '960');
    await _fill(tester, 'মোট ওজন', '1824');
    await _fill(tester, '১ কেজির দাম', '165');
    await tapOn(tester, 'বিক্রি সেভ করুন');
    expect((here.find('batches', id)!['figures'] as Json)['left'], 0);
    await _go(tester, ClosePage(id));
    await tapOn(tester, 'ব্যাচ বন্ধ করুন');
    await tapOn(tester, 'হ্যাঁ, বন্ধ করুন');
    expect(here.list('batches'), isEmpty);
    expect(here.list('past').single['id'], id);
    expect(here.store.unsent, 0);
    expect(server.got.last['type'], 'batch.close');
  });

  testWidgets('T27 on the phone alone: a cow from the day she comes to the bill of her milk', (tester) async {
    final server = FakeServer({...emptyFarm(kinds: ['dairy']), 'tank_ml': 0, 'milk_days': <Json>[]}), here = await openApp(tester, phone, server, size: _tall);
    server.other['papers/bill/${party(5)}'] = (r, _) => {'pdf': r.url.queryParameters['month']};
    await _go(tester, const AnimalPage());
    await tester.enterText(find.byType(TextField).first, 'নতুনী');
    await tapOn(tester, 'দুধে');
    await tapOn(tester, 'সেভ করুন');
    expect(here.list('animals').single['name'], 'নতুনী');

    await _go(tester, const MilkPage(session: 'am'));
    await type(tester, '6.5');
    await _key(tester, 'next');
    expect(here.farm['tank_ml'], 6500);

    here.write('party.save', {'id': party(5), 'kind': 'buyer', 'name': 'মিষ্টির দোকান'});
    await _go(tester, const SellMilkPage());
    await _fill(tester, 'কত লিটার', '6.5');
    await _fill(tester, 'এক লিটারের দাম', '60');
    await tapOn(tester, 'পুরো বাকি');
    await tapOn(tester, 'কে কিনলেন');
    await tapOn(tester, 'মিষ্টির দোকান');
    await tapOn(tester, 'সেভ করুন');
    expect(here.farm['tank_ml'], 0);
    expect(here.find('parties', party(5))!['owes_us_p'], 39000);
    await _go(tester, PartyPage(party(5)));
    await tapOn(tester, 'এই মাসের বিল');
    expect(phone.files, ['bill.pdf']);
  });

  testWidgets('T28 when the package has ended the farm is still seen, the reminders go on, and nothing written is lost', (tester) async {
    final server = busyFarm(kinds: ['dairy']), here = await openApp(tester, phone, server);
    server.other['entries'] = (_, _) => FakeServer.no('package_ended', 'প্যাকেজের মেয়াদ শেষ।', 403);
    here.write('milk.record', {'session': 'am', 'total_ml': 5000});
    await tester.runAsync(here.sync);
    await settle(tester);
    expect(here.last, SyncResult.blocked);
    expect(find.textContaining('প্যাকেজের মেয়াদ শেষ।'), findsWidgets);
    expect(here.list('animals'), isNotEmpty);
    expect(here.store.unsent, 1);
    expect(phone.reminders, isNotEmpty);
  });
}
