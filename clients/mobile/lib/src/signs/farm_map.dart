import 'dart:math';

import 'package:farm_core/farm_core.dart';
import 'package:material_ui/material_ui.dart';

import '../look.dart';

/// A shed or barn on the map. The place is in thousandths of the yard's width.
@immutable
class MapHouse {
  const MapHouse({
    required this.id,
    required this.name,
    required this.place,
    this.barn = false,
    this.ageDays,
    this.deadToday,
    this.alarm = false,
    this.held = false,
    this.stalls = const [],
    this.state,
  });

  final String id, name;
  final Rect place;
  final bool barn;
  final int? ageDays, deadToday;

  /// Something has to be looked at. [held] shows the stripes of a withdrawal period.
  final bool alarm, held;
  final List<({String name, String icon, bool watch, bool held})> stalls;

  /// Words for an empty shed, such as "খালি" or "পরিষ্কার চলছে".
  final String? state;
}

/// The farm from above, in the arrangement the farmer made. Each roof opens the work of that house.
class FarmMap extends StatelessWidget {
  const FarmMap({super.key, required this.houses, required this.onOpen, this.ratio = 1.05});

  final List<MapHouse> houses;
  final void Function(MapHouse house) onOpen;

  /// Height of the yard for its width.
  final double ratio;

  @override
  Widget build(BuildContext context) {
    final look = Look.of(context);
    return LayoutBuilder(
      builder: (context, box) {
        final u = box.maxWidth / 1000;
        return SizedBox(
          height: box.maxWidth * ratio,
          child: Stack(
            children: [
              Positioned.fill(child: CustomPaint(painter: _YardPainter(look, houses))),
              for (final h in houses)
                Positioned.fromRect(
                  rect: Rect.fromLTWH(
                    h.place.left * u,
                    h.place.top * u,
                    h.place.width * u,
                    h.place.height * u,
                  ),
                  child: _House(h, () => onOpen(h)),
                ),
            ],
          ),
        );
      },
    );
  }
}

class _House extends StatelessWidget {
  const _House(this.house, this.onTap);

