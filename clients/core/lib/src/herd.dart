import 'calc.dart';
import 'said.dart';
import 'plan.dart';
import 'text.dart';
import 'today.dart';

/// The days that go for one species. Those of cows are in the brief; those of others are empty until somebody who knows wrote them.
typedef HerdRules = ({int? cycle, int? gestation, int? dry, int? check, int wait});

/// Cows, buffaloes, goats and sheep: their turn, milk, groups, kin, growth and money (F039 to F064).
abstract final class Herd {
  /// The same as app/Farm/Herd.php.
  static HerdRules rules(Map settings, String species) {
    final cow = species == 'cow', all = settings['species'];
    final of = cow ? settings : (all is Map && all[species] is Map ? all[species] as Map : const {});
    return (
      cycle: of['cycle_days'] as int? ?? (cow ? 21 : null),
      gestation: of['gestation_days'] as int? ?? (cow ? 283 : null),
      dry: of['dry_days'] as int? ?? (cow ? 60 : null),
      check: of['check_days'] as int? ?? (cow ? 35 : null),
      wait: of['wait_days'] as int? ?? (cow ? 45 : 0),
    );
  }

  static List<Json> _list(Object? v) => (v as List? ?? const []).cast<Json>();
  static Map _set(Json s) => switch ((s['farm'] as Map?)?['settings']) {
    final Map m => m,
    _ => const {},
  };
  static Json? _by(Json s, String list, Object? id) =>
      id == null ? null : _list(s[list]).where((x) => x['id'] == id).firstOrNull;
  static List<Json> _events(Json a, String kind) => [
    for (final e in _list(a['events']))
      if (e['kind'] == kind) e,
  ];

  /// The last time something of this kind was written about it.
  static Json? lastEvent(Json a, String kind) => _events(a, kind).lastOrNull;

  /// An animal that is here, or one that has left.
  static Json? find(Json s, Object? id) => _by(s, 'animals', id) ?? _by(s, 'gone', id);

  static List<Json> services(Json s, String id) => [
    for (final v in _list(s['services']))
      if (v['animal_id'] == id) v,
  ];

  /// The service that may still bring a calf.
  static Json? running(Json s, String id) => services(
    s,
    id,
  ).where((v) => v['ended_on'] == null && const {'waiting', 'pregnant', 'unknown'}.contains(v['state'])).lastOrNull;

  /// Days after calving within which she should be pregnant again, for one calf in a year.
  static int? goal(HerdRules r) => r.gestation == null ? null : 365 - r.gestation!;

  /// Where she is between two calvings. Only what is known is filled in.
  static Json turn(Json s, Json a) {
    final today = s['today'] as String, r = rules(_set(s), a['species'] as String? ?? 'cow');
    final v = running(s, a['id'] as String), calved = a['calved_on'] as String?, served = v?['served_on'] as String?;
    final sure = v?['state'] == 'pregnant', aim = goal(r);
    final calving = served == null || r.gestation == null ? null : Calc.addDays(served, r.gestation!);
    final open = calved == null || aim == null
        ? null
        : Calc.openDays(calved: calved, served: served, today: today, goal: aim);
    var seen = '';
    for (final d in [
      for (final e in _events(a, 'heat')) e['on'] as String,
      for (final x in services(s, a['id'] as String)) x['served_on'] as String,
    ]) {
      if (d.compareTo(seen) > 0) seen = d;
    }
    return {
      'since': calved == null ? null : Calc.ageDays(placedOn: calved, on: today),
      'served_on': served,
      'served_day': calved == null || served == null ? null : Calc.ageDays(placedOn: calved, on: served),
      'service_id': v?['id'],
      'service_state': v?['state'],
      'pregnant': sure,
      'calving_on': calving,
      'days_left': calving == null ? null : Calc.ageDays(placedOn: today, on: calving),
      'dry_on': calving == null || r.dry == null ? null : Calc.addDays(calving, -r.dry!),
      'return_on': served == null || r.cycle == null ? null : Calc.addDays(served, r.cycle!),
      'check_on': served == null || r.check == null ? null : Calc.addDays(served, r.check!),
      'heat_on': v == null && seen != '' && r.cycle != null
          ? Calc.nextHeat(last: seen, cycleDays: r.cycle!, from: today)
          : null,
      'last_heat': seen == '' ? null : seen,
      'open': open?.open,
      'lost': open?.lost,
      'goal': aim, 'wait': r.wait, 'gestation': r.gestation, 'dry': r.dry, 'cycle': r.cycle, //
    };
  }

