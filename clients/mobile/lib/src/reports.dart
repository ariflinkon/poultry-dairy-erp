import 'package:farm_core/farm_core.dart';
import 'package:material_ui/material_ui.dart';

import 'cattle_forms.dart';
import 'form.dart';
import 'here.dart';
import 'history.dart';
import 'look.dart';
import 'parts.dart';

/// Profit by month, batch, shed or animal, each number opened to what it is made of (F115, F112).
class ProfitPage extends StatefulWidget {
  const ProfitPage({super.key});

  @override
  State<ProfitPage> createState() => _ProfitPageState();
}

class _ProfitPageState extends State<ProfitPage> {
  String _by = 'month';

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context);
    return Sheet(
      title: tr('লাভ-ক্ষতি', 'Profit'),
      under: tr(
        'শেষ ১২ মাস। একটি লাইনে চাপ দিলে ভেতরের হিসাব দেখাবে।',
        'The last 12 months. Tap a line to see what it is made of.',
      ),
      icon: 'ui/chart-line-up',
      children: [
        PickRow<String>(
          choices: [
            (value: 'month', words: tr('মাস', 'Month'), icon: null),
            if (here.birds) (value: 'batch', words: tr('ব্যাচ', 'Batch'), icon: null),
            (value: 'unit', words: here.birds ? tr('শেড', 'Shed') : tr('গোয়াল', 'Barn'), icon: null),
            if (here.cattle) (value: 'animal', words: tr('পশু', 'Animal'), icon: null),
            (value: 'farm', words: tr('পুরো খামার', 'The farm'), icon: null),
          ],
          chosen: {_by},
          onTap: (b) => setState(() => _by = b),
        ),
        fetched('books/profit?by=$_by', (context, got) {
          final rows = (got['rows'] as List).cast<Json>();
          if (rows.isEmpty) {
            return Empty(
              icon: 'ui/chart-line-up',
              title: tr('এখনও হিসাব নেই', 'No figures yet'),
              words: tr(
                'খরচ ও বিক্রি লিখলে এখানে লাভ-ক্ষতি আসবে।',
                'Write costs and sales, and the profit comes here.',
              ),
            );
          }
          return Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [for (final r in _by == 'month' ? rows.reversed : rows) _Profit(_name(here, r), r)],
          );
        }),
        const SizedBox(height: 16),
      ],
    );
  }

  String _name(Here here, Json r) => switch (_by) {
    'month' => month(r['key'] as String),
    'farm' => (here.farm['farm'] as Json)['name'] as String,
    _ => r['name'] as String? ?? tr('ভাগ করা হয়নি', 'Not shared out'),
  };
}

/// ডিসেম্বর ২০২৬ from 2026-12.
String month(String m) => '${Say.date('$m-01').split(' ').skip(1).join(' ')} ${Say.digits(m.substring(0, 4))}';

class _Profit extends StatelessWidget {
  const _Profit(this.name, this.row);

  final String name;
  final Json row;

  @override
  Widget build(BuildContext context) {
    final look = Look.of(context), profit = row['profit_p'] as int, own = row['with_own_p'] as int;
    List<MapEntry<String, int>> of(String side) =>
        (row[side] as Map).cast<String, int>().entries.toList()..sort((a, b) => b.value.compareTo(a.value));
    return Theme(
      data: Theme.of(context).copyWith(dividerColor: Colors.transparent),
      child: ExpansionTile(
        tilePadding: const EdgeInsets.symmetric(horizontal: 20),
        childrenPadding: const EdgeInsets.only(bottom: 12),
        iconColor: look.ink,
        collapsedIconColor: look.soft,
        title: Text(name, style: Words.strong.copyWith(color: look.ink)),
        subtitle: own == profit
            ? null
            : Text(
                tr(
                  'নিজের শ্রম ও খাওয়া ধরে ${Say.taka(own, short: true)}',
                  '${Say.taka(own, short: true)} with family work and own use',
                ),
                style: Words.small.copyWith(color: look.soft),
              ),
        trailing: Text(
          Say.taka(profit, short: true),
          style: Words.strong.copyWith(color: profit < 0 ? look.alarm : look.ink),
        ),
        children: [
          for (final e in of('income'))
            Line(icon: 'ui/arrow-down', title: MoneyWords.line(e.key), value: Say.taka(e.value, short: true)),
          for (final e in of('cost'))
            Line(icon: 'ui/arrow-up', title: MoneyWords.line(e.key), value: Say.taka(-e.value, short: true)),
          if ((row['wear_p'] as int) != 0)
            Line(
              icon: 'farm/fan',
              title: tr('যন্ত্র ও ঘরের ক্ষয়', 'Wear of machines and buildings'),
              value: Say.taka(-(row['wear_p'] as int), short: true),
            ),
        ],
      ),
    );
  }
}

