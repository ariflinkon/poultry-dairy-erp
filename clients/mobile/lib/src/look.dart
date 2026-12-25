import 'package:flutter_svg/flutter_svg.dart';
import 'package:material_ui/material_ui.dart';

/// Every colour of the app, named by what it means: egg yolk, milk and earth.
@immutable
class Look extends ThemeExtension<Look> {
  const Look({
    required this.dark,
    required this.ground,
    required this.sheet,
    required this.ink,
    required this.soft,
    required this.line,
    required this.blue,
    required this.alarm,
    required this.watch,
    required this.yolkField,
    required this.milkField,
    required this.milk,
    required this.onField,
    required this.fieldTint,
  });

  final bool dark;
  final Color ground, sheet, ink, soft, line, blue, alarm, watch, milk;

  /// The ground of a poultry page and of a dairy page. The farmer knows by it where they are, without reading.
  final List<Color> yolkField, milkField;

  /// Text on those two fields, and the quiet white (or black) that lifts things off them.
  final Color onField, fieldTint;

  /// Brand and main button, always with dark text on it. The super admin can choose others ([wear]).
  static Color yolk = _yolk, onYolk = _onYolk;
  static LinearGradient yolkButton = _button(_press);
  static const _yolk = Color(0xffffc21a), _onYolk = Color(0xff1f1b16);
  static const _press = [Color(0xffffd257), Color(0xffffbb0a)];
  static LinearGradient _button(List<Color> colours) =>
      LinearGradient(begin: Alignment.topCenter, end: Alignment.bottomCenter, colors: colours);

  static Look light = _light, night = _night;
  static Object? _worn;

  /// Puts on the colours that the server reckoned from the chosen pair (`look` in the face, app/Hub/Palette.php). Without them the built-in ones count.
  static void wear(Map<String, dynamic> face) {
    final sent = face['look'];
    if (identical(sent, _worn)) return;
    _worn = sent;
    List<Color> many(String key) => [for (final c in (sent as Map)[key] as List) _colour(c as String)];
    try {
      final button = sent == null ? _press : many('press');
      final day = sent == null ? _light : _light._on(many('field'));
      final dark = sent == null ? _night : _night._on(many('night'));
      final (main, letters) = sent == null
          ? (_yolk, _onYolk)
          : (_colour((sent as Map)['accent'] as String), _colour(sent['on'] as String));
      yolk = main;
      onYolk = letters;
      yolkButton = _button(button);
      light = day;
      night = dark;
    } on Object {
      // Not a look this version knows. What is worn now stays.
    }
  }

  static Color _colour(String hex) => Color(0xff000000 | int.parse(hex.substring(1), radix: 16));

  Look _on(List<Color> field) => Look(
    dark: dark,
    ground: ground,
    sheet: sheet,
    ink: ink,
    soft: soft,
    line: line,
    blue: blue,
    alarm: alarm,
    watch: watch,
    milk: milk,
    yolkField: field,
    milkField: milkField,
    onField: onField,
    fieldTint: fieldTint,
  );

  static const _light = Look(
    dark: false,
    ground: Color(0xfff2f4f1),
    sheet: Color(0xffffffff),
    ink: Color(0xff1f1b16),
    soft: Color(0xff5c564c),
    line: Color(0xffe3e4de),
    blue: Color(0xff1f5f99),
    alarm: Color(0xffb3261e),
    watch: Color(0xff853900),
    milk: Color(0xffcfe3f5),
    yolkField: [Color(0xffffe08a), Color(0xffffc832), Color(0xfff9ae0c)],
    milkField: [Color(0xffeff6fc), Color(0xffcfe3f5), Color(0xffa9cbe8)],
    onField: Color(0xff1f1b16),
    fieldTint: Color(0xffffffff),
  );

  static const _night = Look(
    dark: true,
    ground: Color(0xff17140f),
    sheet: Color(0xff231f18),
    ink: Color(0xfff3ede1),
    soft: Color(0xffb9b0a0),
    line: Color(0xff39332a),
    blue: Color(0xff9cc7ee),
    alarm: Color(0xffff9a8f),
    watch: Color(0xffffb077),
    milk: Color(0xff24405a),
    yolkField: [Color(0xff5a430d), Color(0xff3d2d0b), Color(0xff241c0f)],
    milkField: [Color(0xff31536f), Color(0xff24405a), Color(0xff172838)],
    onField: Color(0xfff3ede1),
    fieldTint: Color(0xff000000),
  );

  static Look of(BuildContext context) => Theme.of(context).extension<Look>()!;

