import 'package:farm_core/farm_core.dart';
import 'package:flutter/services.dart';
import 'package:material_ui/material_ui.dart';

import 'look.dart';
import 'parts.dart';
import 'signs/keypad.dart';

/// A number that is typed on the farm's own keypad. [places] is how many digits stand behind the point:
/// with 2, ১৬২.৫ taka gives 16250 paisa.
class NumberRow extends StatelessWidget {
  const NumberRow({
    super.key,
    required this.title,
    this.under,
    required this.icon,
    required this.unit,
    required this.value,
    required this.onChanged,
    this.places = 0,
    this.must = false,
  });

  final String title, icon, unit;
  final String? under;
  final int? value;
  final int places;
  final ValueChanged<int?> onChanged;
  final bool must;

  static String show(int value, int places) {
    if (places == 0) return Say.number(value);
    final text = Say.fixed(value, places, bangla: false).replaceFirst(RegExp(r'\.?0+$'), '');
    return Say.digits(text.isEmpty ? '0' : text);
  }

  @override
  Widget build(BuildContext context) => Line(
    icon: icon,
    title: title,
    under: under,
    value: value == null
        ? (must ? tr('লিখুন', 'Write') : tr('না লিখলেও চলে', 'Optional'))
        : '${show(value!, places)} $unit',
    valueColor: value == null ? Look.of(context).soft : null,
    onTap: () async {
      final typed = await askNumber(context, title: title, under: under, unit: unit, value: value, places: places);
      if (typed != null) onChanged(typed.value);
    },
  );
}

Future<({int? value})?> askNumber(
  BuildContext context, {
  required String title,
  String? under,
  required String unit,
  int? value,
  int places = 0,
}) => showModalBottomSheet<({int? value})>(
  context: context,
  isScrollControlled: true,
  constraints: roomAbove(context),
  backgroundColor: Look.of(context).sheet,
  builder: (_) => _NumberSheet(title, under, unit, value, places),
);

class _NumberSheet extends StatefulWidget {
  const _NumberSheet(this.title, this.under, this.unit, this.value, this.places);

  final String title, unit;
  final String? under;
  final int? value;
  final int places;

  @override
  State<_NumberSheet> createState() => _NumberSheetState();
}

class _NumberSheetState extends State<_NumberSheet> {
  late String _text = widget.value == null ? '' : _plain(widget.value!);

  /// What stood there before is replaced by the first digit, as nobody deletes it first.
  late bool _old = _text.isNotEmpty;

  void _write(String text) => setState(() {
    _old = false;
    _text = text;
  });

  String _plain(int v) {
    if (widget.places == 0) return '$v';
    final unit = _power(widget.places),
        tail = '${v % unit}'.padLeft(widget.places, '0').replaceFirst(RegExp(r'0+$'), '');
    return tail.isEmpty ? '${v ~/ unit}' : '${v ~/ unit}.$tail';
  }

  static int _power(int places) => const [1, 10, 100, 1000][places];

  int? get _value {
    if (_text.isEmpty) return null;
    final parts = _text.split('.');
    final tail = (parts.length > 1 ? parts[1] : '').padRight(widget.places, '0');
    return int.parse(parts[0].isEmpty ? '0' : parts[0]) * _power(widget.places) + (tail.isEmpty ? 0 : int.parse(tail));
  }

  void _digit(int d) {
    if (_old) return _write('$d');
    final point = _text.indexOf('.');
    if (point >= 0 ? _text.length - point > widget.places : _text.length >= 9) return;
    _write(_text == '0' ? '$d' : '$_text$d');
  }

  @override
  Widget build(BuildContext context) {
    final look = Look.of(context);
    return SafeArea(
      top: false,
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          Padding(
            padding: const EdgeInsets.fromLTRB(20, 18, 20, 12),
            child: Row(
              crossAxisAlignment: CrossAxisAlignment.end,
              children: [
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(widget.title, style: Words.title.copyWith(color: look.ink)),
                      if (widget.under != null) Text(widget.under!, style: Words.small.copyWith(color: look.soft)),
                    ],
                  ),
                ),
                const SizedBox(width: 12),
                ConstrainedBox(
                  constraints: BoxConstraints(maxWidth: MediaQuery.sizeOf(context).width * .5),
                  child: FittedBox(
                    child: Text(
                      Say.digits(_text.isEmpty ? '0' : _text),
                      style: Words.main.copyWith(color: _text.isEmpty ? look.soft : look.ink),
                    ),
                  ),
                ),
                Padding(
                  padding: const EdgeInsets.only(left: 6, bottom: 8),
                  child: Text(widget.unit, style: Words.body.copyWith(color: look.ink)),
                ),
              ],
            ),
          ),
          Keypad(
            value: _value,
            // Only "+1" comes this way.
            onChanged: (v) => _write('${v ?? ''}'),
            onDigit: _digit,
            onBack: () => _write(_text.isEmpty ? '' : _text.substring(0, _text.length - 1)),
            onPoint: widget.places == 0
                ? null
                : () {
                    if (_old) return _write('0.');
                    if (!_text.contains('.')) _write('${_text.isEmpty ? '0' : _text}.');
                  },
            onNext: () => Navigator.pop(context, (value: _value)),
            nextWords: tr('ঠিক আছে', 'Done'),
          ),
        ],
      ),
    );
  }
}

