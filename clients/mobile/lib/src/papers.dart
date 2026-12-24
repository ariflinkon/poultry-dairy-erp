import 'package:farm_core/farm_core.dart';
import 'package:flutter/services.dart';
import 'package:material_ui/material_ui.dart';
import 'package:qr/qr.dart';

import 'here.dart';
import 'look.dart';
import 'parts.dart';
import 'sign_in.dart' show wrong;
import 'work.dart';

/// A PDF is drawn by the server, because only there the letters of Bangla come out right on every phone (F049).
Future<void> sharePaper(BuildContext context, String path, String name, {String mime = 'application/pdf'}) async {
  final here = Here.read(context);
  tell(context, tr('ফাইল বানানো হচ্ছে', 'Making the file'));
  try {
    final lang = Say.inBangla ? 'bn' : 'en';
    final body = await here.api.fetch('papers/$path${path.contains('?') ? '&' : '?'}lang=$lang');
    await here.phone.shareFile(name, mime, Uint8List.fromList(body));
  } on ApiError catch (e) {
    if (context.mounted) tell(context, wrong(e));
  }
}

class QrPicture extends StatelessWidget {
  const QrPicture(this.text, {super.key, required this.label});

  final String text, label;

  @override
  Widget build(BuildContext context) => Container(
    // Dark on white, also at night, or a camera cannot read it.
    color: Colors.white,
    padding: const EdgeInsets.all(18),
    child: Semantics(
      label: label,
      child: AspectRatio(
        aspectRatio: 1,
        child: CustomPaint(painter: _QrPainter(QrImage(QrCode(payload: QrPayload.fromString(text))))),
      ),
    ),
  );
}

class _QrPainter extends CustomPainter {
  const _QrPainter(this.image);

  final QrImage image;

  @override
  void paint(Canvas canvas, Size size) {
    final n = image.moduleCount, one = size.width / n, ink = Paint()..color = Colors.black;
    for (var row = 0; row < n; row++) {
      for (var col = 0; col < n; col++) {
        if (image.isDark(row, col)) canvas.drawRect(Rect.fromLTWH(col * one, row * one, one + .4, one + .4), ink);
      }
    }
  }

  @override
  bool shouldRepaint(_QrPainter old) => old.image != image;
}

/// The QR of one animal, and a sheet with those of all of them to print (F040).
class TagPage extends StatelessWidget {
  const TagPage(this.id, {super.key});

  final String id;

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), look = Look.of(context), a = here.find('animals', id);
    if (a == null) return const Gone();
    return Sheet(
      title: tr('QR ট্যাগ', 'QR tag'),
      under: TaskWords.animalName(a),
      icon: 'ui/qr-code',
      dairy: true,
      children: [
        Padding(
          padding: const EdgeInsets.fromLTRB(48, 24, 48, 8),
          child: QrPicture('${Herd.tagMark}$id', label: tr('এই পশুর QR', 'QR of this animal')),
        ),
        Text(
          '${a['tag'] ?? TaskWords.animalName(a)}',
          textAlign: TextAlign.center,
          style: Words.big.copyWith(color: look.ink),
        ),
        Padding(
          padding: const EdgeInsets.fromLTRB(20, 12, 20, 16),
          child: Text(
            tr(
              'QR-এ পশুর কোনো তথ্য নেই, শুধু একটি নম্বর। অন্য কেউ স্ক্যান করলে কিছু দেখতে পাবে না।',
              'The QR holds only a number. Nobody else learns anything by scanning it.',
            ),
            style: Words.small.copyWith(color: look.soft),
          ),
        ),
        Line(
          icon: 'ui/printer',
          title: tr('এই ট্যাগ ছাপানোর ফাইল', 'File to print this tag'),
          onTap: () => sharePaper(context, 'tags?ids=$id', 'tag.pdf'),
        ),
        if (here.list('animals').length > 1)
          Line(
            icon: 'ui/printer',
            title: tr('সব পশুর ট্যাগ একসঙ্গে', 'Tags of all animals'),
            last: true,
            onTap: () => sharePaper(context, 'tags', 'tags.pdf'),
          ),
        const SizedBox(height: 16),
      ],
    );
  }
}