  /// What she is now in one word: calf, heifer, served, pregnant, milking, dry, open, bull.
  static String standing(Json s, Json a) {
    final v = a['sex'] == 'f' ? running(s, a['id'] as String) : null;
    return switch (v?['state']) {
      'pregnant' => a['state'] == 'dry' ? 'dry' : 'pregnant',
      'waiting' || 'unknown' => 'served',
      _ => a['state'] as String,
    };
  }

  /// Average milk of a day over the last seven days on which she was written, today left out.
  static int? mlPerDay(Json s, String id) {
    final today = s['today'] as String, days = <String, int>{};
    for (final m in _list(s['milk'])) {
      final ml = m['cows'] is Map ? (m['cows'] as Map)[id] as int? : null;
      if (ml != null && (m['on'] as String).compareTo(today) < 0) {
        days[m['on'] as String] = (days[m['on']] ?? 0) + ml;
      }
    }
    final last = days.keys.toList()..sort();
    final use = last.reversed.take(7).toList();
    return use.isEmpty ? null : Calc.ratio([use.fold(0, (a, d) => a + days[d]!)], [use.length]);
  }

  static const groups = ['high', 'low', 'dry', 'pregnant', 'heifer', 'calf', 'fattening'];

  /// The group somebody chose, or the one that follows from the animal. "milk" when the farm has not said what much milk is.
  static String group(Json s, Json a) {
    final chosen = a['group'] as String?, state = a['state'] as String;
    if (chosen != null) return chosen;
    if (a['lot'] != null || a['sex'] == 'm' && state != 'calf') return 'fattening';
    if (state == 'calf' || state == 'dry') return state;
    if (state == 'milking') {
      final high = _set(s)['high_ml'] as int?, ml = mlPerDay(s, a['id'] as String);
      return high == null || ml == null ? 'milk' : (ml >= high ? 'high' : 'low');
    }
    return running(s, a['id'] as String)?['state'] == 'pregnant' ? 'pregnant' : (state == 'heifer' ? 'heifer' : 'open');
  }

  /// The herd by group, in the order in which it is fed.
  static List<Json> grouped(Json s) {
    final by = <String, List<Json>>{};
    for (final a in _list(s['animals'])) {
      by.putIfAbsent(group(s, a), () => []).add(a);
    }
    return [
      for (final g in const ['high', 'low', 'milk', 'open', 'dry', 'pregnant', 'heifer', 'calf', 'fattening'])
        if (by[g] case final List<Json> list)
          {
            'group': g,
            'name': HerdWords.group(g),
            'icon': HerdWords.groupIcon(g),
            'animals': [for (final a in list) a['id']],
            'ml': list.fold(0, (sum, a) => sum + (g == 'calf' ? 0 : mlPerDay(s, a['id'] as String) ?? 0)),
          },
    ];
  }

  // The turn of the whole barn

  /// Cows open beyond the goal, the longest first, and what these days cost when that can be said.
  static List<Json> late(Json s) {
    final day = openDayP(s);
    return [
      for (final a in _list(s['animals']))
        if (a['sex'] == 'f' && !const {'calf', 'heifer'}.contains(a['state']))
          if (turn(s, a) case final t when (t['lost'] as int? ?? 0) > 0 && t['pregnant'] != true)
            {
              'id': a['id'], 'name': TaskWords.animalName(a), 'open': t['open'], 'lost': t['lost'],
              'loss_p': day == null ? null : (t['lost'] as int) * (day['p'] as int), //
            },
    ]..sort((a, b) => (b['lost'] as int).compareTo(a['lost'] as int));
  }

