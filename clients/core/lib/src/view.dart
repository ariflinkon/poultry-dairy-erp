import 'calc.dart';
import 'store.dart';
import 'today.dart';

/// The farm as this phone knows it: the last state of the server, and on top of it what was written here since.
/// So a number is on the screen at once, also in a shed without a network. The server's answer replaces it later.
abstract final class FarmView {
  static Json of(Json state, List<Entry> since, String today) {
    final s = _copy(state) as Json;
    s['today'] = today;
    if (s['day'] is Map && (s['day'] as Map)['on'] != today) {
      s['day'] = {for (final k in (s['day'] as Map).keys) k as String: k == 'on' ? today : 0};
    }
    for (final e in since) {
      // One that does not fit any more, for a shed that somebody else removed, is left to the server.
      _apply(s, e.type, e.data, e.workDate, today);
    }
    for (final b in _list(s, 'batches')) {
      _refresh(b, today);
      final unit = _find(s, 'units', b['unit_id']);
      b['crowded'] = unit != null && _crowded(s, unit, (b['figures'] as Json)['left'] as int);
    }
    s['today_tasks'] = Today.tasks(s);
    return s;
  }

  static Object? _copy(Object? v) => switch (v) {
    final Map m => <String, dynamic>{for (final e in m.entries) e.key as String: _copy(e.value)},
    final List l => [for (final x in l) _copy(x)],
    _ => v,
  };

  static List<Json> _list(Json s, String name) =>
      (s[name] ??= <dynamic>[]) is List ? (s[name] as List).cast<Json>() : [];

  static Json? _find(Json s, String list, Object? id) => _list(s, list).where((x) => x['id'] == id).firstOrNull;

  static void _put(Json s, String list, Json row, [Json fresh = const {}]) {
    final old = _find(s, list, row['id']);
    old == null ? _list(s, list).add({...fresh, ...row}) : old.addAll(row);
  }

  static Json _day(Json batch, String on) {
    final days = _list(batch, 'days');
    var at = days.where((d) => d['on'] == on).firstOrNull;
    if (at == null) {
      at = {'on': on, 'written': false};
      final after = days.indexWhere((d) => (d['on'] as String).compareTo(on) > 0);
      after < 0 ? days.add(at) : days.insert(after, at);
    }
    return at;
  }

  static void _more(Map? into, String key, int n) {
    if (into != null) into[key] = (into[key] as int? ?? 0) + n;
  }

  static void _cost(Json batch, String kind, int p) {
    final f = batch['figures'] as Json;
    if (p == 0 || f['costs_p'] == null) return; // money is not for this person
    if (f['costs_p'] is! Map) f['costs_p'] = <String, dynamic>{};
    _more(f['costs_p'] as Map, kind, p);
    _more(f, 'cost_p', p);
  }

  /// Money that went out of a purse, or came into it. A purse is only in the state of those who may see it.
  static void _purse(Json s, Json d, int p) {
    if (s['purses'] == null) return;
    if (s['purses'] is! Map) s['purses'] = <String, dynamic>{};
    final paid = d['paid_p'] as int? ?? p.abs();
    if (paid != 0) _more(s['purses'] as Map, d['account'] as String? ?? 'cash', p < 0 ? -paid : paid);
  }

