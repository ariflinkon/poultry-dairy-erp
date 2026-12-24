import 'calc.dart';
import 'herd.dart';
import 'reports.dart';
import 'signals.dart';

typedef Json = Map<String, dynamic>;

/// What there is to do now, worked out on the phone from the state of the farm alone. The server does the same
/// (app/Farm/Today.php); shared/today-vectors.json holds the examples that both must pass.
abstract final class Today {
  static const _lowDays = 3, _lookBack = 30;

  /// Days a step of a plan stays in the list when nobody says that it is done, and days before the chicks to book them.
  static const _stepDays = 3, _bookDays = 7;

  /// Days before the calving to make things ready, and days in which a newborn is looked after.
  static const _readyDays = 14, _careDays = 3;

  /// Days before a vaccine to buy it, and before something in the cupboard spoils.
  static const _vaccineDays = 2, _expiryDays = 30, _loanDays = 3, _safetyDays = 7, _paperDays = 30;

  static List<Json> _list(Object? v) => (v as List? ?? const []).cast<Json>();

  static List<Json> tasks(Json s) {
    final me = s['me'] as Json, can = me['can'] as List, today = s['today'] as String;
    if (!can.contains('daily')) return [];
    final settings = (s['farm'] as Json)['settings'];
    final set = settings is Map ? settings : const {};
    final marks = _list(s['marks']), list = <Json>[];
    // A farm in the easy mode is asked to weigh only when it wants that.
    final weigh = (s['farm'] as Json)['mode'] != 'easy' || (set['extras'] as List? ?? const []).contains('weigh');

    void add(String task, String due, {String? time, String? about, int? n, Json more = const {}}) {
      for (final m in marks) {
        if (m['task'] == task &&
            ((m['state'] == 'done' && m['due_on'] == due) ||
                (m['state'] == 'later' && (m['until'] as String).compareTo(today) > 0))) {
          return;
        }
      }
      list.add({
        'task': task,
        'kind': task.split(':').first,
        'due_on': due,
        'time': time,
        'about': about,
        'n': n,
        ...more,
      });
    }

    for (final b in _list(s['batches'])) {
      if (!const {'running', 'selling'}.contains(b['state'])) continue;
      final id = b['id'] as String, gone = missing(b, today);
      if (gone.isNotEmpty) add('missing:$id', gone.first, about: id, n: gone.length);
      if (!_written(b).contains(today)) {
        add('daily:$id', today, time: set['time_daily'] as String? ?? '07:00', about: id);
      }
      final due = Calc.addDays(
        (b['figures'] as Json)['avg_on'] as String? ?? b['placed_on'] as String,
        set['weigh_days'] as int? ?? 7,
      );
      if (weigh && due.compareTo(today) <= 0) add('weigh:$id', due, about: id);
      final signal = Signals.flock(b, today, set['signal_percent'] as int? ?? 15);
      if (signal != null) {
        add('signal:$id', signal['on'] as String, about: id, more: {...signal}..remove('on'));
      }
      // Of the steps of a plan only the latest one counts.
      final plan = b['plan'] is Map ? b['plan'] as Map : const {}, placed = b['placed_on'] as String;
      final age = Calc.ageDays(placedOn: placed, on: today);
      final feed = [...(plan['feed'] as List? ?? const []).cast<Map>()];
      final steps = {
        'feed_step': [for (final f in feed) (day: f['day'] as int, min: null as int?)],
        'widen': [for (final day in (plan['widen'] as List? ?? const [])) (day: day as int, min: null as int?)],
        'light': [
          for (final s in (plan['light'] as List? ?? const []).cast<Map>())
            (day: s['day'] as int, min: s['min'] as int?),
        ],
      };
      for (final MapEntry(key: what, value: all) in steps.entries) {
        final now = all.where((s) => s.day <= age && s.day > age - _stepDays).toList();
        if (now.isEmpty) continue;
        final step = now.reduce((a, s) => s.day > a.day ? s : a);
        add(
          '$what:$id',
          Calc.addDays(placed, step.day),
          about: id,
          n: step.min,
          more: {
            if (what == 'feed_step') 'what': [feed.firstWhere((f) => f['day'] == step.day)['stage']],
          },
        );
      }
    }

    for (final v in _list(s['vaccinations'])) {
      final due = v['due_on'] as String;
      if (v['state'] == 'due' && due.compareTo(Calc.addDays(today, _vaccineDays)) <= 0) {
        add(
          'vaccine:${v['id']}',
          due,
          about: (v['batch_id'] ?? v['animal_id']) as String?,
          more: {'title': v['name'], 'until': v['until_on']},
        );
      }
    }
    for (final u in _list(s['units'])) {
      final until = u['rest_until'] as String?;
      if (u['state'] == 'resting' && until != null && until.compareTo(today) <= 0) {
        add('rest:${u['id']}', until, about: u['id'] as String);
      }
    }
    for (final p in _list(s['plans'])) {
      final on = p['place_on'] as String, book = Calc.addDays(on, -_bookDays);
      if (on.compareTo(today) <= 0) {
        add('place:${p['id']}', on, about: p['unit_id'] as String?, n: p['birds'] as int);
      } else if (book.compareTo(today) <= 0) {
        add('book:${p['id']}', book, about: p['unit_id'] as String?, n: p['birds'] as int, more: {'on': on});
      }
    }
    for (final h in _list(s['hatches'])) {
      if (h['hatched_on'] != null) continue;
      final out = Calc.addDays(h['set_on'] as String, h['days'] as int),
          check = Calc.addDays(h['set_on'] as String, h['check_day'] as int);
      if (out.compareTo(today) <= 0) {
        add('hatch:${h['id']}', out, n: h['eggs'] as int, more: {'title': h['name']});
      } else if (check.compareTo(today) <= 0 && h['checked_on'] == null) {
        add('candle:${h['id']}', check, n: h['eggs'] as int, more: {'title': h['name']});
      }
    }

    final cows = _list(s['animals']).where((a) => a['state'] == 'milking').length;
    if (cows > 0) {
      for (final (session, time) in const [('am', '06:00'), ('pm', '16:00')]) {
        if (!_list(s['milk']).any((m) => m['on'] == today && m['session'] == session)) {
          add('milk:$session', today, time: set['time_$session'] as String? ?? time, n: cows);
        }
      }
    }

    _herd(s, set, add);
    _books(s, add);

    for (final i in _list(s['items'])) {
      final left = Calc.daysLeft(stock: i['in_store'] as int, perDay: i['use_per_day'] as int? ?? 0);
      if (i['kind'] == 'feed' && left != null && left <= _lowDays) {
        add('feed_low:${i['id']}', today, about: i['id'] as String, n: left);
      } else if (i['low_qty'] != null && (i['in_store'] as int) < (i['low_qty'] as int)) {
        add('stock_low:${i['id']}', today, about: i['id'] as String, n: i['in_store'] as int);
      }
      final spoils = i['expires_on'] as String?;
      if (spoils != null && (i['in_store'] as int) > 0 && spoils.compareTo(Calc.addDays(today, _expiryDays)) <= 0) {
        add(
          'expires:${i['id']}',
          spoils,
          about: i['id'] as String,
          n: Calc.ageDays(placedOn: today, on: spoils),
        );
      }
    }

    for (final h in _list(s['holds'])) {
      final free = [
        for (final p in const ['meat', 'milk', 'egg'])
          if ((h['${p}_days'] as int? ?? 0) > 0 &&
              Calc.withdrawal(lastDose: h['last_dose_on'] as String, days: h['${p}_days'] as int?).freeFrom == today)
            p,
      ];
      if (free.isNotEmpty) {
        add('hold_ends:${h['id']}', today, about: (h['batch_id'] ?? h['animal_id']) as String?, more: {'what': free});
      }
    }

    for (final t in _list(s['tasks'])) {
      if (t['for_id'] != null && t['for_id'] != me['id'] && !can.contains('accept')) continue;
      // Of a repeated task only the latest day counts: ten missed days are not ten tasks.
      var due = t['due_on'] as String;
      final every = t['repeat_days'] as int?;
      if (every != null && due.compareTo(today) < 0) {
        due = Calc.addDays(due, Calc.ageDays(placedOn: due, on: today) ~/ every * every);
      }
      if (due.compareTo(today) <= 0) {
        add(
          'own:${t['id']}',
          due,
          time: t['time'] as String?,
          about: (t['unit_id'] ?? t['batch_id'] ?? t['animal_id']) as String?,
          more: {'title': t['title'], 'group': ?t['group']},
        );
      }
    }

    // Older days first, then by the clock; what has no hour comes after what has one.
    String order(Json t) => '${t['due_on']} ${t['time'] ?? '99'} ${t['task']}';
    return list..sort((a, b) => order(a).compareTo(order(b)));
  }

