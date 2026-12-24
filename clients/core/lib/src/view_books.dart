part of 'view.dart';

/// Vaccines, medicine, the store, the small books and money, as the phone shows them before the server has them.

/// Entries `<kind>.save` that are one line of a small book and nothing else.
const _lines = {
  'visitor', 'safety', 'isolate', 'power', 'air', 'waste', 'inquiry', 'sick', 'advice', 'plot', 'silage', 'ration',
  'recipe', 'nutrient', 'order', 'statement', 'customer', 'own', 'loan', 'machine', 'partner',
  'contract', 'visit', 'lift', 'hand', 'ill', 'paper', //
};

/// Lines about something that is over when it is written.
const _over = {'power', 'air', 'waste', 'own'};

Map _booksOf(Json s) => (s['books'] is Map ? s['books'] : s['books'] = <String, dynamic>{}) as Map;

Json? _record(Json s, Object? id) =>
    [for (final list in _booksOf(s).values) ...(list as List).cast<Json>()].where((r) => r['id'] == id).firstOrNull;

/// The row of a book; written again with the same id it is changed, and its first day stays.
void _keep(Json s, String kind, Json d, String on, [Json more = const {}]) {
  final old = _record(s, d['id']);
  if (old != null) {
    // As on the server: what the new form left empty is empty, and what no form asks for stays.
    old.removeWhere(
      (k, _) => !const {
        'kind',
        'on',
        'until',
        'open',
        'unit_id',
        'batch_id',
        'animal_id',
        'party_id',
        'cuts',
        'ended_on',
        'end_note',
        'gave',
        'settled',
        'ours',
        'advance_p',
        'paid',
      }.contains(k),
    );
    old.addAll({...d, ...more});
    return;
  }
  ((_booksOf(s)[kind] ??= <dynamic>[]) as List).insert(0, <String, dynamic>{
    'kind': kind, 'on': on, 'until': null, 'open': !_over.contains(kind), 'unit_id': null, 'batch_id': null,
    'animal_id': null, 'party_id': null, ...d, ...more, //
  });
}

/// Something out of the store. Gives its value at the average price of what is there, as the server reckons it.
int _out(Json? item, int qty) {
  if (item == null) return 0;
  final stock = item['in_store'] as int, value = item['value_p'] as int? ?? 0;
  final cost = stock > 0 && value > 0 && qty <= stock
      ? Calc.ratio([value, qty], [stock])
      : Calc.amount(qty: qty, priceP: item['price_p'] as int? ?? 0);
  _in(item, -qty, -cost);
  return cost;
}

/// Into the store with its value. An empty store has no value.
void _in(Json? item, int qty, int costP) {
  if (item == null) return;
  FarmView._more(item, 'in_store', qty);
  if (item['value_p'] is int) item['value_p'] = item['in_store'] == 0 ? 0 : (item['value_p'] as int) + costP;
}

/// A cost with the batch or the animal it belongs to, and in the sum of the day.
void _charge(Json s, Json about, String kind, int p, String on, Map? day, bool money) {
  final batch = FarmView._find(s, 'batches', about['batch_id']);
  if (batch != null) FarmView._cost(batch, kind, p, on);
  if (!money) return;
  FarmView._month(FarmView._find(s, 'animals', about['animal_id']), 'other_p', p, on, s['today'] as String);
  FarmView._more(day, 'cost_p', p);
}

/// The days of the approved list for this batch (F074), with the same ids as on the server.
void _vaccines(Json s, Json batch, String on) {
  final placed = batch['placed_on'] as String, from = batch['counted_from'] as String;
  final list = FarmView._list(s, 'vaccine_plans')
      .where((l) => (l['kinds'] as List).contains(batch['kind']) && (l['starts_on'] as String).compareTo(on) <= 0)
      .firstOrNull;
  if (list == null) return;
  for (final (i, r) in (list['rows'] as List).cast<Map>().indexed) {
    final until = Calc.addDays(placed, r['to'] as int);
    final id = const Uuid().v5(batch['id'] as String, 'vaccine:${list['id']}:$i');
    if (until.compareTo(from) < 0 || until.compareTo(on) < 0 || FarmView._find(s, 'vaccinations', id) != null) continue;
    FarmView._put(
      s,
      'vaccinations',
      _shot({
        'id': id, 'batch_id': batch['id'], 'name': r['name'], 'way': r['way'], 'until_on': until, //
        'due_on': Calc.addDays(placed, r['from'] as int), 'source': list['source'],
      }),
    );
  }
}

