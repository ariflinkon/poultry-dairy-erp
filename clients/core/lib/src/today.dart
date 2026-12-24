import 'calc.dart';

typedef Json = Map<String, dynamic>;

/// What there is to do now, worked out on the phone from the state of the farm alone. The server does the same
/// (app/Farm/Today.php); shared/today-vectors.json holds the examples that both must pass.
abstract final class Today {
  static const _lowDays = 3, _lookBack = 30;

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
    }

    final cows = _list(s['animals']).where((a) => a['state'] == 'milking').length;
    if (cows > 0) {
      for (final (session, time) in const [('am', '06:00'), ('pm', '16:00')]) {
        if (!_list(s['milk']).any((m) => m['on'] == today && m['session'] == session)) {
          add('milk:$session', today, time: set['time_$session'] as String? ?? time, n: cows);
        }
      }
    }

    for (final i in _list(s['items'])) {
      final left = Calc.daysLeft(stock: i['in_store'] as int, perDay: i['use_per_day'] as int? ?? 0);
      if (i['kind'] == 'feed' && left != null && left <= _lowDays) {
        add('feed_low:${i['id']}', today, about: i['id'] as String, n: left);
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
          more: {'title': t['title']},
        );
      }
    }

    // Older days first, then by the clock; what has no hour comes after what has one.
    String order(Json t) => '${t['due_on']} ${t['time'] ?? '99'} ${t['task']}';
    return list..sort((a, b) => order(a).compareTo(order(b)));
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