  /// What one empty day costs: what the farmer wrote, or the feed of a cow in milk on an average day.
  static Json? openDayP(Json s) {
    final own = _set(s)['open_day_p'] as int?;
    if (own != null) return {'p': own, 'own': true};
    var feed = 0, days = 0;
    for (final a in _list(s['animals'])) {
      final m = a['month'];
      if (a['state'] == 'milking' && m is Map && (m['feed_p'] as int? ?? 0) > 0 && (m['days'] as int? ?? 0) > 0) {
        feed += m['feed_p'] as int;
        days += m['days'] as int;
      }
    }
    return days == 0
        ? null
        : {
            'p': Calc.ratio([feed], [days]),
            'own': false,
          };
  }

  /// Females that came back after three services or more since the last calving.
  static List<Json> repeats(Json s) => [
    for (final a in _list(s['animals']))
      if (a['sex'] == 'f')
        if ([
              for (final v in services(s, a['id'] as String))
                if (v['state'] == 'returned' &&
                    (v['served_on'] as String).compareTo(a['calved_on'] as String? ?? '') >= 0)
                  v,
            ].length
            case final n when n >= 3 && running(s, a['id'] as String)?['state'] != 'pregnant')
          {'id': a['id'], 'name': TaskWords.animalName(a), 'times': n},
  ];

  /// Below this many decided services a rate says little, and the page says so.
  static const enough = 10;

  /// How often a service took, for each bull or straw, or for each technician.
  static List<Json> results(Json s, String by) {
    final rows = <String, Json>{};
    for (final v in _list(s['services'])) {
      final (String? key, String? name) = by == 'technician'
          ? (v['technician_id'] as String?, _by(s, 'parties', v['technician_id'])?['name'] as String?)
          : switch (v['sire_id']) {
              final String id => (id, find(s, id) == null ? null : TaskWords.animalName(find(s, id)!)),
              _ => (_plain(v['sire'] as String?), v['sire'] as String?),
            };
      if (key == null || key == '') continue;
      final row = rows.putIfAbsent(key, () => {'name': name ?? '?', 'served': 0, 'took': 0, 'not': 0});
      row['served'] = (row['served'] as int) + 1;
      if (const {'pregnant', 'calved', 'lost'}.contains(v['state'])) row['took'] = (row['took'] as int) + 1;
      if (v['state'] == 'returned') row['not'] = (row['not'] as int) + 1;
    }
    return [
      for (final r in rows.values)
        {
          ...r,
          'x10': Calc.partX10(part: r['took'] as int, whole: (r['took'] as int) + (r['not'] as int)),
          'few': (r['took'] as int) + (r['not'] as int) < enough,
        },
    ]..sort((a, b) => (b['served'] as int).compareTo(a['served'] as int));
  }

  /// Compares names of bulls as people write them: without case, spaces and dashes, Bangla digits as others.
  static String? _plain(String? text) => text
      ?.toLowerCase()
      .replaceAllMapped(RegExp('[০-৯]'), (m) => '${'০১২৩৪৫৬৭৮৯'.indexOf(m[0]!)}')
      .replaceAll(RegExp(r'[\s\-_/.]'), '');

  /// How this male is related to her, or null when nothing is known: father, son, brother, grandfather.
  static String? kin(Json s, Json cow, {String? sire, String? sireId}) {
    final bull = find(s, sireId), mark = _plain(sire), mother = find(s, cow['mother_id']);
    final names = {
      ?mark,
      if (bull != null) ...[?_plain(bull['name'] as String?), ?_plain(bull['tag'] as String?)],
    }..remove('');
    if (names.contains(_plain(cow['father'] as String?))) return 'father';
    if (bull != null) {
      if (bull['mother_id'] == cow['id']) return 'son';
      final sameMother = bull['mother_id'] != null && bull['mother_id'] == cow['mother_id'];
      final father = _plain(bull['father'] as String?);
      if (sameMother || (father != null && father != '' && father == _plain(cow['father'] as String?))) {
        return 'brother';
      }
    }
    return names.contains(_plain(mother?['father'] as String?)) ? 'grandfather' : null;
  }

  /// The last weight of an animal, weighed or guessed from its girth.
  static int? weight(Json a) => _events(a, 'weight').lastOrNull?['g'] as int?;

  /// What a cow gave on the last day that was written, today left out because it may not be over.
  static int? milkBefore(Json s, String cow) {
    final today = s['today'] as String, days = <String, int>{};
    for (final m in _list(s['milk'])) {
      final ml = m['cows'] is Map ? (m['cows'] as Map)[cow] as int? : null, on = m['on'] as String;
      if (ml != null && on.compareTo(today) < 0) days[on] = (days[on] ?? 0) + ml;
    }
    return days.isEmpty ? null : days[(days.keys.toList()..sort()).last];
  }