  /// The small books: the end of an isolation, orders, silage, grass, the safety list of the week and the next due of a loan.
  static void _books(
    Json s,
    void Function(String task, String due, {String? time, String? about, int? n, Json more}) add,
  ) {
    final today = s['today'] as String, books = s['books'] is Map ? s['books'] as Map : const {};
    for (final (kind, task) in const [
      ('isolate', 'isolated'), ('order', 'arrives'), ('silage', 'silage'), ('plot', 'cut'), //
      ('visit', 'visit'), ('lift', 'lift'),
    ]) {
      for (final r in _list(books[kind])) {
        final until = r['until'] as String?;
        if (r['open'] == true && until != null && until.compareTo(today) <= 0 && r['opened_on'] == null) {
          add(
            '$task:${r['id']}',
            until,
            about: (r['batch_id'] ?? r['animal_id'] ?? r['unit_id'] ?? r['party_id'] ?? r['grant_id']) as String?,
            more: {if (r['name'] != null) 'title': r['name']},
          );
        }
      }
    }
    for (final r in _list(books['loan'])) {
      if (r['open'] != true) continue;
      var paid = (r['paid_p'] as int) + (r['interest_p'] as int);
      final dues = _list(r['dues']).toList()..sort((a, b) => (a['on'] as String).compareTo(b['on'] as String));
      for (final due in dues) {
        final p = due['p'] as int, on = due['on'] as String;
        paid -= p;
        if (paid >= 0) continue;
        if (on.compareTo(Calc.addDays(today, _loanDays)) <= 0) {
          add('loan:${r['id']}', on, about: r['party_id'] as String?, n: -paid < p ? -paid : p);
        }
        break;
      }
    }
    for (final r in _list(s['sensors'])) {
      if (r['wrong'] case final String wrong) {
        final last = r['last'] is Map ? r['last'] as Map : const {};
        final n = switch (wrong) {
          'hot' || 'cold' => last['temp_c10'] as int?,
          'ammonia' => last['ammonia_x10'] as int?,
          _ => null,
        };
        add(
          'sensor:${r['id']}',
          today,
          about: r['unit_id'] as String?,
          n: n,
          more: {
            'title': r['name'],
            'what': [wrong],
          },
        );
      }
    }
    // The forecast against the farmer's own marks, for today and tomorrow. Without a mark nothing is said.
    final around = s['around'], weather = around is Map ? around['weather'] : null;
    final settings = (s['farm'] as Json)['settings'], set = settings is Map ? settings : const {};
    for (final d in _list(weather is Map ? weather['days'] : null)) {
      final on = d['on'] as String;
      if (on.compareTo(today) < 0 || on.compareTo(Calc.addDays(today, 1)) > 0) continue;
      for (final (what, c10, sign) in [('hot', d['high_c10'] as int, 1), ('cold', d['low_c10'] as int, -1)]) {
        final mark = set['${what}_c10'] as int?;
        if (mark != null && (c10 - mark) * sign >= 0) add('$what:$on', today, n: c10, more: {'on': on});
      }
    }
    for (final r in _list(books['paper'])) {
      final until = r['until'] as String?;
      if (r['open'] != true || until == null) continue;
      final from = Calc.addDays(until, -_paperDays);
      if (from.compareTo(today) <= 0) {
        add(
          'paper:${r['id']}',
          from,
          n: Calc.ageDays(placedOn: today, on: until),
          more: {'title': r['name']},
        );
      }
    }
    for (final r in ((s['me'] as Json)['can'] as List).contains('accept') ? _list(books['ill']) : const <Json>[]) {
      if (r['open'] == true) add('ill:${r['id']}', r['on'] as String, more: {'title': r['who']});
    }
    // The day of the week or month on which the farmer wants the report: its span ends the day before.
    if (set['report'] case {'every': final String every, 'day': final int day}
        when ((s['me'] as Json)['can'] as List).contains('accept')) {
      final (due, from, to) = Reports.due(every, day, today);
      add('report:$every', due, more: {'from': from, 'to': to});
    }
    // The list of the week is asked for once somebody began with it.
    final days = [for (final r in _list(books['safety'])) r['on'] as String]..sort();
    if (days.isNotEmpty) {
      final due = Calc.addDays(days.last, _safetyDays);
      if (due.compareTo(today) <= 0) add('safety:week', due);
    }
  }

