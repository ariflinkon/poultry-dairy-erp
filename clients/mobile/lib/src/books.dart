import 'package:farm_core/farm_core.dart';
import 'package:material_ui/material_ui.dart';

import 'cattle_forms.dart';
import 'dealers.dart';
import 'debts.dart';
import 'entry_page.dart';
import 'form.dart';
import 'here.dart';
import 'look.dart';
import 'notes.dart';
import 'parts.dart';
import 'reports.dart';
import 'sensors.dart';
import 'stock.dart';
import 'work.dart';

/// One shelf with its books: health, safety, the store, or debts and assets.
class ShelfPage extends StatelessWidget {
  const ShelfPage(this.shelf, {super.key});

  final String shelf;

  @override
  Widget build(BuildContext context) => Sheet(
    title: Shelf.shelf(shelf),
    icon: shelfIcon(shelf),
    children: [...shelfLines(context, shelf), const SizedBox(height: 16)],
  );
}

String shelfIcon(String shelf) => switch (shelf) {
  'health' => 'ui/first-aid-kit',
  'safety' => 'ui/lock-key',
  'store' => 'farm/feed-sack',
  'clients' => 'ui/storefront',
  'staff' => 'ui/users-three',
  'office' => 'ui/file-text',
  _ => 'ui/handshake',
};

List<Widget> shelfLines(BuildContext context, String shelf, {Set<String>? only}) {
  final here = Here.of(context);
  final books = Shelf.shelves(here.farm).where((s) => s.shelf == shelf).firstOrNull?.books ?? const <String>[];
  return [
    for (final b in books)
      if (only?.contains(b) ?? true)
        () {
          final book = Shelf.book(b), open_ = _open(here, b);
          return Line(
            icon: book.icon,
            title: book.title,
            under: book.about,
            value: open_ == 0 ? null : Say.number(open_),
            onTap: () => open(context, bookPage(b)),
          );
        }(),
    if (shelf == 'health') ...[
      if (here.can('see.health'))
        Line(
          icon: 'ui/chart-line-up',
          title: tr('অ্যান্টিবায়োটিক কমছে না বাড়ছে', 'Antibiotics, more or less'),
          onTap: () => open(context, const AntibioticsPage()),
        ),
      const VetLine(),
    ],
    if (shelf == 'money' && here.can('people') && !here.desk)
      Line(
        icon: 'ui/eye',
        title: tr('ডিলার বা কোম্পানিকে দেখতে দিন', 'Let a dealer or a company look'),
        under: tr('কী দেখবেন, কত দিন দেখবেন, আপনি ঠিক করবেন', 'You choose what they see and for how long'),
        value: here.list('grants').isEmpty ? null : Say.number(here.list('grants').length),
        onTap: () => open(context, const GrantsPage()),
      ),
    if (shelf == 'store') ...[
      if (here.can('see.money'))
        Line(
          icon: 'ui/scales',
          title: tr('কম খরচে মিশ্রণ', 'The cheapest mix'),
          under: tr('আপনার উপকরণ ও আজকের দামে', 'With your ingredients at today’s prices'),
          onTap: () => open(context, const CheapestPage()),
        ),
    ],
  ];
}

/// What waits in a book: lines that are open, vaccines that are due, medicines that still hold a sale.
int _open(Here here, String b) => switch (b) {
  'vaccines' =>
    here
        .list('vaccinations')
        .where((v) => v['state'] == 'due' && (v['due_on'] as String).compareTo(here.today) <= 0)
        .length,
  'isolate' || 'sick' || 'order' => Shelf.of(here.farm, b).where((r) => r['open'] == true).length,
  _ => 0,
};

Widget bookPage(String b) => switch (b) {
  'vaccines' => const VaccinesPage(),
  'medicines' => const MedicinesPage(),
  'care' => const EntryPage('herd.care'),
  'stock' => const StockPage(),
  'parties' => const PartiesPage(),
  _ => BookPage(b),
};

