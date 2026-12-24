/// What a Bluetooth scale sends (F021). Only the public standard is read: the Weight Scale Service (0x181D) with its
/// Weight Measurement (0x2A9D) of the Bluetooth SIG. A scale with a language of its own needs an adapter of its own.
abstract final class Scale {
  static const service = '181d', measurement = '2a9d';

  /// The weight in grams. Null when the scale says that it could not measure, or when the bytes are something else.
  static int? grams(List<int> bytes) {
    if (bytes.length < 3) return null;
    final raw = bytes[1] | bytes[2] << 8;
    if (raw == 0xffff) return null;
    // The first bit tells the unit: steps of 0.005 kg, or of 0.01 lb, which is 4.5359237 g.
    return bytes[0] & 1 == 0 ? raw * 5 : (raw * 45359237 + 5000000) ~/ 10000000;
  }
}
