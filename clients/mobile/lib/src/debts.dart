import 'dart:async';

import 'package:farm_core/farm_core.dart';
import 'package:material_ui/material_ui.dart';
import 'package:url_launcher/url_launcher.dart';

import 'cattle_forms.dart';
import 'entry_page.dart';
import 'here.dart';
import 'history.dart';
import 'look.dart';
import 'notes.dart';
import 'papers.dart';
import 'parts.dart';
import 'sign_in.dart';
import 'work.dart';

/// Who owes us and whom we owe, the largest first (F095, F106).
class PartiesPage extends StatelessWidget {
  const PartiesPage({super.key});

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), all = here.list('parties'), look = Look.of(context);
    int n(Json p, String k) => p[k] as int? ?? 0;
    List<Json> open_(String k) => all.where((p) => n(p, k) != 0).toList()..sort((a, b) => n(b, k).compareTo(n(a, k)));
    final ours = open_('owes_us_p'), theirs = open_('we_owe_p');
    final rest = all.where((p) => n(p, 'owes_us_p') == 0 && n(p, 'we_owe_p') == 0);
    int sum(List<Json> l, String k) => l.fold(0, (a, p) => a + n(p, k));
    Widget line(Json p, [String? k]) {
      final age = p['age'] as Map?, limit = p['credit_limit_p'] as int?;
      return Line(
        icon: 'ui/user-circle',
        title: p['name'] as String,
        under: [
          Forms.word('party', '${p['kind']}'),
          if (k == 'owes_us_p' && (age?['over90'] as int? ?? 0) > 0)
            tr(
              '৯০ দিনের বেশি পুরোনো ${Say.taka(age!['over90'] as int, short: true)}',
              '${Say.taka(age['over90'] as int, short: true)} older than 90 days',
            ),
          if (k == 'owes_us_p' && limit != null && n(p, 'owes_us_p') > limit) tr('সীমার বেশি', 'over the limit'),
        ].join(', '),
        value: k == null ? null : Say.taka(n(p, k), short: true),
        valueColor: k == 'owes_us_p' && limit != null && n(p, 'owes_us_p') > limit ? look.watch : null,
        onTap: () => open(context, PartyPage(p['id'] as String)),
      );
    }

    return Sheet(
      title: tr('দেনা-পাওনা', 'Debts'),
      icon: 'ui/handshake',
      foot: here.can('expense') && all.isNotEmpty
          ? Go(
              tr('টাকা দেওয়া বা পাওয়া লিখুন', 'Write money given or got'),
              () => open(context, const EntryPage('debt.pay')),
              icon: 'ui/coins',
            )
          : null,
      children: [
        if (ours.isNotEmpty)
          Over(
            tr(
              'আমরা পাব ${Say.taka(sum(ours, 'owes_us_p'), short: true)}',
              'We get ${Say.taka(sum(ours, 'owes_us_p'), short: true)}',
            ),
          ),
        for (final p in ours) line(p, 'owes_us_p'),
        if (theirs.isNotEmpty)
          Over(
            tr(
              'আমরা দেব ${Say.taka(sum(theirs, 'we_owe_p'), short: true)}',
              'We owe ${Say.taka(sum(theirs, 'we_owe_p'), short: true)}',
            ),
          ),
        for (final p in theirs) line(p, 'we_owe_p'),
        if (rest.isNotEmpty) Over(tr('বাকি নেই', 'Nothing open')),
        for (final p in rest) line(p),
        if (all.isEmpty)
          Empty(
            icon: 'ui/handshake',
            title: tr('কারও নাম লেখা নেই', 'No names yet'),
            words: tr('বাকিতে কিনলে বা বেচলে নামটি এখানে আসবে।', 'When you buy or sell on credit the name comes here.'),
          ),
        if (here.can('buy'))
          Line(
            icon: 'ui/plus',
            title: tr('নতুন নাম', 'New name'),
            onTap: () => open(context, const EntryPage('party.save')),
          ),
        const SizedBox(height: 16),
      ],
    );
  }
}

