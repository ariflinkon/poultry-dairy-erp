import 'dart:math';

import 'package:farm_core/farm_core.dart';
import 'package:flutter/services.dart';
import 'package:material_ui/material_ui.dart';

import 'cattle_forms.dart' show Small;
import 'form.dart';
import 'here.dart';
import 'look.dart';
import 'parts.dart';
import 'pay.dart';
import 'work.dart';

/// The price this phone was told last for this batch.
int? _keptPrice(Here here, String batch) => int.tryParse(here.store.choice('price:$batch') ?? '');

String _taka() => tr('টাকা', 'taka');

/// The number a page is about, on its field.
class MainNumber extends StatelessWidget {
  const MainNumber({super.key, required this.over, required this.number, this.under});

  final String over, number;
  final String? under;

  @override
  Widget build(BuildContext context) {
    final on = Look.of(context).onField;
    return Padding(
      padding: const EdgeInsets.fromLTRB(20, 14, 20, 0),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(over, style: Words.body.copyWith(color: on)),
          // The strokes over Bangla letters need this room.
          const SizedBox(height: 8),
          FittedBox(
            child: Text(number, style: Words.main.copyWith(color: on)),
          ),
          if (under != null) Text(under!, style: Words.strong.copyWith(color: on)),
        ],
      ),
    );
  }
}

/// Birds go out, all at once or in steps (F026). The verdict stands there before it is saved.
class SellPage extends StatefulWidget {
  const SellPage(this.batch, {super.key});

  final String batch;

  @override
  State<SellPage> createState() => _SellPageState();
}

class _SellPageState extends State<SellPage> {
  int? _birds, _weight;
  late int? _price = _keptPrice(Here.read(context), widget.batch);
  final _pay = Pay(), _reason = TextEditingController();
  late String _day = Here.read(context).today;

