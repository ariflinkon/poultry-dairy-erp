import 'package:farm_core/farm_core.dart';
import 'package:test/test.dart';

void main() {
  test('F021 the weight of the public standard, in kilograms and in pounds', () {
    // 1.850 kg is 370 steps of 5 g; bytes come with the low one first.
    expect(Scale.grams([0x00, 0x72, 0x01]), 1850);
    // With a time and a user behind it, nothing changes.
    expect(Scale.grams([0x06, 0x72, 0x01, 0xeb, 0x07, 1, 2, 3, 4, 5, 1]), 1850);
    // 4.00 lb
    expect(Scale.grams([0x01, 0x90, 0x01]), 1814);
  });

  test('a weighing that failed is no weight', () {
    expect(Scale.grams([0x00, 0xff, 0xff]), isNull);
    expect(Scale.grams([0x00]), isNull);
    expect(Scale.grams([]), isNull);
  });
}