/// The lines of one book, what is open first.
class BookPage extends StatelessWidget {
  const BookPage(this.kind, {super.key});

  final String kind;

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), book = Shelf.book(kind), all = Shelf.of(here.farm, kind);
    final open_ = all.where((r) => r['open'] == true).toList(), over = all.where((r) => r['open'] != true).toList();
    final may = Forms.may(here.farm, book.type);
    void add() => open(context, EntryPage(book.type));
    return Sheet(
      title: book.title,
      under: book.about,
      icon: book.icon,
      foot: may && all.isNotEmpty ? Go(tr('নতুন লিখুন', 'Write a new one'), add, icon: 'ui/plus') : null,
      children: [
        if (kind == 'customer' && open_.isNotEmpty)
          Line(
            icon: 'farm/milk-can',
            title: tr('আজকের দুধ সব বাড়িতে', 'Today’s milk to all houses'),
            under: tr('যে বাড়িতে আলাদা, শুধু সেটি বদলান', 'Change only the house that is different'),
            onTap: () => open(context, const MilkRoundPage()),
          ),
        if (kind == 'air') const SensorLines(),
        if (kind == 'ill' && here.can('farm.manage'))
          Line(
            icon: 'ui/phone',
            title: Forms.of(here.farm, 'farm.save').title,
            under: [here.setting('ill_name'), here.setting('ill_phone')].nonNulls.join(', '),
            value: here.setting('ill_name') == null ? tr('লিখুন', 'Write') : tr('বদলান', 'Change'),
            onTap: () => open(
              context,
              EntryPage(
                'farm.save',
                given: {
                  for (final k in const ['ill_name', 'ill_phone']) 'settings.$k': ?here.setting(k),
                },
              ),
            ),
          ),
        for (final r in [...open_, ...over]) RecordLine(r),
        if (all.isEmpty)
          Empty(
            icon: book.icon,
            title: tr('এখনও কিছু লেখা হয়নি', 'Nothing written yet'),
            words: Forms.of(here.farm, book.type).words ?? book.about,
            go: may ? tr('প্রথমটি লিখুন', 'Write the first') : null,
            onGo: may ? add : null,
          ),
        const SizedBox(height: 16),
      ],
    );
  }
}

class RecordLine extends StatelessWidget {
  const RecordLine(this.record, {super.key});

  final Json record;

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), l = Shelf.line(here.farm, record);
    return Line(
      icon: l.icon,
      title: l.title,
      under: l.under == '' ? null : l.under,
      value: l.value,
      valueColor: record['open'] == true ? null : Look.of(context).soft,
      onTap: () => open(context, RecordPage(record['kind'] as String, record['id'] as String)),
    );
  }
}

/// One line of a book: all of it, what to do next, its photos, and putting it right.
class RecordPage extends StatelessWidget {
  const RecordPage(this.kind, this.id, {super.key});

