import 'package:farm_core/farm_core.dart';
import 'package:material_ui/material_ui.dart';

import 'here.dart';
import 'look.dart';
import 'parts.dart';

/// Entries that need a decision: two people wrote the same day, or a worker asks to be allowed something.
class WaitingPage extends StatelessWidget {
  const WaitingPage({super.key});

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), look = Look.of(context);
    // What was decided on this phone and not yet sent is no longer asked.
    final decided = {
      for (final e in here.store.entries(EntryStatus.waiting))
        if (e.type == 'review.decide') e.data['operation_id'],
    };
    final all = here.list('waiting').where((w) => !decided.contains(w['id'])).toList();
    final ask = all.where((w) => w['status'] == 'review').toList(),
        refused = all.where((w) => w['status'] == 'refused').toList();
    void decide(Json w, String choice) => here.write('review.decide', {'operation_id': w['id'], 'choice': choice});
    return Sheet(
      title: tr('সিদ্ধান্ত দরকার', 'Waiting for a decision'),
      icon: 'ui/question',
      children: [
        if (all.isEmpty)
          Empty(
            icon: 'ui/check-circle',
            title: tr('সব দেখা হয়ে গেছে', 'All looked at'),
            words: tr(
              'একই দিনের হিসাব দুজন লিখলে, বা কর্মী অনুমতি চাইলে এখানে আসবে।',
              'When two people write the same day, or a worker asks for something, it comes here.',
            ),
          ),
        for (final w in ask)
          Container(
            decoration: BoxDecoration(
              border: Border(bottom: BorderSide(color: look.line)),
            ),
            padding: const EdgeInsets.fromLTRB(20, 16, 20, 16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                _What(w),
                const SizedBox(height: 6),
                Text('${w['message']}', style: Words.body.copyWith(color: look.watch)),
                const SizedBox(height: 12),
                if (w['code'] == 'same_or_separate') ...[
                  Go(tr('একই ঘটনা, একবারই ধরুন', 'The same event, count it once'), () => decide(w, 'same')),
                  const SizedBox(height: 8),
                  Quiet(tr('আলাদা ঘটনা, দুটোই ধরুন', 'Two events, count both'), () => decide(w, 'separate')),
                ] else ...[
                  Go(tr('মেনে নিন', 'Accept'), () => decide(w, 'accept')),
                  const SizedBox(height: 8),
                  Quiet(tr('নেবেন না', 'Do not take it'), () => decide(w, 'reject')),
                ],
              ],
            ),
          ),
        if (refused.isNotEmpty) Over(tr('নেওয়া হয়নি', 'Not taken')),
        for (final w in refused)
          Padding(
            padding: const EdgeInsets.fromLTRB(20, 10, 20, 10),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                _What(w),
                Text('${w['message']}', style: Words.small.copyWith(color: look.alarm)),
              ],
            ),
          ),
        const SizedBox(height: 16),
      ],
    );
  }
}

class _What extends StatelessWidget {
  const _What(this.row);

  final Json row;

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), look = Look.of(context);
    final said = EntryWords.of(here.farm, row['type'] as String, row['data'] as Json);
    return Row(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Pic(said.icon, size: 28),
        const SizedBox(width: 14),
        Expanded(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(said.title, style: Words.strong.copyWith(color: look.ink)),
              if (said.under != null) Text(said.under!, style: Words.body.copyWith(color: look.ink)),
              Text(
                [?row['who'] as String?, Say.when(row['work_date'] as String, here.today)].join(', '),
                style: Words.small.copyWith(color: look.soft),
              ),
            ],
          ),
        ),
      ],
    );
  }
}

/// What this person wrote and the server did not take, with the reason. Nothing disappears silently.
class RefusedPage extends StatelessWidget {
  const RefusedPage({super.key});

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), look = Look.of(context), all = here.store.entries(EntryStatus.refused);
    return Sheet(
      title: tr('নেওয়া হয়নি', 'Not taken'),
      under: tr('কারণ দেখে আবার লিখুন', 'See why, and write again'),
      icon: 'ui/warning-diamond',
      children: [
        if (all.isEmpty)
          Empty(
            icon: 'ui/check-circle',
            title: tr('সব লেখা নেওয়া হয়েছে', 'Everything was taken'),
            words: tr('কোনো লেখা আটকে নেই।', 'No entry is stuck.'),
          ),
        for (final e in all.reversed)
          Container(
            decoration: BoxDecoration(
              border: Border(bottom: BorderSide(color: look.line)),
            ),
            padding: const EdgeInsets.fromLTRB(20, 14, 20, 14),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                _What({'type': e.type, 'data': e.data, 'work_date': e.workDate}),
                const SizedBox(height: 6),
                Text(
                  '${e.answer?['message'] ?? tr('সার্ভার এই লেখা পড়তে পারেনি। আবার লিখুন।', 'The server could not read this entry. Write it again.')}',
                  style: Words.body.copyWith(color: look.alarm),
                ),
                const SizedBox(height: 10),
                Quiet(
                  tr('দেখেছি, তালিকা থেকে সরান', 'Seen, take it off the list'),
                  () => here.dropRefused(e.uuid),
                  icon: 'ui/check',
                ),
              ],
            ),
          ),
      ],
    );
  }
}