  /// Birds of a company go to the company: nothing is paid for them until the settlement.
  late bool _company = Here.read(context).find('batches', widget.batch)?['company_id'] != null;

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), batch = here.find('batches', widget.batch);
    if (batch == null) return const Gone();
    final company = here.find('parties', batch['company_id'])?['name'] ?? tr('কোম্পানি', 'the company');
    final f = batch['figures'] as Json, left = f['left'] as int, floor = f['no_loss_price_p'] as int?;
    final amount = _weight == null || _price == null ? 0 : Calc.amount(qty: _weight!, priceP: _price!);
    final holds = Holds.on(here.list('holds'), product: 'meat', date: _day, batchId: widget.batch);
    final tooMany = (_birds ?? 0) > left;
    final each = (_birds ?? 0) > 0 && _weight != null ? Calc.ratio([_weight!], [_birds!]) : null;
    final verdict = _company || floor == null || _price == null
        ? null
        : Calc.saleVerdict(priceP: _price!, costP: floor);
    final ready =
        (_birds ?? 0) > 0 &&
        !tooMany &&
        (_weight ?? 0) > 0 &&
        (_company || _price != null && _pay.ok(amount)) &&
        HoldPart.ok(here, holds, _reason);
    return Sheet(
      about: 'batch.sell',
      title: tr('মুরগি বিক্রি', 'Sell birds'),
      under: batch['name'] as String,
      icon: Kinds.icon(batch['kind'] as String),
      top: MainNumber(
        over: _company ? tr('যাবে', 'They go to') : tr('মোট দাম', 'Together'),
        number: _company ? '$company' : Say.taka(amount, short: true),
        under: switch (verdict) {
          'loss' => tr('কেজিতে ${Say.taka(floor! - _price!)} লোকসান', '${Say.taka(floor - _price!)} lost on each kg'),
          'even' => tr('লাভও নেই, লোকসানও নেই', 'No profit and no loss'),
          'profit' => tr('কেজিতে ${Say.taka(_price! - floor!)} লাভ', '${Say.taka(_price! - floor)} earned on each kg'),
          _ => null,
        },
      ),
      foot: Go(
        tr('বিক্রি সেভ করুন', 'Save the sale'),
        !ready
            ? null
            : () {
                here.write('batch.sell', {
                  'batch_id': widget.batch,
                  'birds': _birds,
                  'weight_g': _weight,
                  'price_p': _company ? 0 : _price,
                  if (_company) 'party_id': batch['company_id'] else ..._pay.data(amount),
                  if (holds.isNotEmpty) 'override_reason': _reason.text.trim(),
                }, day: _day);
                if (!_company) here.store.choose('price:${widget.batch}', '$_price');
                finish(context);
              },
      ),
      children: [
        HoldPart(holds: holds, product: 'meat', reason: _reason, onChanged: () => setState(() {})),
        if (batch['company_id'] != null)
          PickRow<bool>(
            title: tr('কে নিচ্ছেন?', 'Who takes them?'),
            choices: [
              (value: true, words: '$company', icon: 'ui/handshake'),
              (value: false, words: tr('অন্য কেউ, দাম দিয়ে', 'Somebody else, for money'), icon: 'ui/coins'),
            ],
            chosen: {_company},
            onTap: (v) => setState(() => _company = v),
          ),
        NumberRow(
          title: tr('কয়টি', 'How many'),
          under: tooMany
              ? tr('শেডে আছে ${birds(left)}। সংখ্যা মিলিয়ে নিন।', 'The shed has ${birds(left)}. Check the number.')
              : tr('শেডে আছে ${birds(left)}', '${birds(left)} in the shed'),
          icon: Kinds.icon(batch['kind'] as String),
          unit: tr('টি', 'birds'),
          must: true,
          value: _birds,
          onChanged: (v) => setState(() => _birds = v),
        ),
        NumberRow(
          title: tr('মোট ওজন', 'Weight of all'),
          under: each == null ? null : tr('একটি গড়ে ${Say.number(each)} গ্রাম', '${Say.number(each)} g each'),
          icon: 'farm/weigh',
          unit: tr('কেজি', 'kg'),
          places: 3,
          must: true,
          value: _weight,
          onChanged: (v) => setState(() => _weight = v),
        ),
        if (!_company)
          NumberRow(
            title: tr('১ কেজির দাম', 'Price of 1 kg'),
            under: floor == null ? null : tr('${Say.taka(floor)}-এর নিচে লোকসান', 'Below ${Say.taka(floor)} is a loss'),
            icon: 'ui/coins',
            unit: _taka(),
            places: 2,
            must: true,
            value: _price,
            onChanged: (v) => setState(() => _price = v),
          ),
        if (_company)
          Small(
            tr(
              'কোম্পানির মুরগিতে এখন কোনো দাম ধরা হয় না। টাকা আসবে চুক্তির হিসাব মেলালে।',
              'No price is counted for birds of the company. The money comes when you settle the contract.',
            ),
          )
        else
          PayPart(_pay, amount: amount, kind: 'buyer', onChanged: () => setState(() {})),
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

/// Sell today, or keep (F025). The price stands large and moves under the thumb; the bars answer at once.
class KeepPage extends StatefulWidget {
  const KeepPage(this.batch, {super.key});

  final String batch;

  @override
  State<KeepPage> createState() => _KeepPageState();
}

class _KeepPageState extends State<KeepPage> {
  Json? _d;

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), look = Look.of(context), batch = here.find('batches', widget.batch);
    if (batch == null) return const Gone();
    final f = batch['figures'] as Json;
    final d = _d ??= {
      ...KeepOrSell.guess(here.farm, batch),
      'price_p': _keptPrice(here, widget.batch) ?? _round(f['no_loss_price_p'] as int?),
    };
    final r = KeepOrSell.work(here.farm, batch, d);
    void set(String k, int? v) => setState(() => d[k] = v);
    void price(int by) {
      HapticFeedback.selectionClick();
      set('price_p', max(0, (d['price_p'] as int? ?? 0) + by));
      here.store.choose('price:${widget.batch}', '${d['price_p']}');
    }

    NumberRow row(
      String key,
      String icon,
      String title,
      String unit, {
      int places = 0,
      bool must = true,
      String? under,
    }) => NumberRow(
      title: title,
      under: under,
      icon: icon,
      unit: unit,
      places: places,
      must: must,
      value: d[key] as int?,
      onChanged: (v) => set(key, v),
    );
    final weighed = d['weighed_on'] as String?;
    Widget step(String icon, String label, int by) => IconButton(
      onPressed: () => price(by),
      constraints: const BoxConstraints(minWidth: 56, minHeight: 56),
      style: IconButton.styleFrom(
        backgroundColor: look.fieldTint.withValues(alpha: look.dark ? .3 : .55),
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
      ),
      icon: Pic(icon, color: look.onField, label: label),
    );
    return Sheet(
      title: tr('আজ বেচব, না রাখব', 'Sell today, or keep'),
      under: batch['name'] as String,
      icon: 'ui/scales',
      top: Padding(
        padding: const EdgeInsets.fromLTRB(20, 14, 20, 0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Text(tr('আজকের দর, ১ কেজি', 'Price today, 1 kg'), style: Words.body.copyWith(color: look.onField)),
            const SizedBox(height: 4),
            Row(
              children: [
                step('ui/arrow-down', tr('এক টাকা কম', 'One taka less'), -100),
                Expanded(
                  child: InkWell(
                    onTap: () async {
                      final v = await askNumber(
                        context,
                        title: tr('আজকের দর, ১ কেজি', 'Price today, 1 kg'),
                        unit: _taka(),
                        places: 2,
                        value: d['price_p'] as int?,
                      );
                      if (v != null) price((v.value ?? 0) - (d['price_p'] as int? ?? 0));
                    },
                    child: FittedBox(
                      fit: BoxFit.scaleDown,
                      child: Padding(
                        padding: const EdgeInsets.symmetric(horizontal: 12),
                        child: Text(
                          Say.taka(d['price_p'] as int? ?? 0, short: true),
                          style: Words.main.copyWith(color: look.onField),
                        ),
                      ),
                    ),
                  ),
                ),
                step('ui/arrow-up', tr('এক টাকা বেশি', 'One taka more'), 100),
              ],
            ),
            const SizedBox(height: 10),
            Text(
              r == null
                  ? tr('নিচের ফাঁকা ঘরগুলো লিখলে হিসাব আসবে।', 'Fill in what is open below, and the sum comes.')
                  : KeepOrSell.words(r),
              style: Words.title.copyWith(color: look.onField),
            ),
            if (r != null) ...[
              const SizedBox(height: 8),
              KeepBars((r['rows'] as List).cast<Json>(), best: r['best_free'] as int?),
            ],
          ],
        ),
      ),
      foot: here.can('sell')
          ? Go(tr('বিক্রি লিখুন', 'Write a sale'), () => open(context, SellPage(widget.batch)), icon: 'ui/hand-coins')
          : null,
      children: [
        Padding(
          padding: const EdgeInsets.fromLTRB(20, 14, 20, 6),
          child: Text(
            tr(
              'এটি হিসাব, নিশ্চয়তা নয়। নিচের সংখ্যাগুলো ধরে করা; বাজারদর, গরম বা অসুখে বদলে যেতে পারে।',
              'This is a sum, not a certainty. It rests on the numbers below; the market, heat or illness can change them.',
            ),
            style: Words.body.copyWith(color: look.soft),
          ),
        ),
        // The farmer writes by how much it falls; the sum wants the change, with its sign.
        NumberRow(
          title: tr('দর প্রতিদিন কমবে', 'The price falls each day by'),
          under: tr('কেজিতে, আপনার ধারণা', 'per kg, as you expect it'),
          icon: 'ui/trend-down',
          unit: _taka(),
          places: 2,
          value: d['step_p'] == null ? null : -(d['step_p'] as int),
          onChanged: (v) => set('step_p', v == null ? null : -v),
        ),
        row(
          'avg_g',
          'farm/weigh',
          tr('আজকের গড় ওজন', 'Average weight today'),
          tr('গ্রাম', 'g'),
          under: weighed == null || weighed == here.today
              ? null
              : tr('${Say.date(weighed)}-এর ওজন থেকে আনুমানিক', 'Estimated from the weighing of ${Say.date(weighed)}'),
        ),
        row(
          'gain_g',
          'ui/trend-up',
          tr('দিনে বাড়ে', 'Grows in a day'),
          tr('গ্রাম', 'g'),
          under: tr('শেষ দুই ওজনের মাঝে যা বেড়েছে', 'As between the last two weighings'),
        ),
        row(
          'feed_g',
          'farm/feed-sack',
          tr('একটি দিনে খায়', 'One eats in a day'),
          tr('গ্রাম', 'g'),
          under: tr('শেষ তিন দিনের গড়', 'Average of the last three days'),
        ),
        row('feed_price_p', 'ui/coins', tr('১ কেজি খাদ্যের দাম', 'Price of 1 kg of feed'), _taka(), places: 2),
        row(
          'other_p',
          'ui/lightning',
          tr('দিনে অন্য খরচ', 'Other costs in a day'),
          _taka(),
          places: 2,
          must: false,
          under: tr('মজুরি, বিদ্যুৎ, ওষুধ', 'Wages, electricity, medicine'),
        ),
        row(
          'death_100k',
          'ui/skull',
          tr('দিনে মারা যায়, ১০০-তে', 'Die in a day, of 100'),
          '%',
          places: 3,
          must: false,
          under: tr('শেষ ৭ দিনের মতো', 'As in the last 7 days'),
        ),
        const SizedBox(height: 16),
      ],
    );
  }

  static int? _round(int? p) => p == null ? null : Calc.ratio([p], [100]) * 100;
}

