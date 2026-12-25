import 'dart:math';

import 'package:farm_core/farm_core.dart';
import 'package:material_ui/material_ui.dart';

import 'form.dart';
import 'here.dart';
import 'look.dart';
import 'parts.dart';
import 'pay.dart';
import 'sale.dart';
import 'work.dart';

/// Eggs of one shed, as often a day as they are collected (F031). In trays and single eggs.
class CollectPage extends StatefulWidget {
  const CollectPage(this.batch, {super.key});

  final String batch;

  @override
  State<CollectPage> createState() => _CollectPageState();
}

class _CollectPageState extends State<CollectPage> {
  int? _trays;
  final _n = <String, int?>{};
  late String _day = Here.read(context).today;

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), batch = here.find('batches', widget.batch);
    if (batch == null) return const Gone();
    const tray = 30;
    final good = (_trays ?? 0) * tray + (_n['good'] ?? 0);
    final sum = good + (_n['cracked'] ?? 0) + (_n['small'] ?? 0) + (_n['dirty'] ?? 0);
    final before = dayOf(batch, _day)?['eggs'] as int? ?? 0, hens = Birds.each(batch, here.today)[_day] ?? 0;
    NumberRow row(String key, String icon, String title) => NumberRow(
      title: title,
      icon: icon,
      unit: tr('টি', 'eggs'),
      value: _n[key],
      onChanged: (v) => setState(() => _n[key] = v),
    );
    return Sheet(
      about: 'eggs.collect',
      title: tr('ডিম তোলা', 'Collect eggs'),
      under: here.find('units', batch['unit_id'])?['name'] as String?,
      icon: 'farm/egg',
      top: MainNumber(
        over: before == 0
            ? tr('এবার তুলেছেন', 'This time')
            : tr(
                'এবার তুলেছেন, সেদিন আগে ${here.units.egg(before)}',
                'This time, after ${here.units.egg(before)} that day',
              ),
        number: tr('${Say.number(sum)}টি', Say.number(sum)),
        under: sum + before == 0 || hens == 0
            ? null
            : tr(
                'সারা দিনে ১০০ মুরগিতে ${Say.fixed(Calc.layRateX10(eggs: sum + before, hens: hens)!, 1)}টি',
                '${Say.fixed(Calc.layRateX10(eggs: sum + before, hens: hens)!, 1)} for 100 hens on that day',
              ),
      ),
      foot: Go(
        tr('সেভ করুন', 'Save'),
        sum == 0 || sum + before > hens * 2
            ? null
            : () {
                here.write('eggs.collect', {
                  'batch_id': widget.batch,
                  'good': good,
                  for (final g in const ['cracked', 'small', 'dirty'])
                    if ((_n[g] ?? 0) > 0) g: _n[g],
                }, day: _day);
                finish(context);
              },
      ),
      children: [
        if (sum + before > hens * 2)
          Padding(
            padding: const EdgeInsets.fromLTRB(20, 16, 20, 4),
            child: Text(
              tr(
                'মুরগির চেয়ে ডিম অনেক বেশি। ট্রে আর খোলা ডিম আলাদা করে লিখেছেন কি না দেখুন।',
                'Far more eggs than hens. Look whether trays and single eggs stand in the right line.',
              ),
              style: Words.body.copyWith(color: Look.of(context).alarm),
            ),
          ),
        NumberRow(
          title: tr('ভালো ডিম, ট্রে', 'Good eggs, trays'),
          under: tr('এক ট্রেতে ৩০টি', '30 in a tray'),
          icon: 'farm/egg-tray',
          unit: tr('ট্রে', 'trays'),
          value: _trays,
          onChanged: (v) => setState(() => _trays = v),
        ),
        row('good', 'farm/egg', tr('ভালো ডিম, খোলা', 'Good eggs, single')),
        row('cracked', 'farm/egg', tr('ফাটা', 'Cracked')),
        row('small', 'farm/egg', tr('ছোট', 'Small')),
        row('dirty', 'farm/egg', tr('নোংরা', 'Dirty')),
        DayRow(
          title: tr('কোন দিন', 'Which day'),
          day: _day,
          today: here.today,
          first: batch['placed_on'] as String,
          onChanged: (d) => setState(() => _day = d),
        ),
        const SizedBox(height: 16),
      ],
    );
  }
}