Json _shot(Json d) => {
  for (final k in const [
    'batch_id', 'animal_id', 'species', 'way', 'until_on', 'repeat_days', 'source', 'done_on', 'count', 'vials', //
    'item_id', 'lot_no', 'expires_on', 'cold', 'given_by', 'reason',
  ])
    k: null,
  'state': 'due',
  ...d,
};

/// True when this kind of entry was one of these.
bool _applyBooks(Json s, String type, Json d, String on, String today) {
  final money = ((s['me'] as Json)['can'] as List).contains('see.money'), day = on == today ? s['day'] as Map? : null;
  final record = _record(s, d['id']);
  Json? item(Object? id) => FarmView._find(s, 'items', id);
  void hold(Json row) => FarmView._put(s, 'holds', row, {
    'batch_id': null, 'animal_id': null, 'meat_days': null, 'milk_days': null, 'egg_days': null, //
  });
  switch (type) {
    case 'loan.save':
      _keep(s, 'loan', d, on, {'paid_p': 0, 'interest_p': 0});
      if (d['before'] != true) FarmView._purse(s, {'account': d['account']}, d['amount_p'] as int);
    case 'loan.pay' when record != null:
      final p = d['amount_p'] as int, interest = d['interest_p'] as int? ?? 0;
      FarmView._more(record, 'paid_p', p - interest);
      FarmView._more(record, 'interest_p', interest);
      record['open'] = (record['paid_p'] as int) < (record['amount_p'] as int);
      FarmView._purse(s, {'account': d['account']}, -p);
      if (money) FarmView._more(day, 'cost_p', interest);
    case 'attend.save':
      final marks = (d['marks'] as Map).cast<String, dynamic>();
      final old = ((_booksOf(s)['attend'] ?? const []) as List).cast<Json>().where((r) => r['on'] == on).firstOrNull;
      if (old != null) {
        old['marks'] = {...old['marks'] as Map, ...marks};
      } else {
        _keep(s, 'attend', {...d, 'open': false, 'marks': marks}, on);
      }
    case 'wage.pay' when record != null:
      final p = d['amount_p'] as int, less = d['less_p'] as int? ?? 0, advance = d['what'] == 'advance';
      record['advance_p'] = (record['advance_p'] as int? ?? 0) + (advance ? p : -less);
      record['paid'] = [
        ...(record['paid'] as List? ?? const []),
        {
          for (final k in const ['what', 'amount_p', 'less_p', 'month', 'batch_id']) k: ?d[k],
          'on': on,
        },
      ];
      FarmView._purse(s, {'account': d['account']}, less - p);
      if (!advance) _charge(s, d, 'labour', p, on, day, money);
    case 'machine.save':
      _keep(s, 'machine', d, on);
      if (d['before'] != true) {
        FarmView._purse(s, d, -(d['price_p'] as int));
        FarmView._owe(s, d, d['price_p'] as int, us: false);
      }
    case 'partner.save':
      _keep(s, 'partner', d, on, {'in_p': record?['in_p'] ?? 0, 'out_p': record?['out_p'] ?? 0});
    case 'partner.move' when record != null:
      final p = d['amount_p'] as int;
      FarmView._more(record, '${d['way']}_p', p);
      FarmView._purse(s, {'account': d['account']}, d['way'] == 'in' ? p : -p);
    case 'purse.count':
      final purses = s['purses'];
      if (purses is! Map) break;
      final p = (d['counted_p'] as int) - (purses[d['account']] as int? ?? 0);
      purses[d['account'] as String] = d['counted_p'];
      if (money) FarmView._more(day, 'cost_p', -p);
    case 'other.sell':
      final p = d['amount_p'] as int;
      if (FarmView._find(s, 'batches', d['batch_id'])?['figures'] case final Json f when f['income_p'] != null) {
        FarmView._more(f, 'income_p', p);
      }
      if (money) FarmView._more(day, 'income_p', p);
      FarmView._purse(s, d, p);
      FarmView._owe(s, d, p, us: true);
    case 'debt.pay':
      final party = FarmView._find(s, 'parties', d['party_id']), p = d['amount_p'] as int, give = d['way'] == 'give';
      if (party != null && party.containsKey('we_owe_p')) _settle(party, give ? 'we_owe_p' : 'owes_us_p', p);
      FarmView._purse(s, {'account': d['account']}, give ? -p : p);
    case 'debt.open':
      final party = FarmView._find(s, 'parties', d['party_id']);
      if (party != null && party.containsKey('we_owe_p')) FarmView._more(party, '${d['way']}_p', d['amount_p'] as int);
    case 'debt.offset':
      final party = FarmView._find(s, 'parties', d['party_id']);
      if (party == null || !party.containsKey('we_owe_p')) break;
      _settle(party, 'we_owe_p', d['amount_p'] as int);
      _settle(party, 'owes_us_p', d['amount_p'] as int);
    case 'milk.round':
      var ml = 0, sum = 0;
      for (final l in (d['lines'] as List).cast<Json>()) {
        final p = Calc.amount(qty: l['ml'] as int, priceP: l['price_p'] as int);
        ml += l['ml'] as int;
        sum += p;
        FarmView._owe(s, {'party_id': l['party_id'], 'paid_p': 0}, p, us: true);
      }
      FarmView._milkDay(s, on, {'sold': ml});
      if (s['tank_ml'] is int) FarmView._more(s, 'tank_ml', -ml);
      if (money) FarmView._more(day, 'income_p', sum);
    case 'feed.mix':
      var cost = d['extra_p'] as int? ?? 0;
      FarmView._purse(s, {'account': d['account']}, -cost);
      for (final l in (d['lines'] as List).cast<Map>()) {
        cost += _out(item(l['item_id']), l['g'] as int);
      }
      final made = item(d['item_id']), g = d['made_g'] as int;
      _in(made, g, cost);
      if (money) made?['price_p'] = Calc.ratio([cost, 1000], [g]);
    case 'stock.count':
      final i = item(d['item_id']);
      if (i == null) break;
      final missing = (i['in_store'] as int) - (d['counted'] as int);
      if (missing == 0) break;
      final p = missing > 0 ? _out(i, missing) : -Calc.amount(qty: -missing, priceP: i['price_p'] as int? ?? 0);
      if (missing < 0) _in(i, -missing, -p);
      if (money) FarmView._more(day, 'cost_p', p);
    case 'plot.cut' when record != null:
      final g = d['g'] as int, i = item(record['item_id']), days = record['cut_days'] as int?;
      _in(i, g, 0);
      if (money) i?['price_p'] ??= 0;
      record['until'] = days == null ? null : Calc.addDays(on, days);
      record['cuts'] = [
        ...(record['cuts'] as List? ?? const []),
        {'on': on, 'g': g},
      ];
    case 'contract.save':
      _keep(s, 'contract', d, on);
      FarmView._find(s, 'batches', d['batch_id'])?['company_id'] = d['party_id'];
    case 'contract.give' when record != null:
      final id = const Uuid().v5(d['id'] as String, '${d['kind']}:${(d['name'] as String).trim()}'),
          qty = d['qty'] as int;
      if (item(id) == null) {
        FarmView._list(s, 'items').add({
          'id': id, 'kind': d['kind'], 'name': d['name'], 'maker': null, 'stage': null, 'pack': null, 'cold': false, //
          'low_qty': null, 'party_id': record['party_id'], 'in_store': 0, 'use_per_day': 0, 'expires_on': null,
          if (money) ...{'price_p': 0, 'value_p': 0},
        });
      }
      _in(item(id), d['way'] == 'in' ? qty : -qty, 0);
      record['gave'] = [
        ...(record['gave'] as List? ?? const []),
        {
          'on': on,
          ...{...d}..remove('id'),
        },
      ];
    case 'contract.settle' when record != null:
      final p = (d['fee_p'] as int) + (d['bonus_p'] as int? ?? 0) - (d['cut_p'] as int? ?? 0),
          way = {...d, 'party_id': record['party_id']};
      record['ours'] = Contracts.ours(s, record);
      record['settled'] = {
        'on': on,
        'amount_p': p,
        ...{...d}..remove('id'),
      };
      record['open'] = false;
      final batch = FarmView._find(s, 'batches', record['batch_id']), f = batch?['figures'] as Json?;
      batch?.remove('company_id');
      if (p >= 0) {
        if (f?['income_p'] is int) FarmView._more(f, 'income_p', p);
        if (money) FarmView._more(day, 'income_p', p);
        FarmView._purse(s, way, p);
        FarmView._owe(s, way, p, us: true);
      } else {
        final cost = {...way, 'paid_p': d['paid_p'] ?? 0};
        if (batch != null) FarmView._cost(batch, 'contract', -p, on);
        FarmView._purse(s, cost, p);
        FarmView._owe(s, cost, -p, us: false);
      }
    case 'record.end' when record != null:
      if (record['kind'] == 'contract') FarmView._find(s, 'batches', record['batch_id'])?.remove('company_id');
      record.addAll({'open': false, 'ended_on': on, 'end_note': ?d['note']});
    case 'safety.save':
      final checks = (d['checks'] as Map).values;
      _keep(s, 'safety', d, on, {'good': checks.where((v) => v == true).length, 'of': checks.length});
    case _ when type.endsWith('.save') && _lines.contains(type.substring(0, type.length - 5)):
      _keep(s, type.substring(0, type.length - 5), d, on);
    case 'month.lock' || 'month.open':
      (s['farm'] as Json)['locked_until'] = d['until'];
    case 'vaccine.save':
      final old = FarmView._find(s, 'vaccinations', d['id']);
      old == null ? FarmView._list(s, 'vaccinations').add(_shot(d)) : old.addAll(d);
    case 'vaccine.start':
      final batch = FarmView._find(s, 'batches', d['batch_id']);
      if (batch != null) _vaccines(s, batch, on);
    case 'vaccine.give' || 'vaccine.skip':
      final v = FarmView._find(s, 'vaccinations', d['id']);
      if (v == null) break;
      if (type == 'vaccine.give') {
        final stock = item(d['item_id']), pack = stock?['pack'] as int?, vials = d['vials'] as int?;
        final qty = pack != null && vials != null ? pack * vials : d['count'] as int?;
        final cost = stock == null || qty == null ? d['cost_p'] as int? ?? 0 : _out(stock, qty);
        _charge(s, v, 'medicine', cost, on, day, money);
        if (d['cost_p'] != null) FarmView._purse(s, {'account': d['account']}, -cost);
        final every = v['repeat_days'] as int?;
        if (every != null) {
          // The server gives the next one its id; until then it stands under one of its own.
          FarmView._list(s, 'vaccinations').add(
            _shot({
              for (final k in const ['batch_id', 'animal_id', 'species', 'name', 'way', 'repeat_days', 'source'])
                k: v[k],
              'id': const Uuid().v5(v['id'] as String, 'next'), 'due_on': Calc.addDays(on, every), //
            }),
          );
        }
      }
      v.addAll({
        ...{...d}..removeWhere((k, _) => k == 'cost_p' || k == 'account'),
        'state': type == 'vaccine.give' ? 'done' : 'skipped', 'done_on': on, //
      });
    case 'treatment.save':
      final fresh = FarmView._find(s, 'holds', d['id']) == null;
      hold({...d}..removeWhere((k, _) => k == 'used' || k == 'item_id'));
      if (fresh && d['item_id'] != null) {
        _charge(s, d, 'medicine', _out(item(d['item_id']), d['used'] as int), on, day, money);
      }
    case 'treatment.use':
      final t = FarmView._find(s, 'holds', d['treatment_id']);
      if (t != null) _charge(s, t, 'medicine', _out(item(d['item_id']), d['used'] as int), on, day, money);
    case 'herd.care':
      for (final id in (d['animals'] as List).cast<String>()) {
        final animal = FarmView._find(s, 'animals', id);
        ((animal?['events'] ??= <dynamic>[]) as List?)?.add({
          'on': on, 'kind': d['what'], 'note': ?d['note'], 'medicine': ?d['medicine'], //
        });
        if (d['medicine'] == null) continue;
        hold({
          for (final k in const ['medicine', 'dose', 'advised_by', 'meat_days', 'milk_days', 'period_source']) k: d[k],
          'id': const Uuid().v5(id, 'care:${d['what']}:$on'), 'animal_id': id, 'reason': d['what'], //
          'starts_on': on, 'last_dose_on': on,
        });
      }
    default:
      return false;
  }
  return true;
}

/// A debt that got smaller, the oldest part of it first.
void _settle(Json party, String which, int p) {
  FarmView._more(party, which, -p);
  if (which != 'owes_us_p' || party['age'] is! Map) return;
  final age = party['age'] as Map;
  FarmView._more(age, 'leftP', -p);
  if ((age['leftP'] as int) <= 0) {
    party['age'] = null;
    return;
  }
  var rest = p;
  for (final k in const ['over90', 'to90', 'to60', 'to30']) {
    final off = (age[k] as int) < rest ? age[k] as int : rest;
    age[k] = (age[k] as int) - off;
    rest -= off;
  }
}