/// Seven days, each a bar above the ground (more left) or below it (less). Days under a medicine are striped.
class KeepBars extends StatelessWidget {
  const KeepBars(this.rows, {super.key, required this.best});

  final List<Json> rows;
  final int? best;

  @override
  Widget build(BuildContext context) {
    final look = Look.of(context);
    final most = rows.map((r) => (r['sum_p'] as int).abs()).fold(1, max);
    const half = 54.0;
    return Semantics(
      label: [for (final r in rows) '${Say.days(r['day'] as int)}: ${Say.taka(r['sum_p'] as int, short: true)}']
          .join(', '),
      excludeSemantics: true,
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          for (final r in rows)
            Expanded(
              child: () {
                final sum = r['sum_p'] as int, chosen = r['day'] == best, up = sum >= 0;
                final bar = Container(
                  height: max(3, sum.abs() / most * half),
                  margin: const EdgeInsets.symmetric(horizontal: 4),
                  decoration: BoxDecoration(
                    color: look.onField.withValues(alpha: chosen ? 1 : (up ? .5 : .28)),
                    borderRadius: up
                        ? const BorderRadius.vertical(top: Radius.circular(5))
                        : const BorderRadius.vertical(bottom: Radius.circular(5)),
                  ),
                );
                return Column(
                  children: [
                    SizedBox(
                      height: half,
                      child: up ? Align(alignment: Alignment.bottomCenter, child: bar) : null,
                    ),
                    Container(height: 1.5, color: look.onField.withValues(alpha: .6)),
                    SizedBox(
                      height: half,
                      child: up ? null : Align(alignment: Alignment.topCenter, child: bar),
                    ),
                    Held(
                      held: r['held'] == true,
                      child: SizedBox(
                        width: double.infinity,
                        child: Text(
                          tr('${Say.number(r['day'] as int)} দিন', '${r['day']} d'),
                          textAlign: TextAlign.center,
                          style: (chosen ? Words.strong : Words.small).copyWith(color: look.onField),
                        ),
                      ),
                    ),
                  ],
                );
              }(),
            ),
        ],
      ),
    );
  }
}