/// Eggs leave the store: sold, eaten at home, or broken (F037). The oldest go first.
class EggOutPage extends StatefulWidget {
  const EggOutPage(this.batch, {super.key});

  final String batch;

  @override
  State<EggOutPage> createState() => _EggOutPageState();
}

class _EggOutPageState extends State<EggOutPage> {
  String _way = 'sold', _grade = 'good';
  late String _unit = Here.read(context).units.eggUnit;
  int? _count, _price;
  final _pay = Pay(), _reason = TextEditingController();
  late String _day = Here.read(context).today;

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), batch = here.find('batches', widget.batch);
    if (batch == null) return const Gone();
    final store = (batch['figures'] as Json)['egg_store'], each = Units.eggs[_unit]!;
    int have(String g) => store is Map ? store[g] as int? ?? 0 : 0;
    final pieces = (_count ?? 0) * each, sold = _way == 'sold';
    // Kept for 1,000 eggs, so that the price of a hali or a tray keeps its paisa.
    final price = _price == null ? null : Calc.ratio([_price!, 1000], [each]);
    final amount = !sold || price == null ? 0 : Calc.amount(qty: pieces, priceP: price);
    final holds = _way == 'broken'
        ? const <Json>[]
        : Holds.on(here.list('holds'), product: 'egg', date: _day, batchId: widget.batch);
    final short = pieces > have(_grade);
    final oldest = Eggs.lots(batch).where((l) => l['grade'] == _grade).firstOrNull?['on'] as String?;
    final cost = Eggs.cost(batch, here.today)?['each_p'] as int?;
    final ready =
        pieces > 0 && !short && HoldPart.ok(here, holds, _reason) && (!sold || (_price != null && _pay.ok(amount)));
    return Sheet(
      about: 'eggs.out',
      title: tr('ডিম বিক্রি বা ব্যবহার', 'Sell or use eggs'),
      under: batch['name'] as String,
      icon: 'farm/egg-tray',
      top: sold
          ? MainNumber(
              over: tr('মোট দাম', 'Together'),
              number: Say.taka(amount, short: true),
              under: cost == null || _price == null
                  ? null
                  : tr(
                      'একটির দাম ${Say.taka(Calc.ratio([_price!], [each]))}, খরচ ${Say.taka(cost)}',
                      'One brings ${Say.taka(Calc.ratio([_price!], [each]))} and cost ${Say.taka(cost)}',
                    ),
            )
          : null,
      foot: Go(
        tr('সেভ করুন', 'Save'),
        !ready
            ? null
            : () {
                here.write('eggs.out', {
                  'batch_id': widget.batch,
                  'grade': _grade,
                  'pieces': pieces,
                  'way': _way,
                  if (sold) ...{'price_p': price, ..._pay.data(amount)},
                  if (holds.isNotEmpty) 'override_reason': _reason.text.trim(),
                }, day: _day);
                finish(context);
              },
      ),
      children: [
        PickRow<String>(
          choices: [
            (value: 'sold', words: tr('বিক্রি', 'Sold'), icon: 'ui/hand-coins'),
            (value: 'home', words: tr('নিজে খাওয়া', 'Used at home'), icon: 'ui/house-line'),
            (value: 'broken', words: tr('ভেঙে গেছে', 'Broken'), icon: 'ui/x'),
          ],
          chosen: {_way},
          onTap: (w) => setState(() => _way = w),
        ),
        HoldPart(holds: holds, product: 'egg', reason: _reason, onChanged: () => setState(() {})),
        PickRow<String>(
          title: tr('কোন ডিম?', 'Which eggs?'),
          choices: [
            for (final g in Eggs.grades)
              if (have(g) > 0 || g == _grade)
                (value: g, words: '${Eggs.grade(g)}, ${here.units.egg(have(g))}', icon: null),
          ],
          chosen: {_grade},
          onTap: (g) => setState(() => _grade = g),
        ),
        PickRow<String>(
          title: tr('কোন এককে?', 'In which unit?'),
          choices: [
            for (final u in Units.eggs.keys)
              (value: u, words: u == 'piece' ? tr('একটি করে', 'Single') : Units.eggName(u), icon: null),
          ],
          chosen: {_unit},
          onTap: (u) => setState(() => _unit = u),
        ),
        NumberRow(
          title: tr('কত', 'How many'),
          under: short
              ? tr('মজুদে আছে ${here.units.egg(have(_grade))}', 'The store has ${here.units.egg(have(_grade))}')
              : (oldest == null
                    ? null
                    : tr('আগে ${Say.date(oldest)}-এর ডিম দিন', 'Take the eggs of ${Say.date(oldest)} first')),
          icon: 'farm/egg',
          unit: Units.eggName(_unit),
          must: true,
          value: _count,
          onChanged: (v) => setState(() => _count = v),
        ),
        if (sold) ...[
          NumberRow(
            title: _unit == 'piece'
                ? tr('একটির দাম', 'Price of one')
                : tr('এক ${Units.eggName(_unit)}র দাম', 'Price of one ${Units.eggName(_unit)}'),
            icon: 'ui/coins',
            unit: tr('টাকা', 'taka'),
            places: 2,
            must: true,
            value: _price,
            onChanged: (v) => setState(() => _price = v),
          ),
          PayPart(_pay, amount: amount, kind: 'buyer', onChanged: () => setState(() {})),
        ],
        DayRow(
          title: tr('কোন দিন', 'Which day'),
          day: _day,
          today: here.today,
          first: batch['placed_on'] as String,
          onChanged: (d) => setState(() => _day = d),
        ),
        const SizedBox(height: 16),
      ],
    );
  }
}

