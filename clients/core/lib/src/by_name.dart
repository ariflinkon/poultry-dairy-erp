import 'calc.dart';

Sale _sale(dynamic s) => (birds: s['birds'], weightG: s['weightG'], amountP: s['amountP']);

/// A calculation by its name, with the names of shared/calc-vectors.json. The web calls the same code this way.
Object? calcByName(String fn, Map<String, dynamic> i) {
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
    case 'openDays':
      final r = _apply(Calc.openDays, i) as ({int open, int lost});
      return {'open': r.open, 'lost': r.lost};
    case 'serveAt':
      final r = _apply(Calc.serveAt, i) as ({String on, int minute});
      return {'on': r.on, 'minute': r.minute};
    case 'creditCost':
      final r = _apply(Calc.creditCost, i) as ({int extraP, int? percentX10, int? yearPercent});
      return {'extraP': r.extraP, 'percentX10': r.percentX10, 'yearPercent': r.yearPercent};
    case 'withdrawal':
      final r = _apply(Calc.withdrawal, i) as ({bool known, String? heldThrough, String? freeFrom});
      return {'known': r.known, 'heldThrough': r.heldThrough, 'freeFrom': r.freeFrom};
    case 'trend':
      final r = Calc.trend(today: i['today'], last7: List<int?>.from(i['last7']), limitPercent: i['limitPercent']);
      return {'average': r.average, 'changeX10': r.changeX10, 'signal': r.signal, 'estimated': r.estimated};
    case 'split':
      return Calc.split(amountP: i['amountP'], weights: List<int>.from(i['weights']));
    case 'aging':
      final r = Calc.aging(lines: _dated(i['lines']), today: i['today']);
      return {
        'leftP': r.leftP, 'to30': r.to30, 'to60': r.to60, 'to90': r.to90, 'over90': r.over90, //
        'oldestOn': r.oldestOn,
      };
    case 'matchLines':
      final r = Calc.matchLines(ours: _dated(i['ours']), theirs: _dated(i['theirs']), within: i['within']);
      return {
        'pairs': r.pairs, 'onlyOurs': r.onlyOurs, 'onlyTheirs': r.onlyTheirs, 'differenceP': r.differenceP, //
      };
    case 'needed':
      final r = Calc.needed(perDay: i['perDay'], days: i['days'], inStore: i['inStore'], pack: i['pack']);
      return {'total': r.total, 'buy': r.buy, 'packs': r.packs};
    case 'cashAhead':
      final r = Calc.cashAhead(cashP: i['cashP'], moves: _dated(i['moves']));
      return {'endP': r.endP, 'lowP': r.lowP, 'lowOn': r.lowOn, 'shortOn': r.shortOn};
    case 'wear':
      final r = Calc.wear(
        priceP: i['priceP'],
        endP: i['endP'],
        months: i['months'],
        boughtOn: i['boughtOn'],
        on: i['on'],
      );
      return {'monthP': r.monthP, 'worthP': r.worthP};
    case 'contractPay':
      final r = Calc.contractPay(
        weightG: i['weightG'],
        feeP: i['feeP'],
        fcrX100: i['fcrX100'],
        deathX10: i['deathX10'],
        steps: [
          for (final s in (i['steps'] as List).cast<Map>())
            (what: s['what'] as String, way: s['way'] as String, at: s['at'] as int, p: s['p'] as int),
        ],
      );
      return {'feeP': r.feeP, 'bonusP': r.bonusP, 'cutP': r.cutP, 'totalP': r.totalP};
    case 'wage':
      return Calc.wage(
        pay: i['pay'],
        rateP: i['rateP'],
        monthDays: i['monthDays'],
        countedDays: i['countedDays'],
        absentX2: i['absentX2'],
        presentX2: i['presentX2'],
      );
    case 'whatIf':
      final r = Calc.whatIf(
        profitP: i['profitP'],
        feedG: i['feedG'],
        feedMoreP: i['feedMoreP'],
        weightG: i['weightG'],
        priceMoreP: i['priceMoreP'],
      );
      return {'feedP': r.feedP, 'saleP': r.saleP, 'profitP': r.profitP};
    case 'milkUnexplained':
      return Calc.milkUnexplained(totalMl: i['totalMl'], usedMl: List<int>.from(i['usedMl']));
  }
  return _apply(_plain[fn]!, i);
}

List<Dated> _dated(Object? v) => [for (final l in (v as List).cast<Map>()) (on: l['on'] as String, p: l['p'] as int)];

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
  'eggCost': Calc.eggCost,
  'rearShare': Calc.rearShare,
  'partX10': Calc.partX10,
  'daysUntil': Calc.daysUntil,
  'moonDay': Calc.moonDay,
  'nextHeat': Calc.nextHeat,
  'tapeWeight': Calc.tapeWeight,
  'dailyGain': Calc.dailyGain,
  'ration': Calc.ration,
};
