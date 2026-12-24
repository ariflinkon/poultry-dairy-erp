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
