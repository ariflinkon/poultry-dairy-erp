import 'package:farm_core/farm_core.dart';
import 'package:material_ui/material_ui.dart';

import '../look.dart';

/// The hind end of a cow, lean to fat, drawn from the points in the core.
class RumpPicture extends StatelessWidget {
  const RumpPicture(this.x100, this.ink, {super.key});

  final int x100;
  final Color ink;

  @override
  Widget build(BuildContext context) => CustomPaint(size: Size.infinite, painter: _RumpPainter(x100, ink));
}

Path _through(List<Offset> p) {
  // A soft line through the middles of the points.
  final path = Path()..moveTo(p.first.dx, p.first.dy);
  for (var i = 1; i < p.length - 1; i++) {
    final mid = (p[i] + p[i + 1]) / 2;
    path.quadraticBezierTo(p[i].dx, p[i].dy, mid.dx, mid.dy);
  }
  return path..lineTo(p.last.dx, p.last.dy);
}

class _RumpPainter extends CustomPainter {
  const _RumpPainter(this.x100, this.ink);

  final int x100;
  final Color ink;

  @override
  void paint(Canvas canvas, Size size) {
    final half = (size.height * .92).clamp(0.0, size.width / 2 - 4), middle = size.width / 2, top = size.height * .04;
    final points = Herd.rump(x100);
    List<Offset> side(int way) => [for (final p in points) Offset(middle + way * p.x * half * .95, top + p.y * half)];
    final right = side(1), left = side(-1);
    canvas.drawPath(
      _through(right)
        ..lineTo(middle, right.last.dy)
        ..close(),
      Paint()..color = ink.withValues(alpha: .1),
    );
    canvas.drawPath(
      _through(left)
        ..lineTo(middle, left.last.dy)
        ..close(),
      Paint()..color = ink.withValues(alpha: .1),
    );
    final line = Paint()
      ..color = ink
      ..style = PaintingStyle.stroke
      ..strokeWidth = (size.height / 44).clamp(1.8, 4)
      ..strokeCap = StrokeCap.round
      ..strokeJoin = StrokeJoin.round;
    canvas.drawPath(_through(right), line);
    canvas.drawPath(_through(left), line);
    // The hollows beside the tail are deep when she is lean and gone when she is fat.
    final deep = (500 - x100) / 400;
    for (final way in const [-1, 1]) {
      final at = Offset(middle + way * half * .17, top + half * .36);
      canvas.drawOval(
        Rect.fromCenter(center: at, width: half * .15, height: half * (.1 + .2 * deep)),
        Paint()..color = ink.withValues(alpha: .5 * deep),
      );
    }
    // Tail, hip bones when they show.
    final tail = Path()
      ..moveTo(middle, top + half * .08)
      ..quadraticBezierTo(middle + half * .05, top + half * .45, middle, top + half * .98);
    canvas.drawPath(tail, line..strokeWidth = line.strokeWidth * 1.7);
    for (final way in const [-1, 1]) {
      canvas.drawCircle(
        Offset(middle + way * points[4].x * half * .95, top + points[4].y * half + half * .05),
        half * .045,
        Paint()..color = ink.withValues(alpha: .75 * deep),
      );
    }
  }

  @override
  bool shouldRepaint(_RumpPainter old) => old.x100 != x100 || old.ink != ink;
}

/// Where the tape goes: around the chest, and along the side.
class TapePicture extends StatelessWidget {
  const TapePicture({super.key, this.goat = false});

  final bool goat;

  @override
  Widget build(BuildContext context) => Semantics(
    label: tr(
      'ছবি: ক সামনের পায়ের পেছনে বুকের চারপাশে, খ কাঁধ থেকে পাছার হাড় পর্যন্ত',
      'Picture: A around the chest behind the front legs, B from the shoulder to the pin bone',
    ),
    child: SizedBox(
      height: 178,
      child: CustomPaint(painter: _TapePainter(Look.of(context), MediaQuery.textScalerOf(context), goat)),
    ),
  );
}

class _TapePainter extends CustomPainter {
  const _TapePainter(this.look, this.scale, this.goat);

  final Look look;
  final TextScaler scale;
  final bool goat;

