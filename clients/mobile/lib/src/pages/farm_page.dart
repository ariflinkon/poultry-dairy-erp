import 'package:farm_core/farm_core.dart';
import 'package:material_ui/material_ui.dart';

import '../look.dart';
import '../signs/farm_map.dart';

class FarmPage extends StatelessWidget {
  const FarmPage({
    super.key,
    required this.name,
    required this.under,
    required this.houses,
    required this.onOpen,
    required this.notes,
    this.bar,
    this.ratio = 1.05,
  });

  final String name, under;
  final List<MapHouse> houses;
  final void Function(MapHouse) onOpen;
  final List<Widget> notes;
  final Widget? bar;
  final double ratio;

  @override
  Widget build(BuildContext context) {
    final look = Look.of(context);
    return Scaffold(
      bottomNavigationBar: bar,
      body: SafeArea(
        bottom: false,
        child: ListView(
          padding: EdgeInsets.zero,
          children: [
            Padding(
              padding: const EdgeInsets.fromLTRB(20, 14, 20, 12),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(name, style: Words.big.copyWith(color: look.ink)),
                  Text(under, style: Words.body.copyWith(color: look.soft)),
                ],
              ),
            ),
            if (houses.isNotEmpty) FarmMap(houses: houses, onOpen: onOpen, ratio: ratio),
            Material(
              color: look.sheet,
              child: Column(children: notes),
            ),
          ],
        ),
      ),
    );
  }
}

/// The five places at the bottom. Writing stands in the middle, larger than the rest.
class FarmBar extends StatelessWidget {
  const FarmBar({
    super.key,
    required this.at,
    required this.onGo,
    required this.onWrite,
    this.money = true,
    this.desk = false,
  });

  final int at;
  final ValueChanged<int> onGo;
  final VoidCallback onWrite;
  final bool money, desk;

  @override
  Widget build(BuildContext context) {
    final look = Look.of(context);
    Widget place(int i, String icon, String words) => Expanded(
      child: Semantics(
        selected: at == i,
        button: true,
        child: InkWell(
          onTap: () => onGo(i),
          child: Padding(
            padding: const EdgeInsets.only(top: 9, bottom: 7),
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                Pic(
                  icon,
                  size: 26,
                  color: at == i ? look.ink : look.soft,
                  tint: at == i ? Look.yolk : Colors.transparent,
                ),
                Text(
                  words,
                  maxLines: 1,
                  textScaler: MediaQuery.textScalerOf(context).clamp(maxScaleFactor: 1.3),
                  style: Words.small.copyWith(
                    color: at == i ? look.ink : look.soft,
                    fontWeight: at == i ? FontWeight.w700 : null,
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
    return Material(
      color: look.sheet,
      child: SafeArea(
        top: false,
        child: DecoratedBox(
          decoration: BoxDecoration(
            border: Border(top: BorderSide(color: look.line)),
          ),
          child: Row(
            children: [
              place(0, 'ui/list-checks', tr('আজ', 'Today')),
              place(1, 'farm/shed', desk ? tr('খামারিরা', 'Farmers') : tr('খামার', 'Farm')),
              Expanded(
                child: Center(
                  heightFactor: 1,
                  child: Semantics(
                    button: true,
                    label: tr('লিখুন', 'Write'),
                    child: Material(
                      borderRadius: BorderRadius.circular(18),
                      clipBehavior: Clip.antiAlias,
                      child: Ink(
                        width: 60,
                        height: 56,
                        decoration: const BoxDecoration(gradient: Look.yolkButton),
                        child: InkWell(
                          onTap: onWrite,
                          child: const Center(
                            child: Pic('ui/plus', size: 30, color: Look.onYolk, tint: Colors.transparent),
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
              if (money) place(2, 'ui/wallet', tr('টাকা', 'Money')),
              place(3, 'ui/dots-three-circle', tr('আরও', 'More')),
            ],
          ),
        ),
      ),
    );
  }
}
