import 'dart:math';

import 'package:material_ui/material_ui.dart';

import '../look.dart';

/// One line of this time, and the time before as dashes behind it: milk since the calving (F041), or weight.
class TwoLines extends StatelessWidget {
  const TwoLines({
    super.key,
    required this.now,
    this.before = const [],
    required this.words,
    required this.value,
    required this.from,
    required this.to,
    this.zero = true,
    this.height = 180,
  });

  final List<({int at, int value})> now, before;

  /// Read aloud in place of the picture.
  final String words, from, to;
  final String Function(int value) value;
  final bool zero;
  final double height;

  @override
  Widget build(BuildContext context) => Semantics(
    label: words,
    child: SizedBox(
      height: height,
      child: CustomPaint(
        size: Size.infinite,
        painter: _Painter(this, Look.of(context), MediaQuery.textScalerOf(context)),
      ),
    ),
  );
}

class _Painter extends CustomPainter {
  _Painter(this.d, this.look, this.scale);

  final TwoLines d;
  final Look look;
  final TextScaler scale;

  @override
  void paint(Canvas canvas, Size size) {
    final all = [...d.now, ...d.before];
    if (all.isEmpty) return;
    const left = 54.0, right = 22.0, top = 18.0;
    final floor = size.height - 28, start = all.map((p) => p.at).reduce(min), end = all.map((p) => p.at).reduce(max);
    final least = d.zero ? 0 : all.map((p) => p.value).reduce(min), most = all.map((p) => p.value).reduce(max);
    final span = max(1, most - least), long = max(1, end - start);
    Offset spot(({int at, int value}) p) => Offset(
      left + (p.at - start) / long * (size.width - left - right),
      floor - (p.value - least) / span * (floor - top),
    );
    void text(String t, Offset at, {bool end = false}) {
      final p = TextPainter(
        text: TextSpan(
          text: t,
          style: Words.small.copyWith(color: look.soft),
        ),
        textDirection: TextDirection.ltr,
        textScaler: scale.clamp(maxScaleFactor: 1.2),
      )..layout(maxWidth: size.width / 2);
      p.paint(canvas, Offset(end ? at.dx - p.width : at.dx, at.dy));
    }

    for (final v in {least, least + span ~/ 2, most}) {
      final y = spot((at: start, value: v)).dy;
      canvas.drawLine(
        Offset(left, y),
        Offset(size.width - right, y),
        Paint()
          ..color = look.line
          ..strokeWidth = 1,
      );
      text(d.value(v), Offset(left - 8, y - 11), end: true);
    }
    text(d.from, Offset(left, floor + 6));
    text(d.to, Offset(size.width - right, floor + 6), end: true);
    if (d.before.length > 1) {
      final paint = Paint()
        ..color = look.soft
        ..style = PaintingStyle.stroke
        ..strokeWidth = 2
        ..strokeCap = StrokeCap.round;
      for (final m in (Path()..addPolygon([for (final p in d.before) spot(p)], false)).computeMetrics()) {
        for (var at = 0.0; at < m.length; at += 11) {
          canvas.drawPath(m.extractPath(at, at + 6), paint);
        }
      }
    }
    final mine = [for (final p in d.now) spot(p)];
    if (mine.isEmpty) return;
    if (mine.length > 1) {
      final under = Path()..addPolygon([Offset(mine.first.dx, floor), ...mine, Offset(mine.last.dx, floor)], true);
      canvas.drawPath(
        under,
        Paint()
          ..shader = LinearGradient(
            begin: Alignment.topCenter,
            end: Alignment.bottomCenter,
            colors: [look.milk.withValues(alpha: .85), look.milk.withValues(alpha: .08)],
          ).createShader(Rect.fromLTRB(left, top, size.width, floor)),
      );
      canvas.drawPath(
        Path()..addPolygon(mine, false),
        Paint()
          ..color = look.blue
          ..style = PaintingStyle.stroke
          ..strokeWidth = 3
          ..strokeJoin = StrokeJoin.round
          ..strokeCap = StrokeCap.round,
      );
    }
    canvas.drawCircle(mine.last, 5.5, Paint()..color = look.blue);
  }

  @override
  bool shouldRepaint(_Painter old) => old.d != d || old.look != look;
}