  final String kind, id;

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), r = Shelf.of(here.farm, kind).where((x) => x['id'] == id).firstOrNull;
    if (r == null) return const Gone();
    final l = Shelf.line(here.farm, r), again = Shelf.again(here.farm, r), look = Look.of(context);
    return Sheet(
      title: Shelf.book(kind).title,
      under: Say.when(r['on'] as String, here.today),
      icon: l.icon,
      children: [
        Line(icon: 'ui/info', title: l.title, value: l.value),
        for (final part in (l.under ?? '').split(', ').where((p) => p.isNotEmpty))
          Padding(
            padding: const EdgeInsets.fromLTRB(20, 10, 20, 0),
            child: Text(part, style: Words.body.copyWith(color: look.ink)),
          ),
        if (r['note'] != null) Small('${r['note']}'),
        if (kind == 'ration') ...[
          Over(tr('কে কতটুকু পাবে', 'Who gets how much')),
          for (final p in Portions.of(here.farm, r)) _Portion(p),
          if (Portions.of(here.farm, r).isEmpty)
            Small(tr('এই দলে এখন কোনো পশু নেই।', 'There is no animal in this group now.')),
          Small(tr('নিয়মটি দিয়েছেন: ${r['source']}', 'Set by: ${r['source']}')),
        ],
        if (kind == 'statement') CompareBooks(r),
        if (kind == 'contract') ContractTable(r),
        for (final n in Shelf.next(here.farm, r))
          Line(
            icon: n.icon,
            title: n.words,
            onTap: () => open(context, EntryPage(n.type, given: n.given, under: l.title)),
          ),
        if (kind == 'sick') ...[
          Line(
            icon: 'ui/share-network',
            title: tr('ডাক্তারকে পাঠান', 'Send it to the vet'),
            under: tr('ছবি আলাদা করে পাঠান', 'Send photos separately'),
            onTap: () => here.phone.shareText(Shelf.forVet(here.farm, r)),
          ),
          const VetLine(),
        ],
        if (kind == 'order')
          Line(
            icon: 'ui/share-network',
            title: tr('অর্ডারটি পাঠান', 'Send the order'),
            under: tr('আপনার নিজের WhatsApp বা মেসেজ থেকে', 'From your own WhatsApp or messages'),
            onTap: () => here.phone.shareText(Shelf.forDealer(here.farm, r)),
          ),
        if (again != null)
          Line(
            icon: 'ui/pencil-simple-line',
            title: kind == 'order'
                ? tr('কত এসেছে লিখুন বা বদলান', 'Write what came, or change it')
                : tr('বদলান', 'Change it'),
            onTap: () =>
                open(context, EntryPage('$kind.save', given: again, day: kind == 'attend' ? r['on'] as String : null)),
          ),
        if (kind == 'hand' && Staff.paid(here.farm, r).isNotEmpty) ...[
          Over(tr('যা দেওয়া হয়েছে', 'What was paid')),
          for (final p in Staff.paid(here.farm, r))
            Line(icon: 'ui/coins', title: p.title, under: p.under, value: p.value),
        ],
        if (Shelf.ends(here.farm, r))
          Line(
            icon: 'ui/check-circle',
            title: tr('শেষ, আর চলছে না', 'Over'),
            onTap: () {
              here.write('record.end', {'id': id});
              finish(context);
            },
          ),
        if (const {
          'inquiry',
          'sick',
          'advice',
          'loan',
          'machine',
          'order',
          'waste',
          'visit',
          'contract',
          'paper',
        }.contains(kind))
          Notes(field: 'about_id', id: id),
        const SizedBox(height: 16),
      ],
    );
  }
}

class _Portion extends StatelessWidget {
  const _Portion(this.portion);

  final Json portion;

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), animal = here.find('animals', portion['animal_id'])!, g = portion['g'] as int?;
    return Line(
      icon: animalIcon(animal),
      title: TaskWords.animalName(animal),
      under: g == null
          ? tr('ওজন লেখা নেই, তাই হিসাব হয়নি', 'No weight is written, so it is not worked out')
          : [
              for (final l in (portion['lines'] as List).cast<Json>()) '${l['name']} ${Units.kg(l['g'] as int)}',
              if (portion['morning_g'] case final int m) tr('সকালে ${Units.kg(m)}', '${Units.kg(m)} in the morning'),
            ].join(', '),
      value: g == null ? '–' : Units.kg(g),
      valueColor: g == null ? Look.of(context).watch : null,
    );
  }
}

/// Vaccines: what is due, for which batch, and what was given (F074, F075).
class VaccinesPage extends StatelessWidget {
  const VaccinesPage({super.key, this.batch});

