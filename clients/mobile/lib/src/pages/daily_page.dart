import 'package:farm_core/farm_core.dart';
import 'package:flutter/services.dart';
import 'package:material_ui/material_ui.dart';

import '../look.dart';
import '../parts.dart';
import '../signs/keypad.dart';

/// One number of the daily entry.
@immutable
class Ask {
  const Ask({required this.key, required this.title, required this.unit, required this.icon, this.yesterday});

  final String key, title, unit, icon;
  final int? yesterday;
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
  });

  final String shed, under, icon;
  final List<Ask> asks;
  final Map<String, int> start;
  final bool dairy;
  final void Function(Map<String, int> values) onSave;
  final VoidCallback? onBack;

  @override
  State<DailyPage> createState() => _DailyPageState();
}

class _DailyPageState extends State<DailyPage> {
  late final Map<String, int?> _values = {...widget.start};
  int _at = 0;

  bool get _last => _at == widget.asks.length - 1;

  void _next() {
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
                PageHead(title: widget.shed, under: widget.under, icon: widget.icon, onBack: widget.onBack),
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
                                  ? 'গতকাল লেখা হয়নি'
                                  : 'গতকাল ${Say.number(ask.yesterday!)} ${ask.unit}',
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
                        child: Text(ask.unit, style: Words.body.copyWith(color: on)),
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
                  for (final (i, a) in widget.asks.indexed)
                    InkWell(
                      onTap: () => setState(() => _at = i),
                      child: Container(
                        constraints: const BoxConstraints(minHeight: 52),
                        padding: const EdgeInsets.fromLTRB(16, 6, 20, 6),
                        decoration: BoxDecoration(
                          color: i == _at
                              ? (look.dark ? const Color(0xff3a3016) : const Color(0xfffff4d1))
                              : null,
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
                              _values[a.key] == null ? 'লিখুন' : '${Say.number(_values[a.key]!)} ${a.unit}',
                              style: (_values[a.key] == null ? Words.body : Words.strong).copyWith(
                                color: _values[a.key] == null ? look.soft : look.ink,
                              ),
                            ),
                          ],
                        ),
                      ),
                    ),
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
              nextWords: _last ? 'সেভ করুন' : 'পরেরটি',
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
