import 'package:material_ui/material_ui.dart';

import 'src/background.dart';
import 'src/here.dart';
import 'src/home.dart';
import 'src/phone.dart';

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  final here = Here(RealPhone());
  runApp(FarmApp(here));
  await here.start();
  await Background.begin();
}
