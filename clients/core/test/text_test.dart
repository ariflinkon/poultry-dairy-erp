import 'package:farm_core/farm_core.dart';
import 'package:test/test.dart';

void main() {
  test('taka in groups of South Asia', () {
    expect(Say.taka(123456750), '৳১২,৩৪,৫৬৭.৫০');
    expect(Say.taka(-277488), '−৳২,৭৭৪.৮৮');
    expect(Say.taka(30850000, short: true), '৳৩,০৮,৫০০');
    expect(Say.taka(99900, bangla: false), '৳999.00');
    expect(Say.fixed(152, 2), '১.৫২');
    expect(Say.number(1000000000), '১,০০,০০,০০,০০০');
  });
  test('both kinds of digits can be typed', () {
    expect(Say.read('১২৩'), 123);
    expect(Say.read(' 1,২৩৪ '), 1234);
    for (final bad in ['', '-3', '1.5', 'ক', '৯' * 16]) {
      expect(Say.read(bad), isNull, reason: bad);
    }
  });
}
