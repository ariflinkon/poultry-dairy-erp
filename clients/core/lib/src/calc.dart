/// Every rule of the farm's arithmetic, the same as app/Calc/Calc.php on the server.
/// No database, no clock, no double. Money in paisa, weight in grams, milk in millilitres.
/// Rounded once, at the end, half away from zero. shared/calc-vectors.json tests both.
library;

/// An amount of money on a day.
typedef Dated = ({String on, int p});

/// A mark in a contract: under it a bonus, over it a cut, for each kilogram.
typedef Step = ({String what, String way, int at, int p});

typedef Sale = ({int birds, int weightG, int amountP});

abstract final class Calc {
  /// The product of the factors divided by the product of the divisors, exact until the one rounding.
  static int ratio(List<int> factors, List<int> divisors) => _half(_product(factors), _product(divisors));

  static BigInt _product(List<int> f) => f.fold(BigInt.one, (p, x) => p * BigInt.from(x));

  static int _half(BigInt top, BigInt bottom) {
    final sign = top.sign * bottom.sign;
    final t = top.abs(), b = bottom.abs();
    return sign * ((t * BigInt.two + b) ~/ (b * BigInt.two)).toInt();
  }

  static int _sum(Iterable<int> all) => all.fold(0, (a, b) => a + b);

  // Birds

  static int birdsLeft({
    required int placed,
    required int dead,
    required int culled,
    required int sold,
    required int moved,
  }) => placed - dead - culled - sold - moved;

  static int liveWeight({required int birds, required int avgG}) => birds * avgG;

  static int? fcrX100({required int feedG, required int weightG}) =>
      weightG > 0 ? ratio([feedG, 100], [weightG]) : null;

  /// Survival % × average kg × 100 ÷ (days × FCR), written with the total weight so that nothing is rounded on the way.
  static int? epef({required int placed, required int weightG, required int ageDays, required int feedG}) =>
      placed > 0 && ageDays > 0 && feedG > 0 ? ratio([10, weightG, weightG], [placed, ageDays, feedG]) : null;

  static int? costPerKg({required int costP, required int weightG}) =>
      weightG > 0 ? ratio([costP, 1000], [weightG]) : null;

  static String saleVerdict({required int priceP, required int costP}) =>
      const ['loss', 'even', 'profit'][priceP.compareTo(costP) + 1];

  /// What one more day brings: tomorrow's value less today's, less feed and other costs. Birds may be a fraction.
  static ({int gainP, String advice}) keepOneDay({
    required int birds,
    required int avgG,
    required int gainG,
    required int feedG,
    required int feedPriceP,
    required int otherP,
    required int deathPer100k,
    required int priceTodayP,
    required int priceTomorrowP,
  }) {
    const all = 100000 * 1000;
    final gain = _half(
      _product([birds, 100000 - deathPer100k, avgG + gainG, priceTomorrowP]) -
          _product([birds, 100000, avgG, priceTodayP]) -
          _product([birds, 100000, feedG, feedPriceP]) -
          _product([otherP, all]),
      BigInt.from(all),
    );
    return (gainP: gain, advice: gain > 0 ? 'keep' : 'sell');
  }

  static ({int birds, int weightG, int incomeP, int profitP, int? fcrX100, int? epef, int? costPerKgP}) batchResult({
    required int placed,
    required int ageDays,
    required int feedG,
    required int costP,
    required List<Sale> sales,
  }) {
    final weight = _sum(sales.map((s) => s.weightG));
    final income = _sum(sales.map((s) => s.amountP));
    return (
      birds: _sum(sales.map((s) => s.birds)),
      weightG: weight,
      incomeP: income,
      profitP: income - costP,
      fcrX100: fcrX100(feedG: feedG, weightG: weight),
      epef: epef(placed: placed, weightG: weight, ageDays: ageDays, feedG: feedG),
      costPerKgP: costPerKg(costP: costP, weightG: weight),
    );
  }

  // Eggs

  static int? layRateX10({required int eggs, required int hens}) => hens > 0 ? ratio([eggs, 1000], [hens]) : null;

  static int? feedCostPerEgg({required int hens, required int feedG, required int feedPriceP, required int eggs}) =>
      eggs > 0 ? ratio([hens, feedG, feedPriceP], [1000, eggs]) : null;

  /// Feed, other costs and the part of rearing the hens, for one egg.
  static int? eggCost({required int eggs, required int feedP, required int otherP, required int rearP}) =>
      eggs > 0 ? ratio([feedP + otherP + rearP], [eggs]) : null;

  /// What the hens cost before they laid, less what they bring at the end, spread evenly over the months in which they lay.
  static int rearShare({required int costP, required int endP, required int months, required int days}) =>
      ratio([costP > endP ? costP - endP : 0, days, 12], [months, 365]);

