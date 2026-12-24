import 'dart:async';

import 'package:farm_core/farm_core.dart';
import 'package:universal_ble/universal_ble.dart';

enum ScaleTrouble implements Exception { off, notAllowed, notFound, lost }

/// Looks for the nearest scale that speaks the public standard, and gives its weights in grams until nobody listens.
/// Ends with a [ScaleTrouble] when that is not possible.
Stream<int> bluetoothScale({Duration look = const Duration(seconds: 20)}) {
  final out = StreamController<int>();
  final ears = <StreamSubscription<Object?>>[];
  BleDevice? scale;
  Timer? patience;

  Future<void> stop() async {
    patience?.cancel();
    for (final e in ears) {
      await e.cancel();
    }
    try {
      await UniversalBle.stopScan();
      await scale?.disconnect();
    } on Exception {
      // It was gone already.
    }
  }

  void fail(ScaleTrouble why) {
    if (out.isClosed) return;
    out.addError(why);
    unawaited(out.close());
    unawaited(stop());
  }

  Future<void> take(BleDevice found) async {
    if (scale != null) return;
    scale = found;
    patience?.cancel();
    try {
      await UniversalBle.stopScan();
      await found.connect();
      ears.add(
        found.connectionStream.listen((on) {
          if (!on) fail(ScaleTrouble.lost);
        }),
      );
      final weight = await found.getCharacteristic(Scale.measurement, service: Scale.service);
      ears.add(
        weight.onValueReceived.listen((bytes) {
          final g = Scale.grams(bytes);
          if (g != null && !out.isClosed) out.add(g);
        }),
      );
      // The standard sends weights as indications.
      await weight.indications.subscribe();
    } on Exception {
      fail(ScaleTrouble.lost);
    }
  }

  out
    ..onListen = () async {
      try {
        await UniversalBle.requestPermissions();
      } on Exception {
        return fail(ScaleTrouble.notAllowed);
      }
      try {
        if (await UniversalBle.getBluetoothAvailabilityState() != AvailabilityState.poweredOn) {
          return fail(ScaleTrouble.off);
        }
        ears.add(UniversalBle.scanStream.listen(take));
        patience = Timer(look, () => fail(ScaleTrouble.notFound));
        await UniversalBle.startScan(scanFilter: ScanFilter(withServices: [Scale.service]));
      } on Exception {
        fail(ScaleTrouble.off);
      }
    }
    ..onCancel = stop;
  return out.stream;
}