/// The laying flock (F032 to F036): the rate, one egg, the store, the light, and until when it pays.
class LayingPage extends StatelessWidget {
  const LayingPage(this.batch, {super.key});

  final String batch;

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), look = Look.of(context), b = here.find('batches', batch);
    if (b == null) return const Gone();
    final rates = Eggs.rates(b, here.today), last = rates.lastOrNull, cost = Eggs.cost(b, here.today);
    final standards = here.farm['standards'],
        standard = standards is Map ? standards['${b['standard_id']}'] as Json? : null;
    final weeks = Eggs.weeks(b, standard), lots = Eggs.lots(b), light = Eggs.light(b, here.today);
    final price = int.tryParse(here.store.choice('egg:$batch') ?? '');
    final cull = here.can('see.money') ? Eggs.cull(b, here.today, price) : null;
    return Sheet(
      title: tr('ডিমের হিসাব', 'Eggs'),
      under: b['name'] as String,
      icon: 'farm/egg',
      top: last == null
          ? Padding(
              padding: const EdgeInsets.fromLTRB(20, 14, 20, 0),
              child: Text(
                tr('প্রথম ডিম তোলা লিখলে এখানে হার আসবে।', 'The rate comes here with the first eggs.'),
                style: Words.title.copyWith(color: look.onField),
              ),
            )
          : Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                MainNumber(
                  over: tr(
                    '${Say.when(last['on'] as String, here.today)}, ১০০ মুরগিতে',
                    '${Say.when(last['on'] as String, here.today)}, for 100 hens',
                  ),
                  number: tr('${Say.fixed(last['alive_x10'] as int, 1)}টি', Say.fixed(last['alive_x10'] as int, 1)),
                  under: last['start_x10'] == null
                      ? null
                      : tr(
                          'শুরুর মুরগি ধরে ${Say.fixed(last['start_x10'] as int, 1)}',
                          '${Say.fixed(last['start_x10'] as int, 1)} by the hens at the start',
                        ),
                ),
                if (weeks.length > 1) LayLine(weeks),
              ],
            ),
      foot: here.can('daily')
          ? Go(tr('ডিম তুলুন', 'Collect eggs'), () => open(context, CollectPage(batch)), icon: 'farm/egg')
          : null,
      children: [
        Over(tr('মজুদ', 'In store')),
        if (lots.isEmpty)
          Padding(
            padding: const EdgeInsets.fromLTRB(20, 0, 20, 8),
            child: Text(tr('মজুদে ডিম নেই।', 'No eggs in store.'), style: Words.body.copyWith(color: look.soft)),
          ),
        for (final g in Eggs.grades)
          if (lots.where((l) => l['grade'] == g).toList() case final own when own.isNotEmpty)
            Line(
              icon: g == 'good' ? 'farm/egg-tray' : 'farm/egg',
              title: Eggs.grade(g),
              under: tr('সবচেয়ে পুরোনো: ${_since(here, own.first)}', 'The oldest: ${_since(here, own.first)}'),
              value: here.units.egg(own.fold(0, (a, l) => a + (l['n'] as int))),
              onTap: () => open(context, LotsPage(batch, g)),
            ),
        if (here.can('sell') && lots.isNotEmpty)
          Line(
            icon: 'ui/hand-coins',
            title: tr('ডিম বিক্রি বা ব্যবহার', 'Sell or use eggs'),
            onTap: () => open(context, EggOutPage(batch)),
          ),
        if (cost != null) ...[
          Over(tr('একটি ডিমের খরচ', 'Cost of one egg')),
          Line(
            icon: 'farm/egg',
            title: cost['each_p'] == null ? tr('ডিম লেখা নেই', 'No eggs written') : Say.taka(cost['each_p'] as int),
            under: cost['rear_p'] == null
                ? tr(
                    'মুরগির দামের ভাগ এতে নেই। কত মাস ডিম দেবে লিখলে যোগ হবে।',
                    'Without the part of rearing the hens. Write how many months they lay, and it is added.',
                  )
                : tr(
                    'শেষ ${Say.number(cost['days'] as int)} দিনে: খাদ্য ${Say.taka(cost['feed_p'] as int, short: true)}, অন্য ${Say.taka(cost['other_p'] as int, short: true)}, মুরগির ভাগ ${Say.taka(cost['rear_p'] as int, short: true)}',
                    'In ${Say.days(cost['days'] as int)}: feed ${Say.taka(cost['feed_p'] as int, short: true)}, other ${Say.taka(cost['other_p'] as int, short: true)}, the hens ${Say.taka(cost['rear_p'] as int, short: true)}',
                  ),
          ),
          if (here.can('batch.open'))
            Line(
              icon: 'farm/layer',
              title: tr('ডিমের আগের খরচ', 'Cost before the first egg'),
              under: tr(
                'কত মাসে ভাগ হবে, শেষে কত টাকায় বেচবেন',
                'Over how many months, and what the hens bring at the end',
              ),
              value: Say.taka(cost['rear_all_p'] as int, short: true),
              onTap: () => open(context, RearPage(batch)),
            ),
        ],
        if (here.can('see.money') && last != null) ...[
          Over(tr('কবে বাতিল করবেন', 'Until when it pays')),
          NumberRow(
            title: tr('এখন একটি ডিমের দর', 'Price of one egg now'),
            icon: 'ui/coins',
            unit: tr('টাকা', 'taka'),
            places: 2,
            must: true,
            value: price,
            onChanged: (v) {
              here.store.choose('egg:$batch', '${v ?? ''}');
              (context as Element).markNeedsBuild();
            },
          ),
          if (cull != null)
            Line(
              icon: 'ui/scales',
              title: Eggs.cullWords(cull, here.today),
              under: tr(
                'দিনে ডিমের আয় ${Say.taka(cull['income_p'] as int, short: true)}, খাদ্যের খরচ ${Say.taka(cull['feed_p'] as int, short: true)}। হিসাব, নিশ্চয়তা নয়।',
                'Eggs bring ${Say.taka(cull['income_p'] as int, short: true)} a day, feed costs ${Say.taka(cull['feed_p'] as int, short: true)}. A sum, not a certainty.',
              ),
            )
          else if (price != null)
            Padding(
              padding: const EdgeInsets.fromLTRB(20, 10, 20, 0),
              child: Text(
                tr(
                  'শেষ ৭ দিনে অন্তত ৩ দিনের ডিম ও খাদ্য লেখা লাগবে।',
                  'It takes eggs and feed of at least 3 of the last 7 days.',
                ),
                style: Words.body.copyWith(color: look.soft),
              ),
            ),
        ],
        Over(tr('আলো', 'Light')),
        Line(
          icon: 'farm/light',
          title: light == null || light['now_min'] == null
              ? tr('আলোর সূচি', 'Light plan')
              : tr(
                  'এখন দিনে ${Eggs.hours(light['now_min'] as int)}',
                  '${Eggs.hours(light['now_min'] as int)} a day now',
                ),
          under: light == null
              ? tr('বয়স ধরে কত ঘণ্টা, লিখলে দিন এলে মনে করাবে', 'Write the hours by age, and it reminds you')
              : (light['next_on'] == null
                    ? null
                    : tr(
                        '${Say.date(light['next_on'] as String)} থেকে ${Eggs.hours(light['next_min'] as int)}',
                        '${Eggs.hours(light['next_min'] as int)} from ${Say.date(light['next_on'] as String)}',
                      )),
          onTap: here.can('batch.open') ? () => open(context, LightPage(batch)) : null,
        ),
        const SizedBox(height: 20),
      ],
    );
  }
}