/// Money of the coming weeks and what has to be bought (F097, F117).
class AheadPage extends StatefulWidget {
  const AheadPage({super.key});

  @override
  State<AheadPage> createState() => _AheadPageState();
}

class _AheadPageState extends State<AheadPage> {
  int _days = 30;

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context),
        look = Look.of(context),
        a = Ahead.of(here.farm, _days),
        short = a['short_on'] as String?;
    return Sheet(
      title: tr('সামনের টাকা', 'Money ahead'),
      under: tr('যা লেখা আছে শুধু তা ধরে', 'Only from what is written'),
      icon: 'ui/coins',
      children: [
        PickRow<int>(
          choices: [
            for (final d in const [15, 30, 60]) (value: d, words: Say.days(d), icon: null),
          ],
          chosen: {_days},
          onTap: (d) => setState(() => _days = d),
        ),
        Line(icon: 'ui/wallet', title: tr('এখন হাতে', 'In hand now'), value: Say.taka(a['cash_p'] as int, short: true)),
        Line(
          icon: short == null ? 'ui/check-circle' : 'ui/warning',
          title: short == null
              ? tr('এই সময়ে টান পড়বে না', 'It lasts for these days')
              : tr('${Say.date(short)} টাকায় টান পড়বে', 'Short of money on ${Say.date(short)}'),
          under: tr('নতুন কোনো বিক্রি ধরা হয়নি', 'No new sale is counted'),
          value: Say.taka(a['end_p'] as int, short: true),
          valueColor: short == null ? null : look.alarm,
        ),
        if ((a['moves'] as List).isNotEmpty) Over(tr('কোন দিন কী লাগবে', 'What is due, and when')),
        for (final m in (a['moves'] as List).cast<Json>())
          Line(
            icon: 'ui/calendar-blank',
            title: '${m['what']}',
            under: Say.when(m['on'] as String, here.today),
            value: Say.taka(m['p'] as int, short: true),
          ),
        if ((a['needs'] as List).isNotEmpty) Over(tr('কত কিনতে হবে', 'What to buy')),
        for (final n in (a['needs'] as List).cast<Json>())
          Line(
            icon: 'farm/feed-sack',
            title: '${n['name']}',
            under: tr('${Say.date(n['on'] as String)}-এর মধ্যে', 'by ${Say.date(n['on'] as String)}'),
            value: n['packs'] == null
                ? Units.kg(n['buy'] as int)
                : '${Say.number(n['packs'] as int)} ${Units.feedName('bag')}',
          ),
        Over(tr('তারিখ নেই এমন বাকি', 'Debts without a day')),
        Line(
          icon: 'ui/arrow-down',
          title: tr('আমরা পাব', 'We get'),
          value: Say.taka(a['owes_us_p'] as int, short: true),
        ),
        Line(
          icon: 'ui/arrow-up',
          title: tr('আমরা দেব', 'We owe'),
          value: Say.taka(a['we_owe_p'] as int, short: true),
          last: true,
        ),
        const SizedBox(height: 16),
      ],
    );
  }
}

/// Who pays best and who pays soon (F109), and which feed gives the cheapest meat (F073).
class BuyersPage extends StatelessWidget {
  const BuyersPage({super.key});