  final String? batch;

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), plans = here.can('vaccine.plan');
    final all = here.list('vaccinations').where((v) => batch == null || v['batch_id'] == batch).toList();
    final due = all.where((v) => v['state'] == 'due').toList()
      ..sort((a, b) => (a['due_on'] as String).compareTo(b['due_on'] as String));
    final past = all.where((v) => v['state'] != 'due').toList()
      ..sort((a, b) => (b['done_on'] as String).compareTo(a['done_on'] as String));
    // A batch that runs already gets the approved plan only when somebody wants it.
    final without = [
      for (final b in here.list('batches'))
        if ((batch == null || b['id'] == batch) &&
            !here.list('vaccinations').any((v) => v['batch_id'] == b['id']) &&
            here.list('vaccine_plans').any((p) => (p['kinds'] as List).contains(b['kind'])))
          b,
    ];
    return Sheet(
      title: tr('টিকা', 'Vaccines'),
      icon: 'farm/vial',
      foot: plans
          ? Go(
              tr('টিকার দিন বসান', 'Plan a vaccine'),
              () => open(context, EntryPage('vaccine.save', given: {'about': ?batch})),
              icon: 'ui/plus',
            )
          : null,
      children: [
        if (plans)
          for (final b in without)
            Line(
              icon: 'ui/calendar-check',
              title: tr('${b['name']}: সূচি বসান', '${b['name']}: put the plan on'),
              under:
                  '${here.list('vaccine_plans').firstWhere((p) => (p['kinds'] as List).contains(b['kind']))['source']}',
              onTap: () {
                here.write('vaccine.start', {'batch_id': b['id']});
                tell(
                  context,
                  tr('টিকার দিন বসানো হয়েছে। ডাক্তারকে দেখিয়ে নিন।', 'The days are set. Show them to your vet.'),
                );
              },
            ),
        if (due.isNotEmpty) Over(tr('সামনে', 'To come')),
        for (final v in due) _vaccine(context, here, v),
        if (past.isNotEmpty) Over(tr('আগের', 'Before')),
        for (final v in past) _vaccine(context, here, v),
        if (all.isEmpty && without.isEmpty)
          Empty(
            icon: 'farm/vial',
            title: tr('টিকার দিন বসানো নেই', 'No vaccine is planned'),
            words: tr(
              'ডাক্তার যে দিন ও টিকা বলেছেন, তা একবার লিখে রাখুন। আগের দিন থেকে মনে করানো হবে।',
              'Write the day and the vaccine your vet named. You are reminded from the days before.',
            ),
          ),
        const SizedBox(height: 16),
      ],
    );
  }

  Widget _vaccine(BuildContext context, Here here, Json v) {
    final l = Shelf.vaccine(here.farm, v),
        late = v['state'] == 'due' && (v['due_on'] as String).compareTo(here.today) < 0;
    return Line(
      icon: l.icon,
      title: l.title,
      under: l.under,
      value: l.value,
      valueColor: late ? Look.of(context).watch : null,
      onTap: v['state'] == 'due' ? () => open(context, VaccinePage(v['id'] as String)) : null,
    );
  }
}

/// Before a vaccine is given: how many vials, and what to have ready.
class VaccinePage extends StatelessWidget {
  const VaccinePage(this.id, {super.key});

