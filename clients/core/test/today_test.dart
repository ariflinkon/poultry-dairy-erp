import 'dart:convert';
import 'dart:io';

import 'package:farm_core/farm_core.dart';
import 'package:test/test.dart';

void main() {
  final file = jsonDecode(File('../../shared/today-vectors.json').readAsStringSync()) as Json;
  for (final v in (file['vectors'] as List).cast<Json>()) {
    test(v['id'], () => expect(Today.tasks(v['state'] as Json), v['out']));
  }
}
