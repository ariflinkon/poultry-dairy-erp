import 'dart:async';

import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';
import 'package:nfc_manager/nfc_manager.dart';
import 'package:nfc_manager/nfc_manager_android.dart';
import 'package:nfc_manager/nfc_manager_ios.dart';

/// The number of an NFC tag in an ear (F040), as the letters in which such numbers are written. The usual livestock tags
/// of 134.2 kHz cannot be read by any phone; for those a reader of its own types the number into the field of the page.
Future<Stream<String>?> nfcTags(String words) async {
  try {
    if (await NfcManager.instance.checkAvailability() != NfcAvailability.enabled) return null;
  } on Exception {
    return null;
  }
  late final StreamController<String> found;
  Future<void> stop() async {
    try {
      await NfcManager.instance.stopSession();
    } on PlatformException {
      // The phone had ended it already.
    }
  }

  found = StreamController<String>(
    onListen: () => unawaited(
      NfcManager.instance
          .startSession(
            pollingOptions: {NfcPollingOption.iso14443, NfcPollingOption.iso15693},
            alertMessageIos: words,
            onDiscovered: (tag) {
              final id = _number(tag);
              if (id != null && !found.isClosed) found.add(id);
            },
            onSessionErrorIos: (_) => found.isClosed ? null : unawaited(found.close()),
          )
          .catchError((Object _) => found.isClosed ? null : unawaited(found.close())),
    ),
    onCancel: stop,
  );
  return found.stream;
}

String? _number(NfcTag tag) {
  final Uint8List? id = switch (defaultTargetPlatform) {
    TargetPlatform.android => NfcTagAndroid.from(tag)?.id,
    _ => MiFareIos.from(tag)?.identifier ?? Iso15693Ios.from(tag)?.identifier ?? Iso7816Ios.from(tag)?.identifier,
  };
  return id == null || id.isEmpty ? null : tagNumber(id);
}

/// 04A1B2: two digits for each byte.
String tagNumber(List<int> id) => [for (final b in id) b.toRadixString(16).padLeft(2, '0')].join().toUpperCase();