  final MapHouse house;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    final look = Look.of(context),
        h = house,
        scale = MediaQuery.textScalerOf(context).clamp(maxScaleFactor: 1.3);
    final field = h.barn ? look.milkField : look.yolkField, empty = h.state != null;
    final words = look.onField;
    final roof = empty
        ? [Color.lerp(look.sheet, look.ground, .3)!, Color.lerp(look.sheet, look.soft, .16)!]
        : [field[0], field[1]];
    final shade = empty ? Color.lerp(look.sheet, look.soft, .24)! : field[2];
    return Semantics(
      button: true,
      label: '${h.name}${h.deadToday == null ? '' : ', আজ মরেছে ${Say.number(h.deadToday!)}টি'}',
      child: GestureDetector(
        onTap: onTap,
        child: CustomPaint(
          painter: _RoofPainter(roof, shade, look, alarm: h.alarm, held: h.held, barn: h.barn),
          child: Padding(
            padding: const EdgeInsets.fromLTRB(12, 9, 12, 9),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    Flexible(
                      child: Text(
                        h.name,
                        textScaler: scale,
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: Words.strong.copyWith(color: words),
                      ),
                    ),
                    if (h.alarm) ...[
                      const SizedBox(width: 6),
                      Pic(
                        'ui/warning',
                        size: 20,
                        color: look.dark ? look.alarm : const Color(0xff8c1610),
                        label: 'নজর দিন',
                      ),
                    ],
                  ],
                ),
                if (empty)
                  Expanded(
                    child: FittedBox(
                      fit: BoxFit.scaleDown,
                      alignment: Alignment.centerLeft,
                      child: Text(
                        h.state!,
                        textScaler: scale,
                        style: Words.small.copyWith(color: look.soft),
                      ),
                    ),
                  )
                else if (h.barn)
                  Expanded(
                    child: Padding(padding: const EdgeInsets.only(top: 6), child: _Stalls(h.stalls)),
                  )
                else
                  Expanded(
                    child: FittedBox(
                      fit: BoxFit.scaleDown,
                      alignment: Alignment.bottomLeft,
                      child: Row(
                        crossAxisAlignment: CrossAxisAlignment.end,
                        children: [
                          _Fact('বয়স', '${Say.number(h.ageDays ?? 0)} দিন', words, scale),
                          const SizedBox(width: 18),
                          _Fact(
                            'আজ মরেছে',
                            h.deadToday == null ? 'লেখা হয়নি' : Say.number(h.deadToday!),
                            words,
                            scale,
                          ),
                        ],
                      ),
                    ),
                  ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}

class _Fact extends StatelessWidget {
  const _Fact(this.name, this.value, this.color, this.scale);

  final String name, value;
  final Color color;
  final TextScaler scale;

  @override
  Widget build(BuildContext context) => Column(
    crossAxisAlignment: CrossAxisAlignment.start,
    children: [
      Text(
        name,
        textScaler: scale,
        style: Words.small.copyWith(color: color),
      ),
      Text(
        value,
        textScaler: scale,
        style: Words.title.copyWith(color: color),
      ),
    ],
  );
}

class _Stalls extends StatelessWidget {
  const _Stalls(this.stalls);

  final List<({String name, String icon, bool watch, bool held})> stalls;

  @override
  Widget build(BuildContext context) {
    final look = Look.of(context);
    return LayoutBuilder(
      builder: (context, box) {
        // As many columns as give the largest square stalls.
        var columns = 1, side = 0.0;
        for (var c = 1; c <= stalls.length; c++) {
          final rows = (stalls.length / c).ceil();
          final s = min((box.maxWidth - 4 * (c - 1)) / c, (box.maxHeight - 4 * (rows - 1)) / rows);
          if (s > side) {
            side = s;
            columns = c;
          }
        }
        return Wrap(
          spacing: 4,
          runSpacing: 4,
          children: [
            for (final (i, s) in stalls.indexed)
              if (i < columns * (stalls.length / columns).ceil())
                SizedBox.square(
                  dimension: side - .01,
                  child: Held(
                    held: s.held,
                    radius: 5,
                    child: Container(
                      decoration: BoxDecoration(
                        color: look.sheet.withValues(alpha: s.held ? .45 : .82),
                        borderRadius: BorderRadius.circular(5),
                        border: s.watch ? Border.all(color: look.watch, width: 2.5) : null,
                      ),
                      child: Center(
                        child: Pic(
                          s.icon,
                          size: side * .72,
                          tint: look.dark ? const Color(0xff4d7596) : const Color(0xffa9cbe8),
                          label: s.name,
                        ),
                      ),
                    ),
                  ),
                ),
          ],
        );
      },
    );
  }
}

class _RoofPainter extends CustomPainter {
  const _RoofPainter(
    this.roof,
    this.shade,
    this.look, {
    required this.alarm,
    required this.held,
    required this.barn,
  });

  final List<Color> roof;
  final Color shade;
  final Look look;
  final bool alarm, held, barn;

  @override
  void paint(Canvas canvas, Size size) {
    final box = Offset.zero & size, shape = RRect.fromRectAndRadius(box, const Radius.circular(6));
    // The sun stands in the upper left; the roof throws its shadow to the lower right.
    canvas.drawRRect(
      shape.shift(const Offset(5, 8)),
      Paint()
        ..color = look.dark ? const Color(0x80000000) : const Color(0x33402c05)
        ..maskFilter = const MaskFilter.blur(BlurStyle.normal, 7),
    );
    canvas.save();
    canvas.clipRRect(shape);
    // The ridge runs between the name and the figures, so that it crosses no word.
    final ridge = min(35.0, size.height * .5);
    canvas.drawRect(
      Rect.fromLTWH(0, 0, size.width, ridge),
      Paint()
        ..shader = LinearGradient(
          begin: Alignment.topCenter,
          end: Alignment.bottomCenter,
          colors: [roof[1], roof[0]],
        ).createShader(Rect.fromLTWH(0, 0, size.width, ridge)),
    );
    canvas.drawRect(
      Rect.fromLTWH(0, ridge, size.width, size.height - ridge),
      Paint()
        ..shader = LinearGradient(
          begin: Alignment.topCenter,
          end: Alignment.bottomCenter,
          colors: [roof[1], shade],
        ).createShader(Rect.fromLTWH(0, ridge, size.width, size.height - ridge)),
    );
    // Sheets of tin.
    final seam = Paint()
      ..color = look.onField.withValues(alpha: .055)
      ..strokeWidth = 1;
    for (var x = 14.0; x < size.width; x += 14) {
      canvas.drawLine(Offset(x, 0), Offset(x, size.height), seam);
    }
    canvas.drawLine(
      Offset(0, ridge),
      Offset(size.width, ridge),
      Paint()
        ..color = look.fieldTint.withValues(alpha: look.dark ? .35 : .6)
        ..strokeWidth = 2,
    );
    if (held) {
      // The stripes stand beside the figures, never under them.
      final from = size.width * .72;
      canvas.save();
      canvas.translate(from, 0);
      StripePainter(look.onField.withValues(alpha: .3)).paint(canvas, Size(size.width - from, size.height));
      canvas.restore();
    }
    canvas.restore();
    if (alarm) {
      canvas.drawRRect(
        shape.deflate(1.5),
        Paint()
          ..style = PaintingStyle.stroke
          ..strokeWidth = 3
          ..color = look.alarm,
      );
    }
  }

  @override
  bool shouldRepaint(_RoofPainter old) =>
      old.look != look || old.alarm != alarm || old.held != held || old.roof != roof;
}

/// The yard: earth, a trodden path that joins the doors, and nothing else.
class _YardPainter extends CustomPainter {
  const _YardPainter(this.look, this.houses);

  final Look look;
  final List<MapHouse> houses;

  @override
  void paint(Canvas canvas, Size size) {
    final box = Offset.zero & size, u = size.width / 1000;
    canvas.drawRect(
      box,
      Paint()
        ..shader = LinearGradient(
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
          colors: look.dark
              ? const [Color(0xff2a2419), Color(0xff1c1810)]
              : const [Color(0xffe9e4d3), Color(0xffd9d1b9)],
        ).createShader(box),
    );
    if (houses.isEmpty) return;
    final doors = [for (final h in houses) Offset(h.place.center.dx * u, (h.place.bottom + 22) * u)]
      ..sort((a, b) => a.dy.compareTo(b.dy));
    final path = Path()..moveTo(size.width * .5, size.height);
    for (final d in doors.reversed) {
      path
        ..lineTo(size.width * .5, d.dy)
        ..lineTo(d.dx, d.dy)
        ..moveTo(size.width * .5, d.dy);
    }
    canvas.drawPath(
      path,
      Paint()
        ..style = PaintingStyle.stroke
        ..strokeWidth = 22 * u + 6
        ..strokeJoin = StrokeJoin.round
        ..strokeCap = StrokeCap.round
        ..color = look.dark ? const Color(0xff39301f) : const Color(0xfff4efe1),
    );
  }

  @override
  bool shouldRepaint(_YardPainter old) => old.look != look || old.houses != houses;
}
