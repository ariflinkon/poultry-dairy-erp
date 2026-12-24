import 'package:farm_core/farm_core.dart';
import 'package:material_ui/material_ui.dart';

import '../look.dart';
import '../parts.dart';
import '../signs/cow_cycle.dart';

typedef Happening = ({String icon, String title, String day, bool watch, VoidCallback? go});

class CowPage extends StatelessWidget {
  const CowPage({
    super.key,
    required this.name,
    required this.under,
    required this.turn,
    required this.milkMl,
    required this.next,
    required this.onWrite,
    this.onBack,
    this.held = false,
    this.action,
    this.onMilk,
    this.more = const [],
  });

  final String name, under;
  final Widget? action;
  final VoidCallback? onMilk;

  /// Below the next days of her turn.
  final List<Widget> more;
  final CowTurn turn;
  final int? milkMl;
  final List<Happening> next;
  final VoidCallback? onWrite;
  final VoidCallback? onBack;
  final bool held;

  @override
  Widget build(BuildContext context) {
    final look = Look.of(context);
    return Scaffold(
      body: Column(
        children: [
          Expanded(
            child: ListView(
              padding: EdgeInsets.zero,
              children: [
                Field(
                  dairy: true,
                  child: Column(
                    children: [
                      PageHead(
                        title: name,
                        under: under,
                        icon: 'farm/cow',
                        dairy: true,
                        onBack: onBack,
                        action: action,
                      ),
                      const SizedBox(height: 4),
                      LayoutBuilder(
                        builder: (context, box) => CowCycle(turn: turn, size: (box.maxWidth - 40).clamp(240, 320)),
                      ),
                      const SizedBox(height: 12),
                    ],
                  ),
                ),
                Material(
                  color: look.sheet,
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.stretch,
                    children: [
                      Line(
                        icon: 'farm/milk-can',
                        title: tr('আজকের দুধ', 'Milk today'),
                        under: held
                            ? tr('ওষুধ চলছে, এই দুধ বিক্রি নয়', 'Under medicine, this milk is not for sale')
                            : null,
                        held: held,
                        value: milkMl == null ? tr('লেখা হয়নি', 'not written') : Units.litre(milkMl!),
                        tint: look.milk,
                        onTap: onMilk,
                      ),
                      for (final (i, n) in next.indexed)
                        Line(
                          icon: n.icon,
                          title: n.title,
                          value: n.day,
                          valueColor: n.watch ? look.watch : null,
                          tint: look.milk,
                          onTap: n.go,
                          last: i == next.length - 1 && more.isEmpty,
                        ),
                      ...more,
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
                child: Go(tr('এই গাভীর কথা লিখুন', 'Write about this cow'), onWrite, icon: 'ui/note-pencil'),
              ),
            ),
        ],
      ),
    );
  }
}

/// Every cow of the barn on one wheel, and under it the ones that need something first.
class HerdPage extends StatelessWidget {
  const HerdPage({
    super.key,
    required this.cows,
    required this.first,
    required this.onCow,
    this.onBack,
    this.more = const [],
  });

  final List<Widget> more;

  final List<({String id, String name, CowTurn turn})> cows;
  final List<Happening> first;
  final void Function(String id) onCow;
  final VoidCallback? onBack;

  @override
  Widget build(BuildContext context) {
    final look = Look.of(context);
    return Scaffold(
      body: ListView(
        padding: EdgeInsets.zero,
        children: [
          Field(
            dairy: true,
            child: Column(
              children: [
                PageHead(
                  title: tr('গাভীর চক্র', 'Cycle of the cows'),
                  under: tr('${Say.number(cows.length)}টি গাভী', '${cows.length} cows'),
                  icon: 'farm/barn',
                  dairy: true,
                  onBack: onBack,
                ),
                const SizedBox(height: 10),
                LayoutBuilder(
                  builder: (context, box) =>
                      HerdWheel(cows: cows, onCow: onCow, size: (box.maxWidth - 24).clamp(260, 390)),
                ),
                const SizedBox(height: 16),
              ],
            ),
          ),
          Material(
            color: look.sheet,
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                for (final (i, n) in first.indexed)
                  Line(
                    icon: n.icon,
                    title: n.title,
                    value: n.day,
                    valueColor: n.watch ? look.watch : null,
                    tint: look.milk,
                    last: i == first.length - 1 && more.isEmpty,
                    onTap: n.go,
                  ),
                ...more,
              ],
            ),
          ),
        ],
      ),
    );
  }
}
