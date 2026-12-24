import 'birds.dart';
import 'calc.dart';
import 'herd.dart';
import 'plan.dart';
import 'text.dart';
import 'today.dart';

List<Json> _rows(Object? v) => (v as List? ?? const []).cast<Json>();

/// Where money went away in the last seven days, the largest first (F126). Every sum is made of the farm's own numbers,
/// and each line says how. What cannot be said in money is not in the list.
abstract final class Watch {
  static const most = 5;
  static const _week = 7, _expires = 30;

  static Json of(Json s) {
    final lines = [..._deaths(s), ..._open(s), ..._milk(s), ..._thrown(s), ..._unpaid(s), ..._spoils(s)]
      ..removeWhere((l) => (l['loss_p'] as int) <= 0)
      ..sort((a, b) => (b['loss_p'] as int).compareTo(a['loss_p'] as int));
    final top = lines.take(most).toList();
    // Money that waits is no loss. It fills the places that are left.
    final stuck = _stuck(s)..sort((a, b) => (b['stuck_p'] as int).compareTo(a['stuck_p'] as int));
    return {
      'loss_p': lines.fold(0, (a, l) => a + (l['loss_p'] as int)),
      'lines': [...top, ...stuck.take(most - top.length)],
    };
  }

  static Json _line(String key, String to, String? id, String icon, String title, String under, int lossP) => {
    'key': key,
    'to': to,
    'id': id,
    'icon': icon,
    'title': title,
    'under': under,
    'loss_p': lossP,
  };

  static List<Json> _deaths(Json s) {
    final from = Calc.addDays(s['today'] as String, -_week + 1), out = <Json>[];
    for (final b in _rows(s['batches'])) {
      final f = b['figures'] as Json, placed = f['placed'] as int;
      // A hen is worth what it cost to rear her; the feed of the laying time has come back as eggs.
      final cost = (f['lay_from'] == null ? f['cost_p'] : f['rear_p']) as int?;
      if (cost == null || cost <= 0 || placed <= 0) continue;
      final dead = _rows(b['days'])
          .where((d) => (d['on'] as String).compareTo(from) >= 0)
          .fold(0, (a, d) => a + (d['dead'] as int? ?? 0) + (d['culled'] as int? ?? 0));
      if (dead == 0) continue;
      final each = Calc.ratio([cost], [placed]);
      out.add(
        _line(
          'deaths:${b['id']}',
          'batch',
          b['id'] as String,
          'farm/heap',
          tr('${b['name']}: ৭ দিনে ${Say.number(dead)}টি গেছে', '${b['name']}: ${Say.number(dead)} lost in 7 days'),
          tr('প্রতিটির পেছনে গেছে ${Say.taka(each, short: true)}', 'Each had cost ${Say.taka(each, short: true)}'),
          Calc.ratio([cost, dead], [placed]),
        ),
      );
    }
    return out;
  }

  static List<Json> _open(Json s) {
    final late = Herd.late(s), day = Herd.openDayP(s);
    if (late.isEmpty || day == null) return const [];
    final days = late.fold(0, (a, c) => a + ((c['lost'] as int) < _week ? c['lost'] as int : _week));
    return [
      _line(
        'open',
        late.length == 1 ? 'animal' : 'herd',
        late.length == 1 ? late.first['id'] as String : null,
        'farm/cow',
        late.length == 1
            ? tr('${late.first['name']}-এর বাচ্চা নিতে দেরি হচ্ছে', '${late.first['name']} is late to be in calf')
            : tr('${Say.number(late.length)}টি গাভীর বাচ্চা নিতে দেরি', '${late.length} cows are late to be in calf'),
        tr(
          'এই সপ্তাহে ${Say.days(days)}, দিনে ${Say.taka(day['p'] as int, short: true)}',
          '${Say.days(days)} this week, ${Say.taka(day['p'] as int, short: true)} a day',
        ),
        days * (day['p'] as int),
      ),
    ];
  }

