import 'package:farm_core/farm_core.dart';
import 'package:material_ui/material_ui.dart';

import 'form.dart';
import 'here.dart';
import 'look.dart';
import 'parts.dart';
import 'sale.dart';
import 'work.dart';

/// Batches to come (F029).
class PlansPage extends StatelessWidget {
  const PlansPage({super.key});

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), plans = here.list('plans');
    return Sheet(
      title: tr('ব্যাচ পরিকল্পনা', 'Batch plans'),
      icon: 'ui/calendar-check',
      foot: here.can('batch.open')
          ? Go(tr('নতুন পরিকল্পনা', 'New plan'), () => open(context, const PlanPage()), icon: 'ui/plus')
          : null,
      children: [
        if (plans.isEmpty)
          Empty(
            icon: 'ui/calendar-check',
            title: tr('কোনো পরিকল্পনা নেই', 'No plans yet'),
            words: tr(
              'কবে বেচতে চান বলুন, কবে বাচ্চা তুলতে হবে আর কত টাকা লাগবে তা দেখাবে।',
              'Say when you want to sell, and see when the chicks have to come and what it takes.',
            ),
          ),
        for (final p in plans)
          Line(
            icon: Kinds.icon(p['kind'] as String),
            title: p['title'] as String? ?? Kinds.name(p['kind'] as String),
            under: tr(
              '${Say.date(p['place_on'] as String)} তোলা, ${Say.date(p['sell_on'] as String)} বিক্রি',
              'In on ${Say.date(p['place_on'] as String)}, sold on ${Say.date(p['sell_on'] as String)}',
            ),
            value: birds(p['birds'] as int),
            onTap: here.can('batch.open')
                ? () => showModalBottomSheet<void>(
                    context: context,
                    backgroundColor: Look.of(context).sheet,
                    builder: (sheet) => SafeArea(
                      child: Column(
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          const SizedBox(height: 10),
                          Line(
                            icon: 'farm/chick',
                            title: tr('এই পরিকল্পনায় বাচ্চা তুলুন', 'Put the chicks in'),
                            onTap: () {
                              Navigator.pop(sheet);
                              open(context, PlacePage(unit: p['unit_id'] as String?, plan: p));
                            },
                          ),
                          Line(
                            icon: 'ui/pencil-simple-line',
                            title: tr('বদলান', 'Change it'),
                            onTap: () {
                              Navigator.pop(sheet);
                              open(context, PlanPage(plan: p));
                            },
                          ),
                          Line(
                            icon: 'ui/trash',
                            title: tr('বাদ দিন', 'Drop it'),
                            last: true,
                            onTap: () {
                              Navigator.pop(sheet);
                              here.write('plan.end', {'id': p['id'], 'state': 'dropped'});
                            },
                          ),
                        ],
                      ),
                    ),
                  )
                : null,
          ),
      ],
    );
  }
}

class PlanPage extends StatefulWidget {
  const PlanPage({super.key, this.plan});

  final Json? plan;

  @override
  State<PlanPage> createState() => _PlanPageState();
}

