import 'dart:async';

import 'package:farm_core/farm_core.dart';
import 'package:flutter/services.dart';
import 'package:material_ui/material_ui.dart';

import 'form.dart';
import 'cattle_forms.dart' show Small;
import 'here.dart';
import 'lessons.dart';
import 'look.dart';
import 'notes.dart';
import 'pages/daily_page.dart';
import 'parts.dart';
import 'pay.dart';
import 'scale.dart';
import 'signs/keypad.dart';

String _saved(Here here) => here.last == SyncResult.done && !here.sending
    ? tr('সেভ হয়েছে', 'Saved')
    : tr('ফোনে সেভ হয়েছে, নিজে থেকে পাঠানো হবে', 'Saved on the phone, it is sent by itself');

void finish(BuildContext context) {
  HapticFeedback.mediumImpact();
  tell(context, _saved(Here.read(context)));
  Navigator.pop(context);
}

Json? dayOf(Json batch, String on) => (batch['days'] as List).cast<Json>().where((d) => d['on'] == on).firstOrNull;

void writeDay(BuildContext context, Json batch, {String? day}) =>
    open(context, DayPage(batch['id'] as String, day: day));

/// The daily entry of one shed (F010, F013, F014, F016).
class DayPage extends StatefulWidget {
  const DayPage(this.batch, {super.key, this.day, this.said = const {}, this.unit});

  final String batch;
  final String? day;

  /// Numbers that were spoken and are still to be looked at, with the feed in [unit].
  final Map<String, int> said;
  final String? unit;

  @override
  State<DayPage> createState() => _DayPageState();
}

class _DayPageState extends State<DayPage> {
  late String _day = widget.day ?? Here.read(context).today;
  late String? _unit = widget.unit;
  String? _feed;

  /// The feed that was used last stands there already.
  Json? _item(Here here) {
    final feeds = here.list('items').where((i) => i['kind'] == 'feed').toList()
      ..sort((a, b) => (b['use_per_day'] as int? ?? 0).compareTo(a['use_per_day'] as int? ?? 0));
    return feeds.where((i) => i['id'] == _feed).firstOrNull ??
        feeds.where((i) => i['id'] == here.store.choice('feed:${widget.batch}')).firstOrNull ??
        feeds.firstOrNull;
  }

  void _changeFeed(Here here) => showModalBottomSheet<void>(
    context: context,
    isScrollControlled: true,
    constraints: roomAbove(context),
    backgroundColor: Look.of(context).sheet,
    builder: (sheet) => StatefulBuilder(
      builder: (_, change) => SafeArea(
        child: SingleChildScrollView(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              PickRow<String>(
                title: tr('কোন এককে লিখবেন?', 'In which unit?'),
                choices: [
                  for (final u in const ['bag', 'kg', 'mon']) (value: u, words: Units.feedName(u), icon: null),
                ],
                chosen: {_unit ?? here.units.feedUnit},
                onTap: (u) {
                  setState(() => _unit = u);
                  change(() {});
                },
              ),
              PickRow<String>(
                title: tr('কোন খাদ্য?', 'Which feed?'),
                choices: [
                  for (final i in here.list('items').where((i) => i['kind'] == 'feed'))
                    (value: i['id'] as String, words: i['name'] as String, icon: null),
                ],
                chosen: {?_item(here)?['id'] as String?},
                onTap: (i) {
                  setState(() => _feed = i);
                  change(() {});
                },
              ),
              Padding(padding: const EdgeInsets.all(16), child: Go(tr('ঠিক আছে', 'Done'), () => Navigator.pop(sheet))),
            ],
          ),
        ),
      ),
    ),
  );

  void _save(Here here, Json batch, Map<String, int> v) {
    final item = _item(here), unit = _unit ?? here.units.feedUnit;
    final feed = v['feed'] ?? 0;
    here.write('batch.daily', {
      'batch_id': batch['id'],
      'dead': v['dead'] ?? 0,
      'culled': v['culled'] ?? 0,
      if (feed > 0 && item != null)
        'feed': [
          {'item_id': item['id'], 'g': feed * here.units.feedG(unit, pack: item['pack'] as int?)},
        ],
      if (v['water'] != null) 'water_ml': v['water']! * 1000,
      if (v['temp'] != null) 'temp_c10': v['temp']! * 10,
    }, day: _day);
    if (item != null) here.store.choose('feed:${batch['id']}', item['id'] as String);
    finish(context);
  }

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), batch = here.find('batches', widget.batch);
    if (batch == null) return const Gone();
    final item = _item(here), unit = _unit ?? here.units.feedUnit;
    final before = dayOf(batch, Calc.addDays(_day, -1)),
        now = dayOf(batch, _day),
        missing = Today.missing(batch, here.today);
    final each = here.units.feedG(unit, pack: item?['pack'] as int?);
    int? whole(int? g) => g == null || g % each != 0 ? null : g ~/ each;
    int? was(String k) => before?['written'] == true ? before![k] as int? ?? 0 : null;
    final written = now?['written'] == true;
    return DailyPage(
      start: widget.said,
      shed: here.find('units', batch['unit_id'])?['name'] as String? ?? batch['name'] as String,
      under:
          '${Say.when(_day, here.today)}, ${tr('${Say.number(Calc.ageDays(placedOn: batch['placed_on'] as String, on: _day))} দিন বয়স', '${Say.days(Calc.ageDays(placedOn: batch['placed_on'] as String, on: _day))} old')}',
      icon: Kinds.icon(batch['kind'] as String),
      times: here.setting('unusual_times') as int? ?? 3,
      onBack: () => Navigator.pop(context),
      action: IconButton(
        onPressed: () => addNote(context, {'batch_id': batch['id'] as String, 'work_date': _day}),
        constraints: const BoxConstraints(minWidth: 48, minHeight: 48),
        icon: Pic(
          'ui/camera',
          size: 28,
          color: Look.of(context).onField,
          label: tr('ছবি বা কথা যোগ করুন', 'Add a photo or a spoken note'),
        ),
      ),
      above: written
          ? Padding(
              padding: const EdgeInsets.fromLTRB(20, 10, 20, 10),
              child: Text(
                tr(
                  'এই দিনের হিসাব আগেই আছে: মরেছে ${Say.number(now?['dead'] as int? ?? 0)}। এখন যা লিখবেন তা এর সঙ্গে যোগ হবে।',
                  'This day is written already: ${now?['dead'] ?? 0} died. What you write now is added to it.',
                ),
                style: Words.body.copyWith(color: Look.of(context).watch),
              ),
            )
          : null,
      below: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          DayRow(
            title: tr('কোন দিনের হিসাব', 'Day of the entry'),
            day: _day,
            today: here.today,
            first: batch['placed_on'] as String,
            onChanged: (d) => setState(() => _day = d),
          ),
          if (missing.any((d) => d != _day))
            PickRow<String>(
              title: tr('এই দিনগুলো লেখা হয়নি', 'These days are not written'),
              choices: [for (final d in missing.reversed.take(6)) (value: d, words: Say.date(d), icon: null)],
              chosen: {_day},
              onTap: (d) => setState(() => _day = d),
            ),
          const Taught('batch.daily'),
        ],
      ),
      asks: [
        DailyAsk(
          key: 'dead',
          title: tr('মরেছে', 'Died'),
          unit: tr('টি', 'birds'),
          icon: Kinds.icon(batch['kind'] as String),
          yesterday: was('dead'),
          least: 5,
        ),
        DailyAsk(
          key: 'culled',
          title: tr('বাতিল', 'Culled'),
          unit: tr('টি', 'birds'),
          icon: 'ui/x',
          yesterday: was('culled'),
          least: 5,
        ),
        if (item != null)
          DailyAsk(
            key: 'feed',
            title: tr('খাদ্য', 'Feed'),
            unit: Units.feedName(unit),
            icon: 'farm/feed-sack',
            yesterday: before?['written'] == true ? whole(before!['feed_g'] as int? ?? 0) : null,
            onUnit: () => _changeFeed(here),
            least: 2,
          ),
        DailyAsk(
          key: 'water',
          title: tr('পানি', 'Water'),
          unit: tr('লিটার', 'litres'),
          icon: 'farm/drinker',
          yesterday: switch (before?['water_ml']) {
            final int ml => Calc.ratio([ml], [1000]),
            _ => null,
          },
          least: 20,
        ),
        DailyAsk(
          key: 'temp',
          title: tr('তাপমাত্রা', 'Temperature'),
          unit: tr('°সে', '°C'),
          icon: 'ui/thermometer-simple',
          yesterday: switch (before?['temp_c10']) {
            final int t => Calc.ratio([t], [10]),
            _ => null,
          },
        ),
      ],
      onSave: (v) => _save(here, batch, v),
    );
  }
}