  static bool pregnant(Json s, Json a) =>
      a['state'] == 'pregnant' ||
      _list(s['services']).any((v) => v['animal_id'] == a['id'] && v['state'] == 'pregnant' && v['ended_on'] == null);

  // Growth

  /// What the weighings say: the last weight, the gain a day, what a kilogram gained cost, and the way to the target.
  static Json growth(Json s, Json a) {
    final all = <String, Json>{for (final e in _events(a, 'weight')) e['on'] as String: e}.values.toList();
    if (all.isEmpty) return {'last_g': null};
    final last = all.last, first = all.first, today = s['today'] as String, target = a['target_g'] as int?;
    int? gain(Json from) => Calc.dailyGain(
      fromG: from['g'] as int,
      toG: last['g'] as int,
      days: Calc.ageDays(placedOn: from['on'] as String, on: last['on'] as String),
    );
    final now = all.length < 2 ? null : gain(all[all.length - 2]), whole = all.length < 2 ? null : gain(first);
    final until = a['target_on'] as String?;
    final left = until == null ? null : Calc.ageDays(placedOn: today, on: until);
    final more = target == null ? null : target - (last['g'] as int),
        from = until == null ? null : Calc.ageDays(placedOn: last['on'] as String, on: until);
    final up = (last['g'] as int) - (first['g'] as int);
    return {
      'last_g': last['g'], 'last_on': last['on'], 'guess': last['guess'] == true,
      'weights': [
        for (final e in all) [e['on'], e['g'], e['guess'] == true],
      ],
      'gain_g': now, 'gain_all_g': whole,
      // Nothing gained since the last weighing, or less than half of what it gained until now.
      'stalled': now != null && (now <= 0 || (all.length > 2 && whole != null && now * 2 < whole)),
      'kg_cost_p': up > 0 && a['gain_p'] is int && a['gain_p'] != 0
          ? Calc.costPerKg(costP: a['gain_p'] as int, weightG: up)
          : null,
      'target_g': target, 'target_on': until, 'days_left': left, 'more_g': more,
      'need_g': more != null && more > 0 && from != null && from > 0 ? Calc.ratio([more], [from]) : null,
      'expect_g': now == null || from == null || from < 0 ? null : (last['g'] as int) + now * from, //
    };
  }

  /// Animals fattened together, the day that comes first on top.
  static List<Json> lots(Json s) {
    final by = <String, List<Json>>{};
    for (final a in _list(s['animals'])) {
      if (a['lot'] is String) by.putIfAbsent(a['lot'] as String, () => []).add(a);
    }
    return [
      for (final e in by.entries)
        {
          'lot': e.key,
          'target_on': e.value.first['target_on'],
          'target_g': e.value.first['target_g'],
          'days_left':
              growth(s, e.value.first)['days_left'] ??
              switch (e.value.first['target_on']) {
                final String on => Calc.ageDays(placedOn: s['today'] as String, on: on),
                _ => null,
              },
          'animals': [
            for (final a in e.value) {'id': a['id'], 'name': TaskWords.animalName(a), ...growth(s, a)},
          ],
        },
    ]..sort((a, b) => '${a['target_on'] ?? '9'}'.compareTo('${b['target_on'] ?? '9'}'));
  }

  // Milk and money

  /// Where the milk went (F042). What is left over is said, and never made to fit.
  static Json where(Json s, {int back = 1}) {
    final from = Calc.addDays(s['today'] as String, -back + 1);
    final days = [
      for (final d in _list(s['milk_days']))
        if ((d['on'] as String).compareTo(from) >= 0) d,
    ];
    int sum(String k) => days.fold(0, (a, d) => a + (d[k] as int? ?? 0));
    final parts = {
      for (final k in const ['sold', 'calf', 'home', 'wasted', 'held']) k: sum(k),
    };
    return {
      ...parts,
      'milked': sum('milked'),
      'unexplained': Calc.milkUnexplained(totalMl: sum('milked'), usedMl: parts.values.toList()),
      'tank': s['tank_ml'],
    };
  }

