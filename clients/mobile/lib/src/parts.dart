import 'package:farm_core/farm_core.dart';
import 'package:material_ui/material_ui.dart';

import 'lessons.dart';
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
              icon: Pic('ui/arrow-left', color: color, label: tr('ফিরে যান', 'Back')),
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
                if (under != null && under != '') Text(under!, style: Words.small.copyWith(color: color)),
              ],
            ),
          ),
          ?action,
        ],
      ),
    );
  }
}

/// How this person reads: with large pictures and every line read aloud, for whom letters are hard.
class Ways extends InheritedWidget {
  const Ways({super.key, required this.speak, required super.child});

  /// Null when lines are read with the eyes.
  final void Function(String words)? speak;

  static void Function(String words)? of(BuildContext context) =>
      context.dependOnInheritedWidgetOfExactType<Ways>()?.speak;

  @override
  bool updateShouldNotify(Ways old) => old.speak != speak;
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
    final look = Look.of(context), speak = Ways.of(context);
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
              Pic(icon, size: speak == null ? 28 : 48, tint: tint),
              const SizedBox(width: 14),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(title, style: Words.strong.copyWith(color: look.ink)),
                    if (under != null && under != '') Text(under!, style: Words.small.copyWith(color: look.soft)),
                  ],
                ),
              ),
              if (value != null) ...[
                const SizedBox(width: 10),
                // A long value wraps before it squeezes the title to nothing.
                ConstrainedBox(
                  constraints: BoxConstraints(maxWidth: MediaQuery.sizeOf(context).width * .42),
                  child: Text(
                    value!,
                    textAlign: TextAlign.right,
                    style: Words.strong.copyWith(color: valueColor ?? look.ink),
                  ),
                ),
              ],
              if (speak != null)
                IconButton(
                  constraints: const BoxConstraints(minWidth: 48, minHeight: 48),
                  onPressed: () => speak([title, ?under, ?value].join('. ')),
                  icon: Pic('ui/speaker-high', label: tr('পড়ে শোনান', 'Read aloud')),
                ),
              if (onTap != null && speak == null)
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

String birds(int n) => tr('${Say.number(n)}টি', Say.number(n));

/// A page with the field on top, the rest below it, and a main button that stays under the thumb.
class Sheet extends StatelessWidget {
  const Sheet({
    super.key,
    this.about,
    required this.title,
    this.under,
    required this.icon,
    this.dairy = false,
    this.top,
    required this.children,
    this.foot,
    this.action,
  });

  /// The type of the entry that is written here. What is taught about it stands above the form.
  final String? about;
  final String title, icon;
  final String? under;
  final bool dairy;

  /// On the field, under the name of the page.
  final Widget? top;
  final List<Widget> children;
  final Widget? foot, action;

  @override
  Widget build(BuildContext context) => Scaffold(
    body: Column(
      children: [
        Expanded(
          child: ListView(
            padding: EdgeInsets.zero,
            children: [
              Field(
                dairy: dairy,
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.stretch,
                  children: [
                    PageHead(
                      title: title,
                      under: under,
                      icon: icon,
                      dairy: dairy,
                      action: action,
                      onBack: Navigator.canPop(context) ? () => Navigator.maybePop(context) : null,
                    ),
                    ?top,
                    const SizedBox(height: 18),
                  ],
                ),
              ),
              Material(
                color: Look.of(context).sheet,
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.stretch,
                  children: [if (about != null) Taught(about!), ...children],
                ),
              ),
            ],
          ),
        ),
        if (foot != null)
          SafeArea(
            top: false,
            child: Padding(padding: const EdgeInsets.fromLTRB(16, 10, 16, 10), child: foot),
          ),
      ],
    ),
  );
}

/// Words over a part of a list.
class Over extends StatelessWidget {
  const Over(this.words, {super.key, this.action});

  final String words;
  final Widget? action;