/// Somebody closed or removed it while this page was open.
class Gone extends StatelessWidget {
  const Gone({super.key});

  @override
  Widget build(BuildContext context) => Sheet(
    title: tr('এটি আর নেই', 'This is no longer here'),
    icon: 'ui/info',
    children: [
      Empty(
        icon: 'ui/info',
        title: tr('বন্ধ বা বাদ দেওয়া হয়েছে', 'It was closed or removed'),
        words: tr('আগের পেজে ফিরে তালিকা দেখুন।', 'Go back and look at the list.'),
        go: tr('ফিরে যান', 'Go back'),
        onGo: () => Navigator.maybePop(context),
      ),
    ],
  );
}

// ---- milk

void writeMilk(BuildContext context, {String? session}) => open(context, MilkPage(session: session));

/// Cow after cow, in the order in which they are milked (F011).
class MilkPage extends StatefulWidget {
  const MilkPage({super.key, this.session});

  final String? session;

  @override
  State<MilkPage> createState() => _MilkPageState();
}

class _MilkPageState extends State<MilkPage> {
  late String _day = Here.read(context).today;
  late String _session = widget.session ?? _due();
  final _ml = <String, int>{};
  int _at = 0;
  bool _sort = false, _all = false;
  int? _total;
  String _typed = '';

  String _due() {
    final milk = Here.read(context).list('milk');
    return milk.any((m) => m['on'] == _day && m['session'] == 'am') ? 'pm' : 'am';
  }

  List<Json> _cows(Here here) {
    final done = _written(here);
    return [
      for (final a in here.list('animals'))
        if (a['state'] == 'milking' && !done.containsKey(a['id'])) a,
    ]..sort((a, b) => (a['milk_order'] as int? ?? 60000).compareTo(b['milk_order'] as int? ?? 60000));
  }

  Map _written(Here here) =>
      switch (here.list('milk').where((m) => m['on'] == _day && m['session'] == _session).firstOrNull?['cows']) {
        final Map m => m,
        _ => const {},
      };

  int? _last(Here here, Json cow) {
    for (final m in here.list('milk').reversed) {
      if (m['session'] == _session &&
          (m['on'] as String).compareTo(_day) < 0 &&
          m['cows'] is Map &&
          (m['cows'] as Map)[cow['id']] != null) {
        return (m['cows'] as Map)[cow['id']] as int;
      }
    }
    return null;
  }

  bool _held(Here here, Json cow) =>
      Holds.on(here.list('holds'), product: 'milk', date: _day, animalId: cow['id'] as String).isNotEmpty;

  int? get _now {
    if (_typed.isEmpty) return null;
    final p = _typed.split('.');
    return int.parse(p[0].isEmpty ? '0' : p[0]) * 1000 + int.parse((p.length > 1 ? p[1] : '').padRight(3, '0'));
  }

  Future<void> _next(Here here, List<Json> cows) async {
    final cow = cows[_at], value = _now, before = _last(here, cow);
    if (value != null) {
      if (value > 60000 ||
          Calc.unusual(
            value: value,
            yesterday: before,
            times: here.setting('unusual_times') as int? ?? 3,
            least: 3000,
          )) {
        if (value > 60000) {
          return tell(
            context,
            tr('এক বেলায় ৬০ লিটারের বেশি লেখা যায় না', 'More than 60 litres at one milking cannot be written'),
          );
        }
        final right = await sure(
          context,
          title: '${TaskWords.animalName(cow)}: ${Units.litre(value)}',
          words: tr(
            'আগের বার ছিল ${Units.litre(before!)}। ঠিক আছে?',
            'Last time it was ${Units.litre(before)}. Is this right?',
          ),
          yes: tr('হ্যাঁ, ঠিক আছে', 'Yes, it is right'),
          no: tr('না, আবার লিখি', 'No, write again'),
        );
        if (!right || !mounted) return;
      }
      _ml[cow['id'] as String] = value;
    }
    HapticFeedback.lightImpact();
    if (_at < cows.length - 1) {
      _go(cows, _at + 1);
    } else {
      await _save(here, cows);
    }
  }

  void _go(List<Json> cows, int at) => setState(() {
    _at = at;
    final there = _ml[cows[at]['id']];
    _typed = there == null
        ? ''
        : NumberRow.show(there, 3).replaceAllMapped(RegExp('[০-৯]'), (m) => '${'০১২৩৪৫৬৭৮৯'.indexOf(m[0]!)}');
  });

