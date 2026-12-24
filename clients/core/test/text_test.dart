import 'package:farm_core/farm_core.dart';
import 'package:test/test.dart';

void main() {
  units();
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

void units() {
  test('F007 units of the farm, one amount inside', () {
    final u = Units({'bag_kg': 25, 'mon_g': 40000, 'egg_unit': 'tray'});
    expect(u.feed(87500), '৩.৫ বস্তা');
    expect(u.feed(100000, pack: 50000), '২ বস্তা');
    expect(u.feed(60000, unit: 'mon'), '১.৫ মণ');
    expect(u.feed(1250, unit: 'kg'), '১.৩ কেজি');
    expect(u.egg(925), '৩০ ট্রে ২৫টি');
    expect(Units(null).egg(4), '৪টি');
    expect(Units.kg(1655), '১.৬৬ কেজি');
    expect(Units.kg(1500), '১.৫ কেজি');
    expect(Units.litre(11400), '১১.৪ লিটার');
  });

  test('days and hours in both languages', () {
    expect(Say.when('2026-12-31', '2027-01-01'), 'গতকাল');
    expect(Say.when('2026-12-24', '2027-01-01'), '২৪ ডিসেম্বর');
    expect(Say.clock('04:05'), 'ভোর ৪:০৫');
    expect(Say.clock('16:30'), 'বিকাল ৪:৩০');
    Say.inBangla = false;
    addTearDown(() => Say.inBangla = true);
    expect(Say.date('2027-02-01'), '1 February');
    expect(Say.clock('00:15'), '12:15 am');
    expect(Say.taka(123456750), '৳12,34,567.50');
  });
}