  final String id;

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), v = here.find('vaccinations', id);
    if (v == null || v['state'] != 'due') return const Gone();
    final l = Shelf.vaccine(here.farm, v), batch = here.find('batches', v['batch_id']), look = Look.of(context);
    final left = (batch?['figures'] as Json?)?['left'] as int?;
    return Sheet(
      title: l.title,
      under: l.under,
      icon: l.icon,
      foot: here.can('daily')
          ? Go(
              tr('দেওয়া হয়েছে, লিখুন', 'It was given'),
              () => open(context, EntryPage('vaccine.give', given: {'id': id, 'count': ?left}, under: l.title)),
              icon: 'ui/check',
            )
          : null,
      children: [
        Line(icon: 'ui/calendar-check', title: tr('দিন', 'Day'), value: l.value),
        if (left != null) Line(icon: 'farm/chick', title: tr('এখন আছে', 'There are now'), value: birds(left)),
        for (final i in here.list('items').where((i) => i['kind'] == 'vaccine' && i['pack'] != null))
          if (Shelf.vials(here.farm, v, i) case final int n)
            Line(
              icon: 'farm/vial',
              title: '${i['name']}',
              under: tr(
                'এক ভায়ালে ${Say.number(i['pack'] as int)} ডোজ, খোলা ভায়াল রাখা যায় না',
                '${i['pack']} doses in a vial, an opened one is not kept',
              ),
              value: tr('${Say.number(n)}টি ভায়াল', '$n vials'),
              valueColor: (i['in_store'] as int) < n * (i['pack'] as int) ? look.watch : null,
            ),
        Small(
          tr(
            'ভায়াল বরফে রাখুন, মেয়াদ ও ব্যাচ নম্বর দেখে নিন। কীভাবে দেবেন তা লেবেল ও ডাক্তারের কথামতো করুন।',
            'Keep the vial on ice and read its date and lot number. Give it as the label and your vet say.',
          ),
        ),
        if (here.can('vaccine.plan'))
          Line(
            icon: 'ui/x',
            title: tr('এটি দেওয়া হবে না', 'This one is left out'),
            under: tr('কারণ লিখতে হবে', 'It asks for the reason'),
            onTap: () => open(context, EntryPage('vaccine.skip', given: {'id': id}, under: l.title)),
          ),
        const VetLine(last: true),
        const SizedBox(height: 16),
      ],
    );
  }
}

/// Treatments and the days on which nothing may be sold (F076, F077).
class MedicinesPage extends StatelessWidget {
  const MedicinesPage({super.key, this.about});

  final String? about;

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), may = Forms.may(here.farm, 'treatment.save');
    final all =
        here.list('holds').where((h) => about == null || h['batch_id'] == about || h['animal_id'] == about).toList()
          ..sort((a, b) => (b['last_dose_on'] as String).compareTo(a['last_dose_on'] as String));
    void add() => open(context, EntryPage('treatment.save', given: {'about': ?about}));
    return Sheet(
      title: tr('ওষুধ', 'Medicines'),
      under: tr('তারিখটি শেষ ডোজের', 'The day is that of the last dose'),
      icon: 'farm/syringe',
      foot: may && all.isNotEmpty ? Go(tr('ওষুধ দেওয়া লিখুন', 'Write a medicine'), add, icon: 'ui/plus') : null,
      children: [
        for (final h in all)
          () {
            final l = Shelf.medicine(here.farm, h);
            return Line(
              icon: l.icon,
              title: l.title,
              under: l.under,
              value: l.value,
              held: const ['meat', 'milk', 'egg'].any(
                (p) => Holds.on(
                  [h],
                  product: p,
                  date: here.today,
                  batchId: h['batch_id'] as String?,
                  animalId: h['animal_id'] as String?,
                ).isNotEmpty,
              ),
              onTap: () => open(context, MedicinePage(h['id'] as String)),
            );
          }(),
        if (all.isEmpty)
          Empty(
            icon: 'farm/syringe',
            title: tr('কোনো ওষুধ লেখা নেই', 'No medicine is written'),
            words: tr(
              'ওষুধ লিখলে নিরাপদ দিন পর্যন্ত দুধ, ডিম ও মাংস বিক্রি নিজে থেকেই আটকাবে।',
              'When you write it, the sale of milk, eggs and meat is held until it is safe.',
            ),
            go: may ? tr('ওষুধ দেওয়া লিখুন', 'Write a medicine') : null,
            onGo: may ? add : null,
          ),
        const SizedBox(height: 16),
      ],
    );
  }
}

class MedicinePage extends StatelessWidget {
  const MedicinePage(this.id, {super.key});