  Future<void> _save(Here here, List<Json> cows) async {
    if (_ml.isEmpty) return tell(context, tr('অন্তত একটি গাভীর দুধ লিখুন', 'Write the milk of at least one cow'));
    final held = [
      for (final c in cows)
        if (_ml.containsKey(c['id']) && _held(here, c)) c,
    ];
    var mixed = false;
    if (held.isNotEmpty) {
      mixed = !await sure(
        context,
        title: tr('এই দুধ আলাদা রাখুন', 'Keep this milk apart'),
        words: tr(
          '${held.map(TaskWords.animalName).join(', ')}: ওষুধের মেয়াদ চলছে। এই দুধ বিক্রির ক্যানে যাবে না, ফেলা হিসেবে লেখা হবে।',
          '${held.map(TaskWords.animalName).join(', ')}: a medicine is still working. This milk must not go into the can for sale and is written as thrown away.',
        ),
        yes: tr('আলাদা রেখেছি', 'I kept it apart'),
        no: tr('ক্যানে মিশে গেছে', 'It is already in the can'),
        alarm: true,
      );
      if (!mounted) return;
    }
    here.write('milk.record', {
      'session': _session,
      'cows': [
        for (final c in cows)
          if (_ml[c['id']] case final int ml) {'animal_id': c['id'], 'ml': ml},
      ],
      if (mixed) 'mixed_held': true,
    }, day: _day);
    if (mixed) {
      await sure(
        context,
        title: tr('পুরো ক্যানের দুধ সন্দেহের মধ্যে', 'All the milk in this can is in doubt'),
        words: tr(
          'মালিক ও ডাক্তারের সঙ্গে কথা না বলে এই ক্যান বেচবেন না।',
          'Do not sell this can before the owner and the vet have decided.',
        ),
        yes: tr('বুঝেছি', 'I understand'),
        alarm: true,
      );
      if (!mounted) return;
    }
    finish(context);
  }

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), look = Look.of(context), on = look.onField;
    final cows = _cows(here), written = _written(here);
    if (_at >= cows.length) _at = 0;
    final top = PickRow<String>(
      choices: [
        (value: 'am', words: tr('সকাল', 'Morning'), icon: 'ui/sun'),
        (value: 'pm', words: tr('বিকাল', 'Evening'), icon: 'ui/moon-stars'),
      ],
      chosen: {_session},
      onTap: (s) => setState(() {
        _session = s;
        _ml.clear();
        _at = 0;
        _typed = '';
      }),
    );
    if (_all || cows.isEmpty) {
      return Sheet(
        about: 'milk.record',
        title: _all ? tr('মোট দুধ', 'All the milk') : tr('দুধ', 'Milk'),
        under: Say.when(_day, here.today),
        icon: 'farm/milk-can',
        dairy: true,
        foot: _all
            ? Go(
                tr('সেভ করুন', 'Save'),
                (_total ?? 0) > 0
                    ? () {
                        here.write('milk.record', {'session': _session, 'total_ml': _total}, day: _day);
                        finish(context);
                      }
                    : null,
              )
            : null,
        children: [
          top,
          DayRow(
            title: tr('কোন দিনের দুধ', 'Day of the milk'),
            day: _day,
            today: here.today,
            onChanged: (d) => setState(() => _day = d),
          ),
          if (_all)
            NumberRow(
              title: tr('মোট দুধ', 'All the milk'),
              icon: 'farm/milk-can',
              unit: tr('লিটার', 'litres'),
              value: _total,
              places: 3,
              must: true,
              onChanged: (v) => setState(() => _total = v),
            )
          else
            Empty(
              icon: 'farm/milk-can',
              title: written.isEmpty
                  ? tr('দুধের গাভী যোগ করা নেই', 'No cow in milk yet')
                  : tr('এই বেলার সব গাভীর দুধ লেখা হয়েছে', 'All cows are written for this milking'),
              words: written.isEmpty
                  ? tr('গাভী যোগ করলে একে একে সবার দুধ লেখা যাবে।', 'Add your cows to write their milk one by one.')
                  : tr(
                      'মোট ${Units.litre(written.values.fold(0, (a, b) => a + (b as int)))}',
                      '${Units.litre(written.values.fold(0, (a, b) => a + (b as int)))} in all',
                    ),
              go: written.isEmpty && here.can('batch.open') ? tr('গাভী যোগ করুন', 'Add a cow') : null,
              onGo: () => open(context, const AnimalPage()),
            ),
        ],
      );
    }
    if (_sort) return _SortPage(cows, () => setState(() => _sort = false));
    final cow = cows[_at], before = _last(here, cow);
    return Scaffold(
      body: Column(
        children: [
          Field(
            dairy: true,
            child: Column(
              children: [
                PageHead(
                  title: TaskWords.animalName(cow),
                  under: tr(
                    '${Say.number(cows.length)}টির মধ্যে ${Say.number(_at + 1)}, ${Say.when(_day, here.today)} ${_session == 'am' ? 'সকাল' : 'বিকাল'}',
                    '${_at + 1} of ${cows.length}, ${Say.when(_day, here.today)} ${_session == 'am' ? 'morning' : 'evening'}',
                  ),
                  icon: animalIcon(cow),
                  dairy: true,
                  onBack: () => Navigator.maybePop(context),
                  action: IconButton(
                    onPressed: () => setState(() => _sort = true),
                    constraints: const BoxConstraints(minWidth: 48, minHeight: 48),
                    icon: Pic('ui/list-checks', size: 26, color: on, label: tr('ক্রম সাজান', 'Change the order')),
                  ),
                ),
                Padding(
                  padding: const EdgeInsets.fromLTRB(20, 4, 20, 12),
                  child: Row(
                    crossAxisAlignment: CrossAxisAlignment.end,
                    children: [
                      Expanded(
                        child: Text(
                          before == null
                              ? tr('আগের বার লেখা নেই', 'Not written last time')
                              : tr('আগের বার ${Units.litre(before)}', 'Last time ${Units.litre(before)}'),
                          style: Words.body.copyWith(color: on),
                        ),
                      ),
                      Text(
                        _typed.isEmpty ? NumberRow.show(before ?? 0, 3) : Say.digits(_typed),
                        style: Words.main.copyWith(color: on.withValues(alpha: _typed.isEmpty ? .38 : 1)),
                      ),
                      Padding(
                        padding: const EdgeInsets.only(left: 8, bottom: 8),
                        child: Text(tr('লিটার', 'litres'), style: Words.body.copyWith(color: on)),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
          Expanded(
            child: Material(
              color: look.sheet,
              child: ListView(
                padding: EdgeInsets.zero,
                children: [
                  if (_held(here, cow))
                    Line(
                      held: true,
                      icon: 'farm/vial',
                      title: tr('এই দুধ আলাদা রাখুন', 'Keep this milk apart'),
                      under: tr(
                        'ওষুধের মেয়াদ চলছে, বিক্রির ক্যানে নয়',
                        'A medicine is still working. Not into the can for sale',
                      ),
                    ),
                  top,
                  for (final (i, c) in cows.indexed)
                    ColoredBox(
                      color: i == _at ? look.milk.withValues(alpha: .45) : Colors.transparent,
                      child: Line(
                        icon: animalIcon(c),
                        tint: look.dark ? const Color(0xff4d7596) : const Color(0xffa9cbe8),
                        title: TaskWords.animalName(c),
                        value: _ml[c['id']] == null ? tr('লিখুন', 'Write') : Units.litre(_ml[c['id']]!),
                        valueColor: _ml[c['id']] == null ? look.soft : null,
                        onTap: () => _go(cows, i),
                      ),
                    ),
                  Line(
                    icon: 'farm/milk-can',
                    title: tr('শুধু মোট দুধ লিখব', 'Write only the total'),
                    onTap: () => setState(() => _all = true),
                    last: true,
                  ),
                  DayRow(
                    title: tr('কোন দিনের দুধ', 'Day of the milk'),
                    day: _day,
                    today: here.today,
                    onChanged: (d) => setState(() => _day = d),
                  ),
                ],
              ),
            ),
          ),
          SafeArea(
            top: false,
            child: Keypad(
              value: null,
              onChanged: (_) {},
              onDigit: (d) {
                final point = _typed.indexOf('.');
                if (point >= 0 ? _typed.length - point < 3 : _typed.length < 2) setState(() => _typed = '$_typed$d');
              },
              onBack: () => setState(() => _typed = _typed.isEmpty ? '' : _typed.substring(0, _typed.length - 1)),
              onPoint: () {
                if (!_typed.contains('.')) setState(() => _typed = '${_typed.isEmpty ? '0' : _typed}.');
              },
              onNext: () => _next(here, cows),
              nextWords: _at < cows.length - 1 ? tr('পরের গাভী', 'Next cow') : tr('সেভ করুন', 'Save'),
              onYesterday: before == null
                  ? null
                  : () {
                      _ml[cow['id'] as String] = before;
                      _typed = '';
                      _next(here, cows);
                    },
            ),
          ),
        ],
      ),
    );
  }
}

String animalIcon(Json a) => switch ((a['species'], a['state'], a['sex'])) {
  ('buffalo', _, _) => 'farm/buffalo',
  ('goat', _, _) => 'farm/goat',
  ('sheep', _, _) => 'farm/sheep',
  (_, 'calf', _) => 'farm/calf',
  (_, 'heifer', _) => 'farm/heifer',
  (_, 'bull', _) || (_, _, 'm') => 'farm/bull',
  _ => 'farm/cow',
};

class _SortPage extends StatefulWidget {
  const _SortPage(this.cows, this.done);

  final List<Json> cows;
  final VoidCallback done;

  @override
  State<_SortPage> createState() => _SortPageState();
}

class _SortPageState extends State<_SortPage> {
  late final _cows = [...widget.cows];

  @override
  Widget build(BuildContext context) => Scaffold(
    body: Column(
      children: [
        Field(
          dairy: true,
          child: Padding(
            padding: const EdgeInsets.only(bottom: 16),
            child: PageHead(
              title: tr('দোহানোর ক্রম', 'Order of milking'),
              under: tr('টেনে ওপরে বা নিচে নিন', 'Pull up or down'),
              icon: 'farm/barn',
              dairy: true,
              onBack: widget.done,
            ),
          ),
        ),
        Expanded(
          child: Material(
            color: Look.of(context).sheet,
            child: ReorderableListView(
              padding: EdgeInsets.zero,
              onReorderItem: (from, to) => setState(() => _cows.insert(to, _cows.removeAt(from))),
              children: [
                for (final c in _cows)
                  Line(key: ValueKey(c['id']), icon: animalIcon(c), title: TaskWords.animalName(c)),
              ],
            ),
          ),
        ),
        SafeArea(
          top: false,
          child: Padding(
            padding: const EdgeInsets.fromLTRB(16, 10, 16, 10),
            child: Go(tr('এই ক্রম রাখুন', 'Keep this order'), () {
              final here = Here.read(context);
              here.write('milk.order', {
                'order': [for (final c in _cows) c['id']],
              });
              widget.done();
            }),
          ),
        ),
      ],
    ),
  );
}

// ---- birds

class WeighPage extends StatefulWidget {
  const WeighPage(this.batch, {super.key});

  final Json batch;

  @override
  State<WeighPage> createState() => _WeighPageState();
}

/// A sample, bird by bird. The average and how even the flock is stand there at once.
class _WeighPageState extends State<WeighPage> {
  final _weights = <int>[];
  int? _value;
  StreamSubscription<int>? _scale;
  bool _live = false;
  ScaleTrouble? _trouble;

  /// The number of the scale stands there like a typed one; the person decides when the bird sits still.
  void _listen() {
    unawaited(_scale?.cancel());
    setState(() {
      _live = false;
      _trouble = null;
      _scale = Here.read(context).phone.scale().listen(
        (g) => setState(() {
          _live = true;
          _value = g;
        }),
        onError: (Object why) => setState(() {
          _scale = null;
          _live = false;
          _trouble = why is ScaleTrouble ? why : ScaleTrouble.lost;
        }),
      );
    });
  }

  @override
  void dispose() {
    unawaited(_scale?.cancel());
    super.dispose();
  }

  Widget _scaleLine() => Line(
    icon: 'ui/bluetooth',
    title: _live
        ? tr('দাঁড়িপাল্লা যুক্ত আছে', 'The scale is connected')
        : _scale != null
        ? tr('দাঁড়িপাল্লা খোঁজা হচ্ছে', 'Looking for the scale')
        : tr('Bluetooth দাঁড়িপাল্লা', 'Bluetooth scale'),
    under: switch (_trouble) {
      ScaleTrouble.off => tr('ফোনের Bluetooth চালু করে আবার চাপ দিন', 'Turn on Bluetooth and tap again'),
      ScaleTrouble.notAllowed => tr(
        'অনুমতি নেই। ফোনের সেটিংসে এই অ্যাপকে Bluetooth দিন।',
        'Not allowed. Give this app Bluetooth in the settings of the phone.',
      ),
      ScaleTrouble.notFound => tr(
        'পাওয়া যায়নি। দাঁড়িপাল্লা চালু করে কাছে রাখুন, অথবা হাতে লিখুন।',
        'Not found. Turn the scale on and keep it near, or type the weights.',
      ),
      ScaleTrouble.lost => tr('সংযোগ কেটে গেছে। আবার চাপ দিন।', 'The connection broke. Tap to try again.'),
      null when _live => tr('মুরগি স্থির হলে "পরের মুরগি" চাপুন', 'When the bird sits still, press "Next bird"'),
      null when _scale != null => tr('চালু রেখে কাছে আনুন', 'Keep it on and near'),
      null => tr('থাকলে যুক্ত করুন, না থাকলে হাতে লিখুন', 'Connect one, or type the weights'),
    },
    onTap: _scale == null ? _listen : null,
    last: true,
  );

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), look = Look.of(context), on = look.onField;
    final sum = _weights.fold(0, (a, b) => a + b), avg = _weights.isEmpty ? null : Calc.ratio([sum], [_weights.length]);
    final even = avg == null || _weights.length < 10
        ? null
        : Calc.ratio([_weights.where((w) => (w - avg).abs() * 10 <= avg).length, 100], [_weights.length]);
    void add() {
      if (_value == null || _value == 0) return;
      setState(() {
        _weights.add(_value!);
        _value = null;
      });
    }

    return Scaffold(
      body: Column(
        children: [
          Field(
            dairy: false,
            child: Column(
              children: [
                PageHead(
                  title: tr('ওজন নেওয়া', 'Weighing'),
                  under: here.find('units', widget.batch['unit_id'])?['name'] as String?,
                  icon: 'farm/weigh',
                  onBack: () => Navigator.maybePop(context),
                  action: switch (Lessons.of(here.farm, 'weigh')) {
                    [final l, ...] => IconButton(
                      onPressed: () => open(context, LessonPage(l)),
                      constraints: const BoxConstraints(minWidth: 48, minHeight: 48),
                      icon: Pic('ui/graduation-cap', size: 26, color: on, label: l['title'] as String),
                    ),
                    _ => null,
                  },
                ),
                Padding(
                  padding: const EdgeInsets.fromLTRB(20, 8, 20, 12),
                  child: Row(
                    crossAxisAlignment: CrossAxisAlignment.end,
                    children: [
                      Expanded(
                        child: Text(
                          avg == null
                              ? tr('একটি করে মুরগির ওজন লিখুন', 'Write one bird at a time')
                              : '${tr('${Say.number(_weights.length)}টির গড় ${Say.number(avg)} গ্রাম', 'Average of ${_weights.length}: ${Say.number(avg)} g')}${even == null ? '' : tr('\nসমতা ${Say.number(even)}%', '\nUniformity $even%')}',
                          style: Words.strong.copyWith(color: on),
                        ),
                      ),
                      ConstrainedBox(
                        constraints: BoxConstraints(maxWidth: MediaQuery.sizeOf(context).width * .4),
                        child: FittedBox(
                          child: Text(
                            Say.number(_value ?? 0),
                            style: Words.main.copyWith(color: on.withValues(alpha: _value == null ? .38 : 1)),
                          ),
                        ),
                      ),
                      Padding(
                        padding: const EdgeInsets.only(left: 8, bottom: 8),
                        child: Text(tr('গ্রাম', 'g'), style: Words.body.copyWith(color: on)),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
          Expanded(
            child: Material(
              color: look.sheet,
              child: ListView(
                padding: const EdgeInsets.fromLTRB(16, 8, 16, 8),
                children: [
                  _scaleLine(),
                  Wrap(
                    spacing: 8,
                    runSpacing: 8,
                    children: [
                      for (final (i, w) in _weights.indexed)
                        ActionChip(
                          label: Text(Say.number(w), style: Words.strong.copyWith(color: look.ink)),
                          avatar: Pic('ui/x', size: 16, label: tr('বাদ দিন', 'Remove')),
                          backgroundColor: look.ground,
                          onPressed: () => setState(() => _weights.removeAt(i)),
                        ),
                    ],
                  ),
                  if (_weights.isNotEmpty)
                    Padding(
                      padding: const EdgeInsets.only(top: 16),
                      child: Quiet(tr('সেভ করুন', 'Save'), () {
                        here.write('batch.weigh', {'batch_id': widget.batch['id'], 'weights': _weights});
                        finish(context);
                      }, icon: 'ui/check'),
                    ),
                  if (_weights.isNotEmpty && _weights.length < 10)
                    Padding(
                      padding: const EdgeInsets.only(top: 10),
                      child: Text(
                        tr(
                          '১০টি বা বেশি মুরগি মাপলে সমতাও দেখা যাবে।',
                          'With 10 birds or more the uniformity shows too.',
                        ),
                        style: Words.small.copyWith(color: look.soft),
                      ),
                    ),
                ],
              ),
            ),
          ),
          SafeArea(
            top: false,
            child: Keypad(
              value: _value,
              most: 5,
              onChanged: (v) => setState(() => _value = v),
              onNext: add,
              nextWords: tr('পরের মুরগি', 'Next bird'),
            ),
          ),
        ],
      ),
    );
  }
}

/// Chicks in, or a batch that is already running with what happened before (F002, F019).
class PlacePage extends StatefulWidget {
  const PlacePage({super.key, this.unit, this.plan, this.chicks});

  final String? unit;

  /// The plan this batch came out of; it is done with the batch.
  final Json? plan;

  /// How many hatched in the own hatchery.
  final int? chicks;

  @override
  State<PlacePage> createState() => _PlacePageState();
}

class _PlacePageState extends State<PlacePage> {
  final _name = TextEditingController();
  final _shed = TextEditingController();
  late String? _unit = widget.unit;
  late String? _kind = widget.plan?['kind'] as String?;
  String? _breed;
  late String _day = Here.read(context).today;
  bool _running = false, _bill = false;
  late final _n = <String, int?>{'bought': widget.chicks ?? widget.plan?['birds'] as int?};
  final _pay = Pay();
  int get _price => _get('bought') * _get('price_p');

  int _get(String k) => _n[k] ?? 0;

  Future<void> _save(Here here, String kind) async {
    var unit = _unit == null ? null : here.find('units', _unit);
    if (unit != null && !const {'empty', 'ready', 'running'}.contains(unit['state'])) {
      final go = await sure(
        context,
        title: tr('শেডের বিরতি শেষ হয়নি', 'The shed has not rested yet'),
        words: tr(
          'পরিষ্কার ও খালি রাখার দিন শেষ না করে বাচ্চা তুললে আগের ব্যাচের রোগ থেকে যেতে পারে।',
          'Chicks that come before the shed was cleaned and empty can catch what the last batch had.',
        ),
        yes: tr('তবু তুলব', 'Go on anyway'),
        alarm: true,
      );
      if (!go || !mounted) return;
    }
    if (unit == null) {
      final id = Store.newId();
      here.write('unit.save', {'id': id, 'name': _shed.text.trim(), 'type': 'shed'});
      unit = here.find('units', id);
    }
    final id = Store.newId();
    here.write('batch.place', {
      'id': id,
      'unit_id': unit!['id'],
      'name': _name.text.trim().isEmpty ? '${Kinds.name(kind)}, ${Say.date(_day)}' : _name.text.trim(),
      'kind': kind,
      'breed': ?_breed,
      'bought': _get('bought'),
      if (_get('free') > 0) 'free': _get('free'),
      if (_get('way') > 0) 'dead_on_way': _get('way'),
      if (_get('chick_g') > 0) 'chick_g': _get('chick_g'),
      if (_get('price_p') > 0) ...{'price_p': _get('price_p'), ..._pay.data(_price)} else 'party_id': ?_pay.party,
      if (_running)
        'so_far': {
          'dead': _get('dead'),
          'culled': _get('culled'),
          'sold': _get('sold'),
          'sold_g': _get('sold_g'),
          'feed_g': _get('feed_kg') * 1000,
          if (here.can('see.money')) 'cost_p': _get('cost_p'),
          if (here.can('see.money')) 'income_p': _get('income_p'),
        },
      'before_ready': true,
    }, day: _day);
    if (here.find('batches', id)?['crowded'] == true) {
      await sure(
        context,
        title: tr('শেডে জায়গার চেয়ে বেশি পাখি', 'More birds than the shed holds'),
        words: tr(
          'লেখা হয়েছে। ভিড়ে গরম, ভেজা লিটার ও অসুখ বাড়ে। ধারণক্ষমতা দেখে নিন।',
          'It is written. A crowded shed gets hot and wet, and birds fall ill. Look at what the shed holds.',
        ),
        yes: tr('বুঝেছি', 'I understand'),
        alarm: true,
      );
      if (!mounted) return;
    }
    if (widget.plan != null) here.write('plan.end', {'id': widget.plan!['id'], 'state': 'done'});
    if (_bill) {
      await addNote(context, {'batch_id': id, 'work_date': _day});
      if (!mounted) return;
    }
    finish(context);
  }

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), sheds = here.list('units').where((u) => u['type'] == 'shed').toList();
    final kinds = here.kinds.where(Kinds.birds.contains).toList(), kind = _kind ?? kinds.firstOrNull ?? 'broiler';
    final breeds = here.list('breeds').where((b) => b['kind'] == kind).toList();
    final placed = _get('bought') + _get('free') - _get('way');
    final left = placed - (_running ? _get('dead') + _get('culled') + _get('sold') : 0);
    final full = Room.lacks(here.farm, 'batches', 1) ?? Room.lacks(here.farm, 'birds', left);
    final whole = tr('টি', 'birds'), taka = tr('টাকা', 'taka');
    NumberRow number(
      String key,
      String icon,
      String title,
      String unit, {
      int places = 0,
      bool must = false,
      String? under,
    }) => NumberRow(
      title: title,
      under: under,
      icon: icon,
      unit: unit,
      value: _n[key],
      places: places,
      must: must,
      onChanged: (v) => setState(() => _n[key] = v),
    );
    return Sheet(
      about: 'batch.place',
      title: tr('বাচ্চা তোলা', 'New chicks'),
      under: placed > 0 ? tr('শেডে থাকবে ${Say.number(left)}টি', '${Say.number(left)} birds in the shed') : null,
      icon: 'farm/chick',
      foot: Go(
        tr('সেভ করুন', 'Save'),
        full == null &&
                _get('bought') > 0 &&
                left >= 0 &&
                (_price == 0 || _pay.ok(_price)) &&
                (_unit != null || _shed.text.trim().isNotEmpty)
            ? () => _save(here, kind)
            : null,
      ),
      children: [
        if (full != null) Small(full),
        if (kinds.length > 1)
          PickRow<String>(
            title: tr('কোন পাখি?', 'Which birds?'),
            choices: [for (final k in kinds) (value: k, words: Kinds.name(k), icon: Kinds.icon(k))],
            chosen: {kind},
            onTap: (k) => setState(() {
              _kind = k;
              _breed = null;
            }),
          ),
        if (sheds.isNotEmpty)
          PickRow<String?>(
            title: tr('কোন শেডে?', 'Into which shed?'),
            choices: [
              for (final u in sheds) (value: u['id'] as String, words: u['name'] as String, icon: 'farm/shed'),
              (value: null, words: tr('নতুন শেড', 'New shed'), icon: 'ui/plus'),
            ],
            chosen: {_unit},
            onTap: (u) => setState(() => _unit = u),
          ),
        if (_unit == null)
          TextRow(
            title: tr('শেডের নাম', 'Name of the shed'),
            hint: tr('যেমন: উত্তরের শেড', 'Such as: North shed'),
            text: _shed..addListener(_typed),
          ),
        PickRow<bool>(
          choices: [
            (value: false, words: tr('নতুন বাচ্চা', 'New chicks'), icon: 'farm/chick'),
            (value: true, words: tr('আগে থেকে চলছে', 'Already running'), icon: Kinds.icon(kind)),
          ],
          chosen: {_running},
          onTap: (v) => setState(() => _running = v),
        ),
        DayRow(
          title: tr('কোন দিন তোলা', 'Day they came'),
          day: _day,
          today: here.today,
          onChanged: (d) => setState(() => _day = d),
        ),
        number('bought', 'farm/chick', tr('কেনা বাচ্চা', 'Chicks bought'), whole, must: true),
        number('free', 'ui/plus', tr('ফ্রি বাচ্চা', 'Free chicks'), whole),
        number('way', 'ui/truck', tr('পথে মরেছে', 'Died on the way'), whole),
        if (here.can('buy')) number('price_p', 'ui/coins', tr('একটির দাম', 'Price of one'), taka, places: 2),
        if (_price > 0)
          PayPart(_pay, amount: _price, kind: 'hatchery', onChanged: () => setState(() {}))
        else
          PartyRow(kind: 'hatchery', chosen: _pay.party, onChanged: (p) => setState(() => _pay.party = p)),
        Line(
          icon: _bill ? 'ui/check-circle' : 'ui/camera',
          title: tr('চালানের ছবি রাখব', 'Keep a photo of the bill'),
          under: _bill ? tr('সেভ করার পর ছবি তুলবেন', 'You take it after saving') : null,
          value: _bill ? tr('হ্যাঁ', 'Yes') : tr('না', 'No'),
          onTap: () => setState(() => _bill = !_bill),
        ),
        number('chick_g', 'farm/weigh', tr('একটির গড় ওজন', 'Average weight of one'), tr('গ্রাম', 'g')),
        if (breeds.isNotEmpty)
          PickRow<String>(
            title: tr('জাত', 'Breed'),
            choices: [for (final b in breeds) (value: b['code'] as String, words: b['name'] as String, icon: null)],
            chosen: {?_breed},
            onTap: (b) => setState(() => _breed = _breed == b ? null : b),
          ),
        if (_running) ...[
          Over(tr('আজ পর্যন্ত মোট', 'All of it until today')),
          number('dead', 'ui/x', tr('মরেছে', 'Died'), whole),
          number('culled', 'ui/x', tr('বাতিল', 'Culled'), whole),
          number('sold', 'ui/hand-coins', tr('বিক্রি হয়েছে', 'Sold'), whole),
          if (_get('sold') > 0)
            number('sold_g', 'farm/weigh', tr('বিক্রির ওজন', 'Weight sold'), tr('কেজি', 'kg'), places: 3),
          number('feed_kg', 'farm/feed-sack', tr('খাদ্য লেগেছে', 'Feed used'), tr('কেজি', 'kg')),
          if (here.can('see.money'))
            number(
              'cost_p',
              'ui/coins',
              tr('মোট খরচ, বাচ্চার দাম বাদে', 'All costs, without the chicks'),
              taka,
              places: 2,
            ),
          if (here.can('see.money') && _get('sold') > 0)
            number('income_p', 'ui/wallet', tr('বিক্রির টাকা', 'Money from sales'), taka, places: 2),
        ],
        TextRow(title: tr('ব্যাচের নাম', 'Name of the batch'), hint: tr('না দিলেও চলে', 'Optional'), text: _name),
        const SizedBox(height: 16),
      ],
    );
  }

  void _typed() => setState(() {});
}

// ---- animals

class AnimalPage extends StatefulWidget {
  const AnimalPage({super.key, this.animal, this.unit});

  final Json? animal;
  final String? unit;

  @override
  State<AnimalPage> createState() => _AnimalPageState();
}

class _AnimalPageState extends State<AnimalPage> {
  late final Map<String, TextEditingController> _text = {
    for (final k in const ['name', 'tag', 'chip', 'breed', 'father'])
      k: TextEditingController(text: widget.animal?[k] as String?)..addListener(() => setState(() {})),
  };
  late String? _species = widget.animal?['species'] as String?, _state = widget.animal?['state'] as String?;
  late String? _unit = widget.animal?['unit_id'] as String? ?? widget.unit,
      _born = widget.animal?['born_on'] as String?,
      _calved = widget.animal?['calved_on'] as String?,
      _mother = widget.animal?['mother_id'] as String?;
  late String _sex = widget.animal?['sex'] as String? ?? 'f';
  late int? _times = widget.animal?['lactation'] as int?;
  int? _price;
  final _pay = Pay();

  static const _states = ['milking', 'dry', 'open', 'heifer', 'calf', 'bull'];

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), old = widget.animal;
    final species = <String>{
      for (final k in here.kinds)
        ...switch (k) {
          'dairy' || 'fattening' => ['cow'],
          'buffalo' || 'goat' || 'sheep' => [k],
          _ => const <String>[],
        },
    }.toList();
    final mine = _species ?? species.firstOrNull ?? 'cow';
    final state = _state ?? (here.kinds.contains('fattening') && !here.kinds.contains('dairy') ? 'bull' : 'milking');
    final sex = old != null ? _sex : (state == 'bull' ? 'm' : (state == 'calf' ? _sex : 'f'));
    final barns = here.list('units').where((u) => u['type'] != 'shed').toList();
    final mothers = here
        .list('animals')
        .where((a) => a['sex'] == 'f' && a['species'] == mine && a['state'] != 'calf' && a['id'] != old?['id'])
        .toList();
    // What a calving wrote here is changed only by correcting that entry.
    final written = here.list('calvings').any((c) => c['animal_id'] == old?['id']);
    final was = sex == 'f' && !const {'calf', 'heifer'}.contains(state) && !written;
    String? said(String k) => _text[k]!.text.trim().isEmpty ? null : _text[k]!.text.trim();
    final price = _price ?? 0, first = '${int.parse(here.today.substring(0, 4)) - 20}-01-01';
    final full = old == null ? Room.lacks(here.farm, 'cattle', 1) : null;
    return Sheet(
      title: old == null ? tr('নতুন পশু', 'New animal') : TaskWords.animalName(old),
      icon: animalIcon({'species': mine, 'state': state, 'sex': sex}),
      dairy: true,
      foot: Go(
        tr('সেভ করুন', 'Save'),
        full != null || (said('name') == null && said('tag') == null) || !_pay.ok(price)
            ? null
            : () {
                here.write('animal.save', {
                  'id': old?['id'] ?? Store.newId(),
                  'species': mine,
                  'sex': sex,
                  for (final k in _text.keys) k: said(k),
                  'born_on': _born,
                  'unit_id': _unit,
                  'mother_id': _mother,
                  'state': state,
                  if (was) ...{'calved_on': _calved, 'lactation': _times ?? 0},
                  if (price > 0) ...{'price_p': price, ..._pay.data(price)},
                });
                finish(context);
              },
      ),
      children: [
        if (full != null) Small(full),
        if (species.length > 1 && old == null)
          PickRow<String>(
            choices: [
              for (final s in species)
                (value: s, words: s == 'cow' ? tr('গরু', 'Cattle') : Kinds.name(s), icon: 'farm/$s'),
            ],
            chosen: {mine},
            onTap: (s) => setState(() => _species = s),
          ),
        TextRow(title: tr('নাম', 'Name'), hint: tr('যেমন: লক্ষ্মী', 'Such as: Lakshmi'), text: _text['name']!),
        TextRow(
          title: tr('কানের ট্যাগ', 'Ear tag'),
          hint: tr('নাম বা ট্যাগ, একটি দিলেই চলে', 'A name or a tag is enough'),
          text: _text['tag']!,
        ),
        if (old == null)
          PickRow<String>(
            title: tr('এখন কী অবস্থায়?', 'What is it now?'),
            choices: [
              for (final s in _states)
                (value: s, words: _stateOf(mine, s), icon: animalIcon({'species': mine, 'state': s, 'sex': 'f'})),
            ],
            chosen: {state},
            onTap: (s) => setState(() => _state = s),
          ),
        if (old == null && state == 'calf')
          PickRow<String>(
            choices: [
              (value: 'f', words: tr('মাদি', 'Female'), icon: null),
              (value: 'm', words: tr('মর্দা', 'Male'), icon: null),
            ],
            chosen: {_sex},
            onTap: (s) => setState(() => _sex = s),
          ),
        if (was) ...[
          DayRow(
            title: tr('শেষ প্রসবের দিন', 'Day of the last calving'),
            under: tr('এটি থেকেই গাভীর চক্র ও দুধের রেখা শুরু', 'Her turn and the line of her milk begin there'),
            day: _calved,
            today: here.today,
            first: first,
            onChanged: (d) => setState(() => _calved = d),
          ),
          NumberRow(
            title: tr('এ পর্যন্ত কতবার প্রসব', 'Calvings until now'),
            icon: 'farm/calf',
            unit: tr('বার', 'times'),
            value: _times,
            onChanged: (v) => setState(() => _times = v == null || v > 20 ? null : v),
          ),
        ],
        if (barns.isNotEmpty)
          PickRow<String>(
            title: tr('কোন গোয়ালে?', 'In which barn?'),
            choices: [for (final b in barns) (value: b['id'] as String, words: b['name'] as String, icon: 'farm/barn')],
            chosen: {?_unit},
            onTap: (u) => setState(() => _unit = _unit == u ? null : u),
          ),
        DayRow(
          title: tr('জন্মের দিন', 'Day of birth'),
          day: _born,
          today: here.today,
          first: first,
          onChanged: (d) => setState(() => _born = d),
        ),
        TextRow(title: tr('জাত', 'Breed'), hint: tr('না দিলেও চলে', 'Optional'), text: _text['breed']!),
        if (mothers.isNotEmpty)
          Line(
            icon: 'farm/cow',
            title: tr('মা', 'Mother'),
            value: _mother == null
                ? tr('না দিলেও চলে', 'Optional')
                : TaskWords.animalName(Herd.find(here.farm, _mother) ?? const {}),
            valueColor: _mother == null ? Look.of(context).soft : null,
            onTap: () => chooseAnimal(
              context,
              mothers,
              title: tr('মা কোনটি?', 'Which is the mother?'),
              go: (a) => setState(() => _mother = _mother == a['id'] ? null : a['id'] as String),
            ),
          ),
        TextRow(
          title: tr('বাবা', 'Father'),
          hint: tr('ষাঁড়ের নাম বা স্ট্র নম্বর', 'Name of the bull or number of the straw'),
          text: _text['father']!,
        ),
        TextRow(
          title: tr('চিপ বা RFID নম্বর', 'Number of the chip or RFID'),
          hint: tr('রিডার দিয়ে পড়লে এখানে বসবে', 'A reader types it here'),
          text: _text['chip']!,
        ),
        if (old == null && here.can('buy')) ...[
          NumberRow(
            title: tr('কেনা দাম', 'Price paid'),
            icon: 'ui/coins',
            unit: tr('টাকা', 'taka'),
            places: 2,
            value: _price,
            onChanged: (v) => setState(() => _price = v),
          ),
          if (price > 0) PayPart(_pay, amount: price, kind: 'dealer', onChanged: () => setState(() {})),
        ],
        const SizedBox(height: 16),
      ],
    );
  }

  static String _stateOf(String species, String state) => species == 'goat' && state == 'bull'
      ? tr('পাঁঠা', 'Buck')
      : (species == 'sheep' && state == 'bull' ? tr('ভেড়া (মর্দা)', 'Ram') : StateWords.animal(state));
}

/// Picks one animal out of a list that can be searched.
void chooseAnimal(
  BuildContext context,
  List<Json> animals, {
  required String title,
  required ValueChanged<Json> go,
  VoidCallback? scan,
}) {
  if (animals.length == 1) return go(animals.single);
  showModalBottomSheet<void>(
    context: context,
    isScrollControlled: true,
    constraints: roomAbove(context),
    backgroundColor: Look.of(context).sheet,
    builder: (sheet) => _ChooseAnimal(animals, title, go, scan),
  );
}

class _ChooseAnimal extends StatefulWidget {
  const _ChooseAnimal(this.animals, this.title, this.go, this.scan);

  final List<Json> animals;
  final String title;
  final ValueChanged<Json> go;
  final VoidCallback? scan;

  @override
  State<_ChooseAnimal> createState() => _ChooseAnimalState();
}

class _ChooseAnimalState extends State<_ChooseAnimal> {
  final _find = TextEditingController();

  @override
  Widget build(BuildContext context) {
    final shown = [
      for (final a in widget.animals)
        if (animalFits(a, _find.text)) a,
    ];
    return SafeArea(
      child: Padding(
        padding: EdgeInsets.only(bottom: MediaQuery.viewInsetsOf(context).bottom),
        child: ConstrainedBox(
          constraints: BoxConstraints(maxHeight: MediaQuery.sizeOf(context).height * .75),
          child: ListView(
            shrinkWrap: true,
            children: [
              Over(widget.title),
              if (widget.animals.length > 8)
                TextRow(
                  title: tr('নাম বা ট্যাগ খুঁজুন', 'Find a name or tag'),
                  text: _find,
                  onChanged: (_) => setState(() {}),
                ),
              if (widget.scan != null)
                Line(
                  icon: 'ui/qr-code',
                  title: tr('ট্যাগ স্ক্যান', 'Scan a tag'),
                  onTap: () {
                    Navigator.pop(context);
                    widget.scan!();
                  },
                ),
              for (final (i, a) in shown.indexed)
                Line(
                  icon: animalIcon(a),
                  title: TaskWords.animalName(a),
                  under: a['name'] != null && a['tag'] != null ? tr('ট্যাগ ${a['tag']}', 'Tag ${a['tag']}') : null,
                  last: i == shown.length - 1,
                  onTap: () {
                    Navigator.pop(context);
                    widget.go(a);
                  },
                ),
            ],
          ),
        ),
      ),
    );
  }
}

/// The name or tag as somebody types it, with Bangla or English digits.
bool animalFits(Json a, String text) =>
    text.trim().isEmpty ||
    '${a['name'] ?? ''} ${a['tag'] ?? ''} ${Say.digits('${a['tag'] ?? ''}', bangla: true)}'.toLowerCase().contains(
      text.trim().toLowerCase(),
    );

// ---- sheds, tasks, money

class UnitPage extends StatefulWidget {
  const UnitPage({super.key, this.unit, this.type});

  final Json? unit;
  final String? type;

  @override
  State<UnitPage> createState() => _UnitPageState();
}

class _UnitPageState extends State<UnitPage> {
  late final _name = TextEditingController(text: widget.unit?['name'] as String?)..addListener(() => setState(() {}));
  late String _type = widget.unit?['type'] as String? ?? widget.type ?? (Here.read(context).birds ? 'shed' : 'barn');
  late String? _floor = widget.unit?['floor'] as String?;
  late int? _capacity = widget.unit?['capacity'] as int?;
  late int? _long = _feet(widget.unit?['length_cm'] as int?), _wide = _feet(widget.unit?['width_cm'] as int?);

  // A foot is 30.48 cm. Kept as centimetres, shown as whole feet.
  static int? _feet(int? cm) => cm == null ? null : Calc.ratio([cm, 100], [3048]);
  static int? _cm(int? feet) => feet == null ? null : Calc.ratio([feet, 3048], [100]);

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), feet = tr('ফুট', 'feet');
    return Sheet(
      title: widget.unit == null
          ? (_type == 'shed' ? tr('নতুন শেড', 'New shed') : tr('নতুন গোয়াল', 'New barn'))
          : widget.unit!['name'] as String,
      under: _long != null && _wide != null
          ? tr('${Say.number(_long! * _wide!)} বর্গফুট', '${Say.number(_long! * _wide!)} square feet')
          : null,
      icon: _type == 'shed' ? 'farm/shed' : 'farm/barn',
      dairy: _type != 'shed',
      foot: Go(
        tr('সেভ করুন', 'Save'),
        _name.text.trim().isEmpty
            ? null
            : () {
                here.write('unit.save', {
                  'id': widget.unit?['id'] ?? Store.newId(),
                  'name': _name.text.trim(),
                  'type': _type,
                  'floor': _type == 'shed' ? _floor : null,
                  'capacity': _capacity,
                  'length_cm': _cm(_long),
                  'width_cm': _cm(_wide),
                });
                finish(context);
              },
      ),
      children: [
        if (widget.unit == null && here.birds && here.cattle)
          PickRow<String>(
            choices: [
              (value: 'shed', words: tr('মুরগির শেড', 'Shed for birds'), icon: 'farm/shed'),
              (value: 'barn', words: tr('গোয়াল', 'Barn'), icon: 'farm/barn'),
            ],
            chosen: {_type},
            onTap: (t) => setState(() => _type = t),
          ),
        TextRow(title: tr('নাম', 'Name'), hint: tr('যেমন: উত্তরের শেড', 'Such as: North shed'), text: _name),
        if (_type == 'shed')
          PickRow<String>(
            choices: [
              (value: 'floor', words: tr('মেঝে', 'Floor'), icon: null),
              (value: 'cage', words: tr('খাঁচা', 'Cages'), icon: null),
            ],
            chosen: {?_floor},
            onTap: (f) => setState(() => _floor = f),
          ),
        NumberRow(
          title: tr('কতটি ধরে', 'How many it holds'),
          under: tr('এর বেশি হলে সতর্ক করবে', 'You are warned when there are more'),
          icon: 'ui/squares-four',
          unit: tr('টি', 'animals'),
          value: _capacity,
          onChanged: (v) => setState(() => _capacity = v == 0 ? null : v),
        ),
        NumberRow(
          title: tr('লম্বা', 'Length'),
          icon: 'ui/map-trifold',
          unit: feet,
          value: _long,
          onChanged: (v) => setState(() => _long = v == 0 ? null : v),
        ),
        NumberRow(
          title: tr('চওড়া', 'Width'),
          icon: 'ui/map-trifold',
          unit: feet,
          value: _wide,
          onChanged: (v) => setState(() => _wide = v == 0 ? null : v),
        ),
        const SizedBox(height: 16),
      ],
    );
  }
}

class TaskPage extends StatefulWidget {
  const TaskPage({super.key});

  @override
  State<TaskPage> createState() => _TaskPageState();
}

class _TaskPageState extends State<TaskPage> {
  final _title = TextEditingController();
  late String _day = Here.read(context).today;
  String? _time, _unit, _group;
  int? _repeat, _for;

  @override
  void initState() {
    super.initState();
    _title.addListener(() => setState(() {}));
  }

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), people = here.list('people');
    return Sheet(
      title: tr('নিজের কাজ', 'Own task'),
      icon: 'ui/calendar-check',
      foot: Go(
        tr('সেভ করুন', 'Save'),
        _title.text.trim().isEmpty
            ? null
            : () {
                here.write('task.save', {
                  'id': Store.newId(),
                  'title': _title.text.trim(),
                  'due_on': _day,
                  'time': ?_time,
                  'repeat_days': ?_repeat,
                  'unit_id': ?_unit,
                  'group': ?_group,
                  'for_id': ?_for,
                });
                finish(context);
              },
      ),
      children: [
        TextRow(
          title: tr('কী করতে হবে', 'What is to be done'),
          hint: tr('যেমন: চুন দেওয়া', 'Such as: spread lime'),
          text: _title,
        ),
        DayRow(
          title: tr('কোন দিন', 'Which day'),
          day: _day,
          today: here.today,
          ahead: true,
          onChanged: (d) => setState(() => _day = d),
        ),
        Line(
          icon: 'ui/bell',
          title: tr('কয়টায় মনে করাবে', 'Remind me at'),
          value: _time == null ? tr('সকাল ৯:০০', '9:00 am') : Say.clock(_time!),
          onTap: () async {
            final t = await showTimePicker(context: context, initialTime: const TimeOfDay(hour: 9, minute: 0));
            if (t != null) setState(() => _time = '${'${t.hour}'.padLeft(2, '0')}:${'${t.minute}'.padLeft(2, '0')}');
          },
        ),
        PickRow<int?>(
          title: tr('আবার হবে?', 'Again?'),
          choices: [
            (value: null, words: tr('একবারই', 'Once'), icon: null),
            (value: 1, words: tr('প্রতিদিন', 'Every day'), icon: null),
            (value: 7, words: tr('প্রতি সপ্তাহে', 'Every week'), icon: null),
            (value: 30, words: tr('৩০ দিন পর পর', 'Every 30 days'), icon: null),
          ],
          chosen: {_repeat},
          onTap: (r) => setState(() => _repeat = r),
        ),
        if (here.list('units').isNotEmpty)
          PickRow<String>(
            title: tr('কোথায়?', 'Where?'),
            choices: [
              for (final u in here.list('units'))
                (
                  value: u['id'] as String,
                  words: u['name'] as String,
                  icon: u['type'] == 'shed' ? 'farm/shed' : 'farm/barn',
                ),
            ],
            chosen: {?_unit},
            onTap: (u) => setState(() => _unit = _unit == u ? null : u),
          ),
        if (here.list('animals').length > 1)
          PickRow<String>(
            title: tr('কোন দলের জন্য?', 'For which group?'),
            choices: [for (final g in Herd.groups) (value: g, words: HerdWords.group(g), icon: HerdWords.groupIcon(g))],
            chosen: {?_group},
            onTap: (g) => setState(() => _group = _group == g ? null : g),
          ),
        if (people.length > 1)
          PickRow<int>(
            title: tr('কার দায়িত্ব?', 'Whose task?'),
            choices: [
              for (final p in people) (value: p['id'] as int, words: p['name'] as String, icon: 'ui/user-circle'),
            ],
            chosen: {?_for},
            onTap: (p) => setState(() => _for = _for == p ? null : p),
          ),
        const SizedBox(height: 16),
      ],
    );
  }
}

class ExpensePage extends StatefulWidget {
  const ExpensePage({super.key, this.batch});

  final String? batch;

  @override
  State<ExpensePage> createState() => _ExpensePageState();
}

class _ExpensePageState extends State<ExpensePage> {
  String? _kind;
  int? _amount;
  String _account = 'cash';
  late final Set<String> _for = {?widget.batch};
  late String _day = Here.read(context).today;
  final _note = TextEditingController();

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), batches = here.list('batches');
    return Sheet(
      about: 'expense.add',
      title: tr('খরচ', 'Expense'),
      icon: 'ui/hand-coins',
      foot: Go(
        tr('সেভ করুন', 'Save'),
        _kind == null || (_amount ?? 0) == 0
            ? null
            : () {
                here.write('expense.add', {
                  'kind': _kind,
                  'amount_p': _amount,
                  'account': _account,
                  if (_for.length == 1) 'batch_id': _for.single,
                  // Shared by the birds that are there now.
                  if (_for.length > 1)
                    'shares': [
                      for (final b in batches)
                        if (_for.contains(b['id'])) {'batch_id': b['id'], 'weight': (b['figures'] as Json)['left']},
                    ],
                  if (_note.text.trim().isNotEmpty) 'note': _note.text.trim(),
                }, day: _day);
                finish(context);
              },
      ),
      children: [
        NumberRow(
          title: tr('কত টাকা', 'How much'),
          icon: 'ui/coins',
          unit: tr('টাকা', 'taka'),
          places: 2,
          must: true,
          value: _amount,
          onChanged: (v) => setState(() => _amount = v),
        ),
        PickRow<String>(
          title: tr('কিসের খরচ?', 'What for?'),
          choices: [for (final k in MoneyWords.expenses) (value: k, words: MoneyWords.expense(k), icon: null)],
          chosen: {?_kind},
          onTap: (k) => setState(() => _kind = k),
        ),
        if (batches.isNotEmpty)
          PickRow<String>(
            title: tr(
              'কোন ব্যাচের? একাধিক বাছলে পাখির সংখ্যায় ভাগ হবে',
              'For which batch? With several it is shared by the number of birds',
            ),
            choices: [
              for (final b in batches)
                (value: b['id'] as String, words: b['name'] as String, icon: Kinds.icon(b['kind'] as String)),
            ],
            chosen: _for,
            many: true,
            onTap: (b) => setState(() => _for.contains(b) ? _for.remove(b) : _for.add(b)),
          ),
        PickRow<String>(
          title: tr('কোথা থেকে দিলেন?', 'Paid from'),
          choices: [for (final a in MoneyWords.purses) (value: a, words: MoneyWords.purse(a), icon: null)],
          chosen: {_account},
          onTap: (a) => setState(() => _account = a),
        ),
        DayRow(
          title: tr('কোন দিন', 'Which day'),
          day: _day,
          today: here.today,
          onChanged: (d) => setState(() => _day = d),
        ),
        TextRow(title: tr('মনে রাখার কথা', 'Note'), hint: tr('না দিলেও চলে', 'Optional'), text: _note),
        const SizedBox(height: 16),
      ],
    );
  }
}