class _PlanPageState extends State<PlanPage> {
  late String? _kind = widget.plan?['kind'] as String?, _title = widget.plan?['title'] as String?;
  late String? _sell = widget.plan?['sell_on'] as String?, _unit = widget.plan?['unit_id'] as String?;
  late int? _birds = widget.plan?['birds'] as int?;
  int? _each;
  late int? _days = widget.plan == null
      ? null
      : Calc.ageDays(placedOn: widget.plan!['place_on'] as String, on: widget.plan!['sell_on'] as String);

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), look = Look.of(context);
    final kinds = here.kinds.where(Kinds.birds.contains).toList(), kind = _kind ?? kinds.firstOrNull ?? 'broiler';
    final feasts = BatchPlans.feasts(here.today).take(3).toList();
    final s = _sell == null
        ? null
        : BatchPlans.suggest(here.farm, kind: kind, sellOn: _sell!, birds: _birds ?? 0, days: _days);
    final place = s?['place_on'] as String?, late = s?['late'] == true, each = _each ?? s?['each_p'] as int?;
    final cost = each == null || _birds == null ? null : each * _birds!;
    final own = BatchPlans.suggest(here.farm, kind: kind, sellOn: here.today, birds: 1);
    // The shed has to be empty and rested before that day.
    final busy = here.list('batches').where((b) => b['unit_id'] == _unit).firstOrNull;
    return Sheet(
      title: tr('ব্যাচ পরিকল্পনা', 'Plan a batch'),
      icon: 'ui/calendar-check',
      top: place == null
          ? null
          : MainNumber(
              over: tr('বাচ্চা তুলতে হবে', 'The chicks have to come on'),
              number: Say.date(place),
              under: [
                late ? tr('এই তারিখ পার হয়ে গেছে', 'That day has passed') : Say.weekday(place),
                if (cost != null)
                  tr('লাগবে প্রায় ${Say.taka(cost, short: true)}', 'about ${Say.taka(cost, short: true)} needed'),
              ].join(', '),
            ),
      foot: Go(
        tr('সেভ করুন', 'Save'),
        place == null || late || (_birds ?? 0) < 1
            ? null
            : () {
                here.write('plan.save', {
                  'id': widget.plan?['id'] ?? Store.newId(),
                  'kind': kind,
                  'birds': _birds,
                  'place_on': place,
                  'sell_on': _sell,
                  'title': ?_title,
                  'unit_id': ?_unit,
                  'cost_p': ?cost,
                });
                finish(context);
              },
      ),
      children: [
        if (kinds.length > 1)
          PickRow<String>(
            choices: [for (final k in kinds) (value: k, words: Kinds.name(k), icon: Kinds.icon(k))],
            chosen: {kind},
            onTap: (k) => setState(() => _kind = k),
          ),
        PickRow<String>(
          title: tr('কোন সময়ের জন্য?', 'For which time?'),
          choices: [
            for (final f in feasts)
              (value: f['on'] as String, words: '${f['name']}, ${Say.date(f['on'] as String)}', icon: 'ui/moon-stars'),
          ],
          chosen: {?_sell},
          onTap: (on) => setState(() {
            // Buyers come some days before the feast.
            _sell = on;
            _title = feasts.firstWhere((f) => f['on'] == on)['name'] as String;
          }),
        ),
        Padding(
          padding: const EdgeInsets.fromLTRB(20, 2, 20, 6),
          child: Text(
            tr('চাঁদ দেখার ওপর তারিখ এক-দুই দিন এদিক-ওদিক হতে পারে।', 'The moon can move these days by one or two.'),
            style: Words.small.copyWith(color: look.soft),
          ),
        ),
        DayRow(
          title: tr('বিক্রির দিন', 'Day of the sale'),
          day: _sell ?? here.today,
          today: here.today,
          ahead: true,
          onChanged: (d) => setState(() => _sell = d),
        ),
        NumberRow(
          title: tr('কয়টি', 'How many'),
          icon: 'farm/chick',
          unit: tr('টি', 'birds'),
          must: true,
          value: _birds,
          onChanged: (v) => setState(() => _birds = v),
        ),
        NumberRow(
          title: tr('কত দিনে বেচার মতো হয়', 'Days until they can be sold'),
          under: own['days'] == null
              ? tr('আপনার শেষ হওয়া ব্যাচ নেই, তাই নিজে লিখুন', 'No finished batch of yours yet, so write it')
              : tr(
                  'আপনার শেষ ${Say.number(own['batches'] as int)}টি ব্যাচে গড়ে ${Say.days(own['days'] as int)}',
                  '${Say.days(own['days'] as int)} on average in your last ${own['batches']}',
                ),
          icon: 'ui/calendar-blank',
          unit: tr('দিন', 'days'),
          must: true,
          value: _days ?? own['days'] as int?,
          onChanged: (v) => setState(() => _days = v),
        ),
        if (here.can('see.money'))
          NumberRow(
            title: tr('একটি মুরগিতে মোট খরচ', 'All costs of one bird'),
            under: own['each_p'] == null
                ? tr('বাচ্চা, খাদ্য ও বাকি সব', 'Chick, feed and everything else')
                : tr('আপনার আগের ব্যাচের গড়', 'Average of your earlier batches'),
            icon: 'ui/coins',
            unit: tr('টাকা', 'taka'),
            places: 2,
            value: each,
            onChanged: (v) => setState(() => _each = v),
          ),
        if (here.list('units').any((u) => u['type'] == 'shed'))
          PickRow<String>(
            title: tr('কোন শেডে?', 'In which shed?'),
            choices: [
              for (final u in here.list('units').where((u) => u['type'] == 'shed'))
                (value: u['id'] as String, words: u['name'] as String, icon: 'farm/shed'),
            ],
            chosen: {?_unit},
            onTap: (u) => setState(() => _unit = _unit == u ? null : u),
          ),
        if (busy != null)
          Padding(
            padding: const EdgeInsets.fromLTRB(20, 4, 20, 4),
            child: Text(
              tr(
                'এই শেডে এখন ${busy['name']} আছে। তার আগে বিক্রি, পরিষ্কার ও খালি রাখার দিন হিসাবে ধরুন।',
                '${busy['name']} is in this shed now. Leave days to sell it, to clean and to rest.',
              ),
              style: Words.body.copyWith(color: look.watch),
            ),
          ),
        const SizedBox(height: 16),
      ],
    );
  }
}

