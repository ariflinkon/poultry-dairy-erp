import 'package:farm_core/farm_core.dart';
import 'package:material_ui/material_ui.dart';

import 'books.dart';
import 'cattle_forms.dart';
import 'entry_page.dart';
import 'form.dart';
import 'here.dart';
import 'look.dart';
import 'parts.dart';
import 'pay.dart';
import 'sign_in.dart' show wrong;
import 'work.dart' show Gone, finish;

/// The figures of the farmer and of the company beside each other (F121).
class ContractTable extends StatelessWidget {
  const ContractTable(this.contract, {super.key});

  final Json contract;

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), look = Look.of(context), rows = Contracts.compare(here.farm, contract);
    final settled = contract['settled'] != null;
    Widget cell(String text, {bool head = false, Color? color, int flex = 4}) => Expanded(
      flex: flex,
      child: Text(
        text,
        textAlign: TextAlign.right,
        style: (head ? Words.small : Words.body).copyWith(color: color ?? (head ? look.soft : look.ink)),
      ),
    );
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        if (rows.isNotEmpty) ...[
          Over(
            settled
                ? tr('আপনার হিসাব ও কোম্পানির হিসাব', 'Your figures and theirs')
                : tr('আজ পর্যন্ত আপনার হিসাব', 'By your book until today'),
          ),
          if (settled)
            Padding(
              padding: const EdgeInsets.fromLTRB(20, 4, 20, 0),
              child: Row(
                children: [
                  const Spacer(flex: 4),
                  cell(tr('আপনার', 'Yours'), head: true),
                  cell(tr('কোম্পানির', 'Theirs'), head: true),
                ],
              ),
            ),
          for (final r in rows)
            Container(
              margin: const EdgeInsets.symmetric(horizontal: 20),
              padding: const EdgeInsets.symmetric(vertical: 10),
              decoration: BoxDecoration(
                border: Border(bottom: BorderSide(color: look.line)),
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  Row(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Expanded(
                        flex: 4,
                        child: Text(r.name, style: Words.body.copyWith(color: look.ink)),
                      ),
                      cell(r.ours ?? '–'),
                      if (settled) cell(r.theirs ?? '–'),
                    ],
                  ),
                  if (r.difference != null)
                    Text(
                      tr('কোম্পানি ধরেছে ${r.difference}', 'The company says ${r.difference}'),
                      textAlign: TextAlign.right,
                      style: Words.small.copyWith(color: look.watch),
                    ),
                ],
              ),
            ),
        ],
        const SizedBox(height: 8),
      ],
    );
  }
}

/// Asks the server something that needs a line, and says what went wrong.
mixin _Asking<T extends StatefulWidget> on State<T> {
  bool busy = false;

  Future<bool> ask(Future<void> Function(Here here) go) async {
    setState(() => busy = true);
    try {
      final here = Here.read(context);
      await go(here);
      await here.sync();
      return true;
    } on ApiError catch (e) {
      if (mounted) tell(context, wrong(e));
      return false;
    } finally {
      if (mounted) setState(() => busy = false);
    }
  }
}

/// Whom the farmer lets look into the farm (F123).
class GrantsPage extends StatelessWidget {
  const GrantsPage({super.key});

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), all = here.list('grants');
    void add() => open(context, const GrantPage());
    return Sheet(
      title: tr('কে দেখতে পারেন', 'Who may look'),
      under: tr('ডিলার ও কোম্পানি', 'Dealers and companies'),
      icon: 'ui/eye',
      foot: all.isEmpty ? null : Go(tr('আরেকজনকে দেখতে দিন', 'Let somebody else look'), add, icon: 'ui/plus'),
      children: [
        for (final g in all)
          Line(
            icon: g['taken'] == null ? 'ui/clock-counter-clockwise' : 'ui/storefront',
            title: '${g['name']}',
            under: [
              if (g['taken'] == null)
                tr('লিঙ্কটি এখনও খোলেননি', 'has not opened the link yet')
              else
                for (final p in g['sees'] as List) Clients.part('$p').title,
            ].join(', '),
            value: g['until'] == null
                ? null
                : tr('${Say.date('${g['until']}')} পর্যন্ত', 'until ${Say.date('${g['until']}')}'),
            onTap: () => open(context, GrantPage(id: g['id'] as String)),
          ),
        if (all.isEmpty)
          Empty(
            icon: 'ui/eye',
            title: tr('এখন কেউ দেখতে পারেন না', 'Nobody may look now'),
            words: tr(
              'ডিলার বা কোম্পানিকে শুধু সেটুকু দেখান যেটুকু আপনি চান। যেকোনো সময় বন্ধ করা যায়।',
              'Show a dealer or a company only what you want to. You can end it at any time.',
            ),
            go: tr('একজনকে দেখতে দিন', 'Let somebody look'),
            onGo: add,
          ),
        const SizedBox(height: 16),
      ],
    );
  }
}