String _since(Here here, Json lot) =>
    lot['on'] == null ? tr('দুই মাসের বেশি আগের', 'more than two months') : Say.when(lot['on'] as String, here.today);

/// The eggs of one grade by the day they were collected, the oldest first (F037).
class LotsPage extends StatelessWidget {
  const LotsPage(this.batch, this.grade, {super.key});

  final String batch, grade;

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), b = here.find('batches', batch);
    if (b == null) return const Gone();
    final lots = Eggs.lots(b).where((l) => l['grade'] == grade).toList();
    return Sheet(
      title: tr('ডিমের মজুদ, ${Eggs.grade(grade)}', 'Eggs in store, ${Eggs.grade(grade)}'),
      under: tr('আগেরটি আগে দিন', 'The oldest goes first'),
      icon: 'farm/egg-tray',
      foot: here.can('sell') && lots.isNotEmpty
          ? Go(
              tr('ডিম বিক্রি বা ব্যবহার', 'Sell or use eggs'),
              () => open(context, EggOutPage(batch)),
              icon: 'ui/hand-coins',
            )
          : null,
      children: [
        for (final (i, l) in lots.indexed)
          Line(
            icon: 'farm/egg',
            title: _since(here, l),
            value: here.units.egg(l['n'] as int),
            last: i == lots.length - 1,
          ),
      ],
    );
  }
}

