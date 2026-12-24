import 'package:farm_core/farm_core.dart';
import 'package:material_ui/material_ui.dart';

import '../look.dart';
import '../parts.dart';
import '../signs/flock_line.dart';

/// What the first page of a batch shows. Money is null for those who may not see it.
@immutable
class BatchView {
  const BatchView({
    required this.name,
    required this.shed,
    required this.icon,
    required this.ageDays,
    required this.left,
    required this.dead,
    required this.days,
    this.standard = const [],
    this.earlier = const [],
    this.earlierName,
    this.noLossP,
    this.feedToday,
    this.waterToday,
    this.heldThrough,
    this.held = false,
  });

  final String name, shed, icon;
  final int ageDays, left, dead;
  final List<FlockDay> days;
  final List<({int day, int grams})> standard;

  /// The last batch of the same kind, as far as it was weighed.
  final List<({int day, int grams})> earlier;
  final int? noLossP;
  final String? feedToday, waterToday, heldThrough, earlierName;
  final bool held;
}

class BatchPage extends StatelessWidget {
  const BatchPage({
    super.key,
    required this.batch,
    required this.onWrite,
    this.onBack,
    this.onCosts,
    this.onSell,
    this.onWeigh,
    this.above = const [],
    this.rest = const [],
  });

  final BatchView batch;

  /// Null for who only looks.
  final VoidCallback? onWrite;
  final VoidCallback? onBack, onCosts, onSell, onWeigh;

  /// Over the figures: what needs a look. [rest] stands under them.
  final List<Widget> above, rest;

  @override
  Widget build(BuildContext context) {
    final look = Look.of(context), b = batch, on = look.onField;
    return Scaffold(
      body: Column(
        children: [
          Expanded(
            child: ListView(
              padding: EdgeInsets.zero,
              children: [
                Field(
                  dairy: false,
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.stretch,
                    children: [
                      PageHead(
                        title: b.name,
                        under: tr(
                          '${b.shed}, ${Say.number(b.ageDays)} দিন বয়স',
                          '${b.shed}, ${Say.days(b.ageDays)} old',
                        ),
                        icon: b.icon,
                        onBack: onBack,
                      ),
                      if (b.noLossP != null)
                        Padding(
                          padding: const EdgeInsets.fromLTRB(20, 16, 20, 0),
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(
                                tr('কেজিতে এর নিচে বেচলে লোকসান', 'Below this per kg is a loss'),
                                style: Words.body.copyWith(color: on),
                              ),
                              FittedBox(
                                child: Text(Say.taka(b.noLossP!), style: Words.main.copyWith(color: on)),
                              ),
                            ],
                          ),
                        ),
                      if (b.days.isNotEmpty)
                        FlockLine(days: b.days, standard: b.standard, earlier: b.earlier, height: 214)
                      else
                        Padding(
                          padding: const EdgeInsets.fromLTRB(20, 18, 20, 4),
                          child: Text(
                            tr(
                              'ওজন নিলে এখানে ঝাঁকের রেখা আসবে।',
                              'The line of the flock comes here after the first weighing.',
                            ),
                            style: Words.body.copyWith(color: on),
                          ),
                        ),
                      if (b.days.isNotEmpty && (b.standard.isNotEmpty || b.earlier.isNotEmpty))
                        Padding(
                          padding: const EdgeInsets.fromLTRB(20, 6, 20, 0),
                          child: Wrap(
                            spacing: 20,
                            runSpacing: 4,
                            children: [
                              if (b.standard.isNotEmpty) LineKey(tr('জাতের মান', 'Standard of the breed'), band: true),
                              if (b.earlier.isNotEmpty)
                                LineKey(b.earlierName ?? tr('আপনার আগের ব্যাচ', 'Your last batch'), band: false),
                            ],
                          ),
                        ),
                      const SizedBox(height: 16),
                    ],
                  ),
                ),
                Material(
                  color: look.sheet,
                  child: Column(
                    children: [
                      ...above,
                      Line(
                        icon: b.icon,
                        title: tr('শেডে আছে', 'In the shed'),
                        under: tr('মোট মরেছে ${birds(b.dead)}', '${birds(b.dead)} died'),
                        value: birds(b.left),
                      ),
                      Line(
                        icon: 'farm/feed-sack',
                        title: tr('আজকের খাদ্য', 'Feed today'),
                        value: b.feedToday ?? tr('লেখা হয়নি', 'not written'),
                        valueColor: b.feedToday == null ? look.soft : null,
                      ),
                      Line(
                        icon: 'farm/drinker',
                        title: tr('আজকের পানি', 'Water today'),
                        value: b.waterToday ?? tr('লেখা হয়নি', 'not written'),
                        valueColor: b.waterToday == null ? look.soft : null,
                      ),
                      if (b.held)
                        Line(
                          held: true,
                          icon: 'farm/vial',
                          title: b.heldThrough == null
                              ? tr('বিক্রি বন্ধ: কত দিন, জানা নেই', 'Sale held: period not known')
                              : tr('${b.heldThrough} পর্যন্ত বিক্রি বন্ধ', 'Sale held through ${b.heldThrough}'),
                          under: b.heldThrough == null
                              ? tr('ডাক্তারকে জিজ্ঞেস করুন', 'Ask the vet')
                              : tr('ওষুধের মেয়াদ চলছে', 'Withdrawal period of a medicine'),
                        ),
                      if (onWeigh != null)
                        Line(icon: 'farm/weigh', title: tr('ওজন নিন', 'Weigh birds'), onTap: onWeigh),
                      if (onCosts != null)
                        Line(icon: 'ui/coins', title: tr('কোথায় কত খরচ', 'Where the money went'), onTap: onCosts),
                      if (onSell != null)
                        Line(icon: 'ui/hand-coins', title: tr('মুরগি বিক্রি', 'Sell birds'), onTap: onSell),
                      ...rest,
                    ],
                  ),
                ),
              ],
            ),
          ),
          if (onWrite != null)
            SafeArea(
              top: false,
              child: Padding(
                padding: const EdgeInsets.fromLTRB(16, 10, 16, 10),
                child: Go(tr('আজকের হিসাব লিখুন', 'Write today'), onWrite, icon: 'ui/note-pencil'),
              ),
            ),
        ],
      ),
    );
  }
}