/// How a number came about, with the same numbers that were used (F022).
void showHow(BuildContext context, Json batch, String key) => showModalBottomSheet<void>(
  context: context,
  isScrollControlled: true,
  constraints: roomAbove(context),
  backgroundColor: Look.of(context).sheet,
  builder: (context) {
    final look = Look.of(context), how = How.of(batch, key), v = how['value'] as int?;
    return SafeArea(
      child: SingleChildScrollView(
        padding: const EdgeInsets.fromLTRB(0, 20, 0, 16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          mainAxisSize: MainAxisSize.min,
          children: [
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 20),
              child: Text(How.name(key), style: Words.title.copyWith(color: look.ink)),
            ),
            Padding(
              padding: const EdgeInsets.fromLTRB(20, 2, 20, 10),
              child: Text(
                v == null ? tr('তথ্য যথেষ্ট নয়', 'Not enough is known') : How.say(key, v),
                style: Words.big.copyWith(color: look.ink),
              ),
            ),
            for (final l in (how['lines'] as List).cast<Json>())
              Padding(
                padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 7),
                child: Row(
                  children: [
                    Expanded(
                      child: Text(l['what'] as String, style: Words.body.copyWith(color: look.ink)),
                    ),
                    const SizedBox(width: 12),
                    Text(l['value'] as String, style: Words.strong.copyWith(color: look.ink)),
                  ],
                ),
              ),
            Padding(
              padding: const EdgeInsets.fromLTRB(20, 10, 20, 0),
              child: Text(how['rule'] as String, style: Words.body.copyWith(color: look.soft)),
            ),
          ],
        ),
      ),
    );
  },
);

