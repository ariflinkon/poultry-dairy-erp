import 'package:farm_core/farm_core.dart';
import 'package:material_ui/material_ui.dart';

import 'look.dart';

/// The upper part of every page: yolk for birds, milk for cattle, running up behind the clock of the phone.
class Field extends StatelessWidget {
  const Field({super.key, required this.dairy, required this.child});

  final bool dairy;
  final Widget child;

  @override
  Widget build(BuildContext context) => DecoratedBox(
    decoration: BoxDecoration(gradient: Look.of(context).field(dairy: dairy)),
    child: SafeArea(bottom: false, child: child),
  );
}

/// Name of the page with its animal, and the way back.
class PageHead extends StatelessWidget {
  const PageHead({
    super.key,
    required this.title,
    this.under,
    required this.icon,
    this.dairy = false,
    this.onBack,
    this.action,
  });

  final String title, icon;
  final String? under;
  final bool dairy;
  final VoidCallback? onBack;
  final Widget? action;

  @override
  Widget build(BuildContext context) {
    final look = Look.of(context), color = look.onField;
    return Padding(
      padding: EdgeInsets.fromLTRB(onBack == null ? 20 : 6, 10, 12, 0),
      child: Row(
        children: [
          if (onBack != null)
            IconButton(
              onPressed: onBack,
              constraints: const BoxConstraints(minWidth: 48, minHeight: 48),
              icon: Pic('ui/arrow-left', color: color, label: 'ফিরে যান'),
            ),
          Pic(
            icon,
            size: 44,
            color: color,
            tint: look.fieldTint.withValues(alpha: look.dark ? .35 : .75),
          ),
          const SizedBox(width: 10),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(title, style: Words.title.copyWith(color: color)),
                if (under != null) Text(under!, style: Words.small.copyWith(color: color)),
              ],
            ),
          ),
          ?action,
        ],
      ),
    );
  }
}

/// One line of a list: what, and how much at the right, in columns that line up.
class Line extends StatelessWidget {
  const Line({
    super.key,
    required this.icon,
    required this.title,
    this.under,
    this.value,
    this.valueColor,
    this.onTap,
    this.held = false,
    this.last = false,
    this.tint,
  });

  final String icon, title;
  final String? under, value;
  final Color? valueColor, tint;
  final VoidCallback? onTap;
  final bool held, last;

  @override
  Widget build(BuildContext context) {
    final look = Look.of(context);
    return Held(
      held: held,
      child: InkWell(
        onTap: onTap,
        child: Container(
          constraints: const BoxConstraints(minHeight: 64),
          margin: const EdgeInsets.symmetric(horizontal: 20),
          padding: const EdgeInsets.symmetric(vertical: 10),
          decoration: BoxDecoration(
            border: last ? null : Border(bottom: BorderSide(color: look.line)),
          ),
          child: Row(
            children: [
              Pic(icon, size: 28, tint: tint),
              const SizedBox(width: 14),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(title, style: Words.strong.copyWith(color: look.ink)),
                    if (under != null) Text(under!, style: Words.small.copyWith(color: look.soft)),
                  ],
                ),
              ),
              if (value != null) ...[
                const SizedBox(width: 10),
                Flexible(
                  flex: 0,
                  child: Text(
                    value!,
                    textAlign: TextAlign.right,
                    style: Words.strong.copyWith(color: valueColor ?? look.ink),
                  ),
                ),
              ],
              if (onTap != null)
                Padding(
                  padding: const EdgeInsets.only(left: 6),
                  child: Pic('ui/caret-right', size: 18, color: look.soft),
                ),
            ],
          ),
        ),
      ),
    );
  }
}

/// The main button of a page.
class Go extends StatelessWidget {
  const Go(this.words, this.onTap, {super.key, this.icon});

  final String words;
  final String? icon;
  final VoidCallback? onTap;

  @override
  Widget build(BuildContext context) => Material(
    borderRadius: BorderRadius.circular(12),
    clipBehavior: Clip.antiAlias,
    color: Look.of(context).line,
    child: Ink(
      decoration: BoxDecoration(gradient: onTap == null ? null : Look.yolkButton),
      child: InkWell(
        onTap: onTap,
        child: Container(
          constraints: const BoxConstraints(minHeight: 56),
          padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 10),
          child: Row(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              if (icon != null)
                Padding(
                  padding: const EdgeInsets.only(right: 10),
                  child: Pic(icon!, color: Look.onYolk, tint: const Color(0x99ffffff)),
                ),
              Flexible(
                child: Text(
                  words,
                  textAlign: TextAlign.center,
                  style: Words.title.copyWith(color: Look.onYolk),
                ),
              ),
            ],
          ),
        ),
      ),
    ),
  );
}

String birds(int n) => '${Say.number(n)}টি';
