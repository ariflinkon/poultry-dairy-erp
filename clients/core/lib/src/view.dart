import 'package:uuid/uuid.dart';

import 'calc.dart';
import 'dealers.dart';
import 'herd.dart';
import 'holds.dart';
import 'store.dart';
import 'today.dart';

part 'view_books.dart';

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

  static void _cost(Json batch, String kind, int p, String on) {
    final f = batch['figures'] as Json;
    if (p == 0 || f['costs_p'] == null) return; // money is not for this person
    if (f['costs_p'] is! Map) f['costs_p'] = <String, dynamic>{};
    _more(f['costs_p'] as Map, kind, p);
    _more(f, 'cost_p', p);
    if (kind == 'before') return; // a total, and of no single day
    _more(_day(batch, on), kind == 'feed' ? 'feed_p' : 'other_p', p);
    final lay = f['lay_from'] as String?, plan = batch['plan'];
    if (lay != null && on.compareTo(lay) < 0 && (plan is! Map || plan['rear_p'] == null)) _more(f, 'rear_p', p);
  }

  /// Money that went out of a purse, or came into it. A purse is only in the state of those who may see it.
  static void _purse(Json s, Json d, int p) {
    if (s['purses'] == null || d['account'] == 'opening') return;
    if (s['purses'] is! Map) s['purses'] = <String, dynamic>{};
    final paid = d['paid_p'] as int? ?? p.abs();
    if (paid != 0) _more(s['purses'] as Map, d['account'] as String? ?? 'cash', p < 0 ? -paid : paid);
  }

  /// The part that was not paid stands with the person's name.
  static void _owe(Json s, Json d, int p, {required bool us}) {
    final party = _find(s, 'parties', d['party_id']), rest = p - (d['paid_p'] as int? ?? p);
    if (rest != 0 && party != null && party.containsKey('we_owe_p')) _more(party, us ? 'owes_us_p' : 'we_owe_p', rest);
  }

  static const _grades = ['good', 'cracked', 'small', 'dirty'];

  static Map _store(Json f) => (f['egg_store'] is Map ? f['egg_store'] : f['egg_store'] = <String, dynamic>{}) as Map;

  /// With the first eggs the flock begins to lay: the hens there were then, and what they had cost until then.
  static void _laysFrom(Json batch, String on) {
    final f = batch['figures'] as Json, old = f['lay_from'] as String?, plan = batch['plan'];
    if (old != null && old.compareTo(on) <= 0) return;
    int since(List<String> keys) => _list(batch, 'days')
        .where((d) => (d['on'] as String).compareTo(on) >= 0)
        .fold(0, (a, d) => a + keys.fold(0, (a, k) => a + (d[k] as int? ?? 0)));
    final hens = (f['left'] as int) + since(const ['dead', 'culled', 'sold', 'moved']) - since(const ['came']);
    f.addAll({'lay_from': on, 'lay_hens': on == batch['placed_on'] || hens == 0 ? f['placed'] : hens});
    if (f['cost_p'] is int) {
      f['rear_p'] = plan is Map && plan['rear_p'] != null
          ? plan['rear_p']
          : (f['cost_p'] as int) - since(const ['feed_p', 'other_p']);
    }
  }

  static void _apply(Json s, String type, Json d, String on, String today) {
    final money = ((s['me'] as Json)['can'] as List).contains('see.money');
    final day = on == today ? s['day'] as Map? : null;
    final batch = _find(s, 'batches', d['batch_id']);
    final f = batch?['figures'] as Json?;
    if (_applyBooks(s, type, d, on, today)) return;
    switch (type) {
      case 'farm.save':
        final farm = s['farm'] as Json, old = farm['settings'];
        farm.addAll(d);
        if (d['settings'] is Map) farm['settings'] = {...?(old is Map ? old : null), ...d['settings'] as Map};
      case 'unit.save':
        _put(s, 'units', {...d}, {'state': 'empty'});
      case 'unit.state':
        _find(s, 'units', d['id'])?.addAll({
          'state': d['state'],
          'state_since': on,
          'rest_until': d['state'] == 'resting' && d['rest_days'] != null
              ? Calc.addDays(on, d['rest_days'] as int)
              : null,
        });
      case 'item.save':
        _put(
          s,
          'items',
          {...d},
          {'in_store': 0, 'value_p': 0, 'use_per_day': 0, 'cold': false, 'low_qty': null, 'expires_on': null},
        );
      case 'party.save':
        if (s['parties'] != null) _put(s, 'parties', {...d}, {'we_owe_p': 0, 'owes_us_p': 0, 'age': null});
      case 'batch.place':
        final before = d['so_far'] as Map? ?? const {};
        int gone(String k) => before[k] as int? ?? 0;
        final bought = d['bought'] as int, placed = bought + (d['free'] as int? ?? 0) - (d['dead_on_way'] as int? ?? 0);
        final b = <String, dynamic>{
          'id': d['id'], 'unit_id': d['unit_id'], 'name': d['name'], 'kind': d['kind'], 'breed': d['breed'],
          'state': 'running', 'isolated': false, 'placed_on': on, 'counted_from': before.isEmpty ? on : today,
          'standard_id': null, 'crowded': false, 'days': <dynamic>[], 'hatchery_id': d['party_id'],
          'plan': <String, dynamic>{}, 'lay_weeks': <dynamic>[],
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
            'eggs': 0,
            'egg_store': <String, dynamic>{},
            'lay_from': null,
            'lay_hens': null,
            if (money) ...{
              'costs_p': <String, dynamic>{}, 'cost_p': 0, 'income_p': gone('income_p'), 'rear_p': null, //
            },
          }, //
        };
        if (d['chick_g'] != null) _day(b, on)['weight_g'] = d['chick_g'];
        _cost(b, 'chick', bought * (d['price_p'] as int? ?? 0), on);
        _cost(b, 'before', gone('cost_p'), on);
        _list(s, 'batches').add(b);
        _vaccines(s, b, on);
        _find(s, 'units', d['unit_id'])?.addAll({'state': 'running', 'state_since': on, 'rest_until': null});
        if (money) _more(day, 'cost_p', bought * (d['price_p'] as int? ?? 0));
        _purse(s, d, -bought * (d['price_p'] as int? ?? 0));
        _owe(s, d, bought * (d['price_p'] as int? ?? 0), us: false);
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
          final worth = _out(item, g);
          _cost(batch, 'feed', worth, on);
          if (money) _more(day, 'cost_p', worth);
        }
        if (d['water_ml'] != null) _more(at, 'water_ml', d['water_ml'] as int);
        if (d['temp_c10'] != null) at['temp_c10'] = d['temp_c10'];
      case 'batch.signs' when batch != null:
        _day(batch, on)['signs'] = {...d['signs'] as Map}..removeWhere((_, n) => n == 0);
      case 'batch.brood' when batch != null:
        _day(batch, on).addAll({'brood': d['sign'], if (d['temp_c10'] != null) 'temp_c10': d['temp_c10']});
      case 'batch.set' when batch != null:
        final plan = batch['plan'] = <String, dynamic>{...?(batch['plan'] is Map ? batch['plan'] as Map : null)};
        plan.addAll(d['plan'] as Json);
        if (f!['cost_p'] is int && plan['rear_p'] != null) f['rear_p'] = plan['rear_p'];
      case 'plan.save':
        if (s['plans'] != null) _put(s, 'plans', {...d}, {'unit_id': null, 'title': null, if (money) 'cost_p': null});
      case 'plan.end':
        if (s['plans'] != null) _list(s, 'plans').removeWhere((p) => p['id'] == d['id']);
      case 'hatch.save':
        if (s['hatches'] == null) break;
        final fresh = _find(s, 'hatches', d['id']) == null;
        _put(
          s,
          'hatches',
          {...d},
          {
            'name': null, 'batch_id': null, 'set_on': on, 'clear': null, 'dead': null, 'hatched': null, 'weak': null, //
            'checked_on': null, 'hatched_on': null,
          },
        );
        if (fresh && f != null) _more(_store(f), 'good', -(d['eggs'] as int));
      case 'hatch.check':
        _find(s, 'hatches', d['id'])?.addAll({'clear': d['clear'], 'dead': d['dead'], 'checked_on': on});
      case 'hatch.out':
        _find(s, 'hatches', d['id'])?.addAll({'hatched': d['hatched'], 'weak': d['weak'], 'hatched_on': on});
      case 'batch.weigh' when batch != null:
        final weights = (d['weights'] as List?)?.cast<int>();
        final avg = weights == null
            ? d['avg_g'] as int
            : Calc.ratio([weights.fold(0, (a, b) => a + b)], [weights.length]);
        _day(batch, on)['weight_g'] = avg;
        if ((f!['avg_on'] as String? ?? '').compareTo(on) <= 0) f.addAll({'avg_g': avg, 'avg_on': on});
        _basis(f, on);
      case 'eggs.collect' when batch != null:
        for (final g in _grades) {
          final n = d[g] as int? ?? 0, at = _day(batch, on);
          if (n == 0) continue;
          _more(at, 'eggs', n);
          _more((at['grades'] ??= <String, dynamic>{}) as Map, g, n);
          _more(f, 'eggs', n);
          _more(_store(f!), g, n);
          _more(day, 'eggs', n);
          _laysFrom(batch, on);
        }
      case 'eggs.out' when batch != null:
        _more(_store(f!), d['grade'] as String, -(d['pieces'] as int));
        if (d['way'] != 'sold') break;
        final amount = Calc.amount(qty: d['pieces'] as int, priceP: d['price_p'] as int);
        if (money && amount != 0) {
          _more(f, 'income_p', amount);
          _more(day, 'income_p', amount);
          _more(_day(batch, on), 'eggs_p', amount);
        }
        _purse(s, d, amount);
        _owe(s, d, amount, us: true);
      case 'batch.sell' when batch != null:
        final amount = Calc.amount(qty: d['weight_g'] as int, priceP: d['price_p'] as int);
        _more(f, 'left', -(d['birds'] as int));
        _more(f, 'sold', d['birds'] as int);
        _more(f, 'sold_g', d['weight_g'] as int);
        _more(_day(batch, on), 'sold', d['birds'] as int);
        _basis(f!, on);
        if (money) _more(f, 'income_p', amount);
        if (money) _more(day, 'income_p', amount);
        _purse(s, d, amount);
        _owe(s, d, amount, us: true);
      case 'batch.move' when batch != null:
        // The cost that goes along is worked out by the server.
        final to = _find(s, 'batches', d['to_id']), n = d['birds'] as int;
        _more(f, 'left', -n);
        _more(f, 'moved', n);
        _more(_day(batch, on), 'moved', n);
        if (to != null) {
          _more(to['figures'] as Json, 'left', n);
          _more(to['figures'] as Json, 'placed', n);
          _more(_day(to, on), 'came', n);
        }
      case 'batch.close' when batch != null:
        _list(s, 'batches').remove(batch);
        if (s['past'] != null) {
          _refresh(batch, on);
          final signs = <String, dynamic>{};
          for (final x in _list(batch, 'days')) {
            for (final e in (x['signs'] as Map? ?? const {}).entries) {
              _more(signs, e.key as String, e.value as int);
            }
          }
          _list(s, 'past').insert(0, {
            for (final k in const ['id', 'unit_id', 'name', 'kind', 'breed', 'placed_on', 'hatchery_id']) k: batch[k],
            'closed_on': on,
            'figures': {
              ...f!,
              'weights': [
                for (final x in _list(batch, 'days'))
                  if (x['weight_g'] != null)
                    [Calc.ageDays(placedOn: batch['placed_on'] as String, on: x['on'] as String), x['weight_g']],
              ],
              'feeds': <String, dynamic>{}, 'signs': signs, 'note': d['note'], //
            },
          });
        }
        final id = batch['unit_id'];
        if (!_list(s, 'batches').any((b) => b['unit_id'] == id)) {
          _find(s, 'units', id)?.addAll({'state': 'empty', 'state_since': on});
        }
      case 'expense.add':
        final p = d['amount_p'] as int;
        if (batch != null) _cost(batch, d['kind'] as String, p, on);
        if (money) _month(_find(s, 'animals', d['animal_id']), 'other_p', p, on, today);
        if (d['shares'] case final List shares) {
          final parts = Calc.split(amountP: p, weights: [for (final x in shares) (x as Map)['weight'] as int]);
          for (final (i, x) in shares.indexed) {
            final b = _find(s, 'batches', (x as Map)['batch_id']);
            if (b != null && parts != null) _cost(b, d['kind'] as String, parts[i], on);
          }
        }
        if (money) _more(day, 'cost_p', p);
        _purse(s, d, -p);
        _owe(s, d, p, us: false);
      case 'purse.move':
        final p = d['amount_p'] as int;
        for (final (name, n) in [(d['from'], -p), (d['to'], p)]) {
          if (name != 'owner') _purse(s, {'account': name}, n);
        }
      case 'stock.buy':
        final item = _find(s, 'items', d['item_id']), qty = d['qty'] as int;
        // Of what is in store the first day on which some of it spoils.
        final spoils = d['expires_on'] as String?, old = item?['expires_on'] as String?;
        if (spoils != null && (old == null || spoils.compareTo(old) < 0)) item?['expires_on'] = spoils;
        _in(item, qty, d['cost_p'] as int);
        _purse(s, d, -(d['cost_p'] as int));
        _owe(s, d, d['cost_p'] as int, us: false);
        if (money && qty > 0) item?['price_p'] = Calc.ratio([d['cost_p'] as int, 1000], [qty]);
      case 'animal.save':
        final old = _find(s, 'animals', d['id']);
        if (old == null && (d['price_p'] as int? ?? 0) > 0) {
          if (money) _more(day, 'cost_p', d['price_p'] as int);
          _purse(s, d, -(d['price_p'] as int));
        }
        final known = _list(s, 'calvings').any((c) => c['animal_id'] == d['id']);
        _put(
          s,
          'animals',
          {...d}..removeWhere(
            (k, _) =>
                k.endsWith('_p') ||
                k == 'account' ||
                k == 'party_id' ||
                (k == 'state' && old != null) ||
                (known && (k == 'calved_on' || k == 'lactation')),
          ),
          _animal(on, money),
        );
        if (old == null) _owe(s, d, d['price_p'] as int? ?? 0, us: false);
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
        var sum = d['total_ml'] as int? ?? 0, held = 0;
        _more(at, 'total_ml', sum);
        for (final c in (d['cows'] as List? ?? const []).cast<Map>()) {
          (at['cows'] as Map)[c['animal_id'] as String] = c['ml'];
          sum += c['ml'] as int;
          _month(_find(s, 'animals', c['animal_id']), 'ml', c['ml'] as int, on, today);
          if (Holds.on(_list(s, 'holds'), product: 'milk', date: on, animalId: c['animal_id'] as String).isNotEmpty) {
            held += c['ml'] as int;
          }
        }
        _more(day, 'milk_ml', sum);
        _milkDay(s, on, {'milked': sum, 'held': held});
        if (s['tank_ml'] is int) _more(s, 'tank_ml', sum - held);
      case 'milk.use' || 'milk.sell':
        final ml = d['ml'] as int;
        _milkDay(s, on, {type == 'milk.sell' ? 'sold' : d['way'] as String: ml});
        if (s['tank_ml'] is int) _more(s, 'tank_ml', -ml);
        if (type == 'milk.sell') {
          final amount = Calc.amount(qty: ml, priceP: d['price_p'] as int);
          if (money) _more(day, 'income_p', amount);
          _purse(s, d, amount);
          _owe(s, d, amount, us: true);
        }
      case 'milk.test':
        if (s['milk_tests'] != null) {
          _list(s, 'milk_tests').insert(0, {
            for (final k in const ['party_id', 'ml', 'fat_x100', 'snf_x100', 'density_x10', 'temp_c10']) k: d[k],
            'work_date': on, 'source': d['source'], //
          });
        }
      case 'herd.feed':
        final ids = (d['animals'] as List).cast<String>(), one = List.filled(ids.length, 1);
        var sum = 0;
        for (final x in (d['feed'] as List).cast<Map>()) {
          final g = x['g'] as int, item = _find(s, 'items', x['item_id']);
          _more(day, 'feed_g', g);
          sum += _out(item, g);
        }
        if (!money) break;
        _more(day, 'cost_p', sum);
        for (final (i, p) in Calc.split(amountP: sum, weights: one)!.indexed) {
          _month(_find(s, 'animals', ids[i]), 'feed_p', p, on, today);
        }
      case 'animal.group' || 'animal.target':
        for (final id in d['animals'] as List) {
          _find(s, 'animals', id)?.addAll(
            type == 'animal.group'
                ? {'group': d['group']}
                : {
                    'lot': d['lot'], 'target_g': d['target_g'], 'target_on': d['target_on'],
                    'group': d['lot'] == null ? null : 'fattening', //
                  },
          );
        }
      case _ when type.startsWith('cow.') || type.startsWith('calf.') || type.startsWith('animal.'):
        _cattle(s, type, d, on, day, money);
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

  static Json _animal(String since, bool money) => {
    'state_since': since, 'care': <String, dynamic>{}, 'events': <dynamic>[], 'laps': <dynamic>[], 'lactation': 0,
    'calved_on': null, 'prev_calved_on': null, 'group': null, 'lot': null, 'target_g': null, 'target_on': null,
    'mother_id': null, 'father': null, 'name': null, 'tag': null, 'chip': null, 'breed': null, 'born_on': null,
    'milk_order': null, 'unit_id': null,
    'month': <String, dynamic>{
      'ml': 0,
      'days': 0,
      if (money) ...{'feed_p': 0, 'other_p': 0},
    }, //
    if (money) 'gain_p': null,
  };

  /// The figures of an animal count the last thirty days.
  static void _month(Json? animal, String key, int p, String on, String today) {
    if (Calc.ageDays(placedOn: on, on: today) < 30) _more(animal?['month'] as Map?, key, p);
  }

  static void _milkDay(Json s, String on, Map<String, int> more) {
    // Not for this person, or too long ago to be shown.
    if (s['milk_days'] == null || Calc.ageDays(placedOn: on, on: s['today'] as String) >= 30) return;
    final list = _list(s, 'milk_days');
    var at = list.where((d) => d['on'] == on).firstOrNull;
    if (at == null) {
      at = {'on': on, 'milked': 0, 'sold': 0, 'calf': 0, 'home': 0, 'wasted': 0, 'held': 0};
      final after = list.indexWhere((d) => (d['on'] as String).compareTo(on) > 0);
      after < 0 ? list.add(at) : list.insert(after, at);
    }
    for (final e in more.entries) {
      _more(at, e.key, e.value);
    }
  }

  /// What happens to one animal, with the same changes of state as on the server (app/Ops/CattleOps.php).
  static void _cattle(Json s, String type, Json d, String on, Map? day, bool money) {
    final service = _find(s, 'services', d['service_id']), calving = _find(s, 'calvings', d['calving_id']);
    final a = _find(s, 'animals', d['animal_id'] ?? service?['animal_id'] ?? calving?['animal_id']);
    if (a == null) return;
    final id = a['id'] as String, now = Herd.running(s, id);
    void event(Json to, String kind, [Json more = const {}]) {
      final list = _list(to, 'events');
      final after = list.indexWhere((e) => (e['on'] as String).compareTo(on) > 0);
      final row = {'on': on, 'kind': kind, ...more};
      after < 0 ? list.add(row) : list.insert(after, row);
    }

    switch (type) {
      case 'cow.heat':
        if (now != null && now['state'] != 'pregnant' && on.compareTo(now['served_on'] as String) > 0) {
          now.addAll({'state': 'returned', 'ended_on': on});
        }
        event(a, 'heat', {'time': d['time'], 'signs': d['signs'] ?? const <dynamic>[]});
      case 'cow.serve':
        now?.addAll({'state': 'returned', 'ended_on': on});
        final list = _list(s, 'services'), after = list.indexWhere((v) => (v['served_on'] as String).compareTo(on) > 0);
        final row = {
          for (final k in const ['id', 'animal_id', 'time', 'way', 'sire', 'sire_id', 'breed', 'technician_id'])
            k: d[k],
          'served_on': on, 'state': 'waiting', 'checked_on': null, 'ended_on': null, //
        };
        after < 0 ? list.add(row) : list.insert(after, row);
        if (d['item_id'] != null) _more(_find(s, 'items', d['item_id']), 'in_store', -1);
        final straw = Calc.amount(qty: 1, priceP: _find(s, 'items', d['item_id'])?['price_p'] as int? ?? 0);
        final cost = d['cost_p'] as int? ?? 0;
        if (money) _more(day, 'cost_p', cost + straw);
        if (money) _month(a, 'other_p', cost + straw, on, s['today'] as String);
        _purse(s, d, -cost);
        _owe(s, {...d, 'party_id': d['technician_id']}, cost, us: false);
      case 'cow.check':
        final state = const {'pregnant': 'pregnant', 'empty': 'returned'}[d['result']] ?? 'unknown';
        service?.addAll({'state': state, 'checked_on': on, 'ended_on': state == 'returned' ? on : null});
        event(a, 'check', {'result': d['result'], 'by': d['by']});
      case 'cow.lost':
        service?.addAll({'state': 'lost', 'ended_on': on});
        if (a['state'] == 'dry') a.addAll({'state': 'open', 'state_since': on});
        event(a, 'lost', {'note': d['note']});
      case 'cow.calve':
        now?.addAll({'state': 'calved', 'ended_on': on});
        final young = (d['young'] as List).cast<Json>(), alive = young.where((c) => c['alive'] == true).toList();
        _list(s, 'calvings').add({
          'id': d['id'], 'animal_id': id, 'service_id': now?['id'], 'calved_on': on, 'time': d['time'],
          'ease': d['ease'], 'placenta': d['placenta'], 'placenta_on': d['placenta'] == 'out' ? on : null,
          'born': young.length, 'alive': alive.length, //
        });
        a.addAll({
          'state': 'milking', 'state_since': on, 'prev_calved_on': a['calved_on'], 'calved_on': on,
          'lactation': (a['lactation'] as int? ?? 0) + 1, 'group': null, //
        });
        event(a, 'calve', {'ease': d['ease'], 'born': young.length, 'alive': alive.length});
        for (final c in alive) {
          final calf = <String, dynamic>{
            ..._animal(on, money),
            'id': c['id'], 'sex': c['sex'], 'name': c['name'], 'tag': c['tag'], 'species': a['species'],
            'unit_id': a['unit_id'], 'born_on': on, 'mother_id': id, 'father': now?['sire'], 'state': 'calf',
            'breed': now?['breed'] == a['breed'] ? a['breed'] : null, //
          };
          if (c['weight_g'] != null) event(calf, 'weight', {'g': c['weight_g'], 'guess': false});
          _list(s, 'animals').add(calf);
        }
      case 'cow.placenta':
        calving?.addAll({'placenta': 'out', 'placenta_on': on});
      case 'cow.dry':
        a.addAll({'state': 'dry', 'state_since': on, 'group': null});
        event(a, 'dry');
      case 'calf.care':
        a['care'] = {
          ...?(a['care'] is Map ? a['care'] as Map : null),
          'colostrum_min': ?d['colostrum_min'],
          if (d['navel'] == true) 'navel_on': on,
        };
      case 'calf.wean':
        a.addAll({
          'state': a['sex'] == 'f' ? 'heifer' : 'bull', 'state_since': on, 'group': null,
          'care': {...?(a['care'] is Map ? a['care'] as Map : null), 'weaned_on': on}, //
        });
        event(a, 'wean');
      case 'animal.weigh':
        final girth = d['girth_cm'] as int?;
        event(a, 'weight', {
          'g': girth == null ? d['weight_g'] : Calc.tapeWeight(girthCm: girth, lengthCm: d['length_cm'] as int),
          'guess': girth != null,
          if (girth != null) ...{'girth_cm': girth, 'length_cm': d['length_cm']},
        });
      case 'animal.score':
        event(a, 'score', {'x100': d['score_x100']});
      case 'cow.udder':
        event(a, 'udder', {...d['quarters'] as Map});
      case 'animal.sell' || 'animal.gone':
        final p = d['price_p'] as int? ?? 0;
        now?.addAll({'state': 'unknown', 'ended_on': on});
        _list(s, 'animals').remove(a);
        _list(s, 'tasks').removeWhere((t) => t['animal_id'] == id);
        if (s['gone'] != null) {
          _list(s, 'gone').insert(0, {
            for (final k in const [
              'id', 'name', 'tag', 'species', 'sex', 'breed', 'born_on', 'mother_id', 'father', 'lot', //
            ])
              k: a[k],
            'state': type == 'animal.sell' ? 'sold' : d['way'], 'state_since': on, //
            if (money) ...{'cost_p': 0, 'income_p': p},
          });
        }
        if (type == 'animal.sell') {
          if (money) _more(day, 'income_p', p);
          _purse(s, d, p);
          _owe(s, d, p, us: true);
        }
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