  @override
  Widget build(BuildContext context) => Sheet(
    title: tr('ক্রেতার তুলনা', 'Buyers compared'),
    under: tr('শেষ ১২ মাসের গড়', 'Average of the last 12 months'),
    icon: 'ui/storefront',
    children: [
      fetched('books/buyers', (context, got) {
        final rows = (got['rows'] as List).cast<Json>();
        if (rows.isEmpty) {
          return Empty(
            icon: 'ui/storefront',
            title: tr('তুলনা করার মতো বিক্রি নেই', 'No sales to compare'),
            words: tr('বিক্রি লেখার সময় ক্রেতার নাম দিন।', 'Give the name of the buyer when you write a sale.'),
          );
        }
        return Column(
          children: [
            for (final r in rows)
              Line(
                icon: 'ui/user-circle',
                title: '${r['name']}',
                under: [
                  MoneyWords.line(r['what'] as String),
                  switch (r['what']) {
                    'eggs' => tr('প্রতি হাজার', 'a thousand'),
                    'milk' => tr('প্রতি লিটার', 'a litre'),
                    _ => tr('প্রতি কেজি', 'a kg'),
                  },
                  tr('${Say.number(r['times'] as int)} বার', '${r['times']} times'),
                  if (r['days_to_pay'] != null)
                    tr(
                      'টাকা দেন ${Say.days(r['days_to_pay'] as int)} পরে',
                      'pays after ${Say.days(r['days_to_pay'] as int)}',
                    ),
                ].join(', '),
                value: Say.taka(r['price_p'] as int),
              ),
          ],
        );
      }),
      const SizedBox(height: 16),
    ],
  );
}

class FeedsPage extends StatelessWidget {
  const FeedsPage({super.key});

  @override
  Widget build(BuildContext context) => Sheet(
    title: tr('খাদ্যের তুলনা', 'Feeds compared'),
    under: tr('বস্তার দাম নয়, এক কেজি মাংসে খাদ্যের খরচ', 'Not the price of a bag but the feed in a kilogram of meat'),
    icon: 'farm/feed-sack',
    children: [
      fetched('books/feeds', (context, got) {
        final rows = (got['rows'] as List).cast<Json>();
        if (rows.isEmpty) {
          return Empty(
            icon: 'farm/feed-sack',
            title: tr('এখনও তুলনা করা যায় না', 'Nothing to compare yet'),
            words: tr(
              'একটি ব্যাচ শেষ হলে তার খাদ্য এখানে আসবে।',
              'The feed of a batch comes here when the batch is closed.',
            ),
          );
        }
        return Column(
          children: [
            for (final r in rows)
              Line(
                icon: 'farm/feed-sack',
                title: '${r['maker']}',
                under: [
                  tr('${Say.number(r['batches'] as int)}টি ব্যাচ', '${r['batches']} batches'),
                  if (r['fcr_x100'] != null) 'FCR ${Say.fixed(r['fcr_x100'] as int, 2)}',
                  tr('কেজি ${Say.taka(r['feed_kg_p'] as int)}', '${Say.taka(r['feed_kg_p'] as int)} a kg'),
                ].join(', '),
                value: Say.taka(r['meat_kg_p'] as int),
              ),
          ],
        );
      }),
      const SizedBox(height: 16),
    ],
  );
}

/// Antibiotics month by month (F078).
class AntibioticsPage extends StatelessWidget {
  const AntibioticsPage({super.key});

