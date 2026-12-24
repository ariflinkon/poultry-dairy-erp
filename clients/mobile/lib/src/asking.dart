import 'package:farm_core/farm_core.dart';
import 'package:material_ui/material_ui.dart';

import 'books.dart';
import 'cattle_forms.dart' show Small;
import 'form.dart';
import 'here.dart';
import 'history.dart' show fetched;
import 'look.dart';
import 'parts.dart';

/// The farm beside the average of others that agreed to it, without a name (F129).
class OthersPage extends StatelessWidget {
  const OthersPage({super.key});

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), joined = here.setting('share_figures') == true;
    return Sheet(
      title: tr('অন্যদের তুলনায়', 'Beside other farms'),
      under: tr('একই ধরনের খামারের গড়, কারও নাম ছাড়া', 'The average of farms of the same kind, without a name'),
      icon: 'ui/users-three',
      dairy: here.cattle && !here.birds,
      children: [
        if (joined)
          fetched('books/others', (context, got) {
            final rows = Others.rows((got['rows'] as List).cast<Json>()), look = Look.of(context);
            if (got['joined'] != true || rows.isEmpty) {
              return Empty(
                icon: 'ui/scales',
                title: tr('এখনও যথেষ্ট খামার নেই', 'Not enough farms yet'),
                words: tr(
                  'একই ধরনের অন্তত ২০টি খামার যোগ দিলে গড় দেখানো হয়। হিসাব সপ্তাহে একবার হয়।',
                  'The average shows once 20 farms of the same kind have joined. It is worked out once a week.',
                ),
              );
            }
            return Column(
              children: [
                for (final r in rows)
                  Line(
                    icon: r['icon'] as String,
                    title: '${r['title']}, ${r['kind']}',
                    under: tr('অন্যদের গড় ${r['others']}', 'others: ${r['others']}'),
                    value: r['own'] as String,
                    valueColor: r['better'] == false ? look.watch : null,
                  ),
              ],
            );
          })
        else
          Empty(
            icon: 'ui/users-three',
            title: tr('যোগ দিলে দেখা যাবে', 'Join to see it'),
            words: tr(
              'যে খামার নিজের গড় দেয়, শুধু সেই খামার অন্যদের গড় দেখে।',
              'Only a farm that gives its own average sees that of the others.',
            ),
          ),
        if (here.can('farm.manage'))
          PickRow<bool>(
            title: tr('যোগ দেবেন?', 'Take part?'),
            choices: [
              (value: true, words: tr('হ্যাঁ, যোগ দিন', 'Yes, take part'), icon: null),
              (value: false, words: tr('না', 'No'), icon: null),
            ],
            chosen: {joined},
            onTap: (v) => here.write('farm.save', {
              'settings': {'share_figures': v},
            }),
          ),
        Small(
          tr(
            'আপনার খামারের গড় অন্যদের সঙ্গে মিশে একটি গড় হবে। খামারের নাম, ফোন, ঠিকানা বা আলাদা সংখ্যা কেউ দেখবে না। যেকোনো সময় বন্ধ করা যায়।',
            'The averages of your farm go into one average with the others. Nobody sees a name, a phone, a place or a single number. You can stop at any time.',
          ),
        ),
        const SizedBox(height: 16),
      ],
    );
  }
}

/// Questions about the own numbers (F133), answered by rules on this phone.
class AskPage extends StatefulWidget {
  const AskPage({super.key});

  @override
  State<AskPage> createState() => _AskPageState();
}

class _AskPageState extends State<AskPage> {
  final _text = TextEditingController();
  String? _asked;

  @override
  void dispose() {
    _text.dispose();
    super.dispose();
  }

  void _put(String q) {
    FocusScope.of(context).unfocus();
    _text.text = q;
    setState(() => _asked = q.trim().isEmpty ? null : q.trim());
  }

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), look = Look.of(context);
    final a = _asked == null ? null : Answers.of(here.farm, _asked!);
    return Sheet(
      title: tr('নিজের তথ্যকে প্রশ্ন', 'Ask your own numbers'),
      under: tr('উত্তর শুধু এই খামারের লেখা থেকে', 'Only from what is written on this farm'),
      icon: 'ui/question',
      dairy: here.cattle && !here.birds,
      children: [
        Padding(
          padding: const EdgeInsets.fromLTRB(20, 16, 20, 8),
          child: TextField(
            controller: _text,
            maxLength: 200,
            textInputAction: TextInputAction.search,
            onSubmitted: _put,
            decoration: InputDecoration(
              labelText: tr('প্রশ্ন লিখুন', 'Write a question'),
              counterText: '',
              suffixIcon: IconButton(
                onPressed: () => _put(_text.text),
                icon: Pic('ui/magnifying-glass', size: 26, color: look.ink, label: tr('উত্তর দেখুন', 'Answer')),
              ),
            ),
          ),
        ),
        if (a != null) ...[
          Over(a['title'] as String),
          Padding(
            padding: const EdgeInsets.fromLTRB(20, 0, 20, 8),
            child: Text(a['words'] as String, style: Words.body.copyWith(color: look.ink)),
          ),
          for (final l in (a['lines'] as List).cast<Json>())
            Line(
              icon: l['icon'] as String,
              title: l['title'] as String,
              under: l['under'] as String?,
              value: l['value'] as String,
            ),
          if (a['vet'] == true && Shelf.shelves(here.farm).any((s) => s.shelf == 'health'))
            Line(
              icon: 'ui/stethoscope',
              title: tr('লক্ষণ লিখে ডাক্তারকে পাঠান', 'Write the signs and send them to the vet'),
              onTap: () => open(context, const BookPage('sick')),
            ),
        ],
        Over(tr('যেমন', 'For example')),
        for (final q in Answers.examples(here.farm)) Line(icon: 'ui/question', title: q, onTap: () => _put(q)),
        const SizedBox(height: 16),
      ],
    );
  }
}