/// The figures of a batch in a row each; a tap says how they came about.
class FigureLines extends StatelessWidget {
  const FigureLines(this.batch, {super.key});

  final Json batch;

  static const _icons = {
    'fcr_x100': 'farm/feed-sack', 'epef': 'ui/chart-line-up', 'death_x10': 'ui/trend-down', //
    'gain_x10': 'ui/trend-up', 'cost_per_kg_p': 'ui/coins', 'no_loss_price_p': 'ui/scales',
  };

  @override
  Widget build(BuildContext context) {
    // The price without a loss is the main number of the page already.
    final keys = [
      for (final k in How.keys)
        if (k != 'no_loss_price_p' && How.value(batch, k) != null) k,
    ];
    if (keys.isEmpty) return const SizedBox.shrink();
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Over(tr('কেমন চলছে', 'How it goes')),
        for (final k in keys)
          Line(
            icon: _icons[k]!,
            title: How.name(k),
            under: k == 'fcr_x100' ? tr('চাপ দিলে দেখাবে কীভাবে এলো', 'Tap to see how it came about') : null,
            value: How.say(k, How.value(batch, k)!),
            onTap: () => showHow(context, batch, k),
          ),
      ],
    );
  }
}

/// The end of a batch (F027): look at the card, write what to change, and close.
class ClosePage extends StatefulWidget {
  const ClosePage(this.batch, {super.key});

  final String batch;

  @override
  State<ClosePage> createState() => _ClosePageState();
}

class _ClosePageState extends State<ClosePage> {
  final _note = TextEditingController();

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), batch = here.find('batches', widget.batch);
    if (batch == null) return const Gone();
    final asks = !here.can('batch.close');
    return Sheet(
      title: tr('ব্যাচ বন্ধ', 'Close the batch'),
      under: batch['name'] as String,
      icon: Kinds.icon(batch['kind'] as String),
      top: _profit(batch),
      foot: Go(
        asks ? tr('বন্ধের অনুরোধ পাঠান', 'Ask to close it') : tr('ব্যাচ বন্ধ করুন', 'Close the batch'),
        () async {
          final yes = await sure(
            context,
            title: tr('ব্যাচটি বন্ধ করবেন?', 'Close this batch?'),
            words: tr(
              'বন্ধের পর এর হিসাব আর বদলানো যায় না। কোনো খরচ বা বিক্রি লেখা বাকি থাকলে আগে লিখুন।',
              'After that its books cannot be changed. Write any cost or sale that is still missing first.',
            ),
            yes: tr('হ্যাঁ, বন্ধ করুন', 'Yes, close it'),
          );
          if (!yes || !context.mounted) return;
          here.write('batch.close', {
            'batch_id': widget.batch,
            if (_note.text.trim().isNotEmpty) 'note': _note.text.trim(),
          });
          HapticFeedback.mediumImpact();
          Navigator.popUntil(context, (r) => r.isFirst);
          if (!asks && here.find('past', widget.batch) != null) open(context, CardPage(widget.batch));
        },
        icon: 'ui/lock-key',
      ),
      children: [
        CardLines(batch),
        TextRow(
          title: tr('পরের ব্যাচে কী বদলাবেন?', 'What will you change next time?'),
          hint: tr('না লিখলেও চলে', 'Optional'),
          text: _note,
          lines: 4,
        ),
        const SizedBox(height: 16),
      ],
    );
  }
}