  final String id;

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), h = here.find('holds', id);
    if (h == null) return const Gone();
    final l = Shelf.medicine(here.farm, h), may = Forms.may(here.farm, 'treatment.save');
    return Sheet(
      title: l.title,
      under: l.under,
      icon: l.icon,
      children: [
        Line(
          icon: 'ui/calendar-blank',
          title: tr('দেওয়া হয়েছে', 'Given'),
          value: '${Say.date(h['starts_on'] as String)} – ${Say.date(h['last_dose_on'] as String)}',
        ),
        for (final (p, words) in [
          ('meat', tr('মাংস', 'Meat')),
          ('milk', tr('দুধ', 'Milk')),
          ('egg', tr('ডিম', 'Eggs')),
        ])
          () {
            final w = Calc.withdrawal(lastDose: h['last_dose_on'] as String, days: h['${p}_days'] as int?);
            final held = w.freeFrom == null || w.freeFrom!.compareTo(here.today) > 0;
            return Line(
              icon: held ? 'ui/lock-key' : 'ui/lock-key-open',
              title: words,
              held: held,
              value: w.freeFrom == null
                  ? tr('ডাক্তারকে জিজ্ঞেস করুন', 'Ask the vet')
                  : (held
                        ? tr('${Say.date(w.freeFrom!)} থেকে বেচা যাবে', 'from ${Say.date(w.freeFrom!)}')
                        : tr('বেচা যাবে', 'May be sold')),
            );
          }(),
        if (h['period_source'] != null) Small(tr('সূত্র: ${h['period_source']}', 'Source: ${h['period_source']}')),
        if (h['advised_by'] != null) Small(tr('পরামর্শ: ${h['advised_by']}', 'Advised by: ${h['advised_by']}')),
        if (may) ...[
          Line(
            icon: 'farm/syringe',
            title: tr('আরেক ডোজ মজুদ থেকে', 'One more dose from the store'),
            onTap: () => open(context, EntryPage('treatment.use', given: {'treatment_id': id}, under: l.title)),
          ),
          Line(
            icon: 'ui/pencil-simple-line',
            title: tr('শেষ দিন বা বিক্রি বন্ধের দিন বদলান', 'Change the last day or the days without sale'),
            onTap: () => open(
              context,
              EntryPage(
                'treatment.save',
                given: {
                  for (final e in h.entries)
                    if (!const {'batch_id', 'animal_id', 'state', 'vet'}.contains(e.key) && e.value != null)
                      e.key: e.value,
                  'about': h['batch_id'] ?? h['animal_id'],
                },
              ),
            ),
          ),
        ],
        if (here.can('see.health') || may) Notes(field: 'about_id', id: id),
        const SizedBox(height: 16),
      ],
    );
  }
}

/// What moved, what to look at, and the vet (F079). The app names no disease.
class SignalPage extends StatelessWidget {
  const SignalPage(this.task, {super.key});

  final Json task;

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), what = (task['what'] as List).cast<String>(), words = TaskWords.of(here.farm, task);
    return Sheet(
      title: words.title,
      under: words.under,
      icon: 'ui/warning',
      foot: here.can('daily')
          ? Go(
              tr('অসুস্থ মনে হচ্ছে, লিখুন', 'Something looks ill, write it'),
              () => open(context, EntryPage('sick.save', given: {'about': task['about']})),
              icon: 'ui/stethoscope',
            )
          : null,
      children: [
        Small(
          tr(
            'নিজের গত ৭ দিনের সঙ্গে মিলিয়ে দেখা হয়েছে। এর মানে রোগ নয়, তবে এখনই গিয়ে দেখা ভালো।',
            'It was compared with its own last 7 days. It does not mean a disease, but go and look now.',
          ),
        ),
        if (task['estimated'] == true)
          Small(tr('কিছু দিনের হিসাব লেখা নেই, তাই আনুমানিক।', 'Some days are not written, so this is an estimate.')),
        Over(tr('কী কী দেখবেন', 'What to look at')),
        for (final l in TaskWords.looks(what)) Line(icon: 'ui/eye', title: l),
        const VetLine(),
        Line(
          icon: 'ui/check',
          title: tr('দেখে এসেছি, সব ঠিক আছে', 'I looked, all is well'),
          last: true,
          onTap: () {
            here.write('task.mark', {'task': task['task'], 'due_on': task['due_on'], 'state': 'done'});
            finish(context);
          },
        ),
        const SizedBox(height: 16),
      ],
    );
  }
}

