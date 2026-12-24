import 'dart:convert';
import 'dart:io';
import 'dart:math';

import 'package:farm_core/farm_core.dart';
import 'package:test/test.dart';

Sale _sale(dynamic s) => (birds: s['birds'], weightG: s['weightG'], amountP: s['amountP']);

Object? call(String fn, Map<String, dynamic> i) {
  switch (fn) {
    case 'batchResult':
      final r = Calc.batchResult(
        placed: i['placed'],
        ageDays: i['ageDays'],
        feedG: i['feedG'],
        costP: i['costP'],
        sales: [for (final s in i['sales']) _sale(s)],
      );
      return {
        'birds': r.birds,
        'weightG': r.weightG,
        'incomeP': r.incomeP,
        'profitP': r.profitP,
        'fcrX100': r.fcrX100,
        'epef': r.epef,
        'costPerKgP': r.costPerKgP,
      };
    case 'keepOneDay':
      final r = _apply(Calc.keepOneDay, i) as ({int gainP, String advice});
      return {'gainP': r.gainP, 'advice': r.advice};
    case 'breedingDates':
      final r = _apply(Calc.breedingDates, i) as ({String returnCheck, String dryOff, String calving});
      return {'returnCheck': r.returnCheck, 'dryOff': r.dryOff, 'calving': r.calving};
    case 'creditCost':
      final r = _apply(Calc.creditCost, i) as ({int extraP, int? percentX10, int? yearPercent});
      return {'extraP': r.extraP, 'percentX10': r.percentX10, 'yearPercent': r.yearPercent};
    case 'withdrawal':
      final r = _apply(Calc.withdrawal, i) as ({bool known, String? heldThrough, String? freeFrom});
      return {'known': r.known, 'heldThrough': r.heldThrough, 'freeFrom': r.freeFrom};
    case 'trend':
      final r = Calc.trend(
        today: i['today'],
        last7: List<int?>.from(i['last7']),
        limitPercent: i['limitPercent'],
      );
      return {'average': r.average, 'changeX10': r.changeX10, 'signal': r.signal, 'estimated': r.estimated};
    case 'split':
      return Calc.split(amountP: i['amountP'], weights: List<int>.from(i['weights']));
    case 'milkUnexplained':
      return Calc.milkUnexplained(totalMl: i['totalMl'], usedMl: List<int>.from(i['usedMl']));
  }
  return _apply(_plain[fn]!, i);
}

Object? _apply(Function f, Map<String, dynamic> i) =>
    Function.apply(f, const [], {for (final e in i.entries) Symbol(e.key): e.value});

final _plain = <String, Function>{
  'liveWeight': Calc.liveWeight,
  'birdsLeft': Calc.birdsLeft,
  'fcrX100': Calc.fcrX100,
  'epef': Calc.epef,
  'costPerKg': Calc.costPerKg,
  'saleVerdict': Calc.saleVerdict,
  'layRateX10': Calc.layRateX10,
  'feedCostPerEgg': Calc.feedCostPerEgg,
  'daysLeft': Calc.daysLeft,
  'fatPrice': Calc.fatPrice,
  'amount': Calc.amount,
  'saleHeld': Calc.saleHeld,
  'dhakaDate': Calc.dhakaDate,
  'trustedNow': Calc.trustedNow,
  'ageDays': Calc.ageDays,
  'crowded': Calc.crowded,
  'unusual': Calc.unusual,
};

void main() {
  final file = jsonDecode(File('../../shared/calc-vectors.json').readAsStringSync());
  for (final v in file['vectors']) {
    test(v['id'], () => expect(call(v['fn'], v['in']), v['out']));
  }

  test('split never loses a paisa', () {
    final r = Random(7);
    for (var n = 0; n < 2000; n++) {
      final amount = r.nextInt(19999998) - 9999999;
      final weights = [1 + r.nextInt(5000), for (var k = r.nextInt(11); k > 0; k--) r.nextInt(5000)];
      final shares = Calc.split(amountP: amount, weights: weights)!;
      expect(shares.fold(0, (a, b) => a + b), amount);
    }
  });
}