Widget? _profit(Json batch) {
  final f = batch['figures'] as Json, p = f['profit_p'] as int?;
  return p == null
      ? null
      : MainNumber(
          over: p < 0 ? tr('লোকসান', 'Loss') : tr('লাভ', 'Profit'),
          number: Say.taka(p.abs(), short: true),
          under: tr(
            'খরচ ${Say.taka(f['cost_p'] as int, short: true)}, আয় ${Say.taka(f['income_p'] as int, short: true)}',
            'Costs ${Say.taka(f['cost_p'] as int, short: true)}, income ${Say.taka(f['income_p'] as int, short: true)}',
          ),
        );
}

/// The report card of a finished batch.
class CardPage extends StatelessWidget {
  const CardPage(this.id, {super.key});

  final String id;

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), batch = here.find('past', id);
    if (batch == null) return const Gone();
    final note = (batch['figures'] as Json)['note'] as String?;
    return Sheet(
      title: tr('রিপোর্ট কার্ড', 'Report card'),
      under: '${batch['name']}, ${Say.date(batch['placed_on'] as String)} – ${Say.date(batch['closed_on'] as String)}',
      icon: Kinds.icon(batch['kind'] as String),
      top: _profit(batch),
      children: [
        CardLines(batch),
        if (note != null) ...[
          Over(tr('আপনি লিখেছিলেন', 'You wrote')),
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 20),
            child: Text(note, style: Words.body.copyWith(color: Look.of(context).ink)),
          ),
        ],
        const SizedBox(height: 20),
      ],
    );
  }
}

class CardLines extends StatelessWidget {
  const CardLines(this.batch, {super.key});

  final Json batch;

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), look = Look.of(context), card = ReportCard.of(here.farm, batch);
    final earlier = card['earlier'] as int, next = (card['next'] as List).cast<String>();
    final costs = (card['costs'] as List).cast<Json>();
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Over(
          earlier == 0
              ? tr('ফল', 'Results')
              : tr(
                  'আগের ${Say.number(earlier)}টি ব্যাচের গড়ের পাশে',
                  'Beside the average of ${Say.number(earlier)} earlier',
                ),
        ),
        for (final l in (card['lines'] as List).cast<Json>())
          () {
            final key = l['key'] as String, better = l['better'] as bool?, before = l['before'] as int?;
            return Line(
              // The arrow says where the number went; the words say whether that is good.
              icon: before == null || before == l['value']
                  ? 'ui/chart-line-up'
                  : ((l['value'] as int) > before ? 'ui/trend-up' : 'ui/trend-down'),
              title: ReportCard.name(key),
              under: before == null
                  ? null
                  : [
                      tr('আগে ${ReportCard.say(key, before)}', 'before ${ReportCard.say(key, before)}'),
                      if (better != null) better ? tr('এবার ভালো', 'better now') : tr('এবার খারাপ', 'worse now'),
                    ].join(', '),
              value: ReportCard.say(key, l['value'] as int),
              valueColor: better == false ? look.watch : null,
              onTap: How.keys.contains(key) && batch['days'] is List ? () => showHow(context, batch, key) : null,
            );
          }(),
        if (costs.isNotEmpty) ...[Over(tr('কোথায় টাকা গেল', 'Where the money went')), CostBar(costs)],
        if (next.isNotEmpty) ...[
          Over(tr('পরের ব্যাচে দেখবেন', 'For the next batch')),
          for (final w in next)
            Padding(
              padding: const EdgeInsets.fromLTRB(20, 4, 20, 8),
              child: Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Pic('ui/arrow-up', size: 22),
                  const SizedBox(width: 12),
                  Expanded(
                    child: Text(w, style: Words.body.copyWith(color: look.ink)),
                  ),
                ],
              ),
            ),
        ],
      ],
    );
  }
}