  /// What the animals need: heat, a look after the service, drying off, calving, calves, and a cow whose milk drops.
  static void _herd(
    Json s,
    Map set,
    void Function(String task, String due, {String? time, String? about, int? n, Json more}) add,
  ) {
    final today = s['today'] as String;
    bool past(String on) => on.compareTo(today) <= 0;
    final running = <String, Json>{}, last = <String, String>{};
    for (final v in _list(s['services'])) {
      final cow = v['animal_id'] as String, on = v['served_on'] as String;
      if ((last[cow] ?? '').compareTo(on) < 0) last[cow] = on;
      if (v['ended_on'] == null && const {'waiting', 'pregnant', 'unknown'}.contains(v['state'])) running[cow] = v;
    }
    for (final a in _list(s['animals'])) {
      final rules = Herd.rules(set, a['species'] as String? ?? 'cow'), id = a['id'] as String;
      if (a['state'] == 'calf') {
        final care = a['care'] is Map ? a['care'] as Map : const {}, born = a['born_on'] as String?;
        final what = [if (care['colostrum_min'] == null) 'colostrum', if (care['navel_on'] == null) 'navel'];
        if (born == null) continue;
        final age = Calc.ageDays(placedOn: born, on: today), wean = set['wean_days'] as int?;
        if (age <= _careDays && what.isNotEmpty) add('calf:$id', born, about: id, more: {'what': what});
        if (wean != null && age >= wean) add('wean:$id', Calc.addDays(born, wean), about: id, n: age);
        continue;
      }
      if (a['sex'] != 'f') continue;
      final v = running[id], calved = a['calved_on'] as String?;
      if (v == null) {
        var seen = last[id] ?? '';
        for (final e in _list(a['events'])) {
          if (e['kind'] == 'heat' && (e['on'] as String).compareTo(seen) > 0) seen = e['on'] as String;
        }
        final rested = calved == null || Calc.ageDays(placedOn: calved, on: today) >= rules.wait;
        if (seen != '' && seen.compareTo(calved ?? '') >= 0 && rested && rules.cycle != null) {
          final next = Calc.nextHeat(last: seen, cycleDays: rules.cycle!, from: Calc.addDays(today, -1));
          if (next.compareTo(Calc.addDays(today, 1)) <= 0) {
            add('heat:$id', next.compareTo(today) < 0 ? next : today, about: id, more: {'on': next});
          }
        }
      } else {
        final served = v['served_on'] as String;
        if (v['state'] != 'pregnant') {
          final back = rules.cycle == null ? null : Calc.addDays(served, rules.cycle!);
          final check = rules.check == null ? null : Calc.addDays(served, rules.check!);
          if (check != null && past(check)) {
            if (v['state'] == 'waiting') {
              add(
                'pregnancy:${v['id']}',
                check,
                about: id,
                n: Calc.ageDays(placedOn: served, on: today),
              );
            }
          } else if (back != null && past(back) && Calc.ageDays(placedOn: back, on: today) <= _stepDays) {
            add('return:${v['id']}', back, about: id);
          }
        } else if (rules.gestation != null) {
          final calving = Calc.addDays(served, rules.gestation!), left = Calc.ageDays(placedOn: today, on: calving);
          if (a['state'] == 'milking' && rules.dry != null) {
            final dry = Calc.addDays(calving, -rules.dry!);
            if (past(dry)) add('dry:$id', dry, about: id, n: left);
          }
          final ready = Calc.addDays(calving, -_readyDays);
          if (past(ready)) add('calve:${v['id']}', ready, about: id, n: left, more: {'on': calving});
        }
      }
      if (a['state'] == 'milking') {
        final percent = milkDrop(_list(s['milk']), id, today, set['signal_percent'] as int? ?? 15);
        if (percent != null) add('milk_drop:$id', today, about: id, n: percent);
      }
    }
    for (final c in _list(s['calvings'])) {
      if (c['placenta'] == 'waiting') {
        add(
          'placenta:${c['id']}',
          c['calved_on'] as String,
          time: c['time'] as String?,
          about: c['animal_id'] as String,
        );
      }
    }
  }