  @override
  Widget build(BuildContext context) => Padding(
    padding: const EdgeInsets.fromLTRB(20, 20, 12, 6),
    child: Row(
      children: [
        Expanded(
          child: Semantics(
            header: true,
            child: Text(words, style: Words.title.copyWith(color: Look.of(context).ink)),
          ),
        ),
        ?action,
      ],
    ),
  );
}

/// An empty list says what the first step is.
class Empty extends StatelessWidget {
  const Empty({super.key, required this.icon, required this.title, required this.words, this.go, this.onGo});

  final String icon, title, words;
  final String? go;
  final VoidCallback? onGo;

  @override
  Widget build(BuildContext context) {
    final look = Look.of(context);
    return Padding(
      padding: const EdgeInsets.fromLTRB(24, 36, 24, 28),
      child: Column(
        children: [
          Pic(icon, size: 72),
          const SizedBox(height: 14),
          Text(
            title,
            textAlign: TextAlign.center,
            style: Words.title.copyWith(color: look.ink),
          ),
          const SizedBox(height: 6),
          Text(
            words,
            textAlign: TextAlign.center,
            style: Words.body.copyWith(color: look.soft),
          ),
          if (go != null) ...[const SizedBox(height: 20), Go(go!, onGo)],
        ],
      ),
    );
  }
}

/// A short word at the bottom after something was done.
void tell(BuildContext context, String words) => ScaffoldMessenger.of(context)
  ..clearSnackBars()
  ..showSnackBar(
    SnackBar(
      content: Text(words, style: Words.body.copyWith(color: Look.of(context).sheet)),
      backgroundColor: Look.of(context).ink,
      behavior: SnackBarBehavior.floating,
      // Above the main button of the page, which must stay in reach.
      margin: const EdgeInsets.fromLTRB(16, 0, 16, 92),
      duration: const Duration(seconds: 3),
    ),
  );

/// One question with two answers. True for the first.
Future<bool> sure(
  BuildContext context, {
  required String title,
  required String words,
  required String yes,
  String? no,
  bool alarm = false,
}) async =>
    await showModalBottomSheet<bool>(
      context: context,
      isScrollControlled: true,
      constraints: roomAbove(context),
      backgroundColor: Look.of(context).sheet,
      builder: (context) => SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.fromLTRB(20, 24, 20, 16),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Text(title, style: Words.title.copyWith(color: alarm ? Look.of(context).alarm : Look.of(context).ink)),
              const SizedBox(height: 6),
              Text(words, style: Words.body.copyWith(color: Look.of(context).ink)),
              const SizedBox(height: 20),
              Go(yes, () => Navigator.pop(context, true)),
              const SizedBox(height: 8),
              Quiet(no ?? tr('না, ফিরে যান', 'No, go back'), () => Navigator.pop(context, false)),
            ],
          ),
        ),
      ),
    ) ??
    false;

/// A button that does not call for attention.
class Quiet extends StatelessWidget {
  const Quiet(this.words, this.onTap, {super.key, this.icon, this.color});

  final String words;
  final String? icon;
  final VoidCallback? onTap;
  final Color? color;

  @override
  Widget build(BuildContext context) {
    final ink = color ?? Look.of(context).ink;
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(12),
      child: Container(
        constraints: const BoxConstraints(minHeight: 52),
        padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 8),
        decoration: BoxDecoration(
          borderRadius: BorderRadius.circular(12),
          border: Border.all(color: Look.of(context).soft.withValues(alpha: .5), width: 1.4),
        ),
        child: Row(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            if (icon != null) ...[Pic(icon!, color: ink), const SizedBox(width: 8)],
            Flexible(
              child: Text(
                words,
                textAlign: TextAlign.center,
                style: Words.strong.copyWith(color: ink),
              ),
            ),
          ],
        ),
      ),
    );
  }
}

void open(BuildContext context, Widget page) =>
    Navigator.of(context).push(MaterialPageRoute<void>(builder: (_) => page));

/// A sheet from below leaves a piece of the page in sight, so that a tap beside it closes it.
BoxConstraints roomAbove(BuildContext context) => BoxConstraints(maxHeight: MediaQuery.sizeOf(context).height * .88);
