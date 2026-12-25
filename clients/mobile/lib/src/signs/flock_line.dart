import 'dart:math';

import 'package:farm_core/farm_core.dart';
import 'package:flutter/services.dart';
import 'package:material_ui/material_ui.dart';

import '../look.dart';

/// The line of the flock: one line, my birds, with the standard of the breed behind it when an approved one exists.
/// Pull a finger over it to see any day.
class FlockLine extends StatefulWidget {
  const FlockLine({
    super.key,
    required this.days,
    this.standard = const [],
    this.earlier = const [],
    this.height = 250,
    this.lastDay,
  });

  final List<FlockDay> days;
  final List<({int day, int grams})> standard, earlier;
  final double height;

  /// Up to where the field reaches, so that there is room for the days to come.
  final int? lastDay;

  @override
  State<FlockLine> createState() => _FlockLineState();
}

class _FlockLineState extends State<FlockLine> {
  int? _at;

  int get _end => max(widget.lastDay ?? 0, widget.days.last.day);

  void _pull(double x, double width) {
    final day = ((x - _LinePainter.left) / (width - _LinePainter.left - _LinePainter.right) * _end).round();
    final i = widget.days.indexWhere((d) => d.day == day.clamp(widget.days.first.day, widget.days.last.day));
    if (i >= 0 && i != _at) {
      HapticFeedback.selectionClick();
      setState(() => _at = i);
    }
  }

  @override
  Widget build(BuildContext context) {
    final look = Look.of(context);
    final d = widget.days[_at ?? widget.days.length - 1];
    Widget fact(String name, String value) => Expanded(
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(name, style: Words.small.copyWith(color: look.onField.withValues(alpha: .86))),
          Text(value, style: Words.title.copyWith(color: look.onField)),
        ],
      ),
    );
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        LayoutBuilder(
          builder: (context, box) => GestureDetector(
            behavior: HitTestBehavior.opaque,
            onTapDown: (e) => _pull(e.localPosition.dx, box.maxWidth),
            onHorizontalDragUpdate: (e) => _pull(e.localPosition.dx, box.maxWidth),
            onHorizontalDragEnd: (_) => setState(() => _at = null),
            child: Semantics(
              label: tr(
                'ওজনের রেখা। দিন ${Say.number(d.day)}, গড় ওজন ${Say.number(d.grams)} গ্রাম',
                'Line of the weight. Day ${d.day}, average ${Say.number(d.grams)} grams',
              ),
              child: SizedBox(
                height: widget.height,
                child: CustomPaint(
                  painter: _LinePainter(
                    widget.days,
                    widget.standard,
                    widget.earlier,
                    d,
                    _end,
                    look,
                    MediaQuery.textScalerOf(context),
                  ),
                ),
              ),
            ),
          ),
        ),
        Padding(
          padding: const EdgeInsets.fromLTRB(20, 4, 20, 0),
          child: Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              fact(
                d.weighed ? tr('গড় ওজন', 'Average weight') : tr('আনুমানিক ওজন', 'Weight, estimated'),
                '${Say.number(d.grams)} ${tr('গ্রাম', 'g')}',
              ),
              fact(
                tr('১ কেজিতে খাদ্য', 'Feed for 1 kg'),
                d.fcrX100 == null ? tr('তথ্য নেই', 'not known') : '${Say.fixed(d.fcrX100!, 2)} ${tr('কেজি', 'kg')}',
              ),
            ],
          ),
        ),
      ],
    );
  }
}

class _LinePainter extends CustomPainter {
  _LinePainter(this.days, this.standard, this.earlier, this.at, this.end, this.look, this.scale);

  static const left = 20.0, right = 20.0, _top = 34.0, _bottom = 30.0;

  final List<FlockDay> days;
  final List<({int day, int grams})> standard, earlier;
  final FlockDay at;
  final int end;
  final Look look;
  final TextScaler scale;

