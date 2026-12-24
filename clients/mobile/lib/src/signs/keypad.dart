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
    this.nextWords,
    this.onPoint,
    this.onDigit,
    this.onBack,
    this.plain = false,
    this.onYesterday,
    this.most = 7,
  });

  /// Null while nothing is typed.
  final int? value;
  final ValueChanged<int?> onChanged;
  final VoidCallback onNext;
  final String? nextWords;

  /// For an amount with a fraction, a point takes the place of "+1".
  final VoidCallback? onPoint;

  /// Whoever keeps the typed text themselves, such as an amount with a point, takes the keys one by one.
  final ValueChanged<int>? onDigit;
  final VoidCallback? onBack;

  /// Digits only, for a PIN.
  final bool plain;

  /// "Like yesterday". Null when there is no entry of yesterday.
  final VoidCallback? onYesterday;
  final int most;

  void _digit(int d) {
    if (onDigit != null) return onDigit!(d);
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
      String? name,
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
                key: name == null ? null : ValueKey('key-$name'),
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
    Widget digit(int d) => key(
      Text(Say.number(d), style: Words.big.copyWith(color: look.ink)),
      () => _digit(d),
      name: '$d',
    );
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
                        onBack ?? () => onChanged(value == null || value! < 10 ? null : value! ~/ 10),
                        quiet: true,
                        label: tr('মুছুন', 'Delete'),
                        name: 'back',
                      )
                    : plain
                    ? const Expanded(child: SizedBox())
                    : onPoint != null
                    ? key(
                        Text('.', style: Words.big.copyWith(color: look.ink)),
                        onPoint,
                        quiet: true,
                        label: tr('দশমিক', 'Point'),
                        name: 'point',
                      )
                    : key(
                        Text('+${Say.number(1)}', style: Words.big.copyWith(color: look.ink)),
                        () => onChanged((value ?? 0) + 1),
                        quiet: true,
                        label: tr('এক বাড়ান', 'One more'),
                      ),
              ],
            ),
          Row(children: [digit(7), digit(8), digit(9), digit(0)]),
          Row(
            children: [
              if (onYesterday != null)
                key(
                  Text(tr('গতকালের মতোই', 'Like yesterday'), style: Words.strong.copyWith(color: look.ink)),
                  onYesterday,
                  flex: 2,
                  name: 'same',
                ),
              key(
                Text(nextWords ?? tr('পরেরটি', 'Next'), style: Words.title.copyWith(color: Look.onYolk)),
                onNext,
                flex: 2,
                main: true,
                name: 'next',
              ),
            ],
          ),
        ],
      ),
    );
  }
}
