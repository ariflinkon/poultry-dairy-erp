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
  final int? noLossP;
  final String? feedToday, waterToday, heldThrough;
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
  });

  final BatchView batch;
  final VoidCallback onWrite;
  final VoidCallback? onBack, onCosts, onSell;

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
                        under: '${b.shed}, ${Say.number(b.ageDays)} দিন বয়স',
                        icon: b.icon,
                        onBack: onBack,
                      ),
                      if (b.noLossP != null)
                        Padding(
                          padding: const EdgeInsets.fromLTRB(20, 16, 20, 0),
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text('কেজিতে এর নিচে বেচলে লোকসান', style: Words.body.copyWith(color: on)),
                              FittedBox(
                                child: Text(Say.taka(b.noLossP!), style: Words.main.copyWith(color: on)),
                              ),
                            ],
                          ),
                        ),
                      FlockLine(days: b.days, standard: b.standard, height: 214),
                      if (b.standard.isNotEmpty)
                        Padding(
                          padding: const EdgeInsets.fromLTRB(20, 6, 20, 0),
                          child: Row(
                            children: [
                              Container(
                                width: 26,
                                height: 10,
                                decoration: BoxDecoration(
                                  color: look.fieldTint.withValues(alpha: .5),
                                  borderRadius: BorderRadius.circular(5),
                                ),
                              ),
                              const SizedBox(width: 8),
                              Flexible(
                                child: Text('জাতের মান', style: Words.small.copyWith(color: on)),
                              ),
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
                      Line(
                        icon: b.icon,
                        title: 'শেডে আছে',
                        under: 'মোট মরেছে ${birds(b.dead)}',
                        value: birds(b.left),
                      ),
                      Line(
                        icon: 'farm/feed-sack',
                        title: 'আজকের খাদ্য',
                        value: b.feedToday ?? 'লেখা হয়নি',
                        valueColor: b.feedToday == null ? look.soft : null,
                      ),
                      Line(
                        icon: 'farm/drinker',
                        title: 'আজকের পানি',
                        value: b.waterToday ?? 'লেখা হয়নি',
                        valueColor: b.waterToday == null ? look.soft : null,
                      ),
                      if (b.held)
                        Line(
                          held: true,
                          icon: 'farm/vial',
                          title: b.heldThrough == null
                              ? 'বিক্রি বন্ধ: কত দিন, জানা নেই'
                              : '${b.heldThrough} পর্যন্ত বিক্রি বন্ধ',
                          under: b.heldThrough == null ? 'ডাক্তারকে জিজ্ঞেস করুন' : 'ওষুধের মেয়াদ চলছে',
                        ),
                      if (onCosts != null) Line(icon: 'ui/coins', title: 'কোথায় কত খরচ', onTap: onCosts),
                      if (onSell != null)
                        Line(icon: 'farm/weigh', title: 'মুরগি বিক্রি', onTap: onSell, last: true),
                    ],
                  ),
                ),
              ],
            ),
          ),
          SafeArea(
            top: false,
            child: Padding(
              padding: const EdgeInsets.fromLTRB(16, 10, 16, 10),
              child: Go('আজকের হিসাব লিখুন', onWrite, icon: 'ui/note-pencil'),
            ),
          ),
        ],
      ),
    );
  }
}