  /// What a cow brought in thirty days: her milk at the farm's average price, less her feed and other costs. An estimate.
  static List<Json> profits(Json s) {
    final price = s['milk_price_p'] as int?;
    return [
      for (final a in _list(s['animals']))
        if (a['month'] case final Map m
            when m['feed_p'] != null && ((m['ml'] as int? ?? 0) > 0 || a['state'] == 'milking'))
          {
            'id': a['id'],
            'name': TaskWords.animalName(a),
            'ml': m['ml'], 'feed_p': m['feed_p'], 'other_p': m['other_p'], //
            'milk_p': price == null ? null : Calc.amount(qty: m['ml'] as int, priceP: price),
            'profit_p': price == null
                ? null
                : Calc.amount(qty: m['ml'] as int, priceP: price) - (m['feed_p'] as int) - (m['other_p'] as int),
          },
    ]..sort((a, b) => (a['profit_p'] as int? ?? 0).compareTo(b['profit_p'] as int? ?? 0));
  }

  /// The own test and the receipt of the same day beside each other, and what was sold that day.
  static List<Json> tests(Json s) {
    final by = <String, Map<String, Json>>{};
    for (final t in _list(s['milk_tests'])) {
      by.putIfAbsent(t['work_date'] as String, () => {}).putIfAbsent(t['source'] as String, () => t);
    }
    return [
      for (final e in by.entries)
        {
          'on': e.key,
          'own': e.value['own'],
          'centre': e.value['centre'],
          'sold_ml': _list(s['milk_days']).where((d) => d['on'] == e.key).firstOrNull?['sold'],
          'fat_gap_x100': switch ((e.value['own']?['fat_x100'], e.value['centre']?['fat_x100'])) {
            (final int own, final int there) => there - own,
            _ => null,
          },
        },
    ];
  }

  // The whole life in one line (F039)

  static List<Json> life(Json s, Json a) {
    final id = a['id'] as String, list = <Json>[];
    void add(String? on, String icon, String title, [String? under]) {
      if (on != null) list.add({'on': on, 'icon': icon, 'title': title, 'under': under});
    }

    final mother = find(s, a['mother_id']);
    add(
      a['born_on'] as String?,
      'farm/calf',
      tr('জন্ম', 'Born'),
      mother == null ? null : tr('মা ${TaskWords.animalName(mother)}', 'Mother ${TaskWords.animalName(mother)}'),
    );
    for (final v in services(s, id)) {
      add(
        v['served_on'] as String,
        'farm/semen-straw',
        tr('বীজ দেওয়া', 'Served'),
        [?v['sire'] as String?, HerdWords.service(v['state'] as String)].join(', '),
      );
    }
    if (!_events(a, 'calve').any((e) => e['on'] == a['calved_on'])) {
      add(a['calved_on'] as String?, 'farm/calf', tr('প্রসব', 'Calved'));
    }
    for (final e in _list(a['events'])) {
      final w = HerdWords.event(e);
      add(e['on'] as String, w.icon, w.title, w.under);
    }
    for (final h in _list(s['holds'])) {
      if (h['animal_id'] == id) {
        add(h['starts_on'] as String, 'farm/syringe', tr('চিকিৎসা', 'Treatment'), h['medicine'] as String?);
      }
    }
    // The newest on top; of one day what was written last.
    return [
      for (final (_, e)
          in ([for (final (i, e) in list.indexed) (i, e)]..sort((x, y) {
            final day = (y.$2['on'] as String).compareTo(x.$2['on'] as String);
            return day != 0 ? day : y.$1.compareTo(x.$1);
          })))
        e,
    ];
  }

  /// The hind end of a cow for the body condition, from the tail head to the right side, one point every step:
  /// x and y from 0 to 1. Lean, the bones stand out; fat, the line is round. A drawing to compare with, not a measure.
  static List<({double x, double y})> rump(int x100) {
    final fat = (x100.clamp(100, 500) - 100) / 400;
    const lean = [
      (0.0, .05),
      (.10, .13),
      (.24, .27),
      (.40, .25),
      (.56, .10),
      (.64, .19),
      (.60, .40),
      (.66, .62),
      (.60, 1.0),
    ];
    const round = [
      (0.0, .10),
      (.12, .08),
      (.28, .07),
      (.46, .10),
      (.64, .17),
      (.80, .32),
      (.88, .50),
      (.86, .72),
      (.78, 1.0),
    ];
    return [
      for (final (i, a) in lean.indexed) (x: a.$1 + (round[i].$1 - a.$1) * fat, y: a.$2 + (round[i].$2 - a.$2) * fat),
    ];
  }