/// Ingredients of the farm at their last price, with values and limits that somebody gave (F068).
class CheapestPage extends StatefulWidget {
  const CheapestPage({super.key});

  @override
  State<CheapestPage> createState() => _CheapestPageState();
}

class _CheapestPageState extends State<CheapestPage> {
  int _which = 0;

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), limits = (here.setting('mix_limits') as List? ?? const []).cast<Json>();
    final known = Shelf.of(here.farm, 'nutrient').where((r) => r['open'] == true).toList();
    final chosen = limits.elementAtOrNull(_which);
    Map<String, int> of(String k) => {
      for (final e in (chosen?[k] as Map? ?? const {}).entries) e.key as String: e.value as int,
    };
    final least = of('least'), most = of('most');
    final all = <Ingredient>[
      for (final n in known)
        if (here.find('items', n['item_id']) case final Json i when i['price_p'] != null)
          (
            id: i['id'] as String,
            priceP: i['price_p'] as int,
            holds: {for (final e in (n['values'] as Map).entries) e.key as String: e.value as int},
            mostX10: n['most_x10'] as int?,
          ),
    ];
    final mix = chosen == null || all.isEmpty ? null : Mix.cheapest(all, least: least, most: most);
    String name(String id) => '${here.find('items', id)?['name']}';
    String value(String n, int v) => n == 'energy' ? Say.number(v) : '${Units.plain(v, 2)}%';
    return Sheet(
      title: tr('কম খরচে মিশ্রণ', 'The cheapest mix'),
      under: chosen == null ? null : tr('সীমা দিয়েছেন: ${chosen['source']}', 'Limits by: ${chosen['source']}'),
      icon: 'ui/scales',
      children: [
        Small(
          tr(
            'অ্যাপ পুষ্টির মান বা সীমা নিজে জানে না। উপকরণের মান ও কোন খাদ্যে কত লাগবে, বিশেষজ্ঞের কাছ থেকে নিয়ে একবার লিখুন।',
            'The app knows no values and no limits by itself. Take both from an expert and write them once.',
          ),
        ),
        if (limits.isNotEmpty)
          PickRow<int>(
            title: tr('কিসের জন্য?', 'What for?'),
            choices: [for (final (i, l) in limits.indexed) (value: i, words: '${l['name']}', icon: null)],
            chosen: {_which},
            onTap: (i) => setState(() => _which = i),
          ),
        if (mix != null && mix.fails.isEmpty) ...[
          Over(tr('১০০ কেজিতে', 'In 100 kg')),
          for (final e in (mix.grams.entries.toList()..sort((a, b) => b.value.compareTo(a.value))))
            Line(icon: 'farm/feed-sack', title: name(e.key), value: Units.kg(e.value)),
          Line(icon: 'ui/coins', title: tr('প্রতি কেজি খরচ', 'Cost of a kilogram'), value: Say.taka(mix.kgP)),
          for (final n in {...least.keys, ...most.keys})
            Line(
              icon: 'ui/check-circle',
              title: Forms.nutrient(n),
              under: [
                if (least[n] != null) tr('কমপক্ষে ${value(n, least[n]!)}', 'at least ${value(n, least[n]!)}'),
                if (most[n] != null) tr('সর্বোচ্চ ${value(n, most[n]!)}', 'at most ${value(n, most[n]!)}'),
              ].join(', '),
              value: value(n, mix.holds[n]!),
            ),
          if (Forms.may(here.farm, 'recipe.save'))
            Padding(
              padding: const EdgeInsets.all(16),
              child: Go(
                tr('রেসিপি হিসেবে রাখুন', 'Keep it as a recipe'),
                () => open(
                  context,
                  EntryPage(
                    'recipe.save',
                    given: {
                      'name': '${chosen!['name']}',
                      'lines': [
                        for (final e in mix.grams.entries) {'item_id': e.key, 'g': e.value},
                      ],
                    },
                  ),
                ),
              ),
            ),
        ],
        if (mix != null && mix.fails.isNotEmpty)
          Line(
            icon: 'ui/warning',
            title: tr('এই উপকরণে সীমা পূরণ হয় না', 'These ingredients cannot meet the limits'),
            under: mix.fails.first == 'nothing'
                ? tr('যে মানগুলো লাগে, কোনো উপকরণেই সব লেখা নেই', 'No ingredient has all the values that are asked for')
                : tr(
                    'আটকেছে: ${mix.fails.map(Forms.nutrient).join(', ')}',
                    'In the way: ${mix.fails.map(Forms.nutrient).join(', ')}',
                  ),
          ),
        if (mix != null && mix.unknown.isNotEmpty)
          Small(
            tr(
              'মান অজানা, তাই ধরা হয়নি: ${mix.unknown.map(name).join(', ')}',
              'Left out, a value is not known: ${mix.unknown.map(name).join(', ')}',
            ),
          ),
        Line(
          icon: 'farm/vial',
          title: tr('উপকরণের পুষ্টিমান', 'What the ingredients hold'),
          value: Say.number(known.length),
          onTap: () => open(context, const BookPage('nutrient')),
        ),
        if (here.can('farm.manage'))
          Line(
            icon: 'ui/list-checks',
            title: tr('পুষ্টির সীমা যোগ করুন', 'Add limits'),
            under: limits.isEmpty ? tr('যেমন: লেয়ার, গাভীর দানাদার', 'Such as: layers, dairy concentrate') : null,
            onTap: () => open(context, const LimitsPage()),
          ),
        const SizedBox(height: 16),
      ],
    );
  }
}

