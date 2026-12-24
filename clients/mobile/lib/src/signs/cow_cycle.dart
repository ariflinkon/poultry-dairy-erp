import 'dart:math';

import 'package:farm_core/farm_core.dart';
import 'package:material_ui/material_ui.dart';

import '../look.dart';

/// Where a cow is between two calvings, in days since the last one.
@immutable
class CowTurn {
  const CowTurn({
    required this.today,
    this.servedDay,
    this.restDays = 45,
    this.openGoal = 85,
    this.gestation = 283,
    this.dryDays = 60,
    this.sure = true,
  });

  /// Days since the last calving.
  final int today;

  /// The day of the service that holds, or null while she is open.
  final int? servedDay;

  /// Goals of the farm, from its settings.
  final int restDays, openGoal;
  final int gestation, dryDays;

  /// The service is known to have taken. Until then her days may still be empty ones.
  final bool sure;

  /// The day she was, or at the earliest can be, served.
  int get served => servedDay ?? max(openGoal, today);
  int get calving => served + gestation;
  int get dryOff => calving - dryDays;

  /// Days that brought nothing: open longer than the goal.
  int get lost => max(0, served - openGoal);
  bool get late => servedDay == null && today > openGoal;
  bool get losing => (servedDay == null || !sure) && lost > 0;

  double part(num day) => (day / calving).clamp(0, 1).toDouble();
}

/// The round clock of one cow: calving, heat, service, pregnancy, dry, and calving again. The hand stands at today.
class CowCycle extends StatelessWidget {
  const CowCycle({super.key, required this.turn, this.size = 300});

  final CowTurn turn;
  final double size;