  static void _apply(Json s, String type, Json d, String on, String today) {
    final money = ((s['me'] as Json)['can'] as List).contains('see.money');
    final day = on == today ? s['day'] as Map? : null;
    final batch = _find(s, 'batches', d['batch_id']);
    final f = batch?['figures'] as Json?;
    switch (type) {
      case 'farm.save':
        final farm = s['farm'] as Json, old = farm['settings'];
        farm.addAll(d);
        if (d['settings'] is Map) farm['settings'] = {...?(old is Map ? old : null), ...d['settings'] as Map};
      case 'unit.save':
        _put(s, 'units', {...d}, {'state': 'empty'});
      case 'unit.state':
        _find(s, 'units', d['id'])?.addAll({'state': d['state'], 'state_since': on});
      case 'item.save':
        _put(s, 'items', {...d}, {'in_store': 0, 'use_per_day': 0});
      case 'party.save':
        if (s['parties'] != null) _put(s, 'parties', {...d}, {'we_owe_p': 0, 'owes_us_p': 0});
      case 'batch.place':
        final before = d['so_far'] as Map? ?? const {};
        int gone(String k) => before[k] as int? ?? 0;
        final bought = d['bought'] as int, placed = bought + (d['free'] as int? ?? 0) - (d['dead_on_way'] as int? ?? 0);
        final b = <String, dynamic>{
          'id': d['id'], 'unit_id': d['unit_id'], 'name': d['name'], 'kind': d['kind'], 'breed': d['breed'],
          'state': 'running', 'isolated': false, 'placed_on': on, 'counted_from': before.isEmpty ? on : today,
          'standard_id': null, 'crowded': false, 'days': <dynamic>[],
          'figures': <String, dynamic>{
            'placed': placed,
            'left': placed - gone('dead') - gone('culled') - gone('sold'),
            'dead': gone('dead'),
            'culled': gone('culled'),
            'sold': gone('sold'),
            'moved': 0,
            'sold_g': gone('sold_g'),
            'feed_g': gone('feed_g'),
            'avg_g': d['chick_g'],
            'avg_on': d['chick_g'] == null ? null : on,
            'basis_on': d['chick_g'] == null && gone('sold_g') == 0 ? null : on,
            if (money) ...{'costs_p': <String, dynamic>{}, 'cost_p': 0, 'income_p': gone('income_p')},
          }, //
        };
        if (d['chick_g'] != null) _day(b, on)['weight_g'] = d['chick_g'];
        _cost(b, 'chick', bought * (d['price_p'] as int? ?? 0));
        _cost(b, 'before', gone('cost_p'));
        _list(s, 'batches').add(b);
        _find(s, 'units', d['unit_id'])?.addAll({'state': 'running', 'state_since': on});
        if (money) _more(day, 'cost_p', bought * (d['price_p'] as int? ?? 0));
        _purse(s, d, -bought * (d['price_p'] as int? ?? 0));
      case 'batch.daily' when batch != null:
        final at = _day(batch, on)..['written'] = true;
        for (final k in const ['dead', 'culled']) {
          final n = d[k] as int? ?? 0;
          if (n == 0) continue;
          _more(at, k, n);
          _more(f, k, n);
          _more(f, 'left', -n);
          _more(day, k, n);
        }
        for (final x in (d['feed'] as List? ?? const []).cast<Map>()) {
          final g = x['g'] as int, item = _find(s, 'items', x['item_id']);
          _more(at, 'feed_g', g);
          _more(f, 'feed_g', g);
          _more(day, 'feed_g', g);
          _more(item, 'in_store', -g);
          final worth = Calc.amount(qty: g, priceP: item?['price_p'] as int? ?? 0);
          _cost(batch, 'feed', worth);
          if (money) _more(day, 'cost_p', worth);
        }
        if (d['water_ml'] != null) _more(at, 'water_ml', d['water_ml'] as int);
        if (d['temp_c10'] != null) at['temp_c10'] = d['temp_c10'];
      case 'batch.weigh' when batch != null:
        final weights = (d['weights'] as List?)?.cast<int>();
        final avg = weights == null
            ? d['avg_g'] as int
            : Calc.ratio([weights.fold(0, (a, b) => a + b)], [weights.length]);
        _day(batch, on)['weight_g'] = avg;
        if ((f!['avg_on'] as String? ?? '').compareTo(on) <= 0) f.addAll({'avg_g': avg, 'avg_on': on});
        _basis(f, on);
      case 'eggs.collect' when batch != null:
        final n = [
          for (final g in const ['good', 'cracked', 'small', 'dirty']) d[g] as int? ?? 0,
        ].fold(0, (a, b) => a + b);
        _more(_day(batch, on), 'eggs', n);
        _more(day, 'eggs', n);
      case 'batch.sell' when batch != null:
        final amount = Calc.amount(qty: d['weight_g'] as int, priceP: d['price_p'] as int);
        _more(f, 'left', -(d['birds'] as int));
        _more(f, 'sold', d['birds'] as int);
        _more(f, 'sold_g', d['weight_g'] as int);
        _basis(f!, on);
        if (money) _more(f, 'income_p', amount);
        if (money) _more(day, 'income_p', amount);
        _purse(s, d, amount);
      case 'batch.close' when batch != null:
        _list(s, 'batches').remove(batch);
        final id = batch['unit_id'];
        if (!_list(s, 'batches').any((b) => b['unit_id'] == id)) {
          _find(s, 'units', id)?.addAll({'state': 'empty', 'state_since': on});
        }
      case 'expense.add':
        final p = d['amount_p'] as int;
        if (batch != null) _cost(batch, d['kind'] as String, p);
        if (d['shares'] case final List shares) {
          final parts = Calc.split(amountP: p, weights: [for (final x in shares) (x as Map)['weight'] as int]);
          for (final (i, x) in shares.indexed) {
            final b = _find(s, 'batches', (x as Map)['batch_id']);
            if (b != null && parts != null) _cost(b, d['kind'] as String, parts[i]);
          }
        }
        if (money) _more(day, 'cost_p', p);
        _purse(s, d, -p);
      case 'purse.move':
        final p = d['amount_p'] as int;
        for (final (name, n) in [(d['from'], -p), (d['to'], p)]) {
          if (name != 'owner') _purse(s, {'account': name}, n);
        }
      case 'stock.buy':
        final item = _find(s, 'items', d['item_id']), qty = d['qty'] as int;
        _more(item, 'in_store', qty);
        _purse(s, d, -(d['cost_p'] as int));
        if (money && qty > 0) item?['price_p'] = Calc.ratio([d['cost_p'] as int, 1000], [qty]);
      case 'animal.save':
        final old = _find(s, 'animals', d['id']);
        if (old == null && (d['price_p'] as int? ?? 0) > 0) {
          if (money) _more(day, 'cost_p', d['price_p'] as int);
          _purse(s, d, -(d['price_p'] as int));
        }
        _put(
          s,
          'animals',
          {...d}..removeWhere((k, _) => k.endsWith('_p') || k == 'account' || (k == 'state' && old != null)),
          {'state_since': on},
        );
      case 'milk.order':
        final order = (d['order'] as List).cast<String>();
        for (final a in _list(s, 'animals')) {
          final at = order.indexOf(a['id'] as String);
          if (at >= 0) a['milk_order'] = at;
        }
      case 'milk.record':
        final list = _list(s, 'milk');
        var at = list.where((m) => m['on'] == on && m['session'] == d['session']).firstOrNull;
        if (at == null) list.add(at = {'on': on, 'session': d['session'], 'cows': <String, dynamic>{}, 'total_ml': 0});
        // An empty list of PHP arrives as [] in old states.
        if (at['cows'] is! Map) at['cows'] = <String, dynamic>{};
        var sum = d['total_ml'] as int? ?? 0;
        _more(at, 'total_ml', sum);
        for (final c in (d['cows'] as List? ?? const []).cast<Map>()) {
          (at['cows'] as Map)[c['animal_id'] as String] = c['ml'];
          sum += c['ml'] as int;
        }
        _more(day, 'milk_ml', sum);
      case 'treatment.save':
        _put(
          s,
          'holds',
          {...d},
          {'batch_id': null, 'animal_id': null, 'meat_days': null, 'milk_days': null, 'egg_days': null},
        );
      case 'task.save':
        _put(s, 'tasks', {...d}, {'for_id': null, 'time': null, 'repeat_days': null});
      case 'task.end':
        _list(s, 'tasks').removeWhere((t) => t['id'] == d['id']);
      case 'task.mark':
        _list(s, 'marks')
          ..removeWhere((m) => m['task'] == d['task'] && m['due_on'] == d['due_on'])
          ..add({'until': null, ...d});
      case 'file.remove':
        _list(s, 'files').removeWhere((x) => x['id'] == d['id']);
    }
  }