  LinearGradient field({required bool dairy}) => LinearGradient(
    begin: const Alignment(-.9, -1),
    end: const Alignment(.8, 1),
    colors: dairy ? milkField : yolkField,
  );

  @override
  Look copyWith() => this;

  @override
  Look lerp(Look? other, double t) => t < .5 || other == null ? this : other;
}

/// The five sizes of text. 44 stands on a page once, for its one main number.
abstract final class Words {
  static const _digits = [FontFeature.tabularFigures()];

  static TextStyle _style(double size, double height, double weight, [double width = 100]) => TextStyle(
    fontFamily: 'AnekBangla',
    fontSize: size,
    height: height,
    fontWeight: FontWeight.lerp(FontWeight.w100, FontWeight.w900, (weight - 100) / 800),
    fontVariations: [FontVariation('wght', weight), FontVariation('wdth', width)],
    fontFeatures: _digits,
    leadingDistribution: TextLeadingDistribution.even,
  );

  static final small = _style(14, 1.4, 450);
  static final body = _style(16, 1.45, 450);
  static final strong = _style(16, 1.35, 650);
  static final title = _style(20, 1.3, 680, 95);
  static final big = _style(28, 1.2, 700, 90);
  static final main = _style(44, 1.1, 740, 85);
}

ThemeData themeOf(Look look) {
  final scheme = ColorScheme.fromSeed(seedColor: Look.yolk, brightness: look.dark ? Brightness.dark : Brightness.light)
      .copyWith(
        primary: Look.yolk,
        onPrimary: Look.onYolk,
        surface: look.sheet,
        onSurface: look.ink,
        onSurfaceVariant: look.soft,
        error: look.alarm,
        outline: look.soft,
        outlineVariant: look.line,
      );
  return ThemeData(
    colorScheme: scheme,
    scaffoldBackgroundColor: look.ground,
    fontFamily: 'AnekBangla',
    splashFactory: InkRipple.splashFactory,
    textTheme: TextTheme(
      bodyMedium: Words.body.copyWith(color: look.ink),
      bodyLarge: Words.body.copyWith(color: look.ink),
      titleMedium: Words.title.copyWith(color: look.ink),
    ),
    extensions: [look],
  );
}

/// An icon of the one family: Phosphor's duotone for general things, our own drawings for the farm.
class Pic extends StatelessWidget {
  const Pic(this.name, {super.key, this.size = 24, this.color, this.tint, this.label});

  /// Such as `farm/cow` or `ui/bell`.
  final String name;
  final double size;
  final Color? color, tint;

  /// Read aloud when the icon stands without words.
  final String? label;

  @override
  Widget build(BuildContext context) {
    final look = Look.of(context);
    final line = color ?? look.ink;
    return SvgPicture.asset(
      'assets/icons/$name.svg',
      width: size,
      height: size,
      semanticsLabel: label,
      excludeFromSemantics: label == null,
      colorMapper: _TwoColours(line, tint ?? line.withValues(alpha: .18)),
    );
  }
}

class _TwoColours extends ColorMapper {
  const _TwoColours(this.line, this.tint);

  final Color line, tint;

  @override
  Color substitute(String? id, String elementName, String attributeName, Color color) =>
      color.toARGB32() == 0xffffc21a ? tint : (color.toARGB32() == 0xff1f1b16 ? line : color);

  @override
  bool operator ==(Object other) => other is _TwoColours && other.line == line && other.tint == tint;

  @override
  int get hashCode => Object.hash(line, tint);
}

/// The sign of a running withdrawal period: slanted stripes, everywhere the same, so that it is known without its colour.
class Held extends StatelessWidget {
  const Held({super.key, required this.child, this.held = true, this.radius = 0});

  final Widget child;
  final bool held;
  final double radius;

  @override
  Widget build(BuildContext context) => held
      ? ClipRRect(
          borderRadius: BorderRadius.circular(radius),
          child: CustomPaint(painter: StripePainter(Look.of(context).ink.withValues(alpha: .13)), child: child),
        )
      : child;
}

class StripePainter extends CustomPainter {
  const StripePainter(this.color);

  final Color color;

  @override
  void paint(Canvas canvas, Size size) {
    canvas.clipRect(Offset.zero & size);
    final paint = Paint()
      ..color = color
      ..strokeWidth = 4;
    for (var x = -size.height; x < size.width; x += 11) {
      canvas.drawLine(Offset(x, size.height + 2), Offset(x + size.height + 2, 0), paint);
    }
  }

  @override
  bool shouldRepaint(StripePainter old) => old.color != color;
}
