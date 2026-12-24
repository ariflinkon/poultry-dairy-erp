import 'package:farm_core/farm_core.dart';
import 'package:flutter/services.dart';
import 'package:material_ui/material_ui.dart';

import 'asking.dart';
import 'cattle.dart';
import 'cattle_forms.dart';
import 'debts.dart';
import 'farm_tab.dart';
import 'form.dart';
import 'here.dart';
import 'history.dart';
import 'look.dart';
import 'milk.dart';
import 'parts.dart';
import 'sale.dart';
import 'stock.dart';

/// Paisa say nothing in a sum that is about right.
String _about(int paisa) => Say.taka(Calc.ratio([paisa], [100]) * 100, short: true);

/// The farm from far away (F126): where money goes, the largest first, and what stands open today.
class OwnerPage extends StatelessWidget {
  const OwnerPage({super.key});

  static Widget? _to(Json l) => switch (l['to']) {
    'batch' => BatchScreen(l['id'] as String),
    'animal' => AnimalView(l['id'] as String),
    'party' => PartyPage(l['id'] as String),
    'store' => ThingPage(l['id'] as String),
    'milk' => l['key'] == 'unpaid' ? const EarnersPage() : const WherePage(),
    _ => const AnimalsPage(),
  };

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), look = Look.of(context), on = look.onField, day = here.farm['day'] as Map?;
    final w = Watch.of(here.farm), loss = w['loss_p'] as int, lines = (w['lines'] as List).cast<Json>();
    final tasks = Today.tasks(here.farm), late = tasks.where((t) => (t['due_on'] as String).compareTo(here.today) < 0);
    final duty = Duty.of(here.farm);
    final purses = here.farm['purses'] is Map ? (here.farm['purses'] as Map).values : const <Object?>[];
    final cash = purses.fold(0, (a, b) => a + (b as int? ?? 0));
    final most = lines.fold(1, (a, l) => (l['loss_p'] as int) > a ? l['loss_p'] as int : a);
    return Sheet(
      title: tr('এক নজরে', 'At a glance'),
      under: tr('আপনার খামারের নিজের লেখা থেকে হিসাব', 'Worked out from what is written on your farm'),
      icon: 'ui/eye',
      dairy: here.cattle && !here.birds,
      top: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          MainNumber(
            over: loss > 0
                ? tr('৭ দিনে চলে গেছে প্রায়', 'Went away in 7 days, about')
                : tr('৭ দিনে চোখে পড়ার মতো ক্ষতি নেই', 'No loss worth a look in 7 days'),
            number: _about(loss),
          ),
          Padding(
            padding: const EdgeInsets.fromLTRB(20, 12, 20, 0),
            child: Wrap(
              spacing: 26,
              runSpacing: 8,
              children: [
                for (final (words, value) in [
                  (tr('হাতে আছে', 'In hand'), _about(cash)),
                  if (day?['cost_p'] case final int p) (tr('আজ খরচ', 'Costs today'), _about(p)),
                  if (day?['income_p'] case final int p) (tr('আজ বিক্রি', 'Sales today'), _about(p)),
                ])
                  MergeSemantics(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(value, style: Words.title.copyWith(color: on)),
                        Text(words, style: Words.small.copyWith(color: on)),
                      ],
                    ),
                  ),
              ],
            ),
          ),
        ],
      ),
      children: [
        Over(tr('কোথায় নজর দেবেন', 'What to look at')),
        if (lines.isEmpty)
          Empty(
            icon: 'ui/check-circle',
            title: tr('দেখার মতো কিছু নেই', 'Nothing to look at'),
            words: tr(
              'মৃত্যু, দুধ, মেয়াদ বা বাকিতে টাকা গেলে এখানে আসবে।',
              'Money lost to deaths, milk, expiry or old debts shows here.',
            ),
          ),
        for (final l in lines) ...[
          Line(
            icon: l['icon'] as String,
            title: l['title'] as String,
            under: [l['under'], if (l['stuck_p'] != null) tr('টাকা আটকে আছে', 'the money waits')].join('। '),
            value: _about((l['stuck_p'] ?? l['loss_p']) as int),
            last: true,
            onTap: () => open(context, _to(l)!),
          ),
          Padding(
            padding: const EdgeInsets.fromLTRB(62, 0, 20, 4),
            child: _Share(l['stuck_p'] == null ? (l['loss_p'] as int) / most : 0),
          ),
        ],
        Over(tr('কাজ হয়েছে কি', 'Is the work done')),
        Line(
          icon: 'ui/list-checks',
          title: tr('আজকের বাকি', 'Open today'),
          value: Say.number(tasks.length - late.length),
        ),
        Line(
          icon: 'ui/warning',
          title: tr('আগের দিনের পড়ে থাকা', 'Left from earlier days'),
          value: Say.number(late.length),
          valueColor: late.isEmpty ? null : look.alarm,
        ),
        for (final b in here.list('batches'))
          () {
            final written = (b['days'] as List).any((d) => d['on'] == here.today && d['written'] == true);
            return Line(
              icon: Kinds.icon(b['kind'] as String),
              title: here.find('units', b['unit_id'] as String)?['name'] as String? ?? b['name'] as String,
              under: Say.days((b['figures'] as Json)['age_days'] as int),
              value: written ? tr('লেখা হয়েছে', 'written') : tr('লেখা বাকি', 'not written'),
              valueColor: written ? look.soft : look.watch,
              onTap: () => open(context, BatchScreen(b['id'] as String)),
            );
          }(),
        if (duty.isNotEmpty) Over(tr('কার কাজ কতটা বাকি', 'Who has what left to do')),
        for (final d in duty)
          Line(
            icon: 'ui/user-check',
            title: d.name,
            under: d.under,
            value: Duty.value(d.open, d.late),
            valueColor: d.late > 0 ? look.alarm : (d.open > 0 ? look.watch : look.soft),
          ),
        Over(tr('সামনে', 'Ahead')),
        for (final c in Seasons.ahead(here.farm, days: 60).take(4))
          Line(icon: c['icon'] as String, title: c['title'] as String, value: Say.date(c['on'] as String)),
        Line(
          icon: 'ui/users-three',
          title: tr('অন্য খামারের তুলনায়', 'Beside other farms'),
          under: tr('একই ধরনের খামারের গড়, নাম ছাড়া', 'The average of the same kind, without a name'),
          onTap: () => open(context, const OthersPage()),
        ),
        Line(
          icon: 'ui/calendar-blank',
          title: tr('খামারের ক্যালেন্ডার', 'Calendar of the farm'),
          onTap: () => open(context, const CalendarPage()),
        ),
        Line(
          icon: 'ui/scales',
          title: tr('যদি এমন হয়', 'What if'),
          under: tr('খাদ্যের দাম বা দর বদলালে কত থাকবে', 'What is left if feed or the price changes'),
          last: true,
          onTap: () => open(context, const WhatIfPage()),
        ),
        const SizedBox(height: 16),
      ],
    );
  }
}