  static int? partX10({required int part, required int whole}) => whole > 0 ? ratio([part, 1000], [whole]) : null;

  /// After how many days something that falls evenly reaches a mark. Null when it does not fall.
  static int? daysUntil({required int before, required int now, required int apart, required int need}) {
    if (now <= need) return 0;
    return before > now ? ((now - need) * apart + before - now - 1) ~/ (before - now) : null;
  }

  // Milk

  /// The price moves by one step for every 0.1 of fat.
  static int fatPrice({required int baseP, required int baseFatX100, required int stepP, required int fatX100}) =>
      baseP + ratio([fatX100 - baseFatX100, stepP], [10]);

  static int milkUnexplained({required int totalMl, required List<int> usedMl}) => totalMl - _sum(usedMl);

  // Breeding

  static ({String returnCheck, String dryOff, String calving}) breedingDates({
    required String served,
    required int cycleDays,
    required int gestationDays,
    required int dryDays,
  }) => (
    returnCheck: addDays(served, cycleDays),
    dryOff: addDays(served, gestationDays - dryDays),
    calving: addDays(served, gestationDays),
  );

  /// Days since the last calving, and how many of them went by without a pregnancy beyond the goal.
  static ({int open, int lost}) openDays({
    required String calved,
    String? served,
    required String today,
    required int goal,
  }) {
    final open = ageDays(placedOn: calved, on: served ?? today);
    return (open: open, lost: open > goal ? open - goal : 0);
  }

  /// The next heat on this day or later, counted on from the last one.
  static String nextHeat({required String last, required int cycleDays, required String from}) {
    final gone = ageDays(placedOn: last, on: from), turns = gone <= 0 ? 1 : (gone + cycleDays - 1) ~/ cycleDays;
    return addDays(last, turns * cycleDays);
  }

  /// About twelve hours after the heat was first seen: seen in the morning, serve in the evening. Minutes count from midnight.
  static ({String on, int minute}) serveAt({required String seen, required int minute}) =>
      (on: addDays(seen, (minute + 720) ~/ 1440), minute: (minute + 720) % 1440);

  // Weight of an animal

  /// Girth × girth × length ÷ 300 in inches gives pounds; the same in centimetres and grams. A guess, not a weighing.
  static int tapeWeight({required int girthCm, required int lengthCm}) =>
      ratio([girthCm, girthCm, lengthCm, 45359237], [491611920]);

  /// Grams a day between two weighings.
  static int? dailyGain({required int fromG, required int toG, required int days}) =>
      days > 0 ? ratio([toG - fromG], [days]) : null;

  /// A day of the moon calendar by the usual table. The sighting of the moon can move it by a day or two.
  static String moonDay({required int year, required int month, required int day}) => addDays(
    '1970-01-01',
    (11 * year + 3) ~/ 30 + 354 * year + 30 * month - (month - 1) ~/ 2 + day + 1948055 - 2440588,
  );

  // Stock and money

  static int? daysLeft({required int stock, required int perDay}) =>
      perDay > 0 ? (stock > 0 ? stock : 0) ~/ perDay : null;

  /// Quantity in grams or millilitres, price for a kilogram or a litre.
  static int amount({required int qty, required int priceP}) => ratio([qty, priceP], [1000]);

  static ({int extraP, int? percentX10, int? yearPercent}) creditCost({
    required int cashP,
    required int creditP,
    required int days,
  }) {
    final extra = creditP - cashP;
    return (
      extraP: extra,
      percentX10: cashP > 0 ? ratio([extra, 1000], [cashP]) : null,
      yearPercent: cashP > 0 && days > 0 ? ratio([extra, 365, 100], [cashP, days]) : null,
    );
  }

  /// Shares whose sum is exactly the amount. Paisa left over go to the largest remainders, the first one when equal.
  static List<int>? split({required int amountP, required List<int> weights}) {
    final total = _sum(weights);
    if (total <= 0 || weights.any((w) => w < 0)) return null;
    final sign = amountP < 0 ? -1 : 1;
    final big = BigInt.from(amountP.abs()), all = BigInt.from(total);
    final shares = <int>[], rests = <int>[];
    for (final w in weights) {
      final p = big * BigInt.from(w);
      shares.add((p ~/ all).toInt());
      rests.add((p % all).toInt());
    }
    final order = [for (var i = 0; i < weights.length; i++) i]
      ..sort((a, b) {
        final byRest = rests[b].compareTo(rests[a]);
        return byRest != 0 ? byRest : a.compareTo(b);
      });
    final left = amountP.abs() - _sum(shares);
    for (var i = 0; i < left; i++) {
      shares[order[i]]++;
    }
    return [for (final s in shares) s * sign];
  }

  // Debts, needs and money ahead

