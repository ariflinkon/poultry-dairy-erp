import 'calc.dart';

/// The lock of the withdrawal period on the phone itself, from the last state of the server and what was written since.
abstract final class Holds {
  /// The treatments that stop this product ('meat', 'milk' or 'egg') on this day.
  static List<Map<String, dynamic>> on(
    List<Map<String, dynamic>> treatments, {
    required String product,
    required String date,
    String? batchId,
    String? animalId,
  }) => [
    for (final t in treatments)
      if (((batchId != null && t['batch_id'] == batchId) ||
              (animalId != null && t['animal_id'] == animalId)) &&
          (t['starts_on'] as String).compareTo(date) <= 0 &&
          Calc.saleHeld(
            today: date,
            lastDose: t['last_dose_on'] as String,
            days: t['${product}_days'] as int?,
          ))
        t,
  ];
}