/// How large a loss is beside the largest one.
class _Share extends StatelessWidget {
  const _Share(this.part);

  final double part;

  @override
  Widget build(BuildContext context) => ExcludeSemantics(
    child: Container(
      height: 6,
      alignment: Alignment.centerLeft,
      decoration: BoxDecoration(color: Look.of(context).line, borderRadius: BorderRadius.circular(3)),
      child: FractionallySizedBox(
        widthFactor: part.clamp(0, 1),
        child: Container(
          decoration: BoxDecoration(gradient: Look.yolkButton, borderRadius: BorderRadius.circular(3)),
        ),
      ),
    ),
  );
}

/// What dearer feed or a lower price would leave (F127).
class WhatIfPage extends StatefulWidget {
  const WhatIfPage({super.key});

  @override
  State<WhatIfPage> createState() => _WhatIfPageState();
}

class _WhatIfPageState extends State<WhatIfPage> {
  static const _feed = [0, 5000, 10000, 20000];
  static const _price = {
    'meat': [0, 500, 1000, 2000],
    'milk': [0, 200, 500, 1000],
    'eggs': [0, 50, 100, 200],
  };

  String? _id;
  final _own = <String, Json>{};
  int _up = 10000, _down = 0;

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), all = WhatIf.subjects(here.farm);
    final first = all.where((x) => x['id'] == _id).firstOrNull ?? all.firstOrNull;
    if (first == null) {
      return Sheet(
        title: tr('যদি এমন হয়', 'What if'),
        icon: 'ui/scales',
        children: [
          Empty(
            icon: 'ui/scales',
            title: tr('হিসাবের মতো কিছু চলছে না', 'Nothing is running to count with'),
            words: tr(
              'ব্যাচ চললে বা গাভী দুধ দিলে এখানে হিসাব করা যাবে।',
              'With a running batch or cows in milk, it can be counted here.',
            ),
          ),
        ],
      );
    }
    final id = first['id'] as String, what = first['what'] as String, taka = tr('টাকা', 'taka');
    // The price that was tried last for this batch is tried here too.
    final kept = int.tryParse(here.store.choice(what == 'eggs' ? 'egg:$id' : 'price:$id') ?? '');
    final d = {...first, 'price_p': first['price_p'] ?? kept, ...?_own[id]};
    Json? work(int up, int down) => WhatIf.work(d, feedUpP: up, priceDownP: down, bagG: here.units.bagG);
    final r = work(_up, _down);
    void set(String k, int? v) => setState(() => _own[id] = {...?_own[id], k: v});
    final (unit, one) = switch (what) {
      'meat' => (tr('কেজি', 'kg'), tr('১ কেজির দর', 'Price of 1 kg')),
      'milk' => (tr('লিটার', 'litres'), tr('১ লিটারের দর', 'Price of 1 litre')),
      _ => (tr('টি', 'eggs'), tr('১টি ডিমের দর', 'Price of an egg')),
    };
    final eggs = what == 'eggs', profit = r?['profit_p'] as int?, change = r?['change_p'] as int?;
    NumberRow row(String k, String title, String icon, {String? unit, int places = 2, int by = 1}) => NumberRow(
      title: title,
      icon: icon,
      unit: unit ?? taka,
      places: places,
      must: true,
      value: d[k] == null ? null : (d[k] as int) ~/ by,
      onChanged: (v) => set(k, v == null ? null : v * by),
    );
    final price = row('price_p', one, 'ui/coins');
    return Sheet(
      title: tr('যদি এমন হয়', 'What if'),
      under: '${d['name']}',
      icon: 'ui/scales',
      dairy: what == 'milk',
      top: profit == null
          ? Padding(
              padding: const EdgeInsets.fromLTRB(20, 14, 20, 0),
              child: Text(
                tr('নিচের ফাঁকা ঘর লিখলে হিসাব আসবে।', 'Fill in what is open below, and the sum comes.'),
                style: Words.title.copyWith(color: Look.of(context).onField),
              ),
            )
          : MainNumber(
              over: profit < 0 ? tr('লোকসান হবে', 'A loss of') : tr('লাভ থাকবে', 'What is left'),
              number: _about(profit.abs()),
              under: change == 0
                  ? tr('এখনকার দামেই চললে', 'If prices stay as they are')
                  : tr(
                      'এখনকার দামের চেয়ে ${_about(change!.abs())} ${change < 0 ? 'কম' : 'বেশি'}',
                      '${_about(change.abs())} ${change < 0 ? 'less' : 'more'} than at the prices of now',
                    ),
            ),
      children: [
        if (all.length > 1)
          PickRow<String>(
            choices: [for (final x in all) (value: x['id'] as String, words: '${x['name']}', icon: null)],
            chosen: {id},
            onTap: (x) => setState(() => _id = x),
          ),
        if (profit != null)
          _Grid(
            feed: _feed,
            price: _price[what]!,
            at: (up, down) => work(up, down)!['profit_p'] as int,
            up: _up,
            down: _down,
            onTap: (up, down) => setState(() {
              _up = up;
              _down = down;
            }),
          ),
        // What is missing is asked first.
        if (first['price_p'] == null && kept == null) price,
        NumberRow(
          title: tr('খাদ্যের দাম বস্তায় বাড়লে', 'A bag of feed dearer by'),
          icon: 'farm/feed-sack',
          unit: taka,
          places: 2,
          value: _up,
          onChanged: (v) => setState(() => _up = v ?? 0),
        ),
        NumberRow(
          title: tr('$one কমলে', '$one lower by'),
          icon: 'ui/coins',
          unit: taka,
          places: 2,
          value: _down,
          onChanged: (v) => setState(() => _down = v ?? 0),
        ),
        if (r?['floor_p'] case final int floor)
          Small(
            tr(
              'খাদ্যের এই দামে $one ${Say.taka(floor)}-এর নিচে গেলে লোকসান।',
              'With feed at this price, below ${Say.taka(floor)} is a loss.',
            ),
          ),
        Over(tr('যা ধরে হিসাব', 'What it rests on')),
        Small(
          what != 'meat'
              ? tr('শেষ ৩০ দিনের মতো আরও ৩০ দিন', 'Thirty days like the last thirty')
              : (d['days'] as int) > 0
              ? tr(
                  'আর ${Say.number(d['days'] as int)} দিন পর বেচা ধরে, আপনার আগের ব্যাচের মতো',
                  'Sold in ${Say.days(d['days'] as int)}, as your earlier batches',
                )
              : tr('আজই বেচা ধরে', 'As if sold today'),
        ),
        if (first['price_p'] != null || kept != null) price,
        row(
          'qty',
          tr('কত বেচা হবে', 'How much is sold'),
          eggs ? 'farm/egg' : (what == 'milk' ? 'farm/milk-can' : 'ui/scales'),
          unit: unit,
          places: eggs ? 0 : 3,
          by: eggs ? 1000 : 1,
        ),
        row(
          'feed_g',
          what == 'meat' ? tr('আর কত খাদ্য লাগবে', 'Feed still needed') : tr('৩০ দিনের খাদ্য', 'Feed of 30 days'),
          'farm/feed-sack',
          unit: tr('কেজি', 'kg'),
          places: 3,
        ),
        if (what != 'milk') row('feed_price_p', tr('১ কেজি খাদ্যের দাম', 'Price of 1 kg of feed'), 'farm/feed-sack'),
        row('spent_p', switch (what) {
          'milk' => tr('৩০ দিনের খরচ, খাদ্যসহ', 'Costs of 30 days, with feed'),
          'meat' => tr('এ পর্যন্ত খরচ', 'Costs until now'),
          _ => tr('৩০ দিনের অন্য খরচ', 'Other costs of 30 days'),
        }, 'ui/receipt'),
        if (what == 'meat') row('got_p', tr('এ পর্যন্ত বিক্রি', 'Sales until now'), 'ui/hand-coins'),
        if (_own[id] != null)
          Line(
            icon: 'ui/arrows-clockwise',
            title: tr('নিজের হিসাবে ফিরুন', 'Back to the farm’s numbers'),
            onTap: () => setState(() => _own.remove(id)),
          ),
        Small(tr('এটি হিসাব, নিশ্চয়তা নয়।', 'This is a sum, not a certainty.')),
        const SizedBox(height: 16),
      ],
    );
  }
}