/// A reminder that the server sends by itself. It asks first, because it goes to somebody outside.
Future<void> _remind(BuildContext context, String channel, String party, String name) async {
  final here = Here.read(context);
  if (!await sure(
    context,
    title: tr('$name-কে মনে করাবেন?', 'Remind $name?'),
    words: tr(
      'খামারের নামে একটি ছোট বার্তা যাবে: কত টাকা বাকি, সুবিধামতো দিতে অনুরোধ।',
      'One short message goes out in the name of your farm: how much is open, and please pay when it suits.',
    ),
    yes: tr('পাঠান', 'Send'),
    no: tr('থাক', 'No'),
  )) {
    return;
  }
  var words = '';
  try {
    final got = await here.api.post('messages', {'id': Store.newId(), 'channel': channel, 'party_id': party});
    words = got['state'] == 'test'
        ? tr('পরীক্ষা: বার্তা সত্যি যায়নি', 'A test: nothing went out')
        : tr('পাঠানো হয়েছে', 'Sent');
    unawaited(here.sync());
  } on ApiError catch (e) {
    words = wrong(e);
  }
  if (context.mounted) tell(context, words);
}

/// The book of one dealer or buyer, line by line.
class PartyPage extends StatelessWidget {
  const PartyPage(this.id, {super.key});

  final String id;

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), p = here.find('parties', id);
    if (p == null) return const Gone();
    final owes = p['owes_us_p'] as int? ?? 0,
        owe = p['we_owe_p'] as int? ?? 0,
        phone = p['phone'] as String?,
        age = p['age'] as Map?;
    return Sheet(
      title: p['name'] as String,
      under: Forms.word('party', '${p['kind']}'),
      icon: 'ui/user-circle',
      foot: here.can('expense') && (owes > 0 || owe > 0)
          ? Go(
              owe > owes ? tr('টাকা দিলাম', 'We paid') : tr('টাকা পেলাম', 'We got money'),
              () =>
                  open(context, EntryPage('debt.pay', given: {'party_id': id, 'way': owe > owes ? 'give' : 'receive'})),
              icon: 'ui/coins',
            )
          : null,
      children: [
        if (owes != 0) Line(icon: 'ui/arrow-down', title: tr('আমরা পাব', 'We get'), value: Say.taka(owes, short: true)),
        if (owe != 0) Line(icon: 'ui/arrow-up', title: tr('আমরা দেব', 'We owe'), value: Say.taka(owe, short: true)),
        if (age != null)
          for (final (k, words) in [
            ('to30', tr('৩০ দিনের মধ্যে', 'Up to 30 days')), ('to60', tr('৩১ থেকে ৬০ দিন', '31 to 60 days')), //
            ('to90', tr('৬১ থেকে ৯০ দিন', '61 to 90 days')), ('over90', tr('৯০ দিনের বেশি', 'Over 90 days')),
          ])
            if ((age[k] as int? ?? 0) > 0)
              Line(icon: 'ui/clock-counter-clockwise', title: words, value: Say.taka(age[k] as int, short: true)),
        if (Forms.may(here.farm, 'debt.open'))
          Line(
            icon: 'ui/clock-counter-clockwise',
            title: tr('আগের বাকি লিখুন', 'Write a debt from before'),
            under: tr('অ্যাপ শুরুর আগে যা বাকি ছিল', 'What was open before the app'),
            onTap: () => open(context, EntryPage('debt.open', given: {'party_id': id})),
          ),
        if (phone != null)
          Line(
            icon: 'ui/phone',
            title: tr('ফোন করুন', 'Call'),
            value: Say.digits(phone),
            onTap: () => launchUrl(Uri(scheme: 'tel', path: phone)),
          ),
        if (owes > 0)
          Line(
            icon: 'ui/share-network',
            title: tr('ভদ্রভাবে মনে করিয়ে দিন', 'Send a polite reminder'),
            under: tr('আপনার ফোন থেকে আপনি নিজে পাঠাবেন', 'You send it from your own phone'),
            onTap: () => here.phone.shareText(Shelf.reminder(here.farm, p)),
          ),
        if (owes > 0 && phone != null)
          for (final c in const ['sms', 'whatsapp'])
            if ((here.farm['channels'] as Map?)?[c] case final Map of)
              Line(
                icon: 'ui/bell',
                title: c == 'sms'
                    ? tr('SMS করে মনে করান', 'Remind by SMS')
                    : tr('WhatsApp-এ নিজে যাবে', 'Remind by WhatsApp by itself'),
                under: [
                  if (of['mode'] == 'test')
                    tr('এখন পরীক্ষা চলছে, বার্তা সত্যি যাবে না', 'A test for now, nothing really goes out'),
                  if (of['left'] case final int left) tr('এই মাসে আরও ${Say.number(left)}টি', '$left more this month'),
                ].join(', '),
                onTap: () => _remind(context, c, id, p['name'] as String),
              ),
        if (owes > 0 && owe > 0 && here.can('expense'))
          Line(
            icon: 'ui/arrows-clockwise',
            title: tr('পাওনা দিয়ে দেনা কাটুন', 'Set one against the other'),
            onTap: () =>
                open(context, EntryPage('debt.offset', given: {'party_id': id, 'amount_p': owes < owe ? owes : owe})),
          ),
        if (p['kind'] == 'buyer')
          Line(
            icon: 'ui/file-pdf',
            title: tr('এই মাসের বিল', 'Bill of this month'),
            onTap: () => sharePaper(context, 'bill/$id?month=${here.today.substring(0, 7)}', 'bill.pdf'),
          ),
        if (here.can('buy'))
          Line(
            icon: 'ui/pencil-simple-line',
            title: tr('নাম, ফোন ও সীমা', 'Name, phone and limit'),
            onTap: () => open(
              context,
              EntryPage(
                'party.save',
                given: {
                  for (final k in const ['id', 'kind', 'name', 'phone', 'credit_limit_p'])
                    if (p[k] != null) k: p[k],
                },
              ),
            ),
          ),
        Notes(field: 'about_id', id: id),
        Over(tr('লেনদেনের খাতা', 'Line by line')),
        fetched('books/party?party=$id', (context, got) {
          final lines = (got['lines'] as List).cast<Json>().reversed.toList();
          if (lines.isEmpty) return Small(tr('এখনও কোনো লেনদেন নেই।', 'Nothing yet.'));
          return Column(
            children: [
              for (final l in lines)
                Line(
                  icon: EntryWords.of(here.farm, l['type'] as String, const {}).icon,
                  title: EntryWords.of(here.farm, l['type'] as String, const {}).title,
                  under: [Say.when(l['on'] as String, here.today), l['item'] as String?, side(l)].nonNulls.join(', '),
                  value: Say.taka((l['p'] as int).abs(), short: true),
                ),
            ],
          );
        }),
        const SizedBox(height: 16),
      ],
    );
  }
}