/// The small hatchery (F038).
class HatchesPage extends StatelessWidget {
  const HatchesPage({super.key});

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), hatches = here.list('hatches');
    return Sheet(
      title: tr('হ্যাচারি', 'Hatchery'),
      icon: 'farm/hatch',
      foot: here.can('batch.open')
          ? Go(tr('ডিম বসান', 'Set eggs'), () => open(context, const HatchPage()), icon: 'farm/egg')
          : null,
      children: [
        if (hatches.isEmpty)
          Empty(
            icon: 'farm/hatch',
            title: tr('এখনও ডিম বসানো হয়নি', 'No eggs set yet'),
            words: tr(
              'ডিম বসালে পরীক্ষা আর ফোটার দিন আজকের কাজে মনে করাবে, শেষে ফোটার হার দেখাবে।',
              'Set eggs, and the day to look through them and the day of hatching come up by themselves.',
            ),
          ),
        for (final h in hatches)
          () {
            final r = Hatching.of(h), out = h['hatched_on'] as String?;
            return Line(
              icon: out == null ? 'farm/candle-egg' : 'farm/hatch',
              title:
                  h['name'] as String? ??
                  '${Hatching.name(h['species'] as String)}, ${Say.date(h['set_on'] as String)}',
              under: out != null
                  ? tr(
                      '${Say.number(h['eggs'] as int)}টির মধ্যে ${Say.number(h['hatched'] as int)}টি ফুটেছে',
                      '${Say.number(h['hatched'] as int)} of ${Say.number(h['eggs'] as int)} hatched',
                    )
                  : tr(
                      '${Say.number(h['eggs'] as int)}টি ডিম, ফোটার দিন ${Say.when(r['out_on'] as String, here.today)}',
                      '${Say.number(h['eggs'] as int)} eggs, hatching ${Say.when(r['out_on'] as String, here.today)}',
                    ),
              value: r['of_all_x10'] == null ? null : '${Say.fixed(r['of_all_x10'] as int, 1)}%',
              onTap: () => open(context, HatchView(h['id'] as String)),
            );
          }(),
      ],
    );
  }
}

class HatchPage extends StatefulWidget {
  const HatchPage({super.key});

  @override
  State<HatchPage> createState() => _HatchPageState();
}