/// Dearer feed across, a lower price down, and what is left in each cell.
class _Grid extends StatelessWidget {
  const _Grid({
    required this.feed,
    required this.price,
    required this.at,
    required this.up,
    required this.down,
    required this.onTap,
  });

  final List<int> feed, price;
  final int Function(int up, int down) at;
  final int up, down;
  final void Function(int up, int down) onTap;

  @override
  Widget build(BuildContext context) {
    final look = Look.of(context);
    Widget fit(String words, TextStyle style) => Padding(
      padding: const EdgeInsets.symmetric(horizontal: 4),
      child: FittedBox(
        fit: BoxFit.scaleDown,
        child: Text(words, style: style),
      ),
    );
    String step(int p) => p == 0 ? tr('একই', 'same') : Say.taka(p, short: p % 100 == 0);
    final head = Words.small.copyWith(color: look.soft);
    return Padding(
      padding: const EdgeInsets.fromLTRB(20, 14, 20, 8),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Text(
            tr(
              'উপর থেকে: খাদ্যের বস্তায় বেশি। পাশ থেকে: দর কম।',
              'Across: a bag of feed dearer by. Down: the price lower by.',
            ),
            style: head,
          ),
          const SizedBox(height: 8),
          Row(
            children: [
              const Expanded(child: SizedBox()),
              for (final f in feed) Expanded(child: Center(child: fit(step(f), head))),
            ],
          ),
          for (final p in price)
            Row(
              children: [
                Expanded(child: fit(step(p), head)),
                for (final f in feed)
                  Expanded(
                    child: () {
                      final v = at(f, p), chosen = f == up && p == down;
                      return Semantics(
                        button: true,
                        selected: chosen,
                        label: tr(
                          'খাদ্যে ${step(f)}, দরে ${step(p)}: ${v < 0 ? 'লোকসান' : 'লাভ'}',
                          'feed ${step(f)}, price ${step(p)}: ${v < 0 ? 'loss' : 'profit'}',
                        ),
                        child: InkWell(
                          borderRadius: BorderRadius.circular(8),
                          onTap: () {
                            HapticFeedback.selectionClick();
                            onTap(f, p);
                          },
                          child: Container(
                            height: 48,
                            margin: const EdgeInsets.all(2),
                            alignment: Alignment.center,
                            decoration: BoxDecoration(
                              gradient: chosen ? Look.yolkButton : null,
                              color: chosen ? null : look.line.withValues(alpha: .5),
                              borderRadius: BorderRadius.circular(8),
                            ),
                            child: fit(
                              _about(v),
                              Words.strong.copyWith(color: chosen ? Look.onYolk : (v < 0 ? look.alarm : look.ink)),
                            ),
                          ),
                        ),
                      );
                    }(),
                  ),
              ],
            ),
        ],
      ),
    );
  }
}