  @override
  void paint(Canvas canvas, Size size) {
    final s = size.height / 178;
    canvas.translate(size.width / 2 - 150 * s, 0);
    canvas.scale(s);
    final hide = Paint()..color = look.milk,
        line = Paint()
          ..color = look.ink
          ..style = PaintingStyle.stroke
          ..strokeWidth = 2.6
          ..strokeJoin = StrokeJoin.round
          ..strokeCap = StrokeCap.round;
    // Looking to the left: head, neck, back, tail, legs.
    final cow = Path()
      ..moveTo(18, 62)
      ..lineTo(34, 42)
      ..quadraticBezierTo(44, 34, 58, 38)
      ..quadraticBezierTo(74, 50, 96, 46)
      ..quadraticBezierTo(160, 52, 226, 44)
      ..quadraticBezierTo(252, 46, 256, 66)
      ..lineTo(254, 104)
      ..lineTo(252, 160)
      ..lineTo(238, 160)
      ..lineTo(234, 116)
      ..quadraticBezierTo(222, 112, 214, 108)
      ..quadraticBezierTo(170, 124, 124, 112)
      ..lineTo(118, 160)
      ..lineTo(104, 160)
      ..lineTo(100, 108)
      ..quadraticBezierTo(84, 100, 78, 84)
      ..quadraticBezierTo(64, 78, 54, 70)
      ..quadraticBezierTo(36, 76, 24, 74)
      ..close();
    canvas
      ..drawPath(cow, hide)
      ..drawPath(cow, line)
      ..drawPath(
        Path()
          ..moveTo(256, 62)
          ..quadraticBezierTo(270, 86, 264, 124),
        line,
      )
      ..drawPath(
        Path()
          ..moveTo(50, 36)
          ..quadraticBezierTo(48, goat ? 14 : 24, goat ? 66 : 40, goat ? 12 : 20),
        line,
      );
    final tape = Paint()
      ..color = look.watch
      ..style = PaintingStyle.stroke
      ..strokeWidth = 4
      ..strokeCap = StrokeCap.round;
    canvas
      ..drawPath(
        Path()
          ..moveTo(126, 48)
          ..quadraticBezierTo(140, 82, 128, 113),
        tape,
      )
      ..drawLine(const Offset(92, 76), const Offset(248, 62), tape);
    for (final (at, r) in const [(Offset(92, 76), 5.0), (Offset(248, 62), 5.0)]) {
      canvas.drawCircle(at, r, Paint()..color = look.watch);
    }
    void mark(String t, Offset at) {
      canvas.drawCircle(at, 14, Paint()..color = look.watch);
      final p = TextPainter(
        text: TextSpan(
          text: t,
          style: Words.strong.copyWith(color: look.sheet),
        ),
        textDirection: TextDirection.ltr,
      )..layout();
      p.paint(canvas, at - Offset(p.width / 2, p.height / 2));
    }

    mark(tr('ক', 'A'), const Offset(142, 132));
    mark(tr('খ', 'B'), const Offset(190, 84));
  }

  @override
  bool shouldRepaint(_TapePainter old) => old.look != look || old.goat != goat;
}

/// The udder from below, front quarters on top. Each quarter says its result in words and by how full it is drawn.
class UdderPicture extends StatelessWidget {
  const UdderPicture(this.quarters, {super.key, this.ask, required this.ink, required this.sheet});

  /// A quarter that is not in it was not tested yet; null means it gives no milk.
  final Map<String, int?> quarters;
  final ValueChanged<String>? ask;
  final Color ink, sheet;

  @override
  Widget build(BuildContext context) {
    final look = Look.of(context);
    Widget one(String q) {
      final known = quarters.containsKey(q), n = quarters[q], bad = (n ?? 0) >= 2;
      final left = q.startsWith('l'), front = q.endsWith('f');
      const far = Radius.circular(46), near = Radius.circular(10);
      return Expanded(
        child: Padding(
          padding: const EdgeInsets.all(4),
          child: Semantics(
            button: ask != null,
            label: '${HerdWords.quarter(q)}: ${known ? HerdWords.cmt(n) : tr('লেখা হয়নি', 'not written')}',
            child: Material(
              color: sheet,
              shape: RoundedRectangleBorder(
                borderRadius: BorderRadius.only(
                  topLeft: left && front ? far : near,
                  topRight: !left && front ? far : near,
                  bottomLeft: left && !front ? far : near,
                  bottomRight: !left && !front ? far : near,
                ),
                side: BorderSide(color: bad ? look.watch : ink.withValues(alpha: .35), width: bad ? 4 : 1.6),
              ),
              clipBehavior: Clip.antiAlias,
              child: InkWell(
                onTap: ask == null ? null : () => ask!(q),
                child: ConstrainedBox(
                  constraints: const BoxConstraints(minHeight: 84),
                  child: Padding(
                    padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
                    child: ExcludeSemantics(
                      child: Column(
                        mainAxisAlignment: MainAxisAlignment.center,
                        children: [
                          Text(
                            HerdWords.quarter(q),
                            textAlign: TextAlign.center,
                            style: Words.small.copyWith(color: look.soft),
                          ),
                          Text(
                            known ? HerdWords.cmt(n) : tr('চাপুন', 'Tap'),
                            textAlign: TextAlign.center,
                            style: Words.title.copyWith(color: bad ? look.watch : look.ink),
                          ),
                        ],
                      ),
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
      );
    }

    return Column(
      children: [
        for (final row in const [
          ['lf', 'rf'],
          ['lr', 'rr'],
        ])
          IntrinsicHeight(
            child: Row(crossAxisAlignment: CrossAxisAlignment.stretch, children: [for (final q in row) one(q)]),
          ),
      ],
    );
  }
}