  /// The males of the farm and what came of them (F059). One that is fattened for sale is no sire, unless it served.
  static List<Json> males(Json s) => [
    for (final a in _list(s['animals']))
      if (a['sex'] == 'm' &&
          a['state'] != 'calf' &&
          (a['lot'] == null || _list(s['services']).any((v) => v['sire_id'] == a['id'])))
        () {
          final all = _list(s['services']).where((v) => v['sire_id'] == a['id']).toList();
          int of(Set<String> states) => all.where((v) => states.contains(v['state'])).length;
          final took = of(const {'pregnant', 'calved', 'lost'});
          return {
            'id': a['id'], 'name': TaskWords.animalName(a), 'species': a['species'], 'lot': a['lot'], //
            'served': all.length, 'took': took, 'not': of(const {'returned'}),
          };
        }(),
  ];

  // Medicine for fattening

  /// Words of steroids and hormones that are misused to fatten cattle. The feed law of 2010 forbids them in feed.
  static final _banned = RegExp(
    'steroid|hormon|dexa ?met|dexason|prednis|betamet|cortison|cortan|testost|trenbol|oestra|estradiol|zeranol|'
    'nandrol|stanoz|decadur|growth ?promot|স্টেরয়েড|স্টেরয়েড|হরমোন|ডেক্সা|প্রেডনি|বেটামেথা|মোটাতাজা',
    caseSensitive: false,
  );

  /// Something to stop at while a medicine is written down (F064). A vet may have a reason; fattening is none.
  static String? banned(String text) => _banned.hasMatch(text)
      ? tr(
          'স্টেরয়েড বা হরমোন দিয়ে গরু মোটা করা নিষিদ্ধ, পশু ও মানুষ দুয়েরই ক্ষতি হয়। শুধু ডাক্তার রোগের চিকিৎসায় লিখে দিলে দিন।',
          'Fattening with steroids or hormones is forbidden and harms animals and people. Give this only when a vet prescribed it for an illness.',
        )
      : null;

  /// Which animal a scanned or read tag belongs to: the farm's own QR, the number of a chip, or the tag as it is written.
  static Json? byTag(Json s, String text) {
    final id = text.startsWith(tagMark) ? text.substring(tagMark.length) : null, plain = _plain(text.trim());
    if (plain == null || plain == '') return null;
    return _list(s['animals'])
        .where(
          (a) => id != null
              ? a['id'] == id
              : _plain(a['chip'] as String?) == plain || _plain(a['tag'] as String?) == plain,
        )
        .firstOrNull;
  }

  static const tagMark = 'animal:';
}

/// The words of the herd.
abstract final class HerdWords {
  static String group(String g) => switch (g) {
    'high' => tr('বেশি দুধ', 'High milk'),
    'low' => tr('কম দুধ', 'Low milk'),
    'milk' => tr('দুধে', 'In milk'),
    'open' => tr('খালি', 'Open'),
    'dry' => tr('শুকনো', 'Dry'),
    'pregnant' => tr('গাভিন', 'Pregnant'),
    'heifer' => tr('বকনা', 'Heifers'),
    'calf' => tr('বাছুর', 'Calves'),
    _ => tr('মোটাতাজা', 'Fattening'),
  };

  static String groupIcon(String g) => switch (g) {
    'high' || 'low' || 'milk' => 'farm/milk-can',
    'heifer' => 'farm/heifer',
    'calf' => 'farm/calf',
    'fattening' => 'farm/bull',
    'pregnant' => 'farm/calf',
    _ => 'farm/cow',
  };

  static String service(String state) => switch (state) {
    'waiting' => tr('ফেরার অপেক্ষা', 'Waiting to see'),
    'pregnant' => tr('গাভিন', 'Pregnant'),
    'returned' => tr('ফিরেছে', 'Came back'),
    'calved' => tr('প্রসব হয়েছে', 'Calved'),
    'lost' => tr('গর্ভপাত', 'Lost the calf'),
    _ => tr('অজানা', 'Not known'),
  };