class _HatchPageState extends State<HatchPage> {
  String _species = 'hen';
  int? _eggs, _days, _check = 7;
  String? _batch;
  final _name = TextEditingController();
  late String _day = Here.read(context).today;

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), days = _days ?? Hatching.days[_species]!;
    int store(Json b) => switch ((b['figures'] as Json)['egg_store']) {
      final Map m => m['good'] as int? ?? 0,
      _ => 0,
    };
    final own = here.list('batches').where((b) => store(b) > 0).toList();
    final mine = own.where((b) => b['id'] == _batch).firstOrNull;
    final short = mine != null && (_eggs ?? 0) > store(mine);
    return Sheet(
      title: tr('ডিম বসানো', 'Set eggs'),
      icon: 'farm/hatch',
      top: MainNumber(
        over: tr('ফোটার দিন', 'Day of hatching'),
        number: Say.date(Calc.addDays(_day, days)),
        under: Say.weekday(Calc.addDays(_day, days)),
      ),
      foot: Go(
        tr('সেভ করুন', 'Save'),
        (_eggs ?? 0) < 1 || short || days < 10 || days > 60 || (_check ?? 0) < 1 || _check! >= days
            ? null
            : () {
                here.write('hatch.save', {
                  'id': Store.newId(),
                  'species': _species,
                  'eggs': _eggs,
                  'days': days,
                  'check_day': _check,
                  'batch_id': ?_batch,
                  if (_name.text.trim().isNotEmpty) 'name': _name.text.trim(),
                }, day: _day);
                finish(context);
              },
      ),
      children: [
        PickRow<String>(
          choices: [
            for (final s in Hatching.species)
              (
                value: s,
                words: Hatching.name(s),
                icon: const {'hen': 'farm/layer', 'duck': 'farm/duck', 'quail': 'farm/quail', 'other': 'farm/egg'}[s],
              ),
          ],
          chosen: {_species},
          onTap: (s) => setState(() {
            _species = s;
            _days = null;
          }),
        ),
        NumberRow(
          title: tr('কয়টি ডিম', 'How many eggs'),
          under: mine == null
              ? null
              : tr('মজুদে ভালো ডিম ${Say.number(store(mine))}টি', '${Say.number(store(mine))} good eggs in store'),
          icon: 'farm/egg',
          unit: tr('টি', 'eggs'),
          must: true,
          value: _eggs,
          onChanged: (v) => setState(() => _eggs = v),
        ),
        if (own.isNotEmpty)
          PickRow<String?>(
            title: tr('ডিম কোথাকার?', 'Whose eggs?'),
            choices: [
              (value: null, words: tr('কেনা', 'Bought'), icon: null),
              for (final b in own)
                (value: b['id'] as String, words: b['name'] as String, icon: Kinds.icon(b['kind'] as String)),
            ],
            chosen: {_batch},
            onTap: (b) => setState(() => _batch = b),
          ),
        NumberRow(
          title: tr('কত দিনে ফোটে', 'Days until hatching'),
          under: tr('জাত ধরে বদলাতে পারেন', 'Change it for your breed'),
          icon: 'ui/calendar-blank',
          unit: tr('দিন', 'days'),
          value: days,
          onChanged: (v) => setState(() => _days = v),
        ),
        NumberRow(
          title: tr('কত দিনে আলোয় ধরে দেখবেন', 'Day to look through the eggs'),
          icon: 'farm/candle-egg',
          unit: tr('দিন', 'days'),
          value: _check,
          onChanged: (v) => setState(() => _check = v),
        ),
        DayRow(
          title: tr('বসানোর দিন', 'Day they were set'),
          day: _day,
          today: here.today,
          onChanged: (d) => setState(() => _day = d),
        ),
        TextRow(title: tr('নাম', 'Name'), hint: tr('না দিলেও চলে', 'Optional'), text: _name),
        const SizedBox(height: 16),
      ],
    );
  }
}

class HatchView extends StatelessWidget {
  const HatchView(this.id, {super.key});

  final String id;

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), h = here.find('hatches', id);
    if (h == null) return const Gone();
    final r = Hatching.of(h), out = h['hatched_on'] != null, checked = h['checked_on'] != null;
    Line rate(String title, String key) =>
        Line(icon: 'ui/chart-line-up', title: title, value: '${Say.fixed(r[key] as int, 1)}%');
    return Sheet(
      title: h['name'] as String? ?? Hatching.name(h['species'] as String),
      under: tr('${Say.date(h['set_on'] as String)} বসানো', 'Set on ${Say.date(h['set_on'] as String)}'),
      icon: 'farm/hatch',
      top: MainNumber(
        over: out ? tr('ফোটার হার', 'Hatched') : tr('ফোটার দিন', 'Day of hatching'),
        number: out ? '${Say.fixed(r['of_all_x10'] as int, 1)}%' : Say.date(r['out_on'] as String),
        under: out
            ? tr('${Say.number(h['hatched'] as int)}টি বাচ্চা', '${Say.number(h['hatched'] as int)} chicks')
            : tr('${Say.number(r['left'] as int)}টি ডিম আছে', '${Say.number(r['left'] as int)} eggs left'),
      ),
      foot: out
          ? (here.can('batch.open') && (h['hatched'] as int) > 0
                ? Go(
                    tr('বাচ্চা শেডে তুলুন', 'Put the chicks in a shed'),
                    () => open(context, PlacePage(chicks: h['hatched'] as int)),
                    icon: 'farm/chick',
                  )
                : null)
          : (here.can('daily')
                ? Go(
                    tr('ফোটার হিসাব লিখুন', 'Write the hatch'),
                    () => open(context, HatchCount(id, out: true)),
                    icon: 'farm/hatch',
                  )
                : null),
      children: [
        Line(icon: 'farm/egg', title: tr('বসানো ডিম', 'Eggs set'), value: birds(h['eggs'] as int)),
        if (!out && here.can('daily'))
          Line(
            icon: 'farm/candle-egg',
            title: checked
                ? tr('পরীক্ষা আবার লিখুন', 'Write the check again')
                : tr('আলোয় ধরে পরীক্ষা', 'Look through the eggs'),
            under: Say.when(r['check_on'] as String, here.today),
            onTap: () => open(context, HatchCount(id, out: false)),
          ),
        if (checked) ...[
          Line(icon: 'ui/x', title: tr('অনুর্বর', 'Not fertile'), value: birds(h['clear'] as int)),
          Line(icon: 'ui/x', title: tr('নষ্ট হয়েছে', 'Dead'), value: birds(h['dead'] as int)),
          rate(tr('উর্বর ডিম', 'Fertile eggs'), 'fertile_x10'),
        ],
        if (out) ...[
          rate(tr('সব ডিমের মধ্যে ফুটেছে', 'Hatched of all eggs'), 'of_all_x10'),
          if (r['of_fertile_x10'] != null)
            rate(tr('উর্বর ডিমের মধ্যে ফুটেছে', 'Hatched of the fertile'), 'of_fertile_x10'),
          if ((h['weak'] as int? ?? 0) > 0)
            Line(icon: 'farm/chick', title: tr('দুর্বল বাচ্চা', 'Weak chicks'), value: birds(h['weak'] as int)),
        ],
        const SizedBox(height: 20),
      ],
    );
  }
}

