import 'package:farm_core/farm_core.dart';
import 'package:material_ui/material_ui.dart';

import 'cattle_forms.dart';
import 'form.dart';
import 'here.dart';
import 'parts.dart';
import 'sign_in.dart' show wrong;

/// A link for the vet that ends by itself or at once (F081). It is made by the server, so it needs a line.
class VetLinksPage extends StatefulWidget {
  const VetLinksPage({super.key});

  @override
  State<VetLinksPage> createState() => _VetLinksPageState();
}

class _VetLinksPageState extends State<VetLinksPage> {
  final _name = TextEditingController();
  int _days = 7;
  bool _busy = false;

  Future<void> _ask(Future<void> Function(Here here) go) async {
    setState(() => _busy = true);
    try {
      final here = Here.read(context);
      await go(here);
      await here.sync();
    } on ApiError catch (e) {
      if (mounted) tell(context, wrong(e));
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  Future<void> _make() => _ask((here) async {
    final name = _name.text.trim();
    final got = await here.api.post('vet-links', {'id': Store.newId(), 'name': name, 'days': _days});
    _name.clear();
    await here.phone.shareText(
      tr(
        '$name, খামারের পশু, টিকা ও ওষুধের তথ্য দেখতে এই লিঙ্ক খুলুন। ${Say.days(_days)} চলবে।\n${got['url']}',
        '$name, open this link to see the animals, vaccines and medicines of the farm. It works for ${Say.days(_days)}.\n${got['url']}',
      ),
    );
  });

  Future<void> _end(Json link) async {
    final yes = await sure(
      context,
      title: tr('${link['name']}: লিঙ্ক বন্ধ করবেন?', 'End the link of ${link['name']}?'),
      words: tr('এখনই বন্ধ হবে। পরে নতুন লিঙ্ক দেওয়া যাবে।', 'It ends at once. You can give a new one later.'),
      yes: tr('বন্ধ করুন', 'End it'),
      no: tr('থাক', 'Leave it'),
      alarm: true,
    );
    if (yes && mounted) await _ask((here) => here.api.post('shares/end', {'id': link['id']}));
  }

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), links = here.list('links');
    return Sheet(
      title: tr('ডাক্তারকে দেখতে দিন', 'Let a vet look'),
      icon: 'ui/stethoscope',
      foot: Go(
        tr('লিঙ্ক বানিয়ে পাঠান', 'Make the link and send it'),
        _busy || _name.text.trim().isEmpty ? null : _make,
        icon: 'ui/share-network',
      ),
      children: [
        Small(
          tr(
            'ডাক্তার পশু, টিকা ও ওষুধ দেখবেন এবং পরামর্শ লিখতে পারবেন। টাকার কোনো হিসাব দেখবেন না।',
            'The vet sees animals, vaccines and medicines and can write advice. No figure of money is shown.',
          ),
        ),
        TextRow(title: tr('ডাক্তারের নাম', 'Name of the vet'), text: _name, onChanged: (_) => setState(() {})),
        PickRow<int>(
          title: tr('কত দিন', 'For how long'),
          choices: [
            for (final d in const [1, 7, 30, 90]) (value: d, words: Say.days(d), icon: null),
          ],
          chosen: {_days},
          onTap: (d) => setState(() => _days = d),
        ),
        if (links.isNotEmpty) Over(tr('চলছে', 'Open now')),
        for (final l in links)
          Line(
            icon: 'ui/lock-key-open',
            title: '${l['name']}',
            under: tr('চাপ দিলে বন্ধ করা যাবে', 'Tap to end it'),
            value: tr('${Say.date(l['until'] as String)} পর্যন্ত', 'until ${Say.date(l['until'] as String)}'),
            onTap: _busy ? null : () => _end(l),
          ),
        const SizedBox(height: 16),
      ],
    );
  }
}