/// One permission: with whom, which parts, until when, and what they wrote about this farm.
class GrantPage extends StatefulWidget {
  const GrantPage({super.key, this.id});

  final String? id;

  @override
  State<GrantPage> createState() => _GrantPageState();
}

class _GrantPageState extends State<GrantPage> with _Asking {
  late final Json? _old = Here.read(context).find('grants', widget.id);
  late String? _party = _old?['party_id'] as String?;
  late final _sees = {
    ...(_old?['sees'] as List? ?? const ['flocks', 'feed']).cast<String>(),
  };
  late String? _until = _old?['until'] as String?;

  Future<void> _save() async {
    final here = Here.read(context), id = widget.id ?? Store.newId();
    // Somebody whose name was only just written is not at the server yet.
    if (widget.id == null) await here.sync();
    final done = await ask((here) async {
      final got = await here.api.post('grants', {
        'id': id,
        'party_id': _party,
        'sees': [
          for (final p in Clients.parts)
            if (_sees.contains(p)) p,
        ],
        'until': _until,
      });
      if (got['url'] case final String url) {
        await here.phone.shareText(
          tr(
            'আমার খামারের তথ্য দেখতে এই লিঙ্ক খুলুন। ৭ দিনের মধ্যে একবার খোলা যাবে।\n$url',
            'Open this link to look at my farm. It opens once, within 7 days.\n$url',
          ),
        );
      }
    });
    if (done && mounted) finish(context);
  }

  Future<void> _end() async {
    final yes = await sure(
      context,
      title: tr('${_old!['name']}: দেখা বন্ধ করবেন?', 'End the look of ${_old['name']}?'),
      words: tr('এখনই বন্ধ হবে, তিনি আর কিছু দেখবেন না।', 'It ends at once, and they see nothing more.'),
      yes: tr('বন্ধ করুন', 'End it'),
      no: tr('থাক', 'Leave it'),
      alarm: true,
    );
    if (yes && mounted && await ask((here) => here.api.post('grants/end', {'id': widget.id})) && mounted) {
      Navigator.pop(context);
    }
  }

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), notes = (_old?['notes'] as List? ?? const []).cast<Json>();
    return Sheet(
      title: _old == null ? tr('দেখতে দিন', 'Let somebody look') : '${_old['name']}',
      icon: 'ui/eye',
      foot: Go(
        _old == null ? tr('লিঙ্ক বানিয়ে পাঠান', 'Make the link and send it') : tr('সেভ করুন', 'Save'),
        busy || _party == null || _sees.isEmpty ? null : _save,
        icon: _old == null ? 'ui/share-network' : null,
      ),
      children: [
        if (notes.isNotEmpty) ...[
          Over(tr('তারা যা লিখেছেন', 'What they wrote')),
          for (final n in notes)
            () {
              final l = Clients.note(n, here.today);
              return Line(icon: l.icon, title: l.title, under: l.under, value: l.value);
            }(),
        ],
        if (_old == null)
          PartyRow(kind: 'dealer', chosen: _party, must: true, onChanged: (p) => setState(() => _party = p)),
        Over(tr('কী কী দেখবেন', 'What they see')),
        for (final p in Clients.parts)
          Line(
            icon: _sees.contains(p) ? 'ui/check-circle' : 'ui/plus',
            title: Clients.part(p).title,
            under: Clients.part(p).about,
            value: _sees.contains(p) ? tr('দেখবেন', 'Shown') : tr('দেখবেন না', 'Hidden'),
            valueColor: _sees.contains(p) ? null : Look.of(context).soft,
            onTap: () => setState(() => _sees.contains(p) ? _sees.remove(p) : _sees.add(p)),
          ),
        Small(
          tr(
            'আপনার লাভ, অন্য ডিলারের হিসাব, অন্য ক্রেতার দাম কখনো দেখানো হয় না।',
            'Your profit, other dealers and the prices of other buyers are never shown.',
          ),
        ),
        DayRow(
          title: tr('কত দিন পর্যন্ত', 'Until which day'),
          day: _until,
          today: here.today,
          first: here.today,
          ahead: true,
          under: _until == null ? tr('না দিলে আপনি বন্ধ করা পর্যন্ত', 'Without a day, until you end it') : null,
          onChanged: (d) => setState(() => _until = d),
        ),
        if (_old != null)
          Line(
            icon: 'ui/x',
            title: tr('দেখা বন্ধ করুন', 'End it'),
            under: tr('এখনই বন্ধ হবে', 'At once'),
            onTap: busy ? null : _end,
          ),
        const SizedBox(height: 16),
      ],
    );
  }
}

