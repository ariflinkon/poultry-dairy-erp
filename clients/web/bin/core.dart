// The one door between the pages of the web and the calculations and words that the phone app has too.
// Built by tools/web_core.sh into resources/js/core/core.js; resources/js/core/index.ts gives each of these its type.
import 'dart:convert';
import 'dart:js_interop';

import 'package:farm_core/pure.dart';
import 'package:qr/qr.dart';

@JS('farmCore')
external set _farmCore(JSFunction f);

Json _view = const {};
Units get _units => Units((_view['farm'] as Map?)?['settings']);
Json _words(({String icon, String title, String? under}) w) => {'icon': w.icon, 'title': w.title, 'under': w.under};

Json? _standard(Json batch) => switch (_view['standards']) {
  final Map m => m['${batch['standard_id']}'] as Json?,
  _ => null,
};
String get _today => _view['today'] as String;

Json _row(ShelfRow r) => {'icon': r.icon, 'title': r.title, 'under': r.under, 'value': r.value};
Json? _find(String list, Object? id) =>
    (_view[list] as List? ?? const []).cast<Json>().where((x) => x['id'] == id).firstOrNull;

/// A question as it stands now: only when it is asked, with the unit of the thing that was chosen and its lines.
List<Json> _asked(List<Ask> asks, Json answers) => [
  for (final q in asks)
    if (q.asked(answers))
      {
        ...q.toJson(),
        if (q.kind == 'qty')
          ...() {
            final of = answers[q.of], m = Forms.measure(q.of == 'kind' ? {'kind': of} : _find('items', of));
            return {'unit': m.unit, 'places': m.places};
          }(),
        if (q.kind == 'lines')
          'rows': [for (final l in (answers[q.key] as List? ?? const []).cast<Json>()) _asked(q.lines, l)],
      },
];

