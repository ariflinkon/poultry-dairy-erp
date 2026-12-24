import 'package:farm_core/farm_core.dart';
import 'package:material_ui/material_ui.dart';

import 'books.dart';
import 'entry_page.dart';
import 'farm_tab.dart';
import 'here.dart';
import 'history.dart';
import 'look.dart';
import 'owner.dart';
import 'parts.dart';
import 'reports.dart';
import 'stock.dart';
import 'work.dart';

class MoneyTab extends StatelessWidget {
  const MoneyTab({super.key});

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), look = Look.of(context), on = look.onField, sees = here.can('see.money');
    final purses = {
      for (final p in MoneyWords.purses)
        p: here.farm['purses'] is Map ? (here.farm['purses'] as Map)[p] as int? ?? 0 : 0,
    };
    final sum = purses.values.fold(0, (a, b) => a + b), day = here.farm['day'] as Map? ?? const {};
    final feeds = here.list('items').where((i) => i['kind'] == 'feed').toList();
    return Sheet(
      title: tr('টাকা', 'Money'),
      icon: 'ui/wallet',
      dairy: here.cattle && !here.birds,
      top: sees
          ? Padding(
              padding: const EdgeInsets.fromLTRB(20, 14, 20, 0),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    sum < 0
                        ? tr('লেখা হিসাবে ঘাটতি', 'Short, as it is written')
                        : tr('সব মিলিয়ে হাতে আছে', 'In hand, all together'),
                    style: Words.body.copyWith(color: on),
                  ),
                  FittedBox(
                    child: Text(Say.taka(sum, short: true), style: Words.main.copyWith(color: on)),
                  ),
                  const SizedBox(height: 10),
                  Wrap(
                    spacing: 26,
                    runSpacing: 8,
                    children: [
                      for (final (words, p) in [
                        (tr('আজ খরচ', 'Costs today'), day['cost_p'] as int? ?? 0),
                        (tr('আজ বিক্রি', 'Sales today'), day['income_p'] as int? ?? 0),
                      ])
                        Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(Say.taka(p, short: true), style: Words.title.copyWith(color: on)),
                            Text(words, style: Words.small.copyWith(color: on)),
                          ],
                        ),
                    ],
                  ),
                ],
              ),
            )
          : null,
      children: [
        if (here.can('expense'))
          Line(
            icon: 'ui/hand-coins',
            title: tr('খরচ লিখুন', 'Write an expense'),
            onTap: () => open(context, const ExpensePage()),
          ),
        if (here.can('buy'))
          Line(
            icon: 'farm/feed-sack',
            title: tr('খাদ্য কেনা লিখুন', 'Write feed that you bought'),
            onTap: () => open(context, const BuyFeedPage()),
          ),
        if (Forms.may(here.farm, 'other.sell'))
          Line(
            icon: 'ui/hand-coins',
            title: tr('অন্য বিক্রি লিখুন', 'Write another sale'),
            under: Forms.of(here.farm, 'other.sell').words,
            onTap: () => open(context, const EntryPage('other.sell')),
          ),
        Line(
          icon: 'ui/receipt',
          title: tr('খরচের খাতা', 'Book of expenses'),
          onTap: () => open(context, const HistoryPage(type: 'expense.add')),
        ),
        if (sees) ...[
          Over(tr('কোথায় কত আছে', 'Where it is')),
          for (final e in purses.entries)
            if (e.value != 0 || e.key == 'cash')
              Line(
                icon: e.key == 'bank' ? 'ui/bank' : (e.key == 'cash' ? 'ui/coins' : 'ui/device-mobile'),
                title: MoneyWords.purse(e.key),
                value: Say.taka(e.value, short: true),
                valueColor: e.value < 0 ? look.alarm : null,
                under: e.value < 0
                    ? tr('খরচ জমার চেয়ে বেশি লেখা হয়েছে', 'More was spent than was written as coming in')
                    : null,
              ),
          Line(
            icon: 'ui/wallet',
            title: tr('জমা, তোলা ও সরানো', 'Put in, take out, move'),
            under: sum < 0
                ? tr(
                    'শুরুতে হাতে যা ছিল, তা লিখলে হিসাব মিলবে',
                    'Write what was there at the start, and this comes right',
                  )
                : null,
            onTap: () => open(context, const PursePage()),
          ),
          Over(tr('হিসাব কী বলে', 'What the books say')),
          Line(
            icon: 'ui/chart-line-up',
            title: tr('লাভ-ক্ষতি', 'Profit'),
            under: tr('মাস, ঘর, ব্যাচ বা পশু ধরে', 'By month, house, batch or animal'),
            onTap: () => open(context, const ProfitPage()),
          ),
          Line(
            icon: 'ui/calendar-check',
            title: tr('সামনের টাকা ও কেনা', 'Money and buying ahead'),
            under: tr('কোন দিন টান পড়তে পারে', 'On which day it may run short'),
            onTap: () => open(context, const AheadPage()),
          ),
          Line(
            icon: 'ui/scales',
            title: tr('যদি এমন হয়', 'What if'),
            under: tr('খাদ্যের দাম বা দর বদলালে কত থাকবে', 'What is left if feed or the price changes'),
            onTap: () => open(context, const WhatIfPage()),
          ),
          if (here.has('money')) ...[
            Line(
              icon: 'ui/scales',
              title: tr('কী আছে, কী দিতে হবে', 'What there is and what is owed'),
              onTap: () => open(context, const BalancePage()),
            ),
            Line(
              icon: 'ui/storefront',
              title: tr('ক্রেতার তুলনা', 'Buyers compared'),
              onTap: () => open(context, const BuyersPage()),
            ),
            if (here.birds)
              Line(
                icon: 'farm/feed-sack',
                title: tr('খাদ্যের তুলনা', 'Feeds compared'),
                onTap: () => open(context, const FeedsPage()),
              ),
          ],
          if (here.list('batches').isNotEmpty) Over(tr('চলতি ব্যাচ', 'Running batches')),
          for (final b in here.list('batches'))
            Line(
              icon: Kinds.icon(b['kind'] as String),
              title: b['name'] as String,
              under: (b['figures'] as Json)['no_loss_price_p'] == null
                  ? tr('ওজন নিলে লোকসান ছাড়া দাম দেখা যাবে', 'Weigh the birds to see the price without a loss')
                  : tr(
                      'কেজিতে ${Say.taka((b['figures'] as Json)['no_loss_price_p'] as int)}-এর নিচে লোকসান',
                      'Below ${Say.taka((b['figures'] as Json)['no_loss_price_p'] as int)} per kg is a loss',
                    ),
              value: Say.taka((b['figures'] as Json)['cost_p'] as int? ?? 0, short: true),
              onTap: () => open(context, CostsPage(b['id'] as String)),
            ),
        ],
        if (moneyLines(context) case final lines when lines.isNotEmpty) ...[
          Over(tr('দেনা, ঋণ ও সম্পদ', 'Debts, loans and assets')),
          ...lines,
        ],
        if (feeds.isNotEmpty) Over(tr('খাদ্যের মজুদ', 'Feed in store')),
        for (final (i, f) in feeds.indexed)
          () {
            final stock = f['in_store'] as int,
                left = Calc.daysLeft(stock: stock, perDay: f['use_per_day'] as int? ?? 0);
            return Line(
              icon: 'farm/feed-sack',
              title: f['name'] as String,
              value: here.units.feed(stock, pack: f['pack'] as int?),
              valueColor: stock < 0 ? look.alarm : null,
              under: stock < 0
                  ? tr(
                      'কেনার চেয়ে বেশি খরচ লেখা। কেনা লেখা বাদ পড়েছে কি না দেখুন',
                      'More was used than bought. See whether a purchase was forgotten',
                    )
                  : (left == null ? null : tr('আর ${Say.number(left)} দিন চলবে', 'Lasts ${Say.days(left)}')),
              last: i == feeds.length - 1,
              onTap: () => open(context, ThingPage(f['id'] as String)),
            );
          }(),
        const SizedBox(height: 16),
      ],
    );
  }
}

/// The books of money. In the easy mode only the debts stand there until somebody wants the rest.
List<Widget> moneyLines(BuildContext context) {
  final here = Here.of(context);
  return shelfLines(context, 'money', only: here.has('money') ? null : const {'parties'});
}