/// The farms that let this dealer or company look, the one that needs a call first at the top (F122).
class ClientsTab extends StatelessWidget {
  const ClientsTab({super.key});

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), all = Clients.sorted(here.farm), may = here.can('people');
    void take() => open(context, const TakePage());
    return Sheet(
      title: tr('খামারিরা', 'Farmers'),
      under: all.isEmpty
          ? null
          : tr('${Say.number(all.length)}টি খামার দেখতে পারেন', 'You may look at ${all.length} farms'),
      icon: 'farm/shed',
      foot: may && all.isNotEmpty ? Go(tr('নতুন খামার যোগ করুন', 'Add a farm'), take, icon: 'ui/plus') : null,
      children: [
        for (final c in all) ClientLine(c),
        if (all.isEmpty)
          Empty(
            icon: 'farm/shed',
            title: tr('এখনও কোনো খামার যোগ হয়নি', 'No farm yet'),
            words: tr(
              'খামারি নিজের অ্যাপে "ডিলার বা কোম্পানিকে দেখতে দিন" থেকে লিঙ্ক পাঠাবেন। সেই লিঙ্ক এখানে দিন।',
              'The farmer sends a link from “Let a dealer or a company look” in their app. Put that link here.',
            ),
            go: may ? tr('লিঙ্ক দিন', 'Put in a link') : null,
            onGo: may ? take : null,
          ),
        if (all.isNotEmpty) ...[Over(tr('লেখা', 'Written')), ...shelfLines(context, 'clients')],
        const SizedBox(height: 16),
      ],
    );
  }
}

class ClientLine extends StatelessWidget {
  const ClientLine(this.client, {super.key});

  final Json client;

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), all = Clients.batches(client);
    final birds = all.fold(0, (a, b) => a + (b['left'] as int)), days = (client['feed'] as Map?)?['days'] as int?;
    return Line(
      icon: all.isEmpty ? 'farm/shed' : Kinds.icon(all.first['kind'] as String),
      title: '${client['name']}',
      under: [
        client['upazila'] as String?,
        if (birds > 0) tr('${Say.number(birds)}টি পাখি', '${Say.number(birds)} birds'),
        Clients.feed(client),
        for (final b in all)
          if (b['sell_on'] is String)
            tr(
              'তোলা ${Say.when(b['sell_on'] as String, here.today)}',
              'lifting ${Say.when(b['sell_on'] as String, here.today)}',
            ),
      ].nonNulls.join(', '),
      value: (client['owes_us_p'] as int? ?? 0) > 0 ? Say.taka(client['owes_us_p'] as int, short: true) : null,
      valueColor: days != null && days <= 3 ? Look.of(context).watch : null,
      onTap: () => open(context, ClientPage(client['id'] as String)),
    );
  }
}

/// One farm, with what its farmer lets see and what this desk wrote about it.
class ClientPage extends StatefulWidget {
  const ClientPage(this.id, {super.key});

  final String id;

  @override
  State<ClientPage> createState() => _ClientPageState();
}

