import 'dart:convert';

import 'package:farm_core/farm_core.dart';
import 'package:flutter/services.dart';

/// Districts and upazilas, from the same list as the server.
abstract final class Places {
  static List<Json> all = [];
  static final _bn = <String, String>{};

  static Future<void> load() async {
    if (all.isNotEmpty) return;
    all = ((jsonDecode(await rootBundle.loadString('assets/data/places.json')) as Json)['districts'] as List)
        .cast<Json>();
    for (final d in all) {
      _bn[d['id'] as String] = d['bn'] as String;
      for (final u in (d['upazilas'] as List).cast<List>()) {
        _bn[u[0] as String] = u[1] as String;
      }
    }
  }

  static String name(String id) => Say.inBangla ? _bn[id] ?? id : id;
}
