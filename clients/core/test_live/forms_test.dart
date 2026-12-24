// Every form of the small books, filled in full and filled with only what it must have, is taken by the server.
import 'dart:io';

import 'package:farm_core/farm_core.dart';
import 'package:test/test.dart';

void main() {
  test('the server takes what the forms write', () async {
    final folder = Directory.systemTemp.createTempSync('forms');
    addTearDown(() => folder.deleteSync(recursive: true));
    final store = Store.open(File('${folder.path}/farm.db'), 'ef' * 32);
    final sync = Sync(store, Api(Uri.parse(Platform.environment['FARM_URL']!), Platform.environment['FARM_KEY_3']!));
    expect(await sync.run(), SyncResult.done);
    List<String> untaken() => [
      for (final e in [...store.entries(EntryStatus.refused), ...store.entries(EntryStatus.review)])
        '${e.type}: ${e.answer} ${e.data}',
    ];
    final today = store.today, shed = Store.newId(), batch = Store.newId(), cow = Store.newId(), party = Store.newId();
    final things = {
          for (final k in const ['feed', 'medicine', 'vaccine']) k: Store.newId(),
        },
        mix = Store.newId();
    store
      ..write('unit.save', {'id': shed, 'name': 'শেড', 'type': 'shed', 'capacity': 1000})
      ..write('party.save', {'id': party, 'kind': 'dealer', 'name': 'ডিলার'})
      ..write('item.save', {'id': mix, 'kind': 'feed', 'name': 'মিশ্রণ'});
    for (final e in things.entries) {
      store
        ..write('item.save', {'id': e.value, 'kind': e.key, 'name': e.key, 'pack': 500})
        ..write('stock.buy', {'item_id': e.value, 'qty': 90000000, 'cost_p': 90000000, 'paid_p': 0, 'party_id': party});
    }
    store
      ..write('batch.place', {
        'id': batch, 'unit_id': shed, 'name': 'ব্যাচ', 'kind': 'broiler', 'bought': 900, 'price_p': 5000, //
      })
      ..write('animal.save', {'id': cow, 'species': 'cow', 'sex': 'f', 'name': 'লালি', 'state': 'milking'});

    Object? answer(Ask q, String type, {required bool full}) => switch (q.kind) {
      'text' when q.key == 'settings.ill_phone' => '01700000000',
      'text' || 'long' => 'লেখা ${q.key}',
      'number' || 'qty' => switch (q.key) {
        'share_x100' => 100,
        'months' => 24,
        'temp_c10' => 315,
        'meat_days' || 'milk_days' || 'egg_days' => 7,
        'cut_days' || 'repeat_days' || 'credit_days' => 30,
        'morning' || 'humid' => 60,
        'most_x10' => 300,
        'interest_p' || 'end_p' || 'less_p' => 0,
        'vials' => 2,
        'amount_p' when type == 'debt.offset' => 100,
        _ => 1000, //
      },
      'choose' => q.choices.first.value,
      'pick' => switch (q.key) {
        'kind' => q.choices.first.value,
        _ => q.choices.last.value, //
      },
      'many' => [for (final c in q.choices.take(3)) c.value],
      'yes' => false,
      'checks' => {for (final (i, c) in q.choices.indexed) c.value: i.isEven},
      'day' => Calc.addDays(today, -1),
      'ahead' => Calc.addDays(today, 3),
      'any' => today,
      'party' => party,
      'unit' => shed,
      'batch' || 'about' => batch,
      'animals' => [cow],
      'item' => things[q.of ?? 'feed'],
      'pay' => {'way': 'part', 'paid': 0, 'party': party, 'account': 'bank'},
      'lines' => [
        {
          for (final l in q.lines)
            if (full || l.must) l.key: answer(l, type, full: full),
        },
      ],
      _ => fail(q.kind),
    };

    final ids = <String, String>{};
    var grown = '';
    for (final full in [false, true]) {
      for (final type in Forms.types) {
        // Who works here was written a moment ago with another form, and is marked and paid now.
        final view = store.view!;
        if (type == 'month.lock' || type == 'month.open') continue;
        // The forms of a dealer's own panel are tried there: tests/Web/dealers.test.mjs.
        if (const ['visit.save', 'lift.save'].contains(type)) continue;
        final a = Forms.start(view, type, {});
        for (final q in Forms.of(view, type).asks) {
          if ((full || q.must) && q.asked(a)) a[q.key] = answer(q, type, full: full);
        }
        // A debt set off needs one on both sides, a mix something new, and a next step something to go on from.
        if (type == 'debt.offset') {
          store.write('other.sell', {'what': 'dung', 'amount_p': 100, 'paid_p': 0, 'party_id': party});
        }
        if (type == 'feed.mix' || type == 'recipe.save') a['item_id'] = mix;
        // One of several is enough here.
        if (type == 'air.save') a['humid'] = 70;
        if (type == 'nutrient.save') a['values.protein'] = 850;
        if (type == 'wage.pay') a['id'] = ids['hand.save'];
        if (type == 'loan.pay') a['id'] = ids['loan.save'];
        if (type == 'partner.move') a['id'] = ids['partner.save'];
        if (type == 'plot.cut') a['id'] = ids['plot.save'];
        // A contract is about a batch without one, can only give back what came, and is settled when the birds are gone.
        if (type == 'contract.save') {
          a['batch_id'] = grown = Store.newId();
          store.write('batch.place', {
            'id': grown,
            'unit_id': shed,
            'name': 'চুক্তি',
            'kind': 'broiler',
            'bought': 10,
            'price_p': 0,
          });
        }
        if (type == 'contract.give' || type == 'contract.settle') a['id'] = ids['contract.save'];
        if (type == 'contract.give') a['way'] = 'in';
        if (type == 'contract.settle') {
          store.write('batch.sell', {
            'batch_id': grown,
            'birds': 10,
            'weight_g': 19000,
            'price_p': 0,
            'party_id': party,
          });
        }
        if (type == 'treatment.use') a['treatment_id'] = ids['treatment.save'];
        if (type == 'vaccine.give') a['id'] = ids['vaccine.save'];
        if (type == 'vaccine.skip') {
          final id = Store.newId();
          store.write('vaccine.save', {'id': id, 'batch_id': batch, 'name': 'খ', 'due_on': today, 'source': 'ডাক্তার'});
          a['id'] = id;
        }
        expect(Forms.lacks(view, type, a), isNull, reason: '$type $a');
        final id = Store.newId();
        final data = Forms.data(store.view!, type, a, id: id);
        ids[type] = id;
        final day = Forms.of(view, type).dated ? null : today;
        store.write(type, data, workDate: day);
        final said = EntryWords.of(store.view!, type, data);
        expect(said.title, isNot('লেখা'), reason: type);
      }
      expect(await sync.run(), SyncResult.done);
      expect(untaken(), isEmpty);
    }
    // Every line of every book can be said in words and changed with the same form.
    final view = store.view!;
    for (final list in (view['books'] as Map).values) {
      for (final r in (list as List).cast<Json>()) {
        expect(Shelf.line(view, r).title, isNotEmpty, reason: '$r');
        Shelf.next(view, r);
        final again = Shelf.again(view, r);
        if (again == null) continue;
        final type = '${r['kind']}.save', a = Forms.start(view, type, again);
        expect(Forms.lacks(view, type, a), isNull, reason: '$type $a');
        store.write(type, Forms.data(view, type, a, id: Store.newId()));
      }
    }
    for (final v in (view['vaccinations'] as List).cast<Json>()) {
      expect(Shelf.vaccine(view, v).title, isNotEmpty);
    }
    for (final h in (view['holds'] as List).cast<Json>()) {
      expect(Shelf.medicine(view, h).under, isNotEmpty);
    }
    final before = store.view!['books'];
    expect(await sync.run(), SyncResult.done);
    expect(untaken(), isEmpty);
    Map<String, Map> plain(Object? books) => {
      for (final MapEntry(:value) in (books as Map).entries)
        for (final r in (value as List).cast<Map>()) r['id'] as String: {...r}..removeWhere((_, v) => v == null),
    };
    expect(plain(store.view!['books']), plain(before));
  }, timeout: const Timeout(Duration(minutes: 3)));
}