  static const signs = ['stands', 'mounts', 'mucus', 'restless', 'bellows', 'swollen', 'less_milk', 'less_feed'];

  static String sign(String s) => switch (s) {
    'stands' => tr('অন্যে উঠলে দাঁড়িয়ে থাকে', 'Stands to be mounted'),
    'mounts' => tr('অন্যের ওপর ওঠে', 'Mounts others'),
    'mucus' => tr('স্বচ্ছ লালা', 'Clear mucus'),
    'restless' => tr('অস্থির', 'Restless'),
    'bellows' => tr('ডাকাডাকি', 'Bellows'),
    'swollen' => tr('যোনিমুখ ফোলা', 'Swollen vulva'),
    'less_milk' => tr('দুধ কম', 'Less milk'),
    _ => tr('খাওয়া কম', 'Eats less'),
  };

  static String ease(String e) => switch (e) {
    'easy' => tr('নিজে নিজে', 'By herself'),
    'helped' => tr('সাহায্য লেগেছে', 'With help'),
    _ => tr('কঠিন, ডাক্তার লেগেছে', 'Hard, with a vet'),
  };

  static String kin(String k) => switch (k) {
    'father' => tr('এই ষাঁড় তার বাবা', 'This bull is her father'),
    'son' => tr('এই ষাঁড় তার নিজের বাছুর', 'This bull is her own son'),
    'brother' => tr('এই ষাঁড় তার ভাই', 'This bull is her brother'),
    _ => tr('এই ষাঁড় তার নানা', 'This bull is her mother\'s father'),
  };

  static const quarters = ['lf', 'rf', 'lr', 'rr'];

  static String quarter(String q) => switch (q) {
    'lf' => tr('সামনে বাঁ', 'Front left'),
    'rf' => tr('সামনে ডান', 'Front right'),
    'lr' => tr('পেছনে বাঁ', 'Rear left'),
    _ => tr('পেছনে ডান', 'Rear right'),
  };

  /// 0 to 4 are negative, trace, 1, 2 and 3 of the California test.
  static String cmt(int? n) => switch (n) {
    0 => tr('ভালো', 'Clean'),
    1 => tr('সামান্য', 'Trace'),
    2 => '+',
    3 => '++',
    4 => '+++',
    _ => tr('দুধ আসে না', 'No milk'),
  };

  /// What each mark looks like in the paddle (University of Missouri extension, G3653).
  static String cmtMeans(int n) => switch (n) {
    0 => tr('পাতলা থাকে, কিছু জমে না', 'Stays liquid, nothing forms'),
    1 => tr('সামান্য জমে, নাড়ালে মিলিয়ে যায়', 'A little forms and goes when moved'),
    2 => tr('দানা দানা স্পষ্ট, জেলি হয় না', 'Clear lumps, no gel'),
    3 => tr('স্পষ্ট জেলি হয়', 'A clear gel'),
    _ => tr('শক্ত জেলি, পাত্রে লেগে থাকে', 'A strong gel that sticks to the paddle'),
  };

  /// What to look for at each whole score (University of Wisconsin extension).
  static String score(int whole) => switch (whole) {
    1 => tr('লেজের গোড়ায় গভীর গর্ত, পাঁজরের হাড় ধারালো', 'Deep hollow at the tail head, sharp short ribs'),
    2 => tr('লেজের গোড়ায় গর্ত দেখা যায়, হাড় একটু গোল', 'A hollow at the tail head, ribs a little rounded'),
    3 => tr('লেজের গোড়ায় হালকা চর্বি, চাপ দিলে হাড় বোঝা যায়', 'Some fat at the tail head, ribs felt with pressure'),
    4 => tr('লেজের গোড়ায় চর্বির চাকা, হাড় হাতে লাগে না', 'Patches of fat at the tail head, ribs not felt'),
    _ => tr('লেজের গোড়া চর্বিতে ঢাকা, হাড় দেখা যায় না', 'Tail head buried in fat, no bones seen'),
  };

