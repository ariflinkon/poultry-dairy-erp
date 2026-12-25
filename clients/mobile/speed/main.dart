// Test 34: how fast the app opens and saves on a weak phone. The real app, store and plugins with a year of work in them;
// only the server and the browser of the sign-in are pretended. tools/speed.sh starts it and reads what it prints.
import 'dart:async';
import 'dart:convert';

import 'package:farm_app/src/here.dart';
import 'package:farm_app/src/home.dart';
import 'package:farm_app/src/phone.dart';
import 'package:farm_core/farm_core.dart';
import 'package:flutter/scheduler.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import 'package:material_ui/material_ui.dart';

import 'state.dart';

class _Phone extends RealPhone {
  @override
  Future<Uri> browse(Uri address, String scheme) async => Uri.parse('$scheme://signed-in?code=ok');
}

// ignore: avoid_print
void say(String words) => print('SPEED $words');

final _server = MockClient((request) async {
  final path = request.url.path.split('/api/v1/').last;
  final now = DateTime.now().millisecondsSinceEpoch ~/ 1000;
  final Object answer = switch (path) {
    'state' => {...jsonDecode(yearOfWork) as Json, 'server_time': now},
    'app-key' => {'key': 'key'},
    'entries' => {
      'server_time': now,
      'answers': [
        for (final e in ((jsonDecode(request.body) as Json)['entries'] as List).cast<Json>())
          {'uuid': e['uuid'], 'status': 'done', 'result': <String, dynamic>{}},
      ],
    },
    _ => {'face': null},
  };
  return http.Response.bytes(utf8.encode(jsonEncode(answer)), 200);
});

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  final here = Here(_Phone(), address: Uri.parse('https://farm.test/farm/'), web: _server);
  runApp(FarmApp(here));
  await here.start();
  if (here.stage != Stage.ready) {
    await here.signIn();
    await here.sync();
    say('kept');
    return;
  }
  // The page of the day stands on the screen with the whole farm in it.
  await SchedulerBinding.instance.endOfFrame;
  say('open ${DateTime.now().millisecondsSinceEpoch}');

  await Future<void>.delayed(const Duration(seconds: 3));
  final batch = here.list('batches').first['id'], took = <int>[];
  for (var i = 0; i < 30; i++) {
    final watch = Stopwatch()..start();
    here.write('batch.daily', {'batch_id': batch, 'dead': 1, 'culled': 0, 'feed': const <Json>[]});
    took.add(watch.elapsedMicroseconds);
    await Future<void>.delayed(const Duration(milliseconds: 300));
  }
  took.sort();
  say('save ${took[15]} ${took.last}');
}