/// What a feed must hold at least and at most, and who said so.
class LimitsPage extends StatefulWidget {
  const LimitsPage({super.key});

  @override
  State<LimitsPage> createState() => _LimitsPageState();
}

class _LimitsPageState extends State<LimitsPage> {
  final _name = TextEditingController(), _source = TextEditingController();
  final _least = <String, int>{}, _most = <String, int>{};

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context);
    final ready =
        _name.text.trim().isNotEmpty && _source.text.trim().length > 1 && (_least.isNotEmpty || _most.isNotEmpty);
    Widget row(String n, Map<String, int> into, String words) => NumberRow(
      title: Forms.nutrient(n),
      under: words,
      icon: 'farm/vial',
      unit: n == 'energy' ? '' : '%',
      places: n == 'energy' ? 0 : 2,
      value: into[n],
      onChanged: (v) => setState(() => v == null ? into.remove(n) : into[n] = v),
    );
    return Sheet(
      title: tr('পুষ্টির সীমা', 'Limits of a mix'),
      icon: 'ui/list-checks',
      foot: Go(
        tr('সেভ করুন', 'Save'),
        !ready
            ? null
            : () {
                final old = (here.setting('mix_limits') as List? ?? const []).cast<Json>();
                here.write('farm.save', {
                  'settings': {
                    'mix_limits': [
                      ...old.where((l) => l['name'] != _name.text.trim()),
                      {
                        'name': _name.text.trim(), 'source': _source.text.trim(), //
                        if (_least.isNotEmpty) 'least': _least,
                        if (_most.isNotEmpty) 'most': _most,
                      },
                    ],
                  },
                });
                finish(context);
              },
      ),
      children: [
        TextRow(title: tr('কোন খাদ্যের জন্য', 'For which feed'), text: _name, onChanged: (_) => setState(() {})),
        TextRow(
          title: tr('কে এই সীমা দিয়েছেন', 'Who gave these limits'),
          text: _source,
          onChanged: (_) => setState(() {}),
        ),
        for (final n in Forms.nutrients) ...[
          row(n, _least, tr('কমপক্ষে', 'at least')),
          row(n, _most, tr('সর্বোচ্চ', 'at most')),
        ],
        const SizedBox(height: 16),
      ],
    );
  }
}