/// The year of the farm: feasts, seasons, own plans, and what happened at this time a year ago (F132).
class CalendarPage extends StatefulWidget {
  const CalendarPage({super.key});

  @override
  State<CalendarPage> createState() => _CalendarPageState();
}

class _CalendarPageState extends State<CalendarPage> {
  int _days = 90;

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), list = Seasons.ahead(here.farm, days: _days), past = Seasons.yearAgo(here.farm);
    final months = {for (final x in list) (x['on'] as String).substring(0, 7)};
    return Sheet(
      title: tr('খামারের ক্যালেন্ডার', 'Calendar of the farm'),
      under: tr('ঈদ, রমজান, মৌসুম, আর আপনার নিজের পরিকল্পনা', 'Feasts, seasons and your own plans'),
      icon: 'ui/calendar-blank',
      dairy: here.cattle && !here.birds,
      children: [
        PickRow<int>(
          choices: [
            for (final d in const [30, 90, 365])
              (value: d, words: d == 365 ? tr('এক বছর', 'A year') : Say.days(d), icon: null),
          ],
          chosen: {_days},
          onTap: (d) => setState(() => _days = d),
        ),
        if (list.isEmpty)
          Empty(
            icon: 'ui/calendar-blank',
            title: tr('এই কদিনে কিছু নেই', 'Nothing in these days'),
            words: tr('আরও দূরের দিন দেখতে উপরে সময় বাড়ান।', 'Choose a longer time above to look further.'),
          ),
        for (final m in months) ...[
          Over('${Say.date('$m-01').split(' ').skip(1).join(' ')} ${Say.digits(m.substring(0, 4))}'),
          for (final x in list.where((x) => (x['on'] as String).startsWith(m)))
            Line(
              icon: x['icon'] as String,
              title: x['title'] as String,
              under: Say.weekday(x['on'] as String),
              value: Say.date(x['on'] as String),
            ),
        ],
        if (list.any((x) => x['what'] == 'feast'))
          Small(
            tr(
              'চাঁদ দেখার ওপর ঈদ ও রমজান এক দিন আগে-পরে হতে পারে',
              'Feasts follow the moon and may fall a day earlier or later',
            ),
          ),
        Over(tr('গত বছর এই সময়', 'A year ago')),
        for (final p in past)
          Line(
            icon: Kinds.icon(p['kind'] as String),
            title: p['name'] as String,
            under: tr(
              'মৃত্যু ${Say.fixed((p['figures'] as Json)['death_x10'] as int? ?? 0, 1)}%',
              '${Say.fixed((p['figures'] as Json)['death_x10'] as int? ?? 0, 1)}% died',
            ),
            onTap: () => open(context, CardPage(p['id'] as String)),
          ),
        fetched('books/ago', (context, got) {
          final was = got['was'] as Map?;
          int n(String k) => was?[k] as int? ?? 0;
          if (was == null) {
            return past.isNotEmpty
                ? const SizedBox()
                : Empty(
                    icon: 'ui/clock-counter-clockwise',
                    title: tr('গত বছরের লেখা নেই', 'Nothing was written a year ago'),
                    words: tr(
                      'এক বছর লেখার পর এখানে আগের বছরের একই সময় দেখা যাবে।',
                      'After a year of writing, the same time of last year shows here.',
                    ),
                  );
          }
          return Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Small('${Say.date(got['from'] as String)} – ${Say.date(got['to'] as String)}'),
              for (final (icon, words, value) in [
                if (n('dead') + n('culled') > 0)
                  ('farm/heap', tr('মরেছে বা বাদ গেছে', 'Died or culled'), Say.number(n('dead') + n('culled'))),
                if (n('eggs') > 0) ('farm/egg', tr('ডিম', 'Eggs'), here.units.egg(n('eggs'))),
                if (n('milk_ml') > 0) ('farm/milk-can', tr('দুধ', 'Milk'), Units.litre(n('milk_ml'))),
                if (n('feed_g') > 0) ('farm/feed-sack', tr('খাদ্য', 'Feed'), here.units.feed(n('feed_g'))),
                if (n('cost_p') != 0) ('ui/arrow-up', tr('খরচ', 'Costs'), _about(n('cost_p'))),
                if (n('income_p') != 0) ('ui/arrow-down', tr('বিক্রি', 'Sales'), _about(n('income_p'))),
              ])
                Line(icon: icon, title: words, value: value),
            ],
          );
        }),
        const SizedBox(height: 16),
      ],
    );
  }
}