/// What was there at the start, what the owner puts in or takes out, or from one purse to another. Neither cost nor income.
class PursePage extends StatefulWidget {
  const PursePage({super.key});

  @override
  State<PursePage> createState() => _PursePageState();
}

class _PursePageState extends State<PursePage> {
  String _way = 'in', _purse = 'cash', _to = 'bank';
  int? _amount;
  late String _day = Here.read(context).today;

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context);
    List<Choice<String>> purses({String? but}) => [
      for (final a in MoneyWords.purses)
        if (a != but) (value: a, words: MoneyWords.purse(a), icon: null),
    ];
    return Sheet(
      about: 'purse.move',
      title: tr('জমা, তোলা ও সরানো', 'Put in, take out, move'),
      icon: 'ui/wallet',
      foot: Go(
        tr('সেভ করুন', 'Save'),
        (_amount ?? 0) == 0
            ? null
            : () {
                here.write('purse.move', {
                  'from': _way == 'in' ? 'owner' : _purse,
                  'to': _way == 'in' ? _purse : (_way == 'out' ? 'owner' : _to),
                  'amount_p': _amount,
                }, day: _day);
                finish(context);
              },
      ),
      children: [
        PickRow<String>(
          choices: [
            (value: 'in', words: tr('শুরুর টাকা বা জমা', 'At the start, or put in'), icon: 'ui/arrow-down'),
            (value: 'out', words: tr('মালিক তুললেন', 'Owner takes out'), icon: 'ui/arrow-up'),
            (
              value: 'move',
              words: tr('এক জায়গা থেকে আরেক জায়গায়', 'From one to another'),
              icon: 'ui/arrows-clockwise',
            ),
          ],
          chosen: {_way},
          onTap: (w) => setState(() => _way = w),
        ),
        NumberRow(
          title: tr('কত টাকা', 'How much'),
          icon: 'ui/coins',
          unit: tr('টাকা', 'taka'),
          places: 2,
          must: true,
          value: _amount,
          onChanged: (v) => setState(() => _amount = v),
        ),
        PickRow<String>(
          title: _way == 'in' ? tr('কোথায় রাখলেন?', 'Where does it go?') : tr('কোথা থেকে?', 'From where?'),
          choices: purses(),
          chosen: {_purse},
          onTap: (p) => setState(() {
            _purse = p;
            if (_to == p) _to = MoneyWords.purses.firstWhere((x) => x != p);
          }),
        ),
        if (_way == 'move')
          PickRow<String>(
            title: tr('কোথায় গেল?', 'Where to?'),
            choices: purses(but: _purse),
            chosen: {_to},
            onTap: (p) => setState(() => _to = p),
          ),
        DayRow(
          title: tr('কোন দিন', 'Which day'),
          day: _day,
          today: here.today,
          onChanged: (d) => setState(() => _day = d),
        ),
        const SizedBox(height: 16),
      ],
    );
  }
}