/// The rate of laying, week by week, with the standard of the breed as a soft band behind it.
class LayLine extends StatelessWidget {
  const LayLine(this.weeks, {super.key});

  final List<Json> weeks;

  @override
  Widget build(BuildContext context) => Semantics(
    label: tr(
      'ডিমের হারের রেখা, ${Say.number(weeks.first['week'] as int)} থেকে ${Say.number(weeks.last['week'] as int)} সপ্তাহ বয়স',
      'Line of the laying, from week ${weeks.first['week']} to week ${weeks.last['week']}',
    ),
    child: SizedBox(
      height: 170,
      child: CustomPaint(painter: _LayPainter(weeks, Look.of(context), MediaQuery.textScalerOf(context))),
    ),
  );
}

class _LayPainter extends CustomPainter {
  _LayPainter(this.weeks, this.look, this.scale);

  final List<Json> weeks;
  final Look look;
  final TextScaler scale;

  @override
  void paint(Canvas canvas, Size size) {
    final ink = look.onField, first = weeks.first['week'] as int, span = max(1, (weeks.last['week'] as int) - first);
    const left = 44.0, right = 20.0, top = 16.0;
    final floor = size.height - 28;
    Offset spot(int week, int x10) => Offset(
      left + (week - first) / span * (size.width - left - right),
      floor - x10.clamp(0, 1000) / 1000 * (floor - top),
    );
    void text(String t, Offset at, {bool end = false}) {
      final p = TextPainter(
        text: TextSpan(
          text: t,
          style: Words.small.copyWith(color: ink.withValues(alpha: .86)),
        ),
        textDirection: TextDirection.ltr,
        textScaler: scale.clamp(maxScaleFactor: 1.2),
      )..layout();
      p.paint(canvas, Offset(end ? at.dx - p.width : at.dx, at.dy));
    }

    for (final rate in const [0, 50, 100]) {
      final y = spot(first, rate * 10).dy;
      canvas.drawLine(
        Offset(left, y),
        Offset(size.width - right, y),
        Paint()
          ..color = ink.withValues(alpha: rate == 0 ? .5 : .18)
          ..strokeWidth = 1,
      );
      text(Say.number(rate), Offset(left - 8, y - 11), end: true);
    }
    text(tr('${Say.number(first)} সপ্তাহ', 'Week $first'), Offset(left, floor + 6));
    text(Say.number(first + span), Offset(size.width - right, floor + 6), end: true);

    final wanted = [
      for (final w in weeks)
        if (w['standard_x10'] != null) spot(w['week'] as int, w['standard_x10'] as int),
    ];
    if (wanted.length > 1) {
      canvas.drawPath(
        Path()..addPolygon(wanted, false),
        Paint()
          ..color = look.fieldTint.withValues(alpha: look.dark ? .3 : .42)
          ..style = PaintingStyle.stroke
          ..strokeWidth = 16
          ..strokeJoin = StrokeJoin.round
          ..strokeCap = StrokeCap.round,
      );
    }
    final mine = [
      for (final w in weeks)
        if (w['x10'] != null) spot(w['week'] as int, w['x10'] as int),
    ];
    canvas.drawPath(
      Path()..addPolygon(mine, false),
      Paint()
        ..color = ink
        ..style = PaintingStyle.stroke
        ..strokeWidth = 3
        ..strokeJoin = StrokeJoin.round
        ..strokeCap = StrokeCap.round,
    );
    canvas.drawCircle(mine.last, 5.5, Paint()..color = ink);
  }

