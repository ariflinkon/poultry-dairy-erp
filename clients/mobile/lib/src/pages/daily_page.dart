import 'package:farm_core/farm_core.dart';
import 'package:flutter/services.dart';
import 'package:material_ui/material_ui.dart';

import '../look.dart';
import '../parts.dart';
import '../signs/keypad.dart';

/// One number of the daily entry.
@immutable
class DailyAsk {
  const DailyAsk({
    required this.key,
    required this.title,
    required this.unit,
    required this.icon,
    this.yesterday,
    this.onUnit,
    this.least,
  });

  final String key, title, unit, icon;
  final int? yesterday;

  /// Changes between bags and kilograms, or to another feed.
  final VoidCallback? onUnit;

  /// From this number on, many times yesterday's is asked about once (F016). Null never asks.
  final int? least;
}

/// The day of one shed on one screen: tap a number, type, next. Twenty seconds, one thumb.
class DailyPage extends StatefulWidget {
  const DailyPage({
    super.key,
    required this.shed,
    required this.under,
    required this.icon,
    required this.asks,
    required this.onSave,
    this.onBack,
    this.dairy = false,
    this.start = const {},
    this.times = 3,
    this.action,
    this.above,
    this.below,
  });

  final String shed, under, icon;
  final List<DailyAsk> asks;
  final Map<String, int> start;
  final bool dairy;
  final void Function(Map<String, int> values) onSave;
  final VoidCallback? onBack;
  final int times;

  /// Beside the name, such as the camera. [above] stands over the list and [below] under it, such as the choice of the day.
  final Widget? action, above, below;

  @override
  State<DailyPage> createState() => _DailyPageState();
}

class _DailyPageState extends State<DailyPage> {
  late final Map<String, int?> _values = {...widget.start};
  int _at = 0;

  /// Another unit is another number. Everything else that was typed stays.
  @override
  void didUpdateWidget(DailyPage old) {
    super.didUpdateWidget(old);
    for (final ask in widget.asks) {
      if (old.asks.where((a) => a.key == ask.key).firstOrNull?.unit != ask.unit) _values.remove(ask.key);
    }
    if (_at >= widget.asks.length) _at = widget.asks.length - 1;
  }

  bool get _last => _at == widget.asks.length - 1;

  Future<void> _next() async {
    final ask = widget.asks[_at], value = _values[ask.key];
    if (value != null &&
        ask.least != null &&
        Calc.unusual(value: value, yesterday: ask.yesterday, times: widget.times, least: ask.least!)) {
      final right = await sure(
        context,
        title: '${ask.title}: ${Say.number(value)} ${ask.unit}',
        words: tr(
          'গতকাল ছিল ${Say.number(ask.yesterday!)}। আজকের সংখ্যাটি কি ঠিক আছে?',
          'Yesterday it was ${Say.number(ask.yesterday!)}. Is the number of today right?',
        ),
        yes: tr('হ্যাঁ, ঠিক আছে', 'Yes, it is right'),
        no: tr('না, আবার লিখি', 'No, write again'),
      );
      if (!right || !mounted) return;
    }
    if (!_last) {
      setState(() => _at++);
      return;
    }
    HapticFeedback.mediumImpact();
    widget.onSave({
      for (final e in _values.entries)
        if (e.value != null) e.key: e.value!,
    });
  }

  @override
  Widget build(BuildContext context) {
    final look = Look.of(context), on = look.onField, ask = widget.asks[_at], value = _values[ask.key];
    return Scaffold(
      body: Column(
        children: [
          Field(
            dairy: widget.dairy,
            child: Column(
              children: [
                PageHead(
                  title: widget.shed,
                  under: widget.under,
                  icon: widget.icon,
                  dairy: widget.dairy,
                  onBack: widget.onBack,
                  action: widget.action,
                ),
                Padding(
                  padding: const EdgeInsets.fromLTRB(20, 8, 20, 12),
                  child: Row(
                    crossAxisAlignment: CrossAxisAlignment.end,
                    children: [
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(ask.title, style: Words.title.copyWith(color: on)),
                            Text(
                              ask.yesterday == null
                                  ? tr('আগের দিন লেখা হয়নি', 'Not written the day before')
                                  : tr(
                                      'আগের দিন ${Say.number(ask.yesterday!)} ${ask.unit}',
                                      'The day before ${Say.number(ask.yesterday!)} ${ask.unit}',
                                    ),
                              style: Words.small.copyWith(color: on),
                            ),
                          ],
                        ),
                      ),
                      // Yesterday's number stands there faintly until something is typed.
                      ConstrainedBox(
                        constraints: BoxConstraints(maxWidth: MediaQuery.sizeOf(context).width * .45),
                        child: FittedBox(
                          child: Text(
                            Say.number(value ?? ask.yesterday ?? 0),
                            style: Words.main.copyWith(color: on.withValues(alpha: value == null ? .38 : 1)),
                          ),
                        ),
                      ),
                      Padding(
                        padding: const EdgeInsets.only(left: 8, bottom: 8),
                        child: ask.onUnit == null
                            ? Text(ask.unit, style: Words.body.copyWith(color: on))
                            : InkWell(
                                onTap: ask.onUnit,
                                child: Row(
                                  mainAxisSize: MainAxisSize.min,
                                  children: [
                                    Text(ask.unit, style: Words.strong.copyWith(color: on)),
                                    Pic(
                                      'ui/caret-down',
                                      size: 18,
                                      color: on,
                                      label: tr('একক বদলান', 'Change the unit'),
                                    ),
                                  ],
                                ),
                              ),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
          Expanded(
            child: Material(
              color: look.sheet,
              child: ListView(
                padding: EdgeInsets.zero,
                children: [
                  ?widget.above,
                  for (final (i, a) in widget.asks.indexed)
                    InkWell(
                      onTap: () => setState(() => _at = i),
                      child: Container(
                        constraints: const BoxConstraints(minHeight: 52),
                        padding: const EdgeInsets.fromLTRB(16, 6, 20, 6),
                        decoration: BoxDecoration(
                          color: i == _at ? (look.dark ? const Color(0xff3a3016) : const Color(0xfffff4d1)) : null,
                          border: Border(
                            left: BorderSide(color: i == _at ? Look.yolk : Colors.transparent, width: 4),
                            bottom: BorderSide(color: look.line),
                          ),
                        ),
                        child: Row(
                          children: [
                            Pic(a.icon, size: 26),
                            const SizedBox(width: 12),
                            Expanded(
                              child: Text(a.title, style: Words.strong.copyWith(color: look.ink)),
                            ),
                            Text(
                              _values[a.key] == null
                                  ? tr('লিখুন', 'Write')
                                  : '${Say.number(_values[a.key]!)} ${a.unit}',
                              style: (_values[a.key] == null ? Words.body : Words.strong).copyWith(
                                color: _values[a.key] == null ? look.soft : look.ink,
                              ),
                            ),
                          ],
                        ),
                      ),
                    ),
                  ?widget.below,
                ],
              ),
            ),
          ),
          SafeArea(
            top: false,
            child: Keypad(
              value: value,
              onChanged: (v) => setState(() => _values[ask.key] = v),
              onNext: _next,
              nextWords: _last ? tr('সেভ করুন', 'Save') : tr('পরেরটি', 'Next'),
              onYesterday: ask.yesterday == null
                  ? null
                  : () {
                      setState(() => _values[ask.key] = ask.yesterday);
                      _next();
                    },
            ),
          ),
        ],
      ),
    );
  }
}
