import 'dart:convert';
import 'dart:io';

import 'package:farm_core/farm_core.dart';
import 'package:flutter/widgets.dart';
import 'package:workmanager/workmanager.dart';

import 'here.dart';
import 'phone.dart';
import 'version.dart';

const _task = 'app.farmbook.send';

/// The system calls this, in an isolate of its own, when there is a network and the app is closed.
@pragma('vm:entry-point')
void _wake() => Workmanager().executeTask((_, _) async {
  WidgetsFlutterBinding.ensureInitialized();
  return Background.send(RealPhone());
});

abstract final class Background {
  static Future<void> begin() async {
    await Workmanager().initialize(_wake);
    if (Platform.isIOS) return; // iOS plans it when something waits
    await Workmanager().registerPeriodicTask(
      _task,
      _task,
      frequency: const Duration(minutes: 15),
      constraints: Constraints(networkType: NetworkType.connected),
      existingWorkPolicy: ExistingPeriodicWorkPolicy.keep,
    );
  }

  static Future<void> later() async {
    if (Platform.isIOS) {
      await Workmanager().registerProcessingTask(
        _task,
        _task,
        constraints: Constraints(networkType: NetworkType.connected),
      );
    }
  }

  /// Everybody who wrote on this phone, also on one that is shared. An entry that both this and the open app send is
  /// one entry for the server, because its UUID is the same.
  static Future<bool> send(Phone phone) async {
    final folder = await phone.folder();
    final farms = jsonDecode(await phone.secret('farms') ?? '{}') as Map<String, dynamic>;
    var ok = true;
    for (final MapEntry(key: person, value: mine) in farms.entries) {
      final file = File('${folder.path}/farm-$person.db');
      if (!file.existsSync()) continue;
      final store = Store.open(file, (mine as Map)['db'] as String);
      var gone = false;
      try {
        if (store.unsent + store.unsentFiles == 0) continue;
        final sync = Sync(store, Api(farmAddress, mine['key'] as String, app: appIs))
          ..sendFiles = await phone.freeLine();
        // iOS gives about half a minute. The rest goes on the next time.
        final result = await sync.run().timeout(
          Duration(seconds: Platform.isIOS ? 25 : 480),
          onTimeout: () => SyncResult.later,
        );
        gone = result == SyncResult.wiped;
        ok = ok && result != SyncResult.later;
      } finally {
        if (!gone) store.close();
      }
    }
    return ok;
  }
}