  @override
  void paint(Canvas canvas, Size size) {
    final most =
        [...days.map((d) => d.grams), ...standard.map((s) => s.grams), ...earlier.map((s) => s.grams)].reduce(max) *
        1.08;
    final floor = size.height - _bottom;
    Offset spot(int day, num grams) =>
        Offset(left + day / end * (size.width - left - right), floor - grams / most * (floor - _top));
    Path path(Iterable<Offset> points) {
      final p = points.toList(), path = Path()..moveTo(p.first.dx, p.first.dy);
      for (var i = 1; i < p.length; i++) {
        // A gentle curve that never swings past a point.
        final mid = (p[i - 1].dx + p[i].dx) / 2;
        path.cubicTo(
          mid,
          p[i - 1].dy + (p[i].dy - p[i - 1].dy) * .35,
          mid,
          p[i].dy - (p[i].dy - p[i - 1].dy) * .35,
          p[i].dx,
          p[i].dy,
        );
      }
      return path;
    }

    final ink = look.onField;
    // Weeks, as quiet marks on the ground.
    for (var day = 0, step = 7 * (end / 70).ceil(); day <= end; day += step) {
      final x = spot(day, 0).dx;
      canvas.drawLine(
        Offset(x, floor),
        Offset(x, floor + 5),
        Paint()
          ..color = ink.withValues(alpha: .5)
          ..strokeWidth = 1.5,
      );
      if (day == 0 || (day / end * size.width) < size.width - 30) {
        _text(
          canvas,
          Say.number(day),
          Offset(x, floor + 7),
          Words.small.copyWith(color: ink.withValues(alpha: .86)),
          center: day != 0,
        );
      }
    }
    canvas.drawLine(
      Offset(left, floor),
      Offset(size.width - right, floor),
      Paint()
        ..color = ink.withValues(alpha: .28)
        ..strokeWidth = 1,
    );

    // The standard is a broad soft band behind, never a second line that competes.
    if (standard.length > 1) {
      canvas.drawPath(
        path(standard.map((s) => spot(s.day, s.grams))),
        Paint()
          ..color = look.fieldTint.withValues(alpha: look.dark ? .3 : .42)
          ..style = PaintingStyle.stroke
          ..strokeWidth = 20
          ..strokeCap = StrokeCap.round,
      );
    }
    // The batch before this one: thin and broken, so that it is not taken for today's birds.
    final past = [
      for (final e in earlier)
        if (e.day <= end) spot(e.day, e.grams),
    ];
    if (past.length > 1) {
      for (final m in path(past).computeMetrics()) {
        for (var at = 0.0; at < m.length; at += 11) {
          canvas.drawPath(
            m.extractPath(at, min(at + 6, m.length)),
            Paint()
              ..color = ink.withValues(alpha: .7)
              ..style = PaintingStyle.stroke
              ..strokeWidth = 2,
          );
        }
      }
    }
    final mine = days.map((d) => spot(d.day, d.grams)).toList();
    final line = path(mine);
    final under = Path.from(line)
      ..lineTo(mine.last.dx, floor)
      ..lineTo(mine.first.dx, floor)
      ..close();
    canvas.drawPath(
      under,
      Paint()
        ..shader = LinearGradient(
          begin: Alignment.topCenter,
          end: Alignment.bottomCenter,
          colors: [ink.withValues(alpha: .2), ink.withValues(alpha: 0)],
        ).createShader(Rect.fromLTRB(0, _top, size.width, floor)),
    );
    canvas.drawPath(
      line,
      Paint()
        ..color = ink
        ..style = PaintingStyle.stroke
        ..strokeWidth = 3.5
        ..strokeCap = StrokeCap.round,
    );
    for (final d in days.where((d) => d.weighed)) {
      final o = spot(d.day, d.grams);
      canvas.drawCircle(o, 4.5, Paint()..color = ink);
      canvas.drawCircle(o, 2, Paint()..color = look.dark ? look.yolkField.last : const Color(0xffffe9ae));
    }

    final o = spot(at.day, at.grams);
    canvas.drawLine(
      o,
      Offset(o.dx, floor),
      Paint()
        ..color = ink.withValues(alpha: .55)
        ..strokeWidth = 1.5,
    );
    canvas.drawCircle(o, 11, Paint()..color = look.dark ? const Color(0xff17140f) : const Color(0xffffffff));
    canvas.drawCircle(o, 6.5, Paint()..color = look.dark ? Look.yolk : ink);
    _text(
      canvas,
      tr('দিন ${Say.number(at.day)}', 'Day ${at.day}'),
      Offset(o.dx, o.dy - 38),
      Words.strong.copyWith(color: ink),
      center: true,
      within: size.width,
    );
  }

  void _text(Canvas canvas, String text, Offset at, TextStyle style, {bool center = false, double? within}) {
    final painter = TextPainter(
      text: TextSpan(text: text, style: style),
      textDirection: TextDirection.ltr,
      textScaler: scale.clamp(maxScaleFactor: 1.4),
    )..layout();
    var x = center ? at.dx - painter.width / 2 : at.dx;
    if (within != null) x = x.clamp(8, within - painter.width - 8);
    painter.paint(canvas, Offset(x, at.dy));
  }

  @override
  bool shouldRepaint(_LinePainter old) => old.at != at || old.days != days || old.look != look;
}

/// What a line of the picture is: the broad band, or the broken line.
class LineKey extends StatelessWidget {
  const LineKey(this.words, {super.key, required this.band});

  final String words;
  final bool band;

  @override
  Widget build(BuildContext context) {
    final look = Look.of(context);
    return Row(
      mainAxisSize: MainAxisSize.min,
      children: [
        if (band)
          Container(
            width: 26,
            height: 10,
            decoration: BoxDecoration(
              color: look.fieldTint.withValues(alpha: .5),
              borderRadius: BorderRadius.circular(5),
            ),
          )
        else
          for (var i = 0; i < 3; i++)
            Container(
              width: 6,
              height: 2,
              margin: const EdgeInsets.only(right: 4),
              color: look.onField.withValues(alpha: .7),
            ),
        const SizedBox(width: 8),
        Flexible(
          child: Text(words, style: Words.small.copyWith(color: look.onField)),
        ),
      ],
    );
  }
}