  /// What is still owed and how old it is, when the oldest is always paid first. Payments have a minus.
  static ({int leftP, int to30, int to60, int to90, int over90, String? oldestOn}) aging({
    required List<Dated> lines,
    required String today,
  }) {
    var paid = -_sum([
      for (final l in lines)
        if (l.p < 0) l.p,
    ]);
    final parts = [0, 0, 0, 0];
    String? oldest;
    final debts = [
      for (final l in lines)
        if (l.p > 0) l,
    ]..sort((a, b) => a.on.compareTo(b.on));
    for (final d in debts) {
      final off = paid < d.p ? paid : d.p, left = d.p - off;
      paid -= off;
      if (left == 0) continue;
      final age = ageDays(placedOn: d.on, on: today);
      parts[age <= 30
              ? 0
              : age <= 60
              ? 1
              : age <= 90
              ? 2
              : 3] +=
          left;
      oldest ??= d.on;
    }
    return (
      leftP: _sum([for (final l in lines) l.p]),
      to30: parts[0],
      to60: parts[1],
      to90: parts[2],
      over90: parts[3],
      oldestOn: oldest,
    );
  }

  /// Two books beside each other: the same amount within a few days is the same line. Each line is used once.
  static ({List<List<int>> pairs, List<int> onlyOurs, List<int> onlyTheirs, int differenceP}) matchLines({
    required List<Dated> ours,
    required List<Dated> theirs,
    required int within,
  }) {
    final pairs = <List<int>>[], alone = <int>[], left = [for (var j = 0; j < theirs.length; j++) j];
    for (final (i, our) in ours.indexed) {
      int? best;
      var near = within + 1;
      for (final j in left) {
        final apart = ageDays(placedOn: our.on, on: theirs[j].on).abs();
        if (theirs[j].p == our.p && apart < near) (best, near) = (j, apart);
      }
      if (best == null) {
        alone.add(i);
      } else {
        pairs.add([i, best]);
        left.remove(best);
      }
    }
    return (
      pairs: pairs,
      onlyOurs: alone,
      onlyTheirs: left,
      differenceP: _sum([for (final l in theirs) l.p]) - _sum([for (final l in ours) l.p]),
    );
  }

  /// What has to be bought for so many days. A part of a pack is a whole pack.
  static ({int total, int buy, int? packs}) needed({
    required int perDay,
    required int days,
    required int inStore,
    required int? pack,
  }) {
    final total = perDay * days, short = total - (inStore > 0 ? inStore : 0), buy = short > 0 ? short : 0;
    return (total: total, buy: buy, packs: pack == null ? null : (buy + pack - 1) ~/ pack);
  }

  /// The purse over the coming days: its lowest day and the first day on which it is short.
  static ({int endP, int lowP, String? lowOn, String? shortOn}) cashAhead({
    required int cashP,
    required List<Dated> moves,
  }) {
    final days = <String, int>{};
    for (final m in moves) {
      days[m.on] = (days[m.on] ?? 0) + m.p;
    }
    var now = cashP, low = cashP;
    String? lowOn, shortOn;
    for (final on in days.keys.toList()..sort()) {
      now += days[on]!;
      if (lowOn == null || now < low) (low, lowOn) = (now, on);
      if (now < 0) shortOn ??= on;
    }
    return (endP: now, lowP: low, lowOn: lowOn, shortOn: shortOn);
  }

  /// Something that serves for years: what one month costs, and what it is worth now.
  static ({int monthP, int worthP}) wear({
    required int priceP,
    required int endP,
    required int months,
    required String boughtOn,
    required String on,
  }) {
    // A month is 30.4375 days, 1461 for every 48, so that nothing is rounded before the end.
    final span = (months < 1 ? 1 : months) * 1461;
    final gone = (ageDays(placedOn: boughtOn, on: on) * 48).clamp(0, span);
    return (
      monthP: ratio([priceP - endP], [months < 1 ? 1 : months]),
      worthP: priceP - ratio([priceP - endP, gone], [span]),
    );
  }

  /// One line of a ration for one animal a day. Without a weight that the rule asks for there is no amount.
  static int? ration({
    required int? weightG,
    required int milkMl,
    required bool pregnant,
    required int per100kgG,
    required int perLitreG,
    required int fixedG,
    required int pregnantG,
  }) => per100kgG > 0 && weightG == null
      ? null
      : ratio([per100kgG * (weightG ?? 0) + perLitreG * milkMl * 100], [100000]) + fixedG + (pregnant ? pregnantG : 0);