/// All costs as one bar cut into its parts, and the parts with their names below it.
class CostBar extends StatelessWidget {
  const CostBar(this.costs, {super.key});

  final List<Json> costs;

  static const _day = [Color(0xffffb80a), Color(0xff8a5a00), Color(0xff6f9fc8), Color(0xff4e7a51), Color(0xffb6aa97)];
  static const _dark = [Color(0xffffc832), Color(0xffc98d2c), Color(0xff7fb0da), Color(0xff83b187), Color(0xff8d8371)];

  @override
  Widget build(BuildContext context) {
    final look = Look.of(context), colors = look.dark ? _dark : _day;
    // Four by name, and what is smaller together.
    final top = costs.take(4).toList(), rest = costs.skip(4).toList();
    final parts = [
      for (final c in top) (MoneyWords.expense('${c['kind']}'), c['p'] as int, c['x10'] as int? ?? 0),
      if (rest.isNotEmpty)
        (
          tr('বাকি সব', 'All the rest'),
          rest.fold(0, (a, c) => a + (c['p'] as int)),
          rest.fold(0, (a, c) => a + (c['x10'] as int? ?? 0)),
        ),
    ];
    return Padding(
      padding: const EdgeInsets.fromLTRB(20, 4, 20, 8),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          ClipRRect(
            borderRadius: BorderRadius.circular(8),
            child: SizedBox(
              height: 28,
              child: Row(
                children: [
                  for (final (i, p) in parts.indexed)
                    Expanded(
                      flex: max(1, p.$3),
                      child: Container(
                        margin: EdgeInsets.only(left: i == 0 ? 0 : 2),
                        color: colors[i],
                      ),
                    ),
                ],
              ),
            ),
          ),
          const SizedBox(height: 8),
          for (final (i, p) in parts.indexed)
            Padding(
              padding: const EdgeInsets.symmetric(vertical: 5),
              child: Row(
                children: [
                  Container(
                    width: 14,
                    height: 14,
                    decoration: BoxDecoration(color: colors[i], borderRadius: BorderRadius.circular(3)),
                  ),
                  const SizedBox(width: 10),
                  Expanded(
                    child: Text(p.$1, style: Words.body.copyWith(color: look.ink)),
                  ),
                  Text('${Say.fixed(p.$3, 1)}%', style: Words.small.copyWith(color: look.soft)),
                  const SizedBox(width: 14),
                  Text(Say.taka(p.$2, short: true), style: Words.strong.copyWith(color: look.ink)),
                ],
              ),
            ),
        ],
      ),
    );
  }
}

/// Finished batches, the newest first.
class PastPage extends StatelessWidget {
  const PastPage({super.key});

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), past = here.list('past');
    return Sheet(
      title: tr('শেষ হওয়া ব্যাচ', 'Finished batches'),
      icon: 'ui/clock-counter-clockwise',
      children: [
        if (past.isEmpty)
          Empty(
            icon: 'ui/clock-counter-clockwise',
            title: tr('এখনও কোনো ব্যাচ বন্ধ হয়নি', 'No batch has been closed yet'),
            words: tr(
              'সব মুরগি বিক্রির পর ব্যাচ বন্ধ করলে তার রিপোর্ট কার্ড এখানে থাকবে।',
              'Close a batch after its last sale, and its report card stays here.',
            ),
          ),
        for (final b in past)
          () {
            final f = b['figures'] as Json, p = f['profit_p'] as int?;
            return Line(
              icon: Kinds.icon(b['kind'] as String),
              title: b['name'] as String,
              under: [
                Say.date(b['closed_on'] as String),
                if (f['fcr_x100'] != null) 'FCR ${Say.fixed(f['fcr_x100'] as int, 2)}',
                tr('মৃত্যু ${Say.fixed(f['death_x10'] as int, 1)}%', '${Say.fixed(f['death_x10'] as int, 1)}% died'),
              ].join(', '),
              value: p == null ? null : Say.taka(p, short: true),
              valueColor: p != null && p < 0 ? Look.of(context).watch : null,
              onTap: () => open(context, CardPage(b['id'] as String)),
            );
          }(),
      ],
    );
  }
}

