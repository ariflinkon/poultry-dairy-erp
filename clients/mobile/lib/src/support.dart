import 'package:farm_core/farm_core.dart';
import 'package:material_ui/material_ui.dart';
import 'package:url_launcher/url_launcher.dart';

import 'cattle_forms.dart';
import 'here.dart';
import 'lessons.dart';
import 'parts.dart';
import 'sign_in.dart';
import 'version.dart';

/// Help (F143): the number comes from the super admin, and the message says which version this is and nothing about the farm.
class SupportPage extends StatefulWidget {
  const SupportPage({super.key});

  @override
  State<SupportPage> createState() => _SupportPageState();
}

class _SupportPageState extends State<SupportPage> {
  bool _busy = false;
  int? _until;
  bool _asked = false;

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), number = here.farm['help'] as String?;
    final until = _asked ? _until : here.farm['support_until'] as int?;
    return Sheet(
      title: tr('সাহায্য', 'Help'),
      icon: 'ui/question',
      children: [
        if (number != null)
          Line(
            icon: 'ui/phone',
            title: tr('WhatsApp-এ সাপোর্টকে লিখুন', 'Write to the support on WhatsApp'),
            under: tr(
              'বার্তায় শুধু অ্যাপের সংস্করণ লেখা থাকবে। খামারের কোনো তথ্য যাবে না।',
              'The message only names the version of the app. Nothing of your farm goes out.',
            ),
            value: Say.digits(number),
            onTap: () => launchUrl(
              Uri.https('wa.me', '/${number.replaceAll('+', '')}', {
                'text': tr('সাহায্য দরকার। অ্যাপ: $appIs', 'I need help. App: $appIs'),
              }),
              mode: LaunchMode.externalApplication,
            ),
          ),
        if (here.me['role'] == 'owner') ...[
          Line(
            icon: 'ui/lock-key',
            title: until == null
                ? tr('সাপোর্টকে ২৪ ঘণ্টা দেখতে দিন', 'Let the support look for 24 hours')
                : tr('সাপোর্ট এখন দেখতে পারে', 'The support may look now'),
            under: until == null
                ? tr('সমস্যা খুঁজতে লাগলে তবেই চালু করুন', 'Turn it on only when a problem has to be found')
                : tr(
                    '${Say.clock(_clock(until))} পর্যন্ত। চাইলে এখনই বন্ধ করুন।',
                    'Until ${Say.clock(_clock(until))}. You can end it now.',
                  ),
            value: until == null ? tr('বন্ধ', 'Off') : tr('চালু', 'On'),
            onTap: _busy ? null : () => _let(until == null),
          ),
          Small(
            tr(
              'সাপোর্ট শুধু দেখতে পারে: শেড, ব্যাচ আর কোন লেখা কেন আটকেছে। টাকা, দর, ক্রেতার নাম ও ফোন নম্বর দেখতে পায় না। কে কখন দেখল তা কাজের ইতিহাসে থাকে।',
              'The support can only look: houses, batches and why an entry was stopped. It sees no money, no price, no name of a buyer and no phone number. That it looked stands in the history.',
            ),
          ),
        ],
        if (Lessons.of(here.farm, 'app') case final answers when answers.isNotEmpty) ...[
          Over(tr('সাধারণ প্রশ্ন', 'Common questions')),
          for (final l in answers) lessonLine(context, l),
        ],
        Line(
          icon: 'ui/device-mobile',
          title: tr('অ্যাপের সংস্করণ', 'Version of the app'),
          value: '$appVersion ($appBuild)',
          last: true,
        ),
      ],
    );
  }

  static String _clock(int at) {
    final d = DateTime.fromMillisecondsSinceEpoch((at + 6 * 3600) * 1000, isUtc: true);
    return '${'${d.hour}'.padLeft(2, '0')}:${'${d.minute}'.padLeft(2, '0')}';
  }

  Future<void> _let(bool on) async {
    final here = Here.read(context);
    setState(() => _busy = true);
    try {
      _until = (await here.api.post('support', {'on': on}))['until'] as int?;
      _asked = true;
    } on ApiError catch (e) {
      if (mounted) tell(context, wrong(e));
    }
    if (mounted) setState(() => _busy = false);
  }
}