  /// The milk of the last seven full days against the seven before them, of the cows that were milked in both.
  static List<Json> _milk(Json s) {
    final price = s['milk_price_p'] as int?, today = s['today'] as String;
    if (price == null) return const [];
    final now = <String, int>{}, before = <String, int>{}, daysNow = <String>{}, daysBefore = <String>{};
    for (final m in _rows(s['milk'])) {
      final back = Calc.ageDays(placedOn: m['on'] as String, on: today);
      if (m['cows'] is! Map || back < 1 || back > 2 * _week) continue;
      (back <= _week ? daysNow : daysBefore).add('${m['on']}${m['session']}');
      final into = back <= _week ? now : before;
      (m['cows'] as Map).forEach((id, ml) => into['$id'] = (into['$id'] ?? 0) + (ml as int));
    }
    // A milking that nobody wrote is no milk that was lost.
    if (daysNow.isEmpty || daysNow.length != daysBefore.length) return const [];
    var less = 0;
    for (final id in now.keys.where(before.containsKey)) {
      less += before[id]! - now[id]!;
    }
    return [
      _line(
        'milk',
        'milk',
        null,
        'farm/milk-can',
        tr('দুধ কমেছে ${Units.litre(less)}', '${Units.litre(less)} less milk'),
        tr('আগের ৭ দিনের তুলনায়, একই গাভীতে', 'Against the 7 days before, in the same cows'),
        Calc.amount(qty: less < 0 ? 0 : less, priceP: price),
      ),
    ];
  }

  static List<Json> _thrown(Json s) {
    final price = s['milk_price_p'] as int?;
    if (price == null) return const [];
    final w = Herd.where(s, back: _week), gone = (w['wasted'] as int) + (w['held'] as int);
    return [
      _line(
        'thrown',
        'milk',
        null,
        'ui/drop',
        tr('${Units.litre(gone)} দুধ বেচা যায়নি', '${Units.litre(gone)} of milk could not be sold'),
        tr('৭ দিনে নষ্ট হয়েছে বা ওষুধের জন্য ফেলা হয়েছে', 'Spoiled or thrown away for a medicine in 7 days'),
        Calc.amount(qty: gone, priceP: price),
      ),
    ];
  }

  /// Cows whose milk does not pay their feed.
  static List<Json> _unpaid(Json s) {
    final bad = [
      for (final p in Herd.profits(s))
        if ((p['profit_p'] as int? ?? 0) < 0) p,
    ];
    if (bad.isEmpty) return const [];
    final month = bad.fold(0, (a, p) => a - (p['profit_p'] as int));
    return [
      _line(
        'unpaid',
        bad.length == 1 ? 'animal' : 'milk',
        bad.length == 1 ? bad.first['id'] as String : null,
        'ui/scales',
        bad.length == 1
            ? tr(
                '${bad.first['name']}-এর দুধে খাদ্যের দাম ওঠে না',
                'The milk of ${bad.first['name']} does not pay her feed',
              )
            : tr(
                '${Say.number(bad.length)}টি গাভীর দুধে খাদ্যের দাম ওঠে না',
                'The milk of ${bad.length} cows does not pay their feed',
              ),
        tr('শেষ ৩০ দিনের হিসাব থেকে ৭ দিনের ভাগ', 'Seven days of the last 30'),
        Calc.ratio([month, _week], [30]),
      ),
    ];
  }

  /// What will still be in store on the day on which it expires.
  static List<Json> _spoils(Json s) {
    final today = s['today'] as String, out = <Json>[];
    for (final i in _rows(s['items'])) {
      final on = i['expires_on'] as String?, stock = i['in_store'] as int, price = i['price_p'] as int?;
      if (on == null || price == null || stock <= 0 || on.compareTo(Calc.addDays(today, _expires)) > 0) continue;
      final days = Calc.ageDays(placedOn: today, on: on),
          used = (i['use_per_day'] as int? ?? 0) * (days < 0 ? 0 : days);
      if (stock <= used) continue;
      out.add(
        _line(
          'spoils:${i['id']}',
          'store',
          i['id'] as String,
          'ui/hourglass',
          days < 0
              ? tr('${i['name']}-এর মেয়াদ শেষ', '${i['name']} has expired')
              : tr('${i['name']}-এর মেয়াদ শেষ হচ্ছে', '${i['name']} is about to expire'),
          days < 0
              ? tr('${Say.date(on)}-এ শেষ হয়েছে', 'It expired on ${Say.date(on)}')
              : tr('${Say.date(on)}-এর মধ্যে যা শেষ হবে না', 'What will not be used by ${Say.date(on)}'),
          Calc.amount(qty: stock - used, priceP: price),
        ),
      );
    }
    return out;
  }

