import 'package:farm_core/farm_core.dart';
import 'package:material_ui/material_ui.dart';

import '../look.dart';
import '../parts.dart';
import '../signs/cow_cycle.dart';

typedef Happening = ({String icon, String title, String day, bool watch});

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
  });

  final String name, under;
  final CowTurn turn;
  final int? milkMl;
  final List<Happening> next;
  final VoidCallback onWrite;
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
                      PageHead(title: name, under: under, icon: 'farm/cow', dairy: true, onBack: onBack),
                      const SizedBox(height: 4),
                      LayoutBuilder(
                        builder: (context, box) =>
                            CowCycle(turn: turn, size: (box.maxWidth - 40).clamp(240, 320)),
                      ),
                      const SizedBox(height: 12),
                    ],
                  ),
                ),
                Material(
                  color: look.sheet,
                  child: Column(
                    children: [
                      Line(
                        icon: 'farm/milk-can',
                        title: 'আজকের দুধ',
                        under: held ? 'ওষুধ চলছে, এই দুধ বিক্রি নয়' : null,
                        held: held,
                        value: milkMl == null
                            ? 'লেখা হয়নি'
                            : '${Say.fixed((milkMl! / 100).round(), 1)} লিটার',
                        tint: look.milk,
                      ),
                      for (final (i, n) in next.indexed)
                        Line(
                          icon: n.icon,
                          title: n.title,
                          value: n.day,
                          valueColor: n.watch ? look.watch : null,
                          tint: look.milk,
                          last: i == next.length - 1,
                        ),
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
              child: Go('এই গাভীর কথা লিখুন', onWrite, icon: 'ui/note-pencil'),
            ),
          ),
        ],
      ),
    );
  }
}

/// Every cow of the barn on one wheel, and under it the ones that need something first.
class HerdPage extends StatelessWidget {
  const HerdPage({super.key, required this.cows, required this.first, required this.onCow, this.onBack});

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
                  title: 'গাভীর চক্র',
                  under: '${Say.number(cows.length)}টি গাভী',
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
              children: [
                for (final (i, n) in first.indexed)
                  Line(
                    icon: n.icon,
                    title: n.title,
                    value: n.day,
                    valueColor: n.watch ? look.watch : null,
                    tint: look.milk,
                    last: i == first.length - 1,
                  ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