String side(Json l) => switch ((l['account'], (l['p'] as int) > 0)) {
  ('receivable', true) => tr('আমাদের পাওনা বাড়ল', 'they owe us more'),
  ('receivable', false) => tr('আমাদের পাওনা কমল', 'they owe us less'),
  (_, true) => tr('আমাদের দেনা কমল', 'we owe less'),
  _ => tr('আমাদের দেনা বাড়ল', 'we owe more'),
};

/// The dealer's lines beside our own (F095). The same amount within a few days is the same line.
class CompareBooks extends StatelessWidget {
  const CompareBooks(this.statement, {super.key});

  final Json statement;

  @override
  Widget build(BuildContext context) {
    final look = Look.of(context);
    return fetched('books/party?party=${statement['party_id']}', (context, got) {
      final r = DealerBook.compare(statement, (got['lines'] as List).cast<Json>());
      Widget one(({String on, int p}) l, String words) => Line(
        icon: 'ui/warning',
        title: words,
        under: '${Say.date(l.on)}, ${l.p > 0 ? tr('মাল নেওয়া', 'goods taken') : tr('শোধ', 'paid')}',
        value: Say.taka(l.p.abs(), short: true),
        valueColor: look.watch,
      );
      return Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Line(icon: 'ui/check-circle', title: tr('মিলেছে', 'The same in both'), value: Say.number(r.same)),
          for (final l in r.onlyTheirs) one(l, tr('শুধু ডিলারের খাতায়', 'Only in the dealer’s book')),
          for (final l in r.onlyOurs) one(l, tr('শুধু আমাদের খাতায়', 'Only in our book')),
          Line(
            icon: 'ui/scales',
            title: tr('মোট পার্থক্য', 'Difference in all'),
            under: r.differenceP == 0
                ? tr('দুই খাতা সমান', 'Both books are even')
                : (r.differenceP > 0
                      ? tr('ডিলার বেশি পাবেন বলছেন', 'the dealer asks for more')
                      : tr('ডিলার কম পাবেন বলছেন', 'the dealer asks for less')),
            value: Say.taka(r.differenceP.abs(), short: true),
          ),
        ],
      );
    });
  }
}
