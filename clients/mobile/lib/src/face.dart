import 'dart:typed_data';

import 'package:farm_core/farm_core.dart';
import 'package:flutter_svg/flutter_svg.dart';
import 'package:material_ui/material_ui.dart';

import 'here.dart';

/// The logo that the super admin set. Nothing while there is none, or while it has not come yet.
class FaceMark extends StatefulWidget {
  const FaceMark({super.key, this.size = 56, this.after = 0});

  final double size, after;

  @override
  State<FaceMark> createState() => _FaceMarkState();
}

class _FaceMarkState extends State<FaceMark> {
  String? _url;
  Uint8List? _bytes;

  void _bring(String? url) {
    if (url == _url) return;
    _url = url;
    _bytes = null;
    if (url == null) return;
    Here.read(context).facePicture(url).then((got) {
      if (mounted && url == _url) setState(() => _bytes = got);
    });
  }

  @override
  Widget build(BuildContext context) {
    final face = Here.of(context).face;
    _bring(
      (Theme.of(context).brightness == Brightness.dark ? face['dark'] : face['light']) as String? ??
          face['icon'] as String?,
    );
    final bytes = _bytes, name = faceName(face);
    if (bytes == null) return const SizedBox.shrink();
    return Padding(
      padding: EdgeInsets.only(bottom: widget.after),
      child: bytes.isNotEmpty && bytes.first == 0x89
          ? Image.memory(
              bytes,
              height: widget.size,
              semanticLabel: name,
              errorBuilder: (_, _, _) => const SizedBox.shrink(),
            )
          : SvgPicture.memory(bytes, height: widget.size, semanticsLabel: name),
    );
  }
}

/// The name that the super admin set, or null for the words of the app itself.
String? faceName(Map<String, dynamic> face) => switch (Say.inBangla ? face['name'] : face['name_en']) {
  final String name when name.isNotEmpty && name != 'খামার' && name != 'Farm' => name,
  _ => null,
};
