import 'calc.dart';

/// The same words in both languages, side by side where they are used, so that neither is forgotten.
String tr(String bangla, String english) => Say.inBangla ? bangla : english;

/// Numbers the way a farmer reads them: ১২,৩৪,৫৬৭.৫০
abstract final class Say {
  /// The language of the app. Bangla unless the person chose English.
  static bool inBangla = true;

  static const _bn = '০১২৩৪৫৬৭৮৯';

  static String digits(String text, {bool? bangla}) =>
      bangla ?? inBangla ? text.replaceAllMapped(RegExp('[0-9]'), (m) => _bn[int.parse(m[0]!)]) : text;

  /// What somebody typed, in ১২৩ or 123, with commas or not. Null when it is no whole number.
  static int? read(String text) {
    final plain = text
        .replaceAllMapped(RegExp('[০-৯]'), (m) => '${_bn.indexOf(m[0]!)}')
        .replaceAll(RegExp(r'[,\s]'), '');
    return RegExp(r'^\d{1,15}$').hasMatch(plain) ? int.parse(plain) : null;
  }

  /// Groups of South Asia: the last three digits, then pairs.
  static String group(int n) {
    final s = '${n.abs()}';
    if (s.length <= 3) return '${n < 0 ? '−' : ''}$s';
    final head = s.substring(0, s.length - 3).replaceAllMapped(RegExp(r'(\d)(?=(\d\d)+$)'), (m) => '${m[1]},');
    return '${n < 0 ? '−' : ''}$head,${s.substring(s.length - 3)}';
  }

  static String number(int n, {bool? bangla}) => digits(group(n), bangla: bangla);

  /// [value] is a whole number of 1/10^places, such as paisa with two places.
  static String fixed(int value, int places, {bool? bangla}) {
    final unit = [1, 10, 100, 1000][places];
    final v = value.abs();
    final tail = places == 0 ? '' : '.${(v % unit).toString().padLeft(places, '0')}';
    return digits('${value < 0 ? '−' : ''}${group(v ~/ unit)}$tail', bangla: bangla);
  }

  /// Taka from paisa. The paisa are left out when there are none and [short] asks for it.
  static String taka(int paisa, {bool short = false, bool? bangla}) {
    final text = short && paisa % 100 == 0
        ? number(paisa.abs() ~/ 100, bangla: bangla)
        : fixed(paisa.abs(), 2, bangla: bangla);
    return '${paisa < 0 ? '−' : ''}৳$text';
  }

  /// A length of time or a number with its word: ৩ দিন, 3 days.
  static String days(int n) => tr('${number(n)} দিন', n == 1 ? '1 day' : '${number(n)} days');

  static const _months = [
    ('জানুয়ারি', 'January'),
    ('ফেব্রুয়ারি', 'February'),
    ('মার্চ', 'March'),
    ('এপ্রিল', 'April'),
    ('মে', 'May'),
    ('জুন', 'June'),
    ('জুলাই', 'July'),
    ('আগস্ট', 'August'),
    ('সেপ্টেম্বর', 'September'),
    ('অক্টোবর', 'October'),
    ('নভেম্বর', 'November'),
    ('ডিসেম্বর', 'December'), //
  ];
  static const _week = [
    ('সোমবার', 'Monday'), ('মঙ্গলবার', 'Tuesday'), ('বুধবার', 'Wednesday'), ('বৃহস্পতিবার', 'Thursday'),
    ('শুক্রবার', 'Friday'), ('শনিবার', 'Saturday'), ('রবিবার', 'Sunday'), //
  ];

  /// ২৪ ডিসেম্বর from 2026-12-24.
  static String date(String day) {
    final d = DateTime.parse(day), m = _months[d.month - 1];
    return '${digits('${d.day}')} ${tr(m.$1, m.$2)}';
  }

  /// ডিসেম্বর ২০২৬ from 2026-12.
  static String month(String month) {
    final m = _months[int.parse(month.substring(5)) - 1], year = month.substring(0, 4);
    return '${tr(m.$1, m.$2)} ${digits(year)}';
  }