class _ClientPageState extends State<ClientPage> with _Asking {
  Future<void> _leave(Json c) async {
    final yes = await sure(
      context,
      title: tr('${c['name']} আর দেখবেন না?', 'Stop looking at ${c['name']}?'),
      words: tr('আবার দেখতে হলে খামারিকে নতুন লিঙ্ক দিতে হবে।', 'To look again you need a new link from the farmer.'),
      yes: tr('হ্যাঁ, বাদ দিন', 'Yes, stop'),
      no: tr('থাক', 'Leave it'),
      alarm: true,
    );
    if (yes && mounted && await ask((here) => here.api.post('grants/end', {'id': widget.id})) && mounted) {
      Navigator.pop(context);
    }
  }

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), c = Clients.find(here.farm, widget.id);
    if (c == null) return const Gone();
    final all = Clients.batches(c), debt = Clients.debt(c), feed = Clients.feed(c);
    final books = [
      for (final k in const ['visit', 'lift'])
        for (final r in Shelf.of(here.farm, k))
          if (r['grant_id'] == widget.id) r,
    ]..sort((a, b) => (b['on'] as String).compareTo(a['on'] as String));
    final given = {'grant_id': widget.id, if (all.length == 1) 'flock': all.single['name']};
    return Sheet(
      title: '${c['name']}',
      under: [c['upazila'], c['district']].nonNulls.join(', '),
      icon: 'farm/shed',
      foot: Forms.may(here.farm, 'visit.save')
          ? Go(
              tr('পরিদর্শন লিখুন', 'Write a visit'),
              () => open(context, EntryPage('visit.save', given: given)),
              icon: 'ui/note-pencil',
            )
          : null,
      children: [
        for (final b in all)
          Line(
            icon: Kinds.icon(b['kind'] as String),
            title: '${b['name']}',
            under: Clients.batch(b, here.today).join(', '),
          ),
        if (feed != null) Line(icon: 'farm/feed-sack', title: feed),
        if (debt != null) Line(icon: 'ui/coins', title: tr('দেনা-পাওনা', 'Debts'), value: debt),
        if (all.isEmpty && feed == null && debt == null)
          Small(tr('এখন দেখার মতো কিছু নেই।', 'There is nothing to see now.')),
        if (Forms.may(here.farm, 'lift.save'))
          Line(
            icon: 'ui/truck',
            title: tr('মুরগি তোলার পরিকল্পনা লিখুন', 'Plan to lift birds'),
            onTap: () => open(context, EntryPage('lift.save', given: given)),
          ),
        if (books.isNotEmpty) Over(tr('এই খামার নিয়ে লেখা', 'Written about this farm')),
        for (final r in books) RecordLine(r),
        if (here.can('people'))
          Line(
            icon: 'ui/x',
            title: tr('এই খামার বাদ দিন', 'Stop looking at this farm'),
            onTap: busy ? null : () => _leave(c),
          ),
        const SizedBox(height: 16),
      ],
    );
  }
}

/// The link of a farmer, pasted. It works once.
class TakePage extends StatefulWidget {
  const TakePage({super.key});

  @override
  State<TakePage> createState() => _TakePageState();
}

class _TakePageState extends State<TakePage> with _Asking {
  final _code = TextEditingController();

  @override
  Widget build(BuildContext context) => Sheet(
    title: tr('নতুন খামার যোগ করুন', 'Add a farm'),
    icon: 'farm/shed',
    foot: Go(
      busy ? tr('একটু অপেক্ষা করুন', 'One moment') : tr('যোগ করুন', 'Add it'),
      busy || _code.text.trim().length < 40
          ? null
          : () async {
              if (await ask((here) => here.api.post('grants/take', {'code': _code.text.trim()})) && context.mounted) {
                finish(context);
              }
            },
    ),
    children: [
      Small(
        tr(
          'খামারি যে লিঙ্ক পাঠিয়েছেন তা পুরোটা এখানে বসান। লিঙ্ক একবারই কাজ করে।',
          'Paste the whole link that the farmer sent. It works once.',
        ),
      ),
      TextRow(title: tr('খামারির লিঙ্ক', 'Link of the farmer'), text: _code, onChanged: (_) => setState(() {})),
      const SizedBox(height: 16),
    ],
  );
}

/// On the first page of a desk: the farms that need a call soon.
List<Widget> deskToday(BuildContext context) {
  final here = Here.of(context), all = Clients.sorted(here.farm);
  if (all.isEmpty) {
    return [
      Empty(
        icon: 'farm/shed',
        title: tr('খামার যোগ করে শুরু করুন', 'Begin with a farm'),
        words: tr(
          'খামারির পাঠানো লিঙ্ক দিলে তার ব্যাচ, খাদ্য ও তোলার দিন এখানে দেখা যাবে।',
          'With the link of a farmer you see their batches, feed and the day of lifting here.',
        ),
        go: here.can('people') ? tr('লিঙ্ক দিন', 'Put in a link') : null,
        onGo: here.can('people') ? () => open(context, const TakePage()) : null,
      ),
    ];
  }
  final soon = Clients.soon(here.farm);
  return [
    if (soon.isNotEmpty) Over(tr('আগে যাদের খোঁজ নেবেন', 'Call these first')),
    for (final c in soon) ClientLine(c),
  ];
}