  static String scoreSays(int x100) => Say.fixed(x100, 2);

  static ({String icon, String title, String? under}) event(Json e) => switch (e['kind']) {
    'heat' => (
      icon: 'farm/cow',
      title: tr('গরম হয়েছে', 'In heat'),
      under: [
        if (e['time'] is String) Say.clock(e['time'] as String),
        for (final x in (e['signs'] as List? ?? const [])) sign('$x'),
      ].join(', '),
    ),
    'check' => (
      icon: 'ui/stethoscope',
      title: tr('গর্ভ পরীক্ষা', 'Pregnancy test'),
      under: switch (e['result']) {
        'pregnant' => tr('গাভিন', 'Pregnant'),
        'empty' => tr('গাভিন নয়', 'Not pregnant'),
        _ => tr('বোঝা যায়নি', 'Not clear'),
      },
    ),
    'lost' => (icon: 'ui/warning', title: tr('গর্ভপাত', 'Lost the calf'), under: e['note'] as String?),
    'calve' => (
      icon: 'farm/calf',
      title: tr('প্রসব', 'Calved'),
      under: [
        ease('${e['ease']}'),
        tr('${Say.number(e['alive'] as int? ?? 0)}টি বাচ্চা জীবিত', '${e['alive']} alive'),
      ].join(', '),
    ),
    'dry' => (icon: 'farm/milk-can', title: tr('দুধ শুকানো', 'Dried off'), under: null),
    'wean' => (icon: 'farm/calf', title: tr('দুধ ছাড়ানো', 'Weaned'), under: null),
    'weight' => (
      icon: 'farm/weigh',
      title: tr('ওজন ${Units.kg(e['g'] as int)}', 'Weight ${Units.kg(e['g'] as int)}'),
      under: e['guess'] == true ? tr('ফিতায়, আনুমানিক', 'By tape, a guess') : null,
    ),
    'score' => (
      icon: 'farm/cow',
      title: tr('শরীরের অবস্থা ${scoreSays(e['x100'] as int)}', 'Body condition ${scoreSays(e['x100'] as int)}'),
      under: null,
    ),
    'udder' => (
      icon: 'farm/drinker',
      title: tr('ওলান পরীক্ষা', 'Udder test'),
      under: [
        for (final q in quarters)
          if (e[q] != 0) '${quarter(q)} ${cmt(e[q] as int?)}',
      ].join(', '),
    ),
    _ => (icon: 'ui/info', title: StateWords.animal('${e['kind']}'), under: e['reason'] as String?),
  };

  /// What to have ready before a calving. General care; the vet of the farm may say otherwise.
  static List<String> prepare() => [
    tr('পরিষ্কার, শুকনো ও আলাদা জায়গা', 'A clean, dry place of her own'),
    tr('পুরু খড়ের বিছানা', 'Thick straw to lie on'),
    tr('পরিষ্কার কাপড়, গরম পানি ও সাবান', 'Clean cloths, warm water and soap'),
    tr('নাভিতে দেওয়ার জীবাণুনাশক, ডাক্তারের পরামর্শমতো', 'Disinfectant for the navel, as the vet advised'),
    tr('শালদুধ খাওয়ানোর পরিষ্কার বোতল বা বালতি', 'A clean bottle or bucket for the first milk'),
    tr('রাতের আলো বা টর্চ', 'A light for the night'),
    tr('ডাক্তারের ফোন নম্বর হাতের কাছে', 'The number of the vet at hand'),
  ];

  static List<String> drying() => [
    tr('ওলান পরীক্ষা করে নিন, প্রদাহ থাকলে আগে ডাক্তার দেখান', 'Test the udder; see the vet first if a quarter is ill'),
    tr('দানাদার খাদ্য কমান, খড় ও পানি চলবে', 'Less concentrate; hay and water go on'),
    tr('দোহানো দুই বেলা থেকে এক বেলা, তারপর বন্ধ', 'From two milkings to one, then stop'),
    tr('শেষ দোহানোর পর বাঁট পরিষ্কার রাখুন', 'Keep the teats clean after the last milking'),
    tr('ওলানে ওষুধ লাগবে কি না ডাক্তারকে জিজ্ঞেস করুন', 'Ask the vet whether the udder needs medicine'),
  ];
}