  static List<Json> _stuck(Json s) {
    final out = <Json>[];
    for (final p in _rows(s['parties'])) {
      if (p['age'] case final Map age) {
        final late = (age['to60'] as int? ?? 0) + (age['to90'] as int? ?? 0) + (age['over90'] as int? ?? 0);
        final since = age['oldestOn'] as String?;
        if (late <= 0 || since == null) continue;
        out.add({
          ..._line(
            'stuck:${p['id']}',
            'party',
            p['id'] as String,
            'ui/hand-coins',
            tr('${p['name']}-এর কাছে টাকা আটকে আছে', 'Money waits with ${p['name']}'),
            tr(
              '৩০ দিনের বেশি পুরোনো বাকি, সবচেয়ে পুরোনোটি ${Say.date(since)}-এর',
              'Older than 30 days, the oldest from ${Say.date(since)}',
            ),
            0,
          ),
          'stuck_p': late,
        });
      }
    }
    return out;
  }
}

/// What dearer feed or a lower price would do (F127). It starts from the farm's own numbers, and every one can be changed.
abstract final class WhatIf {
  /// What can be asked about: each batch for meat until its sale, thirty days of the milk, thirty days of each laying flock.
  static List<Json> subjects(Json s) => [
    for (final b in _rows(s['batches']))
      if (((b['figures'] as Json)['left'] as int) > 0)
        (b['figures'] as Json)['lay_from'] == null ? _meat(s, b) : _eggs(s, b),
    if (_rows(s['animals']).any((a) => a['state'] == 'milking')) _milk(s),
  ];

  static Json _meat(Json s, Json b) {
    final f = b['figures'] as Json, g = KeepOrSell.guess(s, b), left = f['left'] as int;
    final ages = [
      for (final p in _rows(s['past']).where((p) => p['kind'] == b['kind']).take(5))
        (p['figures'] as Json)['age_days'] as int,
    ];
    final usual = ages.isEmpty ? null : Calc.ratio([ages.fold(0, (a, x) => a + x)], [ages.length]);
    final days = usual == null || usual < (f['age_days'] as int) ? 0 : usual - (f['age_days'] as int);
    final avg = g['avg_g'] as int?, gain = g['gain_g'] as int?, eats = g['feed_g'] as int?;
    final live = Calc.ratio([left, 100000 - (g['death_100k'] as int) * days], [100000]);
    return {
      'id': b['id'], 'what': 'meat', 'name': b['name'], 'days': days,
      'got_p': f['income_p'], 'spent_p': f['cost_p'],
      'qty': avg == null || (gain == null && days > 0) ? null : live * (avg + (gain ?? 0) * days),
      'feed_g': days == 0 ? 0 : (eats == null ? null : left * eats * days),
      'feed_price_p': g['feed_price_p'], 'price_p': null, //
    };
  }

  static Json _eggs(Json s, Json b) {
    final from = Calc.addDays(s['today'] as String, -29);
    final days = _rows(b['days']).where((d) => (d['on'] as String).compareTo(from) >= 0).toList();
    int sum(String k) => days.fold(0, (a, d) => a + (d[k] as int? ?? 0));
    return {
      'id': b['id'], 'what': 'eggs', 'name': b['name'], 'days': 30, 'got_p': 0, 'spent_p': sum('other_p'),
      // One egg counts as a thousand, as one kilogram has a thousand grams.
      'qty': sum('eggs') * 1000,
      'feed_g': sum('feed_g'),
      'feed_price_p': sum('feed_g') > 0 && sum('feed_p') > 0
          ? Calc.ratio([sum('feed_p'), 1000], [sum('feed_g')])
          : null,
      'price_p': null,
    };
  }

  static Json _milk(Json s) {
    final cows = [
      for (final a in _rows(s['animals']))
        if (a['month'] case final Map m) m,
    ];
    int sum(String k) => cows.fold(0, (a, m) => a + (m[k] as int? ?? 0));
    return {
      'id': 'milk', 'what': 'milk', 'name': tr('দুধ', 'Milk'), 'days': 30, 'got_p': 0,
      // The feed stands in money there. How many kilograms it was is asked.
      'spent_p': sum('other_p') + sum('feed_p'), 'qty': sum('ml'), 'feed_g': null, 'feed_price_p': 0,
      'price_p': s['milk_price_p'], //
    };
  }

  /// The profit as things stand, and with each step of dearer feed and lower price beside each other.
  static Json? work(Json d, {required int feedUpP, required int priceDownP, required int bagG}) {
    final qty = d['qty'] as int?, feed = d['feed_g'] as int?, price = d['price_p'] as int?;
    final feedP = d['feed_price_p'] as int?, got = d['got_p'] as int?, spent = d['spent_p'] as int?;
    if (qty == null || feed == null || price == null || feedP == null || got == null || spent == null) return null;
    final base = got - spent + Calc.amount(qty: qty, priceP: price) - Calc.amount(qty: feed, priceP: feedP);
    int at(int up, int down) => Calc.whatIf(
      profitP: base,
      feedG: feed,
      feedMoreP: Calc.ratio([up, 1000], [bagG]),
      weightG: qty,
      priceMoreP: -down,
    ).profitP;
    final now = at(feedUpP, priceDownP);
    return {
      'base_p': base,
      'profit_p': now,
      'change_p': now - base,
      // How low the price may go, with this feed, before nothing is left.
      'floor_p': qty <= 0 ? null : _floor(price, at(feedUpP, 0), qty),
    };
  }