class TextRow extends StatelessWidget {
  const TextRow({
    super.key,
    required this.title,
    required this.text,
    this.hint,
    this.lines = 1,
    this.phone = false,
    this.onChanged,
  });

  final String title;
  final TextEditingController text;
  final String? hint;
  final int lines;
  final bool phone;
  final ValueChanged<String>? onChanged;

  @override
  Widget build(BuildContext context) {
    final look = Look.of(context);
    // A label inside the field is one line only, so with large letters it stands above it.
    final above = MediaQuery.textScalerOf(context).scale(10) > 13;
    final field = TextField(
      controller: text,
      onChanged: onChanged,
      maxLines: lines,
      minLines: 1,
      keyboardType: phone ? TextInputType.phone : null,
      textCapitalization: TextCapitalization.sentences,
      style: Words.body.copyWith(color: look.ink),
      decoration: InputDecoration(
        labelText: above ? null : title,
        hintText: hint,
        hintMaxLines: 4,
        labelStyle: Words.body.copyWith(color: look.soft),
        hintStyle: Words.body.copyWith(color: look.soft),
        filled: true,
        fillColor: look.ground,
        enabledBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(10),
          borderSide: BorderSide(color: look.soft.withValues(alpha: .45)),
        ),
        focusedBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(10),
          borderSide: BorderSide(color: look.ink, width: 2),
        ),
      ),
    );
    return Padding(
      padding: const EdgeInsets.fromLTRB(20, 14, 20, 4),
      child: above
          ? MergeSemantics(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                spacing: 6,
                children: [
                  Text(title, style: Words.body.copyWith(color: look.ink)),
                  field,
                ],
              ),
            )
          : field,
    );
  }
}

typedef Choice<T> = ({T value, String words, String? icon});

/// A few answers beside each other; one, or with [many] any number of them.
class PickRow<T> extends StatelessWidget {
  const PickRow({
    super.key,
    this.title,
    required this.choices,
    required this.chosen,
    required this.onTap,
    this.many = false,
  });

  final String? title;
  final List<Choice<T>> choices;
  final Set<T> chosen;
  final ValueChanged<T> onTap;
  final bool many;

  @override
  Widget build(BuildContext context) {
    final look = Look.of(context);
    return Padding(
      padding: const EdgeInsets.fromLTRB(20, 14, 20, 6),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          if (title != null)
            Padding(
              padding: const EdgeInsets.only(bottom: 8),
              child: Text(title!, style: Words.strong.copyWith(color: look.ink)),
            ),
          Wrap(
            spacing: 8,
            runSpacing: 8,
            children: [
              for (final c in choices)
                Semantics(
                  selected: chosen.contains(c.value),
                  button: true,
                  child: InkWell(
                    borderRadius: BorderRadius.circular(10),
                    onTap: () {
                      HapticFeedback.selectionClick();
                      onTap(c.value);
                    },
                    child: Container(
                      constraints: const BoxConstraints(minHeight: 48),
                      padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 8),
                      decoration: BoxDecoration(
                        gradient: chosen.contains(c.value) ? Look.yolkButton : null,
                        borderRadius: BorderRadius.circular(10),
                        border: Border.all(
                          color: chosen.contains(c.value) ? const Color(0xffd99a00) : look.soft.withValues(alpha: .45),
                          width: 1.4,
                        ),
                      ),
                      child: Row(
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          if (c.icon != null) ...[
                            Pic(
                              c.icon!,
                              size: 26,
                              color: chosen.contains(c.value) ? Look.onYolk : look.ink,
                              tint: chosen.contains(c.value) ? Colors.white70 : null,
                            ),
                            const SizedBox(width: 8),
                          ],
                          Flexible(
                            child: Text(
                              c.words,
                              style: Words.strong.copyWith(color: chosen.contains(c.value) ? Look.onYolk : look.ink),
                            ),
                          ),
                          // The tick says it without colour too.
                          if (chosen.contains(c.value)) ...[
                            const SizedBox(width: 6),
                            const Pic('ui/check', size: 18, color: Look.onYolk),
                          ],
                        ],
                      ),
                    ),
                  ),
                ),
            ],
          ),
        ],
      ),
    );
  }
}

/// The day of the work: today, or an earlier one.
class DayRow extends StatelessWidget {
  const DayRow({
    super.key,
    required this.title,
    required this.day,
    required this.today,
    required this.onChanged,
    this.first,
    this.under,
    this.ahead = false,
  });

  final String title, today;

  /// Null when it is not known; then it says so instead of showing a day.
  final String? day;
  final String? first, under;
  final ValueChanged<String> onChanged;

  /// For plans, which lie in the days to come.
  final bool ahead;

  @override
  Widget build(BuildContext context) => Line(
    icon: 'ui/calendar-blank',
    title: title,
    under: under,
    value: day == null ? tr('না দিলেও চলে', 'Optional') : Say.when(day!, today),
    valueColor: day == null ? Look.of(context).soft : null,
    onTap: () async {
      final now = DateTime.parse(today);
      final picked = await showDatePicker(
        context: context,
        initialDate: DateTime.parse(day ?? today),
        firstDate: ahead ? now : DateTime.parse(first ?? '${now.year - 3}-01-01'),
        lastDate: ahead ? now.add(const Duration(days: 730)) : now,
      );
      if (picked != null) onChanged(picked.toIso8601String().substring(0, 10));
    },
  );
}