  @override
  bool shouldRepaint(_LayPainter old) => old.weeks != weeks || old.look != look;
}

/// What the hens cost before they laid, and over which time it is spread (F034).
class RearPage extends StatefulWidget {
  const RearPage(this.batch, {super.key});

  final String batch;

  @override
  State<RearPage> createState() => _RearPageState();
}

class _RearPageState extends State<RearPage> {
  late final Map _plan = switch (Here.read(context).find('batches', widget.batch)?['plan']) {
    final Map m => m,
    _ => const {},
  };
  late int? _months = _plan['lay_months'] as int?, _end = _plan['end_p'] as int?, _rear = _plan['rear_p'] as int?;

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), batch = here.find('batches', widget.batch);
    if (batch == null) return const Gone();
    final counted = (batch['figures'] as Json)['rear_p'] as int? ?? 0;
    final share = _months == null || _months! < 1
        ? null
        : Calc.rearShare(costP: _rear ?? counted, endP: _end ?? 0, months: _months!, days: 30);
    final taka = tr('টাকা', 'taka');
    return Sheet(
      title: tr('ডিমের আগের খরচ', 'Cost before the first egg'),
      under: batch['name'] as String,
      icon: 'farm/layer',
      top: share == null
          ? null
          : MainNumber(
              over: tr('প্রতি ৩০ দিনে ডিমের খরচে যোগ হবে', 'Added to the eggs every 30 days'),
              number: Say.taka(Calc.ratio([share], [100]) * 100, short: true),
            ),
      foot: Go(
        tr('সেভ করুন', 'Save'),
        _months == null || _months! < 1 || _months! > 36
            ? null
            : () {
                here.write('batch.set', {
                  'batch_id': widget.batch,
                  'plan': {'lay_months': _months, 'end_p': _end, 'rear_p': ?_rear},
                });
                finish(context);
              },
      ),
      children: [
        NumberRow(
          title: tr('কত মাস ডিম দেবে', 'Months of laying'),
          under: tr('৩৬ মাস পর্যন্ত', 'Up to 36'),
          icon: 'ui/calendar-blank',
          unit: tr('মাস', 'months'),
          must: true,
          value: _months,
          onChanged: (v) => setState(() => _months = v),
        ),
        NumberRow(
          title: tr('শেষে সব মুরগি কত টাকায় বেচবেন', 'What all the hens bring at the end'),
          under: tr('এই টাকা খরচ থেকে বাদ যাবে', 'Taken off the cost'),
          icon: 'ui/hand-coins',
          unit: taka,
          places: 2,
          value: _end,
          onChanged: (v) => setState(() => _end = v),
        ),
        NumberRow(
          title: tr('ডিমের আগের মোট খরচ', 'All costs before the first egg'),
          under: tr(
            'অ্যাপের হিসাবে ${Say.taka(counted, short: true)}। ভিন্ন হলে লিখুন।',
            'The app counted ${Say.taka(counted, short: true)}. Write it if it was another amount.',
          ),
          icon: 'ui/coins',
          unit: taka,
          places: 2,
          value: _rear,
          onChanged: (v) => setState(() => _rear = v),
        ),
        const SizedBox(height: 16),
      ],
    );
  }
}

/// Hours of light by age (F035). They come from the farmer or from the approved list of the breed, never from the app.
class LightPage extends StatefulWidget {
  const LightPage(this.batch, {super.key});

  final String batch;

  @override
  State<LightPage> createState() => _LightPageState();
}

