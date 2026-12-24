import 'package:farm_core/farm_core.dart';
import 'package:flutter/services.dart';
import 'package:material_ui/material_ui.dart';

import '../look.dart';

/// The farm's own keypad, for wet and dusty thumbs. Keys are 64 high.
class Keypad extends StatelessWidget {
  const Keypad({
    super.key,
    required this.value,
    required this.onChanged,
    required this.onNext,
    this.nextWords = 'পরেরটি',
    this.onYesterday,
    this.most = 7,
  });

  /// Null while nothing is typed.
  final int? value;
  final ValueChanged<int?> onChanged;
  final VoidCallback onNext;
  final String nextWords;

  /// "Like yesterday". Null when there is no entry of yesterday.
  final VoidCallback? onYesterday;
  final int most;

  void _digit(int d) {
    final next = (value ?? 0) * 10 + d;
    if ('$next'.length <= most) onChanged(next);
  }

  @override
  Widget build(BuildContext context) {
    final look = Look.of(context);
    Widget key(
      Widget child,
      VoidCallback? onTap, {
      int flex = 1,
      bool main = false,
      bool quiet = false,
      String? label,
    }) => Expanded(
      flex: flex,
      child: Padding(
        padding: const EdgeInsets.all(3),
        child: Semantics(
          button: true,
          label: label,
          child: Material(
            color: quiet ? Colors.transparent : look.sheet,
            borderRadius: BorderRadius.circular(10),
            clipBehavior: Clip.antiAlias,
            child: Ink(
              height: 64,
              decoration: BoxDecoration(gradient: main ? Look.yolkButton : null),
              child: InkWell(
                onTap: onTap == null
                    ? null
                    : () {
                        HapticFeedback.lightImpact();
                        onTap();
                      },
                child: Center(
                  child: Padding(
                    padding: const EdgeInsets.symmetric(horizontal: 4),
                    child: FittedBox(fit: BoxFit.scaleDown, child: child),
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
    );
    Widget digit(int d) =>
        key(Text(Say.number(d), style: Words.big.copyWith(color: look.ink)), () => _digit(d));
    return Container(
      color: look.dark ? const Color(0xff100e0a) : const Color(0xffe4e6df),
      padding: const EdgeInsets.fromLTRB(5, 5, 5, 5),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          for (final row in [
            [1, 2, 3],
            [4, 5, 6],
          ])
            Row(
              children: [
                for (final d in row) digit(d),
                row.first == 1
                    ? key(
                        Pic('ui/backspace', size: 28, color: look.ink),
                        () => onChanged(value == null || value! < 10 ? null : value! ~/ 10),
                        quiet: true,
                        label: 'মুছুন',
                      )
                    : key(
                        Text('+${Say.number(1)}', style: Words.big.copyWith(color: look.ink)),
                        () => onChanged((value ?? 0) + 1),
                        quiet: true,
                        label: 'এক বাড়ান',
                      ),
              ],
            ),
          Row(children: [digit(7), digit(8), digit(9), digit(0)]),
          Row(
            children: [
              key(
                Text(
                  'গতকালের মতোই',
                  style: Words.strong.copyWith(
                    color: onYesterday == null ? look.soft.withValues(alpha: .6) : look.ink,
                  ),
                ),
                onYesterday,
                flex: 2,
              ),
              key(
                Text(nextWords, style: Words.title.copyWith(color: Look.onYolk)),
                onNext,
                flex: 2,
                main: true,
              ),
            ],
          ),
        ],
      ),
    );
  }
}