  static int? _floor(int price, int profit, int qty) {
    final p = price - Calc.ratio([profit, 1000], [qty]);
    return p < 0 ? null : p;
  }
}

/// The farm's own finished batches by shed and by season (F128). By hatchery and feed is [Compare].
abstract final class Seasons {
  static const all = ['winter', 'summer', 'rains'];

  /// By the day on which the chicks came: what the first weeks were like decides most.
  static String of(String day) => switch (int.parse(day.substring(5, 7))) {
    11 || 12 || 1 || 2 => 'winter',
    >= 3 && <= 5 => 'summer',
    _ => 'rains',
  };

  static String name(String season) => switch (season) {
    'winter' => tr('শীত', 'Winter'),
    'summer' => tr('গরম', 'Hot season'),
    _ => tr('বর্ষা', 'Rains'),
  };

  static String icon(String season) => switch (season) {
    'winter' => 'ui/snowflake',
    'summer' => 'ui/sun',
    _ => 'ui/cloud-rain',
  };

  static String months(String season) => switch (season) {
    'winter' => tr('নভেম্বর থেকে ফেব্রুয়ারি', 'November to February'),
    'summer' => tr('মার্চ থেকে মে', 'March to May'),
    _ => tr('জুন থেকে অক্টোবর', 'June to October'),
  };

  /// What comes in the next days: the feasts, the turn of the seasons, the farmer's own plans.
  static List<Json> ahead(Json s, {int days = 365}) {
    final today = s['today'] as String, last = Calc.addDays(today, days), year = int.parse(today.substring(0, 4));
    return [
      for (final f in BatchPlans.feasts(today))
        if ((f['on'] as String).compareTo(last) <= 0)
          {'on': f['on'], 'what': 'feast', 'title': f['name'], 'icon': 'ui/moon-stars'},
      for (var y = year; y <= year + 1; y++)
        for (final (day, season) in const [('03-01', 'summer'), ('06-01', 'rains'), ('11-01', 'winter')])
          if ('$y-$day' case final on when on.compareTo(today) > 0 && on.compareTo(last) <= 0)
            {
              'on': on,
              'what': 'season',
              'title': tr('${name(season)} শুরু', '${name(season)} begins'),
              'icon': icon(season),
            },
      for (final p in _rows(s['plans']))
        if ((p['place_on'] as String).compareTo(last) <= 0)
          {
            'on': p['place_on'], 'what': 'plan', 'icon': 'farm/chick', //
            'title': tr(
              '${Say.number(p['birds'] as int)}টি বাচ্চা তোলা${p['title'] == null ? '' : ', ${p['title']}'}',
              'Place ${p['birds']} chicks${p['title'] == null ? '' : ', ${p['title']}'}',
            ),
          },
      for (final v in _rows(s['vaccinations']))
        if (v['state'] == 'due' &&
            (v['due_on'] as String).compareTo(today) >= 0 &&
            (v['due_on'] as String).compareTo(last) <= 0)
          {'on': v['due_on'], 'what': 'vaccine', 'icon': 'farm/syringe', 'title': '${v['name']}'},
      for (final a in _rows(s['animals']))
        if (Herd.turn(s, a)['calving_on'] case final String on when on.compareTo(today) >= 0 && on.compareTo(last) <= 0)
          {
            'on': on, 'what': 'calving', 'icon': 'farm/calf', //
            'title': tr(
              '${TaskWords.animalName(a)}-এর বাচ্চা হওয়ার সম্ভাব্য দিন',
              '${TaskWords.animalName(a)} is due to calve',
            ),
          },
    ]..sort((a, b) => (a['on'] as String).compareTo(b['on'] as String));
  }

  /// The batches that were in the houses one year before today, and how they ended.
  static List<Json> yearAgo(Json s) {
    final day = Calc.addDays(s['today'] as String, -365);
    return [
      for (final p in _rows(s['past']))
        if ((p['placed_on'] as String).compareTo(day) <= 0 && (p['closed_on'] as String).compareTo(day) >= 0) p,
    ];
  }
}
