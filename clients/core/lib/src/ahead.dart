import 'calc.dart';
import 'herd.dart';
import 'shelf.dart';
import 'text.dart';
import 'today.dart';

List<Json> _list(Object? v) => (v as List? ?? const []).cast<Json>();

/// The money of the coming days (F117) and what has to be bought (F097), from what is written alone. A sale that nobody
/// has written is not counted as money.
abstract final class Ahead {
  static Json of(Json s, int days) {
    final today = s['today'] as String, last = Calc.addDays(today, days), moves = <Json>[], needs = <Json>[];
    for (final i in _list(s['items'])) {
      final daily = i['use_per_day'] as int? ?? 0, stock = i['in_store'] as int, price = i['price_p'] as int?;
      if (i['kind'] != 'feed' || daily <= 0) continue;
      final need = Calc.needed(perDay: daily, days: days, inStore: stock, pack: i['pack'] as int?);
      if (need.buy == 0) continue;
      final cost = price == null ? null : Calc.amount(qty: need.buy, priceP: price);
      final on = Calc.addDays(today, Calc.daysLeft(stock: stock, perDay: daily)!);
      needs.add({
        'item_id': i['id'],
        'name': i['name'],
        'buy': need.buy,
        'packs': need.packs,
        'cost_p': cost,
        'on': on,
      });
      if (cost != null) moves.add({'on': on, 'p': -cost, 'what': tr('${i['name']} কেনা', 'Buy ${i['name']}')});
    }
    for (final loan in Shelf.of(s, 'loan')) {
      if (loan['open'] != true) continue;
      var paid = (loan['paid_p'] as int) + (loan['interest_p'] as int);
      final who = _list(s['parties']).where((p) => p['id'] == loan['party_id']).firstOrNull?['name'];
      for (final d in [..._list(loan['dues'])]..sort((a, b) => (a['on'] as String).compareTo(b['on'] as String))) {
        final p = d['p'] as int, on = d['on'] as String, left = paid >= p ? 0 : p - paid;
        paid = paid >= p ? paid - p : 0;
        if (left == 0 || on.compareTo(last) > 0) continue;
        moves.add({
          'on': on.compareTo(today) < 0 ? today : on,
          'p': -left,
          'what': tr('কিস্তি, $who', 'Instalment, $who'),
        });
      }
    }
    for (final p in _list(s['plans'])) {
      final on = p['place_on'] as String, cost = p['cost_p'] as int?;
      if (cost == null || on.compareTo(last) > 0) continue;
      moves.add({
        'on': on.compareTo(today) < 0 ? today : on,
        'p': -cost,
        'what': '${p['title'] ?? tr('নতুন ব্যাচ', 'New batch')}',
      });
    }
    moves.sort((a, b) => (a['on'] as String).compareTo(b['on'] as String));
    final purses = s['purses'];
    final cash = purses is Map ? purses.values.cast<int>().fold(0, (a, b) => a + b) : 0;
    final sum = Calc.cashAhead(cashP: cash, moves: [for (final m in moves) (on: m['on'] as String, p: m['p'] as int)]);
    return {
      'days': days,
      'cash_p': cash,
      'end_p': sum.endP,
      'low_p': sum.lowP,
      'low_on': sum.lowOn,
      'short_on': sum.shortOn, //
      'moves': moves, 'needs': needs,
      // Open debts have no day, so they stand beside the sum.
      'we_owe_p': [for (final p in _list(s['parties'])) p['we_owe_p'] as int? ?? 0].fold(0, (a, b) => a + b),
      'owes_us_p': [for (final p in _list(s['parties'])) p['owes_us_p'] as int? ?? 0].fold(0, (a, b) => a + b),
    };
  }
}

/// Who gets how much of a ration (F067), by the last weight, the milk of the last written day and the pregnancy.
abstract final class Portions {
  static bool _for(Json s, Json a, String who) => switch (who) {
    'milking' => a['state'] == 'milking',
    'dry' => a['state'] == 'dry',
    'calf' => a['state'] == 'calf',
    'bull' => a['state'] == 'bull' && a['lot'] == null,
    'fattening' => a['lot'] != null,
    _ =>
      a['sex'] == 'f' && a['calved_on'] == null && const {'heifer', 'served', 'pregnant', 'open'}.contains(a['state']),
  };

  static List<Json> of(Json s, Json ration) => [
    for (final a in _list(s['animals']))
      if (_for(s, a, ration['for'] as String))
        () {
          final weight = Herd.weight(a), milk = Herd.milkBefore(s, a['id'] as String);
          final pregnant = Herd.pregnant(s, a);
          final lines = [
            for (final l in _list(ration['lines']))
              {
                'name': l['name'],
                'g': Calc.ration(
                  weightG: weight,
                  milkMl: milk ?? 0,
                  pregnant: pregnant,
                  per100kgG: l['per_100kg_g'] as int? ?? 0, //
                  perLitreG: l['per_litre_g'] as int? ?? 0,
                  fixedG: l['fixed_g'] as int? ?? 0,
                  pregnantG: l['pregnant_g'] as int? ?? 0,
                ),
              },
          ];
          final parts = [for (final l in lines) l['g'] as int?], morning = ration['morning'] as int?;
          final all = parts.contains(null) ? null : parts.cast<int>().fold(0, (a, b) => a + b);
          return <String, dynamic>{
            'animal_id': a['id'],
            'weight_g': weight,
            'milk_ml': milk,
            'pregnant': pregnant,
            'lines': lines,
            'g': all, //
            'morning_g': all == null || morning == null ? null : Calc.ratio([all, morning], [100]),
          };
        }(),
  ];
}

/// What the dealer says against what we wrote, over the days of the dealer's lines (F095).
abstract final class DealerBook {
  static const _within = 3;

  static ({int same, List<({String on, int p})> onlyOurs, List<({String on, int p})> onlyTheirs, int differenceP})
  compare(Json statement, List<Json> lines) {
    final theirs = [for (final l in _list(statement['lines'])) (on: l['on'] as String, p: l['p'] as int)]
      ..sort((a, b) => a.on.compareTo(b.on));
    final from = Calc.addDays(theirs.first.on, -_within), to = Calc.addDays(theirs.last.on, _within);
    // In our ledger a debt of ours has a minus; in the dealer's book it is goods taken, a plus.
    final ours = [
      for (final l in lines)
        if (l['account'] == 'payable' &&
            (l['on'] as String).compareTo(from) >= 0 &&
            (l['on'] as String).compareTo(to) <= 0)
          (on: l['on'] as String, p: -(l['p'] as int)),
    ];
    final r = Calc.matchLines(ours: ours, theirs: theirs, within: _within);
    return (
      same: r.pairs.length,
      onlyOurs: [for (final i in r.onlyOurs) ours[i]],
      onlyTheirs: [for (final i in r.onlyTheirs) theirs[i]],
      differenceP: r.differenceP,
    );
  }
}