  @override
  Widget build(BuildContext context) => Sheet(
    title: tr('অ্যান্টিবায়োটিক', 'Antibiotics'),
    under: tr('মাসে কতবার দেওয়া হয়েছে', 'How often in each month'),
    icon: 'farm/syringe',
    children: [
      fetched('books/antibiotics', (context, got) {
        final months = (got['months'] as List).cast<Json>(), look = Look.of(context);
        if (months.isEmpty) {
          return Small(tr('এক বছরে কোনো অ্যান্টিবায়োটিক লেখা নেই।', 'None is written in the last year.'));
        }
        final most = months.fold(1, (a, m) => (m['times'] as int) > a ? m['times'] as int : a);
        return Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            for (final m in months.reversed)
              Semantics(
                container: true,
                child: Padding(
                  padding: const EdgeInsets.fromLTRB(20, 14, 20, 0),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Row(
                        children: [
                          Expanded(
                            child: Text(month(m['month'] as String), style: Words.strong.copyWith(color: look.ink)),
                          ),
                          Text(
                            tr(
                              '${Say.number(m['times'] as int)} বার, ${Say.days(m['days'] as int)}',
                              '${m['times']} times, ${Say.days(m['days'] as int)}',
                            ),
                            style: Words.body.copyWith(color: look.ink),
                          ),
                        ],
                      ),
                      const SizedBox(height: 6),
                      FractionallySizedBox(
                        widthFactor: (m['times'] as int) / most,
                        child: Container(
                          height: 10,
                          decoration: BoxDecoration(gradient: Look.yolkButton, borderRadius: BorderRadius.circular(3)),
                        ),
                      ),
                      if ((m['without_vet'] as int) > 0)
                        Text(
                          tr(
                            '${Say.number(m['without_vet'] as int)} বার কার পরামর্শে তা লেখা নেই',
                            '${m['without_vet']} times without the name of a vet',
                          ),
                          style: Words.small.copyWith(color: look.watch),
                        ),
                    ],
                  ),
                ),
              ),
          ],
        );
      }),
      const SizedBox(height: 16),
    ],
  );
}

/// What the farm has, what it owes, and what is left for the owner (F118), with the worth of the cows beside it (F119).
class BalancePage extends StatelessWidget {
  const BalancePage({super.key});

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), rule = here.setting('cow_worth') as Map? ?? const {};
    void keep(String k, int? v) {
      final next = {...rule, k: v}..removeWhere((_, x) => x == null);
      here.write('farm.save', {
        'settings': {'cow_worth': next['months'] == null ? null : next},
      });
    }

    return Sheet(
      title: tr('কী আছে, কী দিতে হবে', 'What there is and what is owed'),
      icon: 'ui/scales',
      children: [
        fetched('books/balance', (context, got) {
          List<Widget> side(String title, String k) => [
            Over(title),
            for (final e in (got[k] as Map).cast<String, int>().entries)
              if (e.value != 0)
                Line(icon: 'ui/coins', title: MoneyWords.line(e.key), value: Say.taka(e.value, short: true)),
          ];
          final living = got['living'] as Map?;
          return Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              ...side(tr('যা আছে', 'What there is'), 'has'),
              ...side(tr('যা দিতে হবে', 'What is owed'), 'owes'),
              ...side(tr('মালিকের', 'The owner’s'), 'owner'),
              if (living != null) ...[
                Over(tr('গরুর বর্তমান মূল্য, আপনার নিয়মে', 'Worth of the cows, by your rule')),
                for (final a in (living['animals'] as List).cast<Json>())
                  Line(icon: 'farm/cow', title: '${a['name']}', value: Say.taka(a['worth_p'] as int, short: true)),
                Small(
                  tr(
                    'উপরের হিসাবে এটি ধরা নেই, কারণ গরু কেনার টাকা খরচ হিসেবে লেখা হয়েছে।',
                    'It is not in the lists above, because the price of the cows was written as a cost.',
                  ),
                ),
              ],
            ],
          );
        }),
        if (here.cattle && here.can('farm.manage')) ...[
          Over(tr('গরুর দাম কমার নিয়ম', 'How a cow loses worth')),
          NumberRow(
            title: tr('কত মাসে', 'Over how many months'),
            under: tr('হিসাবরক্ষক বা নিজের অভিজ্ঞতা থেকে', 'From your accountant or what you know'),
            icon: 'ui/calendar-blank',
            unit: tr('মাস', 'months'),
            value: rule['months'] as int?,
            onChanged: (v) => keep('months', v == 0 ? null : v),
          ),
          if (rule['months'] != null)
            NumberRow(
              title: tr('শেষে দাম থাকবে', 'Worth at the end'),
              icon: 'ui/coins',
              unit: tr('টাকা', 'taka'),
              places: 2,
              value: rule['end_p'] as int?,
              onChanged: (v) => keep('end_p', v),
            ),
        ],
        const SizedBox(height: 16),
      ],
    );
  }
}