  /// What a company pays for rearing its birds: a fee for each kilogram, a bonus when a figure is under a mark, a cut when it is over one.
  /// Of several marks for the same figure only the one with the largest amount counts. An unknown figure gives neither.
  static ({int feeP, int bonusP, int cutP, int totalP}) contractPay({
    required int weightG,
    required int feeP,
    required int? fcrX100,
    required int? deathX10,
    required List<Step> steps,
  }) {
    final best = {'under': <String, int>{}, 'over': <String, int>{}};
    for (final s in steps) {
      final now = s.what == 'fcr' ? fcrX100 : deathX10, way = best[s.way]!;
      if (now != null && (s.way == 'under' ? now < s.at : now > s.at) && s.p > (way[s.what] ?? 0)) way[s.what] = s.p;
    }
    int each(String way) => amount(qty: weightG, priceP: _sum(best[way]!.values));
    final fee = amount(qty: weightG, priceP: feeP), bonus = each('under'), cut = each('over');
    return (feeP: fee, bonusP: bonus, cutP: cut, totalP: fee + bonus - cut);
  }

  /// What somebody earned in a month (F136). Paid by the month, only the days away go off; paid by the day, only the days
  /// that were written count. Half days are why everything is counted twice.
  static int wage({
    required String pay,
    required int rateP,
    required int monthDays,
    required int countedDays,
    required int absentX2,
    required int presentX2,
  }) => pay == 'day'
      ? ratio([rateP, presentX2], [2])
      : ratio([rateP, 2 * countedDays > absentX2 ? 2 * countedDays - absentX2 : 0], [2 * monthDays]);

  /// The profit when feed costs so much more a kilogram and the birds bring so much more or less.
  static ({int feedP, int saleP, int profitP}) whatIf({
    required int profitP,
    required int feedG,
    required int feedMoreP,
    required int weightG,
    required int priceMoreP,
  }) {
    final feed = amount(qty: feedG, priceP: feedMoreP), sale = amount(qty: weightG, priceP: priceMoreP);
    return (feedP: feed, saleP: sale, profitP: profitP - feed + sale);
  }

  // Withdrawal period

  /// Sale is held through the last day of the period. An unknown period is never taken as zero.
  static ({bool known, String? heldThrough, String? freeFrom}) withdrawal({
    required String lastDose,
    required int? days,
  }) => days == null
      ? (known: false, heldThrough: null, freeFrom: null)
      : (known: true, heldThrough: addDays(lastDose, days), freeFrom: addDays(lastDose, days + 1));

  static bool saleHeld({required String today, required String lastDose, required int? days}) =>
      days == null || today.compareTo(addDays(lastDose, days)) <= 0;

  // Early signal

  /// Today against the farm's own last seven days. A missing day is left out, never counted as zero; three days are the least.
  static ({int? average, int? changeX10, String signal, bool estimated}) trend({
    required int today,
    required List<int?> last7,
    required int limitPercent,
  }) {
    final known = last7.nonNulls.toList();
    final estimated = known.length < 7;
    final sum = _sum(known);
    if (known.length < 3 || sum <= 0) {
      return (average: null, changeX10: null, signal: 'none', estimated: estimated);
    }
    final difference = today * known.length - sum;
    final beyond = difference.abs() * 100 >= sum * limitPercent;
    return (
      average: ratio([sum], [known.length]),
      changeX10: ratio([difference, 1000], [sum]),
      signal: beyond ? (difference < 0 ? 'low' : 'high') : 'none',
      estimated: estimated,
    );
  }

  // Days

  static DateTime _day(String date) => DateTime.parse('${date}T00:00:00Z');

  /// More birds than the shed holds, by its written capacity or by the floor each bird needs. A square foot is 929.0304 cm².
  static bool crowded({
    required int birds,
    required int? capacity,
    required int? lengthCm,
    required int? widthCm,
    required int? sqftX100,
  }) =>
      (capacity != null && birds > capacity) ||
      (lengthCm != null &&
          widthCm != null &&
          sqftX100 != null &&
          lengthCm * widthCm * 1000000 < birds * sqftX100 * 9290304);

  /// Worth asking once before it is saved: many times yesterday's number, and not a small number.
  static bool unusual({required int value, required int? yesterday, required int times, required int least}) =>
      yesterday != null && value >= least && value >= (yesterday < 1 ? 1 : yesterday) * times;

  static String addDays(String date, int days) =>
      _day(date).add(Duration(days: days)).toIso8601String().substring(0, 10);

  /// The day the chicks arrive is day 0.
  static int ageDays({required String placedOn, required String on}) => _day(on).difference(_day(placedOn)).inDays;

  /// Dhaka has been at UTC+6 without summer time since 2010, so a phone needs no time zone table.
  static String dhakaDate({required int utcSeconds}) =>
      DateTime.fromMillisecondsSinceEpoch((utcSeconds + 21600) * 1000, isUtc: true).toIso8601String().substring(0, 10);

  /// A phone clock that was set back never goes before the last time seen from the server.
  static int trustedNow({required int phoneSeconds, required int lastServerSeconds}) =>
      phoneSeconds > lastServerSeconds ? phoneSeconds : lastServerSeconds;
}