/// Which hatchery, feed, shed and season did better here (F030, F128).
class ComparePage extends StatefulWidget {
  const ComparePage({super.key});

  @override
  State<ComparePage> createState() => _ComparePageState();
}

class _ComparePageState extends State<ComparePage> {
  String _by = 'hatchery';
  String? _kind;

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), look = Look.of(context);
    final kinds = {for (final p in here.list('past')) p['kind'] as String}.toList();
    final kind = _kind ?? kinds.firstOrNull;
    final r = kind == null ? null : Compare.by(here.farm, _by, kind);
    final rows = (r?['rows'] as List? ?? const []).cast<Json>();
    return Sheet(
      title: tr('কোনটায় ফল ভালো', 'What does better'),
      under: tr('আপনার নিজের শেষ হওয়া ব্যাচ থেকে', 'From your own finished batches'),
      icon: 'ui/scales',
      children: [
        PickRow<String>(
          choices: [
            (value: 'hatchery', words: tr('হ্যাচারি', 'Hatchery'), icon: 'farm/hatch'),
            (value: 'feed', words: tr('খাদ্য', 'Feed'), icon: 'farm/feed-sack'),
            (value: 'shed', words: tr('শেড', 'Shed'), icon: 'farm/shed'),
            (value: 'season', words: tr('মৌসুম', 'Season'), icon: 'ui/cloud-rain'),
          ],
          chosen: {_by},
          onTap: (b) => setState(() => _by = b),
        ),
        if (kinds.length > 1)
          PickRow<String>(
            choices: [for (final k in kinds) (value: k, words: Kinds.name(k), icon: Kinds.icon(k))],
            chosen: {?kind},
            onTap: (k) => setState(() => _kind = k),
          ),
        if (r == null || r['enough'] != true)
          Empty(
            icon: 'ui/scales',
            title: tr('তথ্য যথেষ্ট নয়', 'Not enough to tell'),
            words: tr(
              'তুলনার জন্য অন্তত দুই নামের ${Say.number(Compare.least)}টি করে শেষ হওয়া ব্যাচ লাগে। কম ব্যাচে ফল ভাগ্যের ওপরও চলে।',
              'It takes at least two names with ${Compare.least} finished batches each. With fewer it may be luck.',
            ),
          ),
        for (final row in rows)
          Line(
            icon: switch (_by) {
              'feed' => 'farm/feed-sack',
              'shed' => 'farm/shed',
              'season' => Seasons.icon(row['key'] as String),
              _ => 'farm/hatch',
            },
            title: row['name'] as String,
            under: [
              if (_by == 'season') Seasons.months(row['key'] as String),
              tr('${Say.number(row['batches'] as int)}টি ব্যাচ', '${row['batches']} batches'),
              if (row['fcr_x100'] != null) 'FCR ${Say.fixed(row['fcr_x100'] as int, 2)}',
              if (row['death_x10'] != null)
                tr(
                  'মৃত্যু ${Say.fixed(row['death_x10'] as int, 1)}%',
                  '${Say.fixed(row['death_x10'] as int, 1)}% died',
                ),
              if (row['enough'] != true) tr('ব্যাচ কম', 'too few'),
            ].join(', '),
            value: row['profit_each_p'] == null ? null : Say.taka(row['profit_each_p'] as int),
            valueColor: row['enough'] == true ? null : look.soft,
          ),
        if (rows.any((r) => r['profit_each_p'] != null))
          Padding(
            padding: const EdgeInsets.fromLTRB(20, 12, 20, 20),
            child: Text(
              tr('ডানে প্রতি মুরগিতে গড় লাভ।', 'On the right, the average profit of one bird.'),
              style: Words.small.copyWith(color: look.soft),
            ),
          ),
      ],
    );
  }
}