  @override
  Widget build(BuildContext context) {
    final look = Look.of(context);
    final (String value, String words) = turn.late
        ? (Say.number(turn.today - turn.openGoal), tr('দিন বৃথা গেছে', 'days lost'))
        : turn.servedDay == null
        ? (Say.number(turn.today), tr('দিন আগে প্রসব', 'days since calving'))
        : (Say.number(max(0, turn.calving - turn.today)), tr('দিন পরে প্রসব', 'days to calving'));
    const thick = 26.0;
    final r = size / 2 - thick / 2 - 22;
    Widget mark(num day, String icon, String label) {
      final a = turn.part(day) * 2 * pi - pi / 2;
      return Positioned(
        left: size / 2 + cos(a) * r - 17,
        top: size / 2 + sin(a) * r - 17,
        child: Container(
          width: 34,
          height: 34,
          decoration: BoxDecoration(
            shape: BoxShape.circle,
            color: look.sheet,
            boxShadow: const [BoxShadow(color: Color(0x2e10202e), blurRadius: 8, offset: Offset(0, 2))],
          ),
          child: Center(
            child: Pic(icon, size: 21, tint: look.dark ? look.milk : const Color(0xffa9cbe8), label: label),
          ),
        ),
      );
    }

    return SizedBox.square(
      dimension: size,
      child: Stack(
        alignment: Alignment.center,
        children: [
          Positioned.fill(child: CustomPaint(painter: _RingPainter(turn, look, thick, r))),
          mark(0, 'farm/calf', tr('প্রসব', 'Calving')),
          if (turn.servedDay != null) mark(turn.served, 'farm/semen-straw', tr('বীজ দেওয়া', 'Service')),
          if (turn.servedDay != null) mark(turn.dryOff, 'farm/milk-can', tr('দুধ শুকানো', 'Drying off')),
          SizedBox(
            width: r * 1.35,
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                FittedBox(
                  child: Text(value, style: Words.main.copyWith(color: turn.late ? look.watch : look.onField)),
                ),
                Text(
                  words,
                  textAlign: TextAlign.center,
                  style: Words.body.copyWith(color: look.onField),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _RingPainter extends CustomPainter {
  const _RingPainter(this.turn, this.look, this.thick, this.radius);

  final CowTurn turn;
  final Look look;
  final double thick, radius;

  @override
  void paint(Canvas canvas, Size size) {
    final centre = size.center(Offset.zero), box = Rect.fromCircle(center: centre, radius: radius);
    canvas.drawCircle(
      centre,
      radius,
      Paint()
        ..style = PaintingStyle.stroke
        ..strokeWidth = thick + 8
        ..color = look.fieldTint.withValues(alpha: look.dark ? .28 : .5),
    );
    void arc(num from, num to, Color color, {bool hollow = false}) {
      final a = turn.part(from) * 2 * pi - pi / 2, sweep = (turn.part(to) - turn.part(from)) * 2 * pi;
      if (sweep <= .02) return;
      const gap = .014;
      final paint = Paint()
        ..style = PaintingStyle.stroke
        ..color = color;
      if (!hollow) {
        canvas.drawArc(box, a + gap, sweep - 2 * gap, false, paint..strokeWidth = thick);
        return;
      }
      // Late: only the outline, so that it is seen without its colour.
      final path = Path()
        ..addArc(box.inflate(thick / 2 - 1.5), a + gap, sweep - 2 * gap)
        ..arcTo(box.deflate(thick / 2 - 1.5), a + sweep - gap, -(sweep - 2 * gap), false)
        ..close();
      canvas.drawPath(path, Paint()..color = look.sheet.withValues(alpha: .75));
      canvas.drawPath(
        path,
        paint
          ..strokeWidth = 3
          ..strokeJoin = StrokeJoin.round,
      );
    }

    final open = min(turn.served, turn.openGoal);
    final d = look.dark;
    arc(0, min(turn.restDays, open), d ? const Color(0xff4d7596) : const Color(0xff9fc3e2));
    arc(turn.restDays, open, d ? const Color(0xffd9a017) : const Color(0xffffc21a));
    arc(open, turn.served, look.watch, hollow: true);
    arc(
      turn.served,
      turn.dryOff,
      turn.servedDay == null
          ? look.onField.withValues(alpha: .1)
          : (d ? const Color(0xff8dbbe3) : const Color(0xff1f5f99)),
    );
    arc(
      turn.dryOff,
      turn.calving,
      turn.servedDay == null
          ? look.onField.withValues(alpha: .1)
          : (d ? const Color(0xffc9b796) : const Color(0xff7a5f36)),
    );

    // The hand.
    final a = turn.part(turn.today) * 2 * pi - pi / 2, way = Offset(cos(a), sin(a));
    final from = centre + way * (radius - thick / 2 - 12), to = centre + way * (radius + thick / 2 + 9);
    canvas.drawLine(
      from,
      to,
      Paint()
        ..color = look.dark ? const Color(0xff17140f) : const Color(0xffffffff)
        ..strokeWidth = 9
        ..strokeCap = StrokeCap.round,
    );
    canvas.drawLine(
      from,
      to,
      Paint()
        ..color = look.onField
        ..strokeWidth = 4.5
        ..strokeCap = StrokeCap.round,
    );
  }

  @override
  bool shouldRepaint(_RingPainter old) => old.turn != turn || old.look != look;
}

/// The whole barn on one wheel: every cow stands where she is in her turn. Late ones are hollow.
class HerdWheel extends StatelessWidget {
  const HerdWheel({super.key, required this.cows, this.size = 340, this.onCow});

  final List<({String id, String name, CowTurn turn})> cows;
  final double size;
  final void Function(String id)? onCow;

  /// All cows share one ring, so each part has a fixed width: rest, open, pregnant, dry.
  static const _parts = [0.0, .16, .34, .82, 1.0];

  static double _place(CowTurn t) {
    double within(int part, num from, num to) =>
        _parts[part] + (_parts[part + 1] - _parts[part]) * ((t.today - from) / max(1, to - from)).clamp(0, .97);
    if (t.servedDay == null || t.today < t.served) {
      return t.today < t.restDays ? within(0, 0, t.restDays) : within(1, t.restDays, t.openGoal + 60);
    }
    return t.today < t.dryOff ? within(2, t.served, t.dryOff) : within(3, t.dryOff, t.calving);
  }

  @override
  Widget build(BuildContext context) {
    final look = Look.of(context), scale = MediaQuery.textScalerOf(context).clamp(maxScaleFactor: 1.25);
    final sorted = [...cows]..sort((a, b) => _place(a.turn).compareTo(_place(b.turn)));
    final dot = cows.length > 16 ? 34.0 : 40.0;
    final outer = size / 2 - dot / 2 - 2;
    final spots = <Widget>[], taken = <Offset>[];
    for (final cow in sorted) {
      final a = _place(cow.turn) * 2 * pi - pi / 2;
      // Two cows on the same day do not hide each other: the next one stands on an inner ring,
      // and when three rings are full, a little further along.
      late Offset o;
      search:
      for (var turn = 0.0; turn < pi; turn += .06) {
        for (final ring in const [0, 1, 2]) {
          o = Offset.fromDirection(a + turn, outer - ring * (dot + 4));
          if (taken.every((t) => (t - o).distance >= dot + 2)) break search;
        }
      }
      taken.add(o);
      final late = cow.turn.losing;
      spots.add(
        Positioned(
          left: size / 2 + o.dx - dot / 2,
          top: size / 2 + o.dy - dot / 2,
          child: GestureDetector(
            onTap: onCow == null ? null : () => onCow!(cow.id),
            child: Container(
              width: dot,
              height: dot,
              padding: const EdgeInsets.all(3),
              decoration: BoxDecoration(
                shape: BoxShape.circle,
                color: late ? look.sheet : (look.dark ? const Color(0xff3b5f7e) : const Color(0xff1f5f99)),
                border: Border.all(color: late ? look.watch : look.sheet, width: late ? 3 : 2),
              ),
              child: Center(
                child: FittedBox(
                  child: Text(
                    cow.name,
                    textScaler: scale,
                    style: Words.small.copyWith(fontWeight: FontWeight.w700, color: late ? look.watch : Colors.white),
                  ),
                ),
              ),
            ),
          ),
        ),
      );
    }
    final late = cows.where((c) => c.turn.losing).length;
    final wheel = SizedBox.square(
      dimension: size,
      child: Stack(
        alignment: Alignment.center,
        children: [
          Positioned.fill(child: CustomPaint(painter: _WheelPainter(look, outer))),
          ...spots,
          Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Text(
                Say.number(late),
                textScaler: scale,
                style: Words.main.copyWith(color: late > 0 ? look.watch : look.onField),
              ),
              Text(
                tr('গাভীর দিন\nবৃথা যাচ্ছে', 'cows are\nlosing days'),
                textScaler: scale,
                textAlign: TextAlign.center,
                style: Words.small.copyWith(color: look.onField),
              ),
            ],
          ),
        ],
      ),
    );
    final parts = [0, 0, 0, 0];
    for (final cow in cows) {
      parts[_parts.lastIndexWhere((p) => p <= _place(cow.turn)).clamp(0, 3)]++;
    }
    return Column(
      children: [
        wheel,
        const SizedBox(height: 14),
        Wrap(
          alignment: WrapAlignment.center,
          spacing: 18,
          runSpacing: 6,
          children: [
            for (final (i, name) in [
              tr('বিশ্রামে', 'Resting'),
              tr('বীজের সময়', 'To serve'),
              tr('গাভিন', 'Pregnant'),
              tr('শুকনো', 'Dry'),
            ].indexed)
              Row(
                mainAxisSize: MainAxisSize.min,
                children: [
                  Container(
                    width: 18,
                    height: 8,
                    decoration: BoxDecoration(color: _colours(look)[i], borderRadius: BorderRadius.circular(4)),
                  ),
                  const SizedBox(width: 7),
                  Text('$name ${Say.number(parts[i])}', style: Words.small.copyWith(color: look.onField)),
                ],
              ),
          ],
        ),
      ],
    );
  }

  static List<Color> _colours(Look look) => look.dark
      ? const [Color(0xff4d7596), Color(0xffd9a017), Color(0xff8dbbe3), Color(0xffc9b796)]
      : const [Color(0xff9fc3e2), Color(0xffffc21a), Color(0xff6fa3cf), Color(0xffb99f74)];
}

class _WheelPainter extends CustomPainter {
  const _WheelPainter(this.look, this.outer);

  final Look look;
  final double outer;

  @override
  void paint(Canvas canvas, Size size) {
    final centre = size.center(Offset.zero);
    final colours = HerdWheel._colours(look);
    for (var i = 0; i < 4; i++) {
      final from = HerdWheel._parts[i] * 2 * pi - pi / 2,
          sweep = (HerdWheel._parts[i + 1] - HerdWheel._parts[i]) * 2 * pi;
      final box = Rect.fromCircle(center: centre, radius: outer);
      canvas.drawArc(
        box,
        from + .015,
        sweep - .03,
        false,
        Paint()
          ..style = PaintingStyle.stroke
          ..strokeWidth = 12
          ..color = colours[i],
      );
    }
  }

  @override
  bool shouldRepaint(_WheelPainter old) => old.look != look;
}