/// Feed that came in. The first one also makes the thing itself, so that a new farm needs no list first.
class BuyFeedPage extends StatefulWidget {
  const BuyFeedPage({super.key, this.item});

  final String? item;

  @override
  State<BuyFeedPage> createState() => _BuyFeedPageState();
}

class _BuyFeedPageState extends State<BuyFeedPage> {
  late String? _item =
      widget.item ?? Here.read(context).list('items').where((i) => i['kind'] == 'feed').firstOrNull?['id'] as String?;
  final _name = TextEditingController();
  int? _bags, _bagKg, _cost;
  String _account = 'cash';
  late String _day = Here.read(context).today;

  @override
  void initState() {
    super.initState();
    _name.addListener(() => setState(() {}));
  }

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), feeds = here.list('items').where((i) => i['kind'] == 'feed').toList();
    final item = here.find('items', _item);
    final bag = _bagKg == null ? ((item?['pack'] as int?) ?? here.units.bagG) : _bagKg! * 1000;
    final ready = (_bags ?? 0) > 0 && bag > 0 && (_cost ?? 0) > 0 && (item != null || _name.text.trim().isNotEmpty);
    return Sheet(
      about: 'stock.buy',
      title: tr('খাদ্য কেনা', 'Feed bought'),
      under: (_bags ?? 0) > 0 && (_cost ?? 0) > 0
          ? tr(
              'প্রতি কেজি ${Say.taka(Calc.costPerKg(costP: _cost!, weightG: _bags! * bag)!)}',
              '${Say.taka(Calc.costPerKg(costP: _cost!, weightG: _bags! * bag)!)} per kg',
            )
          : null,
      icon: 'farm/feed-sack',
      foot: Go(
        tr('সেভ করুন', 'Save'),
        !ready
            ? null
            : () {
                var id = item?['id'] as String?;
                if (id == null) {
                  here.write('item.save', {
                    'id': id = Store.newId(),
                    'kind': 'feed',
                    'name': _name.text.trim(),
                    'pack': bag,
                  });
                }
                here.write('stock.buy', {
                  'item_id': id,
                  'qty': _bags! * bag,
                  'cost_p': _cost,
                  'account': _account,
                }, day: _day);
                finish(context);
              },
      ),
      children: [
        if (feeds.isNotEmpty)
          PickRow<String?>(
            title: tr('কোন খাদ্য?', 'Which feed?'),
            choices: [
              for (final f in feeds) (value: f['id'] as String, words: f['name'] as String, icon: null),
              (value: null, words: tr('নতুন খাদ্য', 'New feed'), icon: 'ui/plus'),
            ],
            chosen: {_item},
            onTap: (i) => setState(() => _item = i),
          ),
        if (_item == null)
          TextRow(
            title: tr('খাদ্যের নাম', 'Name of the feed'),
            hint: tr('যেমন: ব্রয়লার স্টার্টার', 'Such as: Broiler starter'),
            text: _name,
          ),
        NumberRow(
          title: tr('কত বস্তা', 'How many bags'),
          icon: 'farm/feed-sack',
          unit: tr('বস্তা', 'bags'),
          must: true,
          value: _bags,
          onChanged: (v) => setState(() => _bags = v),
        ),
        NumberRow(
          title: tr('এক বস্তায়', 'One bag holds'),
          icon: 'farm/weigh',
          unit: tr('কেজি', 'kg'),
          value: bag ~/ 1000,
          onChanged: (v) => setState(() => _bagKg = v),
        ),
        NumberRow(
          title: tr('মোট দাম', 'Price of all'),
          icon: 'ui/coins',
          unit: tr('টাকা', 'taka'),
          places: 2,
          must: true,
          value: _cost,
          onChanged: (v) => setState(() => _cost = v),
        ),
        PickRow<String>(
          title: tr('কোথা থেকে দিলেন?', 'Paid from'),
          choices: [for (final a in MoneyWords.purses) (value: a, words: MoneyWords.purse(a), icon: null)],
          chosen: {_account},
          onTap: (a) => setState(() => _account = a),
        ),
        DayRow(
          title: tr('কোন দিন', 'Which day'),
          day: _day,
          today: here.today,
          onChanged: (d) => setState(() => _day = d),
        ),
        const SizedBox(height: 16),
      ],
    );
  }
}
