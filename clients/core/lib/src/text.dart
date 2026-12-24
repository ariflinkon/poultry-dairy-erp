/// Numbers the way a farmer reads them: ১২,৩৪,৫৬৭.৫০
abstract final class Say {
  static const _bn = '০১২৩৪৫৬৭৮৯';

  static String digits(String text, {bool bangla = true}) =>
      bangla ? text.replaceAllMapped(RegExp('[0-9]'), (m) => _bn[int.parse(m[0]!)]) : text;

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

  static String number(int n, {bool bangla = true}) => digits(group(n), bangla: bangla);

  /// [value] is a whole number of 1/10^places, such as paisa with two places.
  static String fixed(int value, int places, {bool bangla = true}) {
    final unit = [1, 10, 100, 1000][places];
    final v = value.abs();
    final tail = places == 0 ? '' : '.${(v % unit).toString().padLeft(places, '0')}';
    return digits('${value < 0 ? '−' : ''}${group(v ~/ unit)}$tail', bangla: bangla);
  }

  /// Taka from paisa. The paisa are left out when there are none and [short] asks for it.
  static String taka(int paisa, {bool short = false, bool bangla = true}) {
    final text = short && paisa % 100 == 0
        ? number(paisa.abs() ~/ 100, bangla: bangla)
        : fixed(paisa.abs(), 2, bangla: bangla);
    return '${paisa < 0 ? '−' : ''}৳$text';
  }
}