  static String weekday(String day) {
    final w = _week[DateTime.parse(day).weekday - 1];
    return tr(w.$1, w.$2);
  }

  /// "আজ", "গতকাল" or the date.
  static String when(String day, String today) {
    final gap = DateTime.parse('${today}T00:00:00Z').difference(DateTime.parse('${day}T00:00:00Z')).inDays;
    return switch (gap) {
      0 => tr('আজ', 'Today'),
      1 => tr('গতকাল', 'Yesterday'),
      -1 => tr('আগামীকাল', 'Tomorrow'),
      _ => date(day),
    };
  }

  /// 06:00 as সকাল ৬:০০.
  static String clock(String time) {
    final h = int.parse(time.substring(0, 2)), m = time.substring(3);
    final part = h < 4 || h >= 20
        ? 'রাত'
        : (h < 6 ? 'ভোর' : (h < 12 ? 'সকাল' : (h < 15 ? 'দুপুর' : (h < 18 ? 'বিকাল' : 'সন্ধ্যা'))));
    final twelve = h % 12 == 0 ? 12 : h % 12;
    return inBangla ? '$part ${digits('$twelve:$m')}' : '$twelve:$m ${h < 12 ? 'am' : 'pm'}';
  }
}

/// Weights and counts in the units that a farm chose (F007). Inside, everything stays grams, millilitres and pieces.
class Units {
  Units(Object? settings) : _set = settings is Map ? settings : const {};

  final Map _set;

  int get bagG => (_set['bag_kg'] as int? ?? 50) * 1000;
  int get monG => _set['mon_g'] as int? ?? 40000;
  String get feedUnit => _set['feed_unit'] as String? ?? 'bag';
  String get eggUnit => _set['egg_unit'] as String? ?? 'piece';

  static const eggs = {'piece': 1, 'hali': 4, 'dozen': 12, 'tray': 30};

  static String feedName(String unit) => switch (unit) {
    'bag' => tr('বস্তা', 'bags'),
    'mon' => tr('মণ', 'maunds'),
    _ => tr('কেজি', 'kg'),
  };

  static String eggName(String unit) => switch (unit) {
    'hali' => tr('হালি', 'hali'),
    'dozen' => tr('ডজন', 'dozen'),
    'tray' => tr('ট্রে', 'trays'),
    _ => tr('টি', 'eggs'),
  };

  /// Grams in one unit of feed. A bag has the size written on the feed itself, when it is known.
  int feedG(String unit, {int? pack}) => switch (unit) {
    'bag' => pack ?? bagG,
    'mon' => monG,
    _ => 1000,
  };

  /// ৩.৫ বস্তা: one place behind the point, and none when it is whole.
  String feed(int g, {int? pack, String? unit}) {
    final u = unit ?? feedUnit;
    return '${_short(Calc.ratio([g, 10], [feedG(u, pack: pack)]), 1)} ${feedName(u)}';
  }

  String egg(int pieces) {
    final each = eggs[eggUnit]!, whole = pieces ~/ each, rest = pieces % each;
    if (each == 1) return tr('${Say.number(pieces)}টি', '${Say.number(pieces)} eggs');
    return '${Say.number(whole)} ${eggName(eggUnit)}${rest == 0 ? '' : tr(' ${Say.number(rest)}টি', ' + ${Say.number(rest)}')}';
  }

  static String kg(int g) => '${_short(Calc.ratio([g], [10]), 2)} ${tr('কেজি', 'kg')}';
  static String litre(int ml) => '${_short(Calc.ratio([ml], [100]), 1)} ${tr('লিটার', 'litres')}';

  /// 6250 with two places as ৬২.৫
  static String plain(int value, int places) =>
      Say.digits(Say.fixed(value, places, bangla: false).replaceFirst(places == 0 ? '' : RegExp(r'\.?0+$'), ''));

  static String _short(int value, int places) {
    final unit = places == 1 ? 10 : 100;
    if (value % unit == 0) return Say.number(value ~/ unit);
    if (places == 2 && value % 10 == 0) return Say.fixed(value ~/ 10, 1);
    return Say.fixed(value, places);
  }
}