/// The numbers of the check, or of the hatch.
class HatchCount extends StatefulWidget {
  const HatchCount(this.id, {super.key, required this.out});

  final String id;
  final bool out;

  @override
  State<HatchCount> createState() => _HatchCountState();
}

class _HatchCountState extends State<HatchCount> {
  int? _a, _b;

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), h = here.find('hatches', widget.id);
    if (h == null) return const Gone();
    final most = widget.out ? Hatching.of(h)['left'] as int : h['eggs'] as int;
    final bad = widget.out ? (_a ?? 0) > most || (_b ?? 0) > (_a ?? 0) : (_a ?? 0) + (_b ?? 0) > most;
    NumberRow row(String title, int? value, ValueChanged<int?> set, {bool must = false}) => NumberRow(
      title: title,
      icon: widget.out ? 'farm/chick' : 'farm/egg',
      unit: tr('টি', ''),
      must: must,
      value: value,
      onChanged: (v) => setState(() => set(v)),
    );
    return Sheet(
      title: widget.out ? tr('বাচ্চা ফুটেছে', 'The hatch') : tr('ডিম পরীক্ষা', 'Look through the eggs'),
      under: tr('${Say.number(most)}টি ডিমের মধ্যে', 'Of ${Say.number(most)} eggs'),
      icon: widget.out ? 'farm/hatch' : 'farm/candle-egg',
      foot: Go(
        tr('সেভ করুন', 'Save'),
        bad || _a == null
            ? null
            : () {
                widget.out
                    ? here.write('hatch.out', {'id': widget.id, 'hatched': _a, 'weak': ?_b})
                    : here.write('hatch.check', {'id': widget.id, 'clear': _a, 'dead': _b ?? 0});
                finish(context);
              },
      ),
      children: [
        if (widget.out) ...[
          row(tr('কয়টি ফুটেছে', 'How many hatched'), _a, (v) => _a = v, must: true),
          row(tr('এর মধ্যে দুর্বল', 'Weak ones among them'), _b, (v) => _b = v),
        ] else ...[
          row(tr('অনুর্বর, ভেতর পরিষ্কার', 'Not fertile, clear inside'), _a, (v) => _a = v, must: true),
          row(tr('নষ্ট, রক্তের দাগ বা কালো', 'Dead, a ring of blood or dark'), _b, (v) => _b = v),
        ],
        if (bad)
          Padding(
            padding: const EdgeInsets.all(20),
            child: Text(
              tr('যোগফল ডিমের চেয়ে বেশি। মিলিয়ে নিন।', 'More than there were eggs. Check the numbers.'),
              style: Words.body.copyWith(color: Look.of(context).alarm),
            ),
          ),
        const SizedBox(height: 16),
      ],
    );
  }
}