class _LightPageState extends State<LightPage> {
  List<({int day, int min})>? _steps;
  late final _source = TextEditingController();

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), look = Look.of(context), batch = here.find('batches', widget.batch);
    if (batch == null) return const Gone();
    final plan = batch['plan'] is Map ? batch['plan'] as Map : const {}, placed = batch['placed_on'] as String;
    if (_steps == null) {
      _steps = [
        for (final s in (plan['light'] as List? ?? const []).cast<Map>()) (day: s['day'] as int, min: s['min'] as int),
      ];
      _source.text = plan['light_source'] as String? ?? '';
    }
    final steps = _steps!..sort((a, b) => a.day - b.day);
    final standards = here.farm['standards'], standard = standards is Map ? standards['${batch['standard_id']}'] : null;
    final list = standard is Map
        ? [
            for (final d in (standard['days'] as List).cast<Map>())
              if (d['light_min'] != null) (day: d['day'] as int, min: d['light_min'] as int),
          ]
        : const <({int day, int min})>[];
    return Sheet(
      title: tr('আলোর সূচি', 'Light plan'),
      under: batch['name'] as String,
      icon: 'farm/light',
      foot: Go(
        tr('সেভ করুন', 'Save'),
        steps.isEmpty && (plan['light'] as List? ?? const []).isEmpty
            ? null
            : () {
                here.write('batch.set', {
                  'batch_id': widget.batch,
                  'plan': {
                    'light': [
                      for (final s in steps) {'day': s.day, 'min': s.min},
                    ],
                    'light_source': _source.text.trim().isEmpty ? null : _source.text.trim(),
                  },
                });
                finish(context);
              },
      ),
      children: [
        if (steps.isEmpty)
          Padding(
            padding: const EdgeInsets.fromLTRB(20, 18, 20, 4),
            child: Text(
              tr(
                'কোন সপ্তাহ থেকে দিনে মোট কত ঘণ্টা আলো, তা জাতের বই বা আপনার ডাক্তারের কথা ধরে লিখুন। দিন এলে আজকের কাজে মনে করাবে।',
                'Write from which week how many hours of light, as the guide of the breed or your vet says. It comes up on the day.',
              ),
              style: Words.body.copyWith(color: look.ink),
            ),
          ),
        for (final s in steps)
          Line(
            icon: 'farm/light',
            title: Eggs.hours(s.min),
            under: tr(
              '${Say.number(s.day ~/ 7)} সপ্তাহ বয়স, ${Say.date(Calc.addDays(placed, s.day))} থেকে',
              'From week ${s.day ~/ 7}, ${Say.date(Calc.addDays(placed, s.day))}',
            ),
            value: tr('বাদ দিন', 'Remove'),
            valueColor: look.soft,
            onTap: () => setState(() => steps.remove(s)),
          ),
        Line(
          icon: 'ui/plus',
          title: tr('ধাপ যোগ করুন', 'Add a step'),
          onTap: () async {
            final week = await askNumber(
              context,
              title: tr('কত সপ্তাহ বয়স থেকে?', 'From which week of age?'),
              unit: tr('সপ্তাহ', 'weeks'),
              value: Calc.ageDays(placedOn: placed, on: here.today) ~/ 7,
            );
            if (week?.value == null || !context.mounted) return;
            final hours = await askNumber(
              context,
              title: tr('দিনে মোট কত ঘণ্টা আলো?', 'How many hours of light a day?'),
              unit: tr('ঘণ্টা', 'hours'),
              places: 1,
            );
            final h = hours?.value;
            if (h == null || h > 240 || week!.value! > 128) return;
            setState(
              () => steps
                ..removeWhere((s) => s.day == week.value! * 7)
                ..add((day: week.value! * 7, min: h * 6)),
            );
          },
        ),
        if (list.isNotEmpty)
          Line(
            icon: 'ui/download-simple',
            title: tr('জাতের তালিকা থেকে আনুন', 'Take it from the list of the breed'),
            under: standard?['source'] as String?,
            onTap: () => setState(() {
              _steps = [...list];
              _source.text = '${standard?['source']}';
            }),
          ),
        TextRow(
          title: tr('কোথা থেকে নিলেন', 'Where it comes from'),
          hint: tr('জাতের বই, ডাক্তার', 'Guide of the breed, vet'),
          text: _source,
        ),
        const SizedBox(height: 16),
      ],
    );
  }
}