final _all = <String, Object? Function(List<dynamic> a)>{
  // The last answer of the server. Everything below that speaks about the farm speaks about this.
  'use': (a) {
    _view = a[0] as Json;
    return null;
  },
  'bangla': (a) => Say.inBangla = a[0] as bool,

  'calc': (a) => calcByName(a[0] as String, a[1] as Json),
  'ratio': (a) => Calc.ratio(List<int>.from(a[0] as List), List<int>.from(a[1] as List)),
  'addDays': (a) => Calc.addDays(a[0] as String, a[1] as int),
  'missing': (a) => Today.missing(a[0] as Json, _view['today'] as String),
  'holds': (a) => Holds.on(
    (_view['holds'] as List? ?? const []).cast(),
    product: a[0] as String,
    date: a[1] as String,
    batchId: a[2] as String?,
    animalId: a[3] as String?,
  ),

  'flock': (a) => [
    for (final d in flockDays(a[0] as Json))
      {'day': d.day, 'grams': d.grams, 'weighed': d.weighed, 'fcr_x100': d.fcrX100},
  ],

  // Birds: sell or keep, deaths, brooding, report cards, plans, eggs and the hatchery.
  'earlier': (a) => Birds.before(_view, a[0] as Json),
  'keepGuess': (a) => KeepOrSell.guess(_view, a[0] as Json),
  'keep': (a) {
    final r = KeepOrSell.work(_view, a[0] as Json, a[1] as Json);
    return r == null ? null : {...r, 'words': KeepOrSell.words(r)};
  },
  'signs': (_) => [
    for (final s in Birds.signs) {'id': s, 'words': Birds.sign(s), 'icon': Birds.signIcon(s)},
  ],
  'deaths': (a) => Birds.deaths(_view, batchId: a[0] as String?, back: a[1] as int),
  'broods': (_) => [
    for (final s in Birds.broods)
      {'id': s, 'words': Birds.brood(s), 'means': Birds.broodMeans(s), 'dots': Birds.broodDots(s)},
  ],
  'how': (a) => [
    for (final k in How.keys)
      if (How.value(a[0] as Json, k) case final int v)
        {'key': k, 'name': How.name(k), 'say': How.say(k, v), ...How.of(a[0] as Json, k)},
  ],
  'card': (a) {
    final card = ReportCard.of(_view, a[0] as Json);
    return {
      ...card,
      'lines': [
        for (final l in (card['lines'] as List).cast<Json>())
          {
            ...l,
            'name': ReportCard.name(l['key'] as String),
            'say': ReportCard.say(l['key'] as String, l['value'] as int),
            'say_before': l['before'] == null ? null : ReportCard.say(l['key'] as String, l['before'] as int),
          },
      ],
    };
  },
  'compare': (a) => Compare.by(_view, a[0] as String, a[1] as String),
  'plan': (a) =>
      BatchPlans.suggest(_view, kind: a[0] as String, sellOn: a[1] as String, birds: a[2] as int, days: a[3] as int?),
  'feasts': (_) => BatchPlans.feasts(_today),
  'grades': (_) => [
    for (final g in Eggs.grades) {'id': g, 'words': Eggs.grade(g)},
  ],
  'eggUnits': (_) => Units.eggs,
  'eggs': (a) {
    final b = a[0] as Json, cull = Eggs.cull(b, _today, a[1] as int?);
    return {
      'rate': Eggs.rates(b, _today).lastOrNull,
      'weeks': Eggs.weeks(b, _standard(b)),
      'cost': Eggs.cost(b, _today),
      'lots': Eggs.lots(b),
      'cull': cull == null ? null : {...cull, 'words': Eggs.cullWords(cull, _today)},
      'light': Eggs.light(b, _today),
    };
  },
  'hours': (a) => Eggs.hours(a[0] as int),
  'hatchings': (_) => [
    for (final s in Hatching.species) {'id': s, 'words': Hatching.name(s), 'days': Hatching.days[s]},
  ],
  'hatch': (a) => Hatching.of(a[0] as Json),

  // Cattle: the turn of a cow and of the barn, groups, milk, growth and kin.
  'rules': (a) {
    final settings = (_view['farm'] as Map?)?['settings'];
    final r = Herd.rules(settings is Map ? settings : const {}, a[0] as String);
    return {'cycle': r.cycle, 'gestation': r.gestation, 'dry': r.dry, 'check': r.check, 'wait': r.wait};
  },
  'turn': (a) {
    final cow = a[0] as Json, standing = Herd.standing(_view, cow), group = Herd.group(_view, cow);
    return {
      ...Herd.turn(_view, cow),
      'standing': standing,
      'words': StateWords.animal(standing),
      'group': group,
      'group_name': HerdWords.group(group),
    };
  },
  'groups': (_) => Herd.grouped(_view),
  'groupNames': (_) => [
    for (final g in Herd.groups) {'id': g, 'words': HerdWords.group(g), 'icon': HerdWords.groupIcon(g)},
  ],
  'mlPerDay': (a) => Herd.mlPerDay(_view, a[0] as String),
  'barn': (_) => {
    'late': Herd.late(_view),
    'day': Herd.openDayP(_view),
    'repeats': Herd.repeats(_view),
    'sires': Herd.results(_view, 'sire'),
    'hands': Herd.results(_view, 'technician'),
    'males': Herd.males(_view),
  },
  'kin': (a) => switch (Herd.kin(_view, a[0] as Json, sire: a[1] as String?, sireId: a[2] as String?)) {
    final String k => HerdWords.kin(k),
    _ => null,
  },
  'growth': (a) => Herd.growth(_view, a[0] as Json),
  'lots': (_) => Herd.lots(_view),
  'where': (a) => Herd.where(_view, back: a[0] as int),
  'profits': (_) => Herd.profits(_view),
  'milkTests': (_) => Herd.tests(_view),
  'life': (a) => Herd.life(_view, a[0] as Json),
  'service': (a) => HerdWords.service(a[0] as String),
  'byTag': (a) => Herd.byTag(_view, a[0] as String)?['id'],
  'tagMark': (_) => Herd.tagMark,
  'rump': (a) => [
    for (final p in Herd.rump(a[0] as int)) [p.x, p.y],
  ],
  'cow': (_) => {
    'signs': [
      for (final x in HerdWords.signs) {'id': x, 'words': HerdWords.sign(x)},
    ],
    'eases': [
      for (final x in const ['easy', 'helped', 'hard']) {'id': x, 'words': HerdWords.ease(x)},
    ],
    'quarters': [
      for (final x in HerdWords.quarters) {'id': x, 'words': HerdWords.quarter(x)},
    ],
    'marks': [
      for (final n in const [0, 1, 2, 3, 4]) {'mark': n, 'words': HerdWords.cmt(n), 'means': HerdWords.cmtMeans(n)},
      {'mark': null, 'words': HerdWords.cmt(null), 'means': tr('এই বাঁট বন্ধ', 'This quarter is blind')},
    ],
    'scores': [for (var n = 1; n <= 5; n++) HerdWords.score(n)],
    'prepare': HerdWords.prepare(),
    'drying': HerdWords.drying(),
  },

  // The forms and the books that the phone has too.
  'formMay': (a) => Forms.may(_view, a[0] as String),
  'formTitle': (a) {
    final f = Forms.of(_view, a[0] as String);
    return {'title': f.title, 'icon': f.icon, 'words': f.words};
  },
  'formFill': (a) => Forms.fill(_view, a[0] as String, a[1] as String),
  'formStart': (a) => Forms.start(_view, a[0] as String, a[1] as Json),
  'form': (a) {
    final type = a[0] as String, answers = a[1] as Json, f = Forms.of(_view, type);
    return {
      ...f.toJson(),
      'asks': _asked(f.asks, answers),
      'lacks': Forms.lacks(_view, type, answers),
      'notes': [
        for (final n in Forms.notes(_view, type, answers)) {'stop': n.stop, 'words': n.words},
      ],
    };
  },
  'formData': (a) => Forms.data(_view, a[0] as String, a[1] as Json, id: a[2] as String),
  'word': (a) => Forms.word(a[0] as String, a[1] as String),
  'nutrients': (_) => [
    for (final n in Forms.nutrients) {'id': n, 'words': Forms.nutrient(n)},
  ],
  'amount': (a) => Forms.amount(_find('items', a[0]), a[1] as int),
  'shelves': (_) => [
    for (final s in Shelf.shelves(_view))
      {
        'shelf': s.shelf,
        'title': Shelf.shelf(s.shelf),
        'books': [
          for (final b in s.books)
            () {
              final x = Shelf.book(b);
              return {'book': b, 'icon': x.icon, 'title': x.title, 'about': x.about, 'type': x.type};
            }(),
        ],
      },
  ],
  'records': (a) => [
    for (final r in Shelf.of(_view, a[0] as String)) {..._row(Shelf.line(_view, r)), 'record': r},
  ],
  'recordNext': (a) {
    final r = a[0] as Json;
    return {
      'next': [
        for (final n in Shelf.next(_view, r)) {'icon': n.icon, 'words': n.words, 'type': n.type, 'given': n.given},
      ],
      'again': Shelf.again(_view, r),
      'ends': Shelf.ends(_view, r),
      'paid': [
        if (r['kind'] == 'hand')
          for (final p in Staff.paid(_view, r)) {'title': p.title, 'under': p.under, 'value': p.value},
      ],
      'text': switch (r['kind']) {
        'sick' => Shelf.forVet(_view, r),
        'order' => Shelf.forDealer(_view, r),
        _ => null,
      },
      'contract': r['kind'] == 'contract'
          ? [
              for (final x in Contracts.compare(_view, r))
                {'name': x.name, 'ours': x.ours, 'theirs': x.theirs, 'difference': x.difference},
            ]
          : null,
      'portions': r['kind'] == 'ration' ? Portions.of(_view, r) : null,
    };
  },
  // Dealers and companies: what a farmer lets them see, and the farms as they see them.
  'grantParts': (_) => [
    for (final p in Clients.parts) {'id': p, 'title': Clients.part(p).title, 'about': Clients.part(p).about},
  ],
  'grantNote': (a) {
    final n = Clients.note(a[0] as Json, _today);
    return {'icon': n.icon, 'title': n.title, 'under': n.under, 'value': n.value};
  },
  'clients': (_) {
    final soon = {for (final c in Clients.soon(_view)) c['id']};
    return [
      for (final c in Clients.sorted(_view))
        {
          ...c,
          'soon': soon.contains(c['id']),
          'feed_words': Clients.feed(c),
          'debt': Clients.debt(c),
          'batches': [
            for (final b in Clients.batches(c)) {...b, 'words': Clients.batch(b, _today)},
          ],
        },
    ];
  },
  'others': (a) => Others.rows((a[0] as List).cast<Json>()),
  'examples': (_) => Answers.examples(_view),
  'answer': (a) => Answers.of(_view, a[0] as String),
  'learn': (a) => _taught(Lessons.of(_view, Lessons.about(a[0] as String))),
  'lessons': (_) => [
    for (final g in Lessons.groups(_view))
      {
        'topic': g.topic,
        'icon': Lessons.topic(g.topic).icon,
        'title': Lessons.topic(g.topic).title,
        'lessons': _taught(g.lessons),
      },
  ],
  'reports': (_) => {
    'kinds': [
      for (final r in Reports.list(_view))
        {'id': r, 'icon': Reports.words(r).icon, 'title': Reports.words(r).title, 'about': Reports.words(r).about},
    ],
    'spans': [
      for (final s in Reports.spans(_today)) {'words': s.words, 'from': s.from, 'to': s.to},
    ],
    'weekdays': Reports.weekdays,
  },
  'reminder': (a) => Shelf.reminder(_view, a[0] as Json),
  'vaccine': (a) => {
    ..._row(Shelf.vaccine(_view, a[0] as Json)),
    'vials': [
      for (final i in (_view['items'] as List? ?? const []).cast<Json>())
        if (i['kind'] == 'vaccine' && i['pack'] != null)
          if (Shelf.vials(_view, a[0] as Json, i) case final int n) {'item_id': i['id'], 'n': n},
    ],
  },
  'medicine': (a) => {
    ..._row(Shelf.medicine(_view, a[0] as Json)),
    'free': {
      for (final p in const ['meat', 'milk', 'egg'])
        p: Calc.withdrawal(
          lastDose: (a[0] as Json)['last_dose_on'] as String,
          days: (a[0] as Json)['${p}_days'] as int?,
        ).freeFrom,
    },
  },
  'looks': (a) => TaskWords.looks((a[0] as List).cast<String>()),
  'ahead': (a) => Ahead.of(_view, a[0] as int),
  'duty': (_) => [
    for (final d in Duty.of(_view))
      {'name': d.name, 'under': d.under, 'value': Duty.value(d.open, d.late), 'open': d.open, 'late': d.late},
  ],
  'watch': (_) => Watch.of(_view),
  'whatIfs': (_) => WhatIf.subjects(_view),
  'whatIf': (a) => WhatIf.work(a[0] as Json, feedUpP: a[1] as int, priceDownP: a[2] as int, bagG: _units.bagG),
  'calendar': (a) => Seasons.ahead(_view, days: a[0] as int),
  'yearAgo': (_) => Seasons.yearAgo(_view),
  'books': (a) {
    final r = DealerBook.compare(a[0] as Json, (a[1] as List).cast<Json>());
    List<Json> list(List<({String on, int p})> l) => [
      for (final x in l) {'on': x.on, 'p': x.p},
    ];
    return {'same': r.same, 'ours': list(r.onlyOurs), 'theirs': list(r.onlyTheirs), 'difference_p': r.differenceP};
  },
  // The cheapest mix within the limits that somebody gave (F068).
  'mix': (a) {
    Map<String, int> ints(Object? m) => {
      for (final e in (m is Map ? m : const {}).entries) e.key as String: e.value as int,
    };
    final limits = a[0] as Json;
    final all = <Ingredient>[
      for (final n in Shelf.of(_view, 'nutrient'))
        if (n['open'] == true)
          if (_find('items', n['item_id']) case final Json i when i['price_p'] != null)
            (
              id: i['id'] as String,
              priceP: i['price_p'] as int,
              holds: ints(n['values']),
              mostX10: n['most_x10'] as int?,
            ),
    ];
    if (all.isEmpty) return null;
    final m = Mix.cheapest(all, least: ints(limits['least']), most: ints(limits['most']));
    return {
      'grams': m.grams, 'kg_p': m.kgP, 'holds': m.holds, 'unknown': m.unknown, //
      'fails': [for (final f in m.fails) f == 'nothing' ? null : Forms.nutrient(f)],
    };
  },
  'moneyLine': (a) => MoneyWords.line(a[0] as String),
  'room': (a) => Room.lacks(_view, a[0] as String, a[1] as int),
  'sensor': (a) {
    final r = a[0] as Json;
    return _row(
      Shelf.sensor(
        r,
        where: [
          for (final u in _view['units'] as List)
            if ((u as Map)['id'] == r['unit_id']) '${u['name']}',
        ].join(),
        today: _view['today'] as String,
      ),
    );
  },
  'sensorSetup': (a) => Shelf.sensorSetup(url: a[0] as String, key: a[1] as String),
  'around': (a) {
    final p = a[0] as Json;
    return {
      'what': AroundWords.what(p['what'] as String),
      'each': AroundWords.each(p['what'] as String),
      'price': AroundWords.price(p),
      'old': p['on'] != null && AroundWords.old(p, _today),
    };
  },

  'tasks': (_) => [
    for (final t in Today.tasks(_view)) {...t, ..._words(TaskWords.of(_view, t))},
  ],
  'evening': (_) => eveningWords(_view),
  'entry': (a) => _words(EntryWords.of(_view, a[0] as String, a[1] as Json)),
  'expense': (a) => MoneyWords.expense(a[0] as String),
  'expenses': (_) => MoneyWords.expenses,
  'purse': (a) => MoneyWords.purse(a[0] as String),
  'shed': (a) => StateWords.shed(a[0] as String),
  'animal': (a) => StateWords.animal(a[0] as String),
  'role': (a) => StateWords.role(a[0] as String),
  'kind': (a) => {'name': Kinds.name(a[0] as String), 'icon': Kinds.icon(a[0] as String)},
  'kinds': (_) => {'birds': Kinds.birds, 'cattle': Kinds.cattle},

  'number': (a) => Say.number(a[0] as int),
  'digits': (a) => Say.digits(a[0] as String),
  'fixed': (a) => Say.fixed(a[0] as int, a[1] as int),
  'read': (a) => Say.read(a[0] as String),
  'taka': (a) => Say.taka(a[0] as int, short: a[1] as bool),
  'days': (a) => Say.days(a[0] as int),
  'date': (a) => Say.date(a[0] as String),
  'weekday': (a) => Say.weekday(a[0] as String),
  'when': (a) => Say.when(a[0] as String, _view['today'] as String),
  'clock': (a) => Say.clock(a[0] as String),
  'feed': (a) => _units.feed(a[0] as int, pack: a[1] as int?),
  'feedG': (a) => _units.feedG(a[0] as String, pack: a[1] as int?),
  'feedUnit': (_) => _units.feedUnit,
  'feedName': (a) => Units.feedName(a[0] as String),
  'eggUnit': (_) => _units.eggUnit,
  'eggName': (a) => Units.eggName(a[0] as String),
  'egg': (a) => _units.egg(a[0] as int),
  'kg': (a) => Units.kg(a[0] as int),
  'litre': (a) => Units.litre(a[0] as int),

  // Rows of 0 and 1.
  'qr': (a) {
    final image = QrImage(QrCode(payload: QrPayload.fromString(a[0] as String)));
    return [
      for (var y = 0; y < image.moduleCount; y++)
        [for (var x = 0; x < image.moduleCount; x++) image.isDark(y, x) ? '1' : '0'].join(),
    ];
  },
};

void main() {
  _farmCore = ((JSString name, JSString args) => jsonEncode(
    _all[name.toDart]!(jsonDecode(args.toDart) as List),
  ).toJS).toJS;
}

List<Json> _taught(List<Json> lessons) => [
  for (final l in lessons) {'id': l['id'], 'title': l['title'], 'steps': Lessons.steps(l)},
];