  /// By how many percent the milk of yesterday is below the cow's own seven days before it, or null.
  /// A day on which a milking was not written says nothing and is left out.
  static int? milkDrop(List<Json> milk, String cow, String today, int limit) {
    final days = <String, int>{}, times = <String, int>{};
    for (final m in milk) {
      final on = m['on'] as String, ml = m['cows'] is Map ? (m['cows'] as Map)[cow] as int? : null;
      if (ml == null || on.compareTo(today) >= 0) continue;
      days[on] = (days[on] ?? 0) + ml;
      times[on] = (times[on] ?? 0) + 1;
    }
    final yesterday = Calc.addDays(today, -1), most = times.values.fold(0, (a, b) => a > b ? a : b);
    if (days[yesterday] == null || times[yesterday]! < most) return null;
    final trend = Calc.trend(
      today: days[yesterday]!,
      last7: [
        for (var i = 7; i > 0; i--)
          if (Calc.addDays(yesterday, -i) case final on) (times[on] ?? 0) == most ? days[on] : null,
      ],
      limitPercent: limit,
    );
    return trend.signal == 'low' ? Calc.ratio([-trend.changeX10!], [10]) : null;
  }

  /// Days before today without a daily entry. They stay empty until somebody writes them; no number is guessed.
  static List<String> missing(Json batch, String today) {
    final written = _written(batch), back = Calc.addDays(today, -_lookBack);
    final from = (batch['counted_from'] ?? batch['placed_on']) as String;
    return [
      for (var d = from.compareTo(back) > 0 ? from : back; d.compareTo(today) < 0; d = Calc.addDays(d, 1))
        if (!written.contains(d)) d,
    ];
  }

  static Set<String> _written(Json batch) => {
    for (final d in _list(batch['days']))
      if (d['written'] == true) d['on'] as String,
  };
}