  static bool _crowded(Json s, Json unit, int birds) => Calc.crowded(
    birds: birds,
    capacity: unit['capacity'] as int?,
    lengthCm: unit['length_cm'] as int?,
    widthCm: unit['width_cm'] as int?,
    sqftX100: switch ((s['farm'] as Json)['settings']) {
      final Map m => m['floor_sqft_x100'] as int?,
      _ => null,
    },
  );

  static void _basis(Json f, String on) {
    if ((f['basis_on'] as String? ?? '').compareTo(on) < 0) f['basis_on'] = on;
  }

  /// The figures that follow from the others, with the same functions as the server.
  static void _refresh(Json b, String today) {
    final f = b['figures'] as Json;
    final left = f['left'] as int, avg = f['avg_g'] as int? ?? 0;
    final live = left * avg, weight = (f['sold_g'] as int? ?? 0) + live, feed = f['feed_g'] as int? ?? 0;
    final age = Calc.ageDays(placedOn: b['placed_on'] as String, on: today), placed = f['placed'] as int;
    // The weight is known only from the last weighing or sale, so feed and days after it do not count yet.
    final basis = left > 0 ? f['basis_on'] as String? : null;
    f['basis_on'] = basis;
    int after(String key) => basis == null
        ? 0
        : (b['days'] as List)
              .cast<Json>()
              .where((d) => (d['on'] as String).compareTo(basis) > 0)
              .fold(0, (a, d) => a + (d[key] as int? ?? 0));
    final feedThen = feed - after('feed_g');
    final weightThen = (f['sold_g'] as int? ?? 0) + (left + after('dead') + after('culled')) * avg;
    final ageThen = basis == null ? age : Calc.ageDays(placedOn: b['placed_on'] as String, on: basis);
    final known = f['avg_g'] != null && ageThen > 0;
    f.addAll({
      'age_days': age,
      'live_g': live,
      'death_x10': Calc.ratio([f['dead'] as int, 1000], [placed < 1 ? 1 : placed]),
      'fcr_x100': known ? Calc.fcrX100(feedG: feedThen, weightG: weightThen) : null,
      'epef': known ? Calc.epef(placed: placed, weightG: weightThen, ageDays: ageThen, feedG: feedThen) : null,
      'missing_days': Today.missing(b, today).length,
    });
    if (f['cost_p'] case final int cost) {
      final rest = cost - (f['income_p'] as int? ?? 0);
      f.addAll({
        'profit_p': -rest,
        'cost_per_kg_p': Calc.costPerKg(costP: cost, weightG: weight),
        'no_loss_price_p': live > 0 ? Calc.costPerKg(costP: rest < 0 ? 0 : rest, weightG: live) : null,
      });
    }
    if (const {'running', 'selling', 'sold'}.contains(b['state'])) {
      b['state'] = left == 0 ? 'sold' : ((f['sold'] as int? ?? 0) > 0 ? 'selling' : 'running');
    }
  }
}
