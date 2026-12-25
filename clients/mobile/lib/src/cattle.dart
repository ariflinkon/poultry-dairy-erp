import 'package:farm_core/farm_core.dart';
import 'package:material_ui/material_ui.dart';

import 'cattle_forms.dart';
import 'farm_tab.dart';
import 'fatten.dart';
import 'form.dart';
import 'here.dart';
import 'history.dart';
import 'look.dart';
import 'milk.dart';
import 'notes.dart';
import 'pages/cow_page.dart';
import 'parts.dart';
import 'papers.dart';
import 'sign_in.dart';
import 'signs/body.dart';
import 'signs/cow_cycle.dart';
import 'signs/two_lines.dart';
import 'work.dart';

class AnimalLine extends StatelessWidget {
  const AnimalLine(this.animal, {super.key, this.last = false, this.onTap, this.value});

  final Json animal;
  final bool last;
  final VoidCallback? onTap;
  final String? value;

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), look = Look.of(context), milk = milkOn(here, animal['id'] as String, here.today);
    return Line(
      icon: animalIcon(animal),
      tint: look.dark ? const Color(0xff4d7596) : const Color(0xffa9cbe8),
      title: TaskWords.animalName(animal),
      under: StateWords.animal(Herd.standing(here.farm, animal)),
      value: value ?? (milk == null ? null : Units.litre(milk)),
      held: heldNow(here, animal: animal['id'] as String),
      last: last,
      onTap: onTap ?? () => open(context, AnimalView(animal['id'] as String)),
    );
  }
}

int? milkOn(Here here, String id, String on) {
  final all = [
    for (final m in here.list('milk'))
      if (m['on'] == on && m['cows'] is Map && (m['cows'] as Map)[id] != null) (m['cows'] as Map)[id] as int,
  ];
  return all.isEmpty ? null : all.fold<int>(0, (a, b) => a + b);
}

/// The whole herd, group by group (F047), and what is about all of it.
class AnimalsPage extends StatefulWidget {
  const AnimalsPage({super.key});

  @override
  State<AnimalsPage> createState() => _AnimalsPageState();
}

class _AnimalsPageState extends State<AnimalsPage> {
  final _find = TextEditingController();
  String? _group;

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), all = here.list('animals'), groups = Herd.grouped(here.farm);
    final by = {for (final a in all) a['id']: a};
    final shown = [
      for (final g in groups)
        if (_group == null || g['group'] == _group)
          (
            group: g,
            animals: [
              for (final id in g['animals'] as List)
                if (animalFits(by[id]!, _find.text)) by[id]!,
            ],
          ),
    ].where((g) => g.animals.isNotEmpty).toList();
    final cows = all.any((a) => a['sex'] == 'f' && a['calved_on'] != null), lots = Herd.lots(here.farm);
    return Sheet(
      title: tr('সব পশু', 'All animals'),
      under: tr('${Say.number(all.length)}টি', '${all.length}'),
      icon: 'farm/cow',
      dairy: true,
      action: IconButton(
        constraints: const BoxConstraints(minWidth: 48, minHeight: 48),
        onPressed: () => findByTag(context),
        icon: Pic('ui/qr-code', size: 26, color: Look.of(context).onField, label: tr('ট্যাগ স্ক্যান', 'Scan a tag')),
      ),
      foot: here.can('batch.open')
          ? Go(tr('পশু যোগ করুন', 'Add an animal'), () => open(context, const AnimalPage()), icon: 'ui/plus')
          : null,
      children: [
        if (cows)
          Line(
            icon: 'ui/arrows-clockwise',
            title: tr('গোয়ালের চক্র', 'Turn of the barn'),
            under: tr('কে কোথায়, কার দিন বৃথা যাচ্ছে', 'Where each cow is, and who is losing days'),
            onTap: () => open(context, const BarnTurnPage()),
          ),
        if (here.farm['milk_days'] is List && here.list('milk_days').isNotEmpty)
          Line(
            icon: 'farm/milk-can',
            title: tr('দুধের হিসাব', 'Milk'),
            under: tr('কোথায় গেল, মান, কোন গাভী লাভ দেয়', 'Where it went, its quality, which cow earns'),
            onTap: () => open(context, const WherePage()),
          ),
        if (lots.isNotEmpty || here.kinds.contains('fattening'))
          Line(
            icon: 'farm/bull',
            title: tr('মোটাতাজার ব্যাচ', 'Fattening'),
            under: lots.isEmpty
                ? tr('কোরবানি ধরে লক্ষ্য ঠিক করুন', 'Set a target, such as for Eid')
                : tr('${Say.number(lots.length)}টি চলছে', '${lots.length} running'),
            onTap: () => open(context, const LotsOfCattlePage()),
          ),
        if (all.length > 8)
          TextRow(
            title: tr('নাম বা ট্যাগ খুঁজুন', 'Find a name or tag'),
            text: _find,
            onChanged: (_) => setState(() {}),
          ),
        if (groups.length > 1)
          PickRow<String>(
            choices: [
              for (final g in groups)
                (
                  value: g['group'] as String,
                  words: '${g['name']} ${Say.number((g['animals'] as List).length)}',
                  icon: g['icon'] as String,
                ),
            ],
            chosen: {?_group},
            onTap: (g) => setState(() => _group = _group == g ? null : g),
          ),
        for (final g in shown) ...[
          Over(
            g.group['name'] as String,
            action: here.can('daily') || here.can('batch.open')
                ? TextButton(
                    style: TextButton.styleFrom(minimumSize: const Size(48, 48)),
                    onPressed: () => open(context, GroupPage(g.group['group'] as String)),
                    child: Text(tr('দল', 'Group'), style: Words.strong.copyWith(color: Look.of(context).blue)),
                  )
                : null,
          ),
          for (final (i, a) in g.animals.indexed) AnimalLine(a, last: i == g.animals.length - 1),
        ],
        if (shown.isEmpty)
          Empty(
            icon: 'ui/magnifying-glass',
            title: tr('মেলেনি', 'Nothing found'),
            words: tr('অন্য নাম বা ট্যাগ দিয়ে দেখুন।', 'Try another name or tag.'),
          ),
        if (here.farm['gone'] is List && here.list('gone').isNotEmpty)
          Line(
            icon: 'ui/clock-counter-clockwise',
            title: tr('যারা আর নেই', 'Those that left'),
            under: tr('বিক্রি, মৃত্যু ও চুরি', 'Sold, dead and stolen'),
            value: Say.number(here.list('gone').length),
            last: true,
            onTap: () => open(context, const LeftPage()),
          ),
        const SizedBox(height: 12),
      ],
    );
  }
}

/// Animals that were sold, died or were stolen (F048).
class LeftPage extends StatelessWidget {
  const LeftPage({super.key});

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), gone = here.list('gone');
    return Sheet(
      title: tr('যারা আর নেই', 'Those that left'),
      icon: 'farm/cow',
      dairy: true,
      children: [
        for (final (i, a) in gone.indexed)
          Line(
            icon: animalIcon({...a, 'state': 'milking'}),
            title: TaskWords.animalName(a),
            under: '${StateWords.animal(a['state'] as String)}, ${Say.date(a['state_since'] as String)}',
            value: a['income_p'] is int && a['state'] == 'sold' ? Say.taka(a['income_p'] as int, short: true) : null,
            last: i == gone.length - 1,
          ),
      ],
    );
  }
}

/// One group: feed for all of it at once, its tasks, and who belongs to it.
class GroupPage extends StatelessWidget {
  const GroupPage(this.group, {super.key});

  final String group;

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context);
    final g = Herd.grouped(here.farm).where((g) => g['group'] == group).firstOrNull;
    if (g == null) return const Gone();
    final animals = [for (final id in g['animals'] as List) here.find('animals', id)!];
    final set = Herd.groups.contains(group);
    return Sheet(
      title: g['name'] as String,
      under: [
        tr('${Say.number(animals.length)}টি', '${animals.length}'),
        if ((g['ml'] as int) > 0) tr('দিনে ${Units.litre(g['ml'] as int)}', '${Units.litre(g['ml'] as int)} a day'),
      ].join(', '),
      icon: g['icon'] as String,
      dairy: true,
      foot: here.can('daily') && here.list('items').any((i) => i['kind'] == 'feed')
          ? Go(
              tr('পুরো দলের খাদ্য লিখুন', 'Write the feed of the group'),
              () => open(context, GroupFeedPage(group)),
              icon: 'farm/feed-sack',
            )
          : null,
      children: [
        for (final t in here.list('tasks').where((t) => t['group'] == group))
          Line(
            icon: 'ui/calendar-check',
            title: t['title'] as String,
            under: tr('দলের কাজ', 'Task of the group'),
            value: t['due_on'] is String ? Say.when(t['due_on'] as String, here.today) : null,
          ),
        for (final a in animals)
          AnimalLine(
            a,
            value: a['group'] == null || !here.can('batch.open') ? null : tr('হাতে বাছা', 'chosen by hand'),
          ),
        if (here.can('batch.open') && set)
          Line(
            icon: 'ui/plus',
            title: tr('এই দলে আনুন', 'Bring one into this group'),
            onTap: () => chooseAnimal(
              context,
              here.list('animals').where((a) => !(g['animals'] as List).contains(a['id'])).toList(),
              title: tr('কোনটি আনবেন?', 'Which one?'),
              go: (a) => here.write('animal.group', {
                'animals': [a['id']],
                'group': group,
              }),
            ),
          ),
        if (here.can('batch.open') && animals.any((a) => a['group'] != null))
          Line(
            icon: 'ui/arrows-clockwise',
            title: tr('আবার নিজে থেকে ভাগ হোক', 'Group them automatically again'),
            under: tr('দুধ, গর্ভ ও বয়স দেখে', 'By milk, pregnancy and age'),
            onTap: () => here.write('animal.group', {
              'animals': [
                for (final a in animals)
                  if (a['group'] != null) a['id'],
              ],
              'group': null,
            }),
          ),
        Small(
          group == 'milk'
              ? tr(
                  'কত লিটার হলে "বেশি দুধ", তা খামারের নিয়মে লিখলে এই দল বেশি ও কম দুধে ভাগ হবে।',
                  'Write in the rules of the farm how much milk is much, and this group splits into high and low.',
                )
              : tr('না বাছলে অ্যাপ নিজে দল ঠিক করে।', 'Without a choice the app groups them by itself.'),
        ),
      ],
    );
  }
}

/// Feed for a group at once; every animal carries an equal part of the cost.
class GroupFeedPage extends StatefulWidget {
  const GroupFeedPage(this.group, {super.key});

  final String group;

  @override
  State<GroupFeedPage> createState() => _GroupFeedPageState();
}

class _GroupFeedPageState extends State<GroupFeedPage> {
  final _g = <String, int>{};
  late String _day = Here.read(context).today;

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), g = Herd.grouped(here.farm).where((g) => g['group'] == widget.group).firstOrNull;
    if (g == null) return const Gone();
    final animals = g['animals'] as List, feeds = here.list('items').where((i) => i['kind'] == 'feed').toList();
    final sum = _g.values.fold(0, (a, b) => a + b);
    return Sheet(
      title: tr('দলের খাদ্য', 'Feed of the group'),
      under: '${g['name']}, ${tr('${Say.number(animals.length)}টি', '${animals.length}')}',
      icon: 'farm/feed-sack',
      dairy: true,
      top: sum == 0
          ? null
          : OnField(over: tr('মাথাপিছু', 'For each'), words: Units.kg(Calc.ratio([sum], [animals.length]))),
      foot: Go(
        tr('সেভ করুন', 'Save'),
        sum == 0
            ? null
            : () {
                here.write('herd.feed', {
                  'animals': animals,
                  if (Herd.groups.contains(widget.group)) 'group': widget.group,
                  'feed': [
                    for (final e in _g.entries) {'item_id': e.key, 'g': e.value},
                  ],
                }, day: _day);
                for (final e in _g.entries) {
                  here.store.choose('group:${widget.group}:${e.key}', '${e.value}');
                }
                finish(context);
              },
      ),
      children: [
        for (final f in feeds)
          () {
            final id = f['id'] as String, last = int.tryParse(here.store.choice('group:${widget.group}:$id') ?? '');
            return NumberRow(
              title: f['name'] as String,
              under: last == null ? null : tr('আগের বার ${Units.kg(last)}', 'Last time ${Units.kg(last)}'),
              icon: 'farm/feed-sack',
              unit: tr('কেজি', 'kg'),
              places: 3,
              value: _g[id],
              onChanged: (v) => setState(() => v == null || v == 0 ? _g.remove(id) : _g[id] = v),
            );
          }(),
        if (_g.isEmpty && feeds.any((f) => here.store.choice('group:${widget.group}:${f['id']}') != null))
          Line(
            icon: 'ui/clock-counter-clockwise',
            title: tr('আগের বারের মতোই', 'The same as last time'),
            onTap: () => setState(() {
              for (final f in feeds) {
                if (int.tryParse(here.store.choice('group:${widget.group}:${f['id']}') ?? '') case final int g) {
                  _g[f['id'] as String] = g;
                }
              }
            }),
          ),
        DayRow(
          title: tr('কোন দিন', 'Which day'),
          day: _day,
          today: here.today,
          onChanged: (d) => setState(() => _day = d),
        ),
        Small(
          tr('মোট খাদ্য লিখুন। খরচ সবার মধ্যে সমান ভাগ হবে।', 'Write the sum. The cost is split equally among them.'),
        ),
      ],
    );
  }
}

CowTurn? turnOf(Json turn) => turn['since'] == null || turn['gestation'] == null
    ? null
    : CowTurn(
        today: turn['since'] as int,
        servedDay: turn['served_day'] as int?,
        restDays: turn['wait'] as int,
        sure: turn['pregnant'] == true,
        openGoal: turn['goal'] as int? ?? 85,
        gestation: turn['gestation'] as int,
        dryDays: turn['dry'] as int? ?? 0,
      );

/// The whole barn on one wheel (F050), the days that bring nothing (F056), and which bull and technician works (F057).
class BarnTurnPage extends StatelessWidget {
  const BarnTurnPage({super.key});

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), s = here.farm;
    final cows = [
      for (final a in here.list('animals'))
        if (a['sex'] == 'f' && a['state'] != 'calf')
          if (turnOf(Herd.turn(s, a)) case final CowTurn turn)
            (id: a['id'] as String, name: '${a['tag'] ?? a['name']}', turn: turn),
    ];
    final late = Herd.late(s), repeats = Herd.repeats(s), day = Herd.openDayP(s), males = Herd.males(s);
    final tasks = Today.tasks(s)
        .where((t) => const {'heat', 'return', 'pregnancy', 'dry', 'calve'}.contains(t['kind']));
    final sires = Herd.results(s, 'sire'), hands = Herd.results(s, 'technician');
    final loss = late.fold(0, (sum, x) => sum + (x['loss_p'] as int? ?? 0));
    Widget result(Json r) => Line(
      icon: 'farm/semen-straw',
      title: r['name'] as String,
      under: r['few'] == true
          ? tr(
              '${Say.number(r['served'] as int)} বারে ${Say.number(r['took'] as int)}টি ধরেছে, বিচারের জন্য এখনও কম',
              '${r['took']} of ${r['served']} took; too few to judge by',
            )
          : tr(
              '${Say.number(r['served'] as int)} বারে ${Say.number(r['took'] as int)}টি ধরেছে',
              '${r['took']} of ${r['served']} took',
            ),
      value: r['x10'] == null
          ? tr('ফল আসেনি', 'no result yet')
          : (r['few'] == true ? null : '${Say.fixed(r['x10'] as int, 1)}%'),
    );
    return HerdPage(
      cows: cows,
      onCow: (id) => open(context, AnimalView(id)),
      onBack: () => Navigator.maybePop(context),
      first: [
        for (final t in tasks)
          () {
            final w = TaskWords.of(s, t);
            return (
              icon: w.icon,
              title: w.title,
              day: Say.when(t['due_on'] as String, here.today),
              watch: (t['due_on'] as String).compareTo(here.today) < 0,
              go: () => open(context, AnimalView(t['about'] as String)),
            );
          }(),
      ],
      more: [
        if (late.isNotEmpty) ...[
          Over(tr('যাদের দিন বৃথা যাচ্ছে', 'Losing days')),
          for (final x in late)
            Line(
              icon: 'farm/cow',
              title: x['name'] as String,
              under: tr(
                '${Say.days(x['open'] as int)} খালি, লক্ষ্যের বেশি ${Say.days(x['lost'] as int)}',
                'Open ${Say.days(x['open'] as int)}, ${Say.days(x['lost'] as int)} over the goal',
              ),
              value: x['loss_p'] == null || !here.can('see.money') ? null : Say.taka(x['loss_p'] as int, short: true),
              onTap: () => open(context, AnimalView(x['id'] as String)),
            ),
          if (here.can('see.money'))
            Small(
              day == null
                  ? tr(
                      'এক দিনের খরচ জানা নেই বলে টাকায় দেখানো যাচ্ছে না। খাদ্যের খরচ লিখলে, বা খামারের নিয়মে দিনের ক্ষতি লিখলে দেখাবে।',
                      'The cost of a day is not known yet. Write the feed, or the loss of a day in the rules of the farm.',
                    )
                  : tr(
                      'মোট আনুমানিক ক্ষতি ${Say.taka(loss, short: true)}। ধরা হয়েছে দিনে ${Say.taka(day['p'] as int)}, ${day['own'] == true ? 'আপনার লেখা অঙ্ক' : 'দুধের গাভীর গড় খাদ্য খরচ'}।',
                      'About ${Say.taka(loss, short: true)} lost in all, with ${Say.taka(day['p'] as int)} a day: ${day['own'] == true ? 'your own figure' : 'the average feed of a cow in milk'}.',
                    ),
            ),
        ],
        if (repeats.isNotEmpty) ...[
          Over(tr('বারবার ফিরছে', 'Coming back again and again')),
          for (final r in repeats)
            Line(
              icon: 'ui/arrows-clockwise',
              title: r['name'] as String,
              under: tr('ডাক্তার দেখান, আবার বীজ দেওয়ার আগে', 'See the vet before the next service'),
              value: tr('${Say.number(r['times'] as int)} বার', '${r['times']} times'),
              onTap: () => open(context, AnimalView(r['id'] as String)),
            ),
        ],
        if (sires.isNotEmpty) ...[
          Over(tr('কোন বীজে গর্ভ ধরে', 'Which bull or straw takes')),
          for (final r in sires) result(r),
        ],
        if (hands.isNotEmpty) ...[
          Over(tr('কোন টেকনিশিয়ানের হাতে', 'By technician')),
          for (final r in hands) result(r),
        ],
        if (males.isNotEmpty) ...[
          Over(
            males.every((m) => m['species'] == 'goat')
                ? tr('পাঁঠার তালিকা', 'Bucks')
                : males.any((m) => m['species'] == 'goat')
                ? tr('ষাঁড় ও পাঁঠা', 'Bulls and bucks')
                : tr('ষাঁড়ের তালিকা', 'Bulls'),
          ),
          for (final m in males)
            Line(
              icon: m['species'] == 'cow' ? 'farm/bull' : 'farm/${m['species']}',
              title: m['name'] as String,
              under: m['served'] == 0
                  ? tr('এখনও কাউকে দেওয়া হয়নি', 'Not used yet')
                  : tr(
                      '${Say.number(m['served'] as int)} বার, ধরেছে ${Say.number(m['took'] as int)}টি',
                      '${m['served']} services, ${m['took']} took',
                    ),
              onTap: () => open(context, AnimalView(m['id'] as String)),
            ),
        ],
        const SizedBox(height: 20),
      ],
    );
  }
}

/// One animal: where it stands, its milk, body, money and whole life (F039, F041, F044 to F046, F050).
class AnimalView extends StatelessWidget {
  const AnimalView(this.id, {super.key});

  final String id;

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), look = Look.of(context), a = here.find('animals', id);
    if (a == null) return const Gone();
    final s = here.farm, turn = Herd.turn(s, a), ring = a['sex'] == 'f' ? turnOf(turn) : null;
    final milk = milkOn(here, id, here.today);
    final held = Holds.on(here.list('holds'), product: 'milk', date: here.today, animalId: id).isNotEmpty;
    final under = [
      if (a['name'] != null && a['tag'] != null) tr('ট্যাগ ${a['tag']}', 'Tag ${a['tag']}'),
      StateWords.animal(Herd.standing(s, a)),
      if ((a['lactation'] as int? ?? 0) > 0)
        tr('${Say.number(a['lactation'] as int)} বার প্রসব', 'calved ${a['lactation']} times'),
    ].join(', ');
    void write() => writeAbout(context, id);
    final may =
        here.can('daily') || here.can('look') || here.can('weigh') || here.can('sell') || here.can('batch.open');
    final more = IconButton(
      constraints: const BoxConstraints(minWidth: 48, minHeight: 48),
      onPressed: () => _more(context, a),
      icon: Pic('ui/dots-three-circle', size: 26, color: look.onField, label: tr('আরও', 'More')),
    );
    final next = <Happening>[
      for (final (icon, words, day, watch) in [
        if (turn['pregnant'] == true) ...[
          ('farm/milk-can', tr('দুধ শুকানো', 'Drying off'), a['state'] == 'milking' ? turn['dry_on'] : null, false),
          (
            'farm/calf',
            tr('সম্ভাব্য প্রসব', 'Calving expected'),
            turn['calving_on'],
            (turn['days_left'] as int? ?? 1) < 0,
          ),
        ] else if (turn['served_on'] != null) ...[
          ('farm/semen-straw', tr('ফিরে গরম হয় কি না দেখুন', 'See if she comes back'), turn['return_on'], false),
          ('ui/stethoscope', tr('গর্ভ পরীক্ষা', 'Pregnancy test'), turn['check_on'], false),
        ] else ...[
          ('farm/cow', tr('পরের গরম', 'Next heat'), turn['heat_on'], turn['heat_on'] == here.today),
        ],
      ])
        if (day is String)
          (
            icon: icon,
            title: words,
            day: Say.when(day, here.today),
            watch: watch || day.compareTo(here.today) < 0,
            go: null,
          ),
    ];
    final rest = _rest(context, here, a);
    if (ring != null) {
      return CowPage(
        name: TaskWords.animalName(a),
        under: under,
        turn: ring,
        milkMl: milk,
        held: held,
        next: next,
        action: more,
        onMilk: a['state'] == 'milking' && here.can('daily') ? () => writeMilk(context) : null,
        onBack: () => Navigator.maybePop(context),
        onWrite: may ? write : null,
        more: rest,
      );
    }
    final born = a['born_on'] as String?, grown = Herd.growth(s, a);
    final months = born == null ? null : Calc.ageDays(placedOn: born, on: here.today) ~/ 30;
    return Sheet(
      title: TaskWords.animalName(a),
      under: under,
      icon: animalIcon(a),
      dairy: true,
      action: more,
      top: grown['last_g'] is int
          ? OnField(
              over: grown['guess'] == true ? tr('ওজন, আনুমানিক', 'Weight, a guess') : tr('ওজন', 'Weight'),
              words: Units.kg(grown['last_g'] as int),
            )
          : (months == null
                ? null
                : OnField(
                    over: tr('বয়স', 'Age'),
                    words: months >= 24
                        ? tr('${Say.number(months ~/ 12)} বছর', '${months ~/ 12} years')
                        : tr('${Say.number(months)} মাস', '$months months'),
                  )),
      foot: may ? Go(tr('এর কথা লিখুন', 'Write about it'), write, icon: 'ui/note-pencil') : null,
      children: [
        if (a['state'] == 'milking')
          Line(
            icon: 'farm/milk-can',
            title: tr('আজকের দুধ', 'Milk today'),
            under: held ? tr('ওষুধের মেয়াদ চলছে, বিক্রি নয়', 'A medicine is still working, not for sale') : null,
            held: held,
            value: milk == null ? tr('লেখা হয়নি', 'not written') : Units.litre(milk),
            onTap: here.can('daily') ? () => writeMilk(context) : null,
          ),
        if (a['sex'] == 'f' && !const {'calf', 'heifer'}.contains(a['state']) && a['calved_on'] == null)
          Line(
            icon: 'ui/info',
            title: tr('শেষ প্রসবের দিন লেখা নেই', 'Her last calving is not written'),
            under: tr('লিখলে তার চক্র ও দুধের রেখা দেখা যাবে', 'With it her turn and the line of her milk appear'),
            onTap: here.can('batch.open') ? () => open(context, AnimalPage(animal: a)) : null,
          ),
        for (final n in next) Line(icon: n.icon, title: n.title, value: n.day, valueColor: n.watch ? look.watch : null),
        ...rest,
      ],
    );
  }

  List<Widget> _rest(BuildContext context, Here here, Json a) {
    final s = here.farm, look = Look.of(context), laps = (a['laps'] as List? ?? const []).cast<Json>();
    final grown = Herd.growth(s, a), udder = Herd.lastEvent(a, 'udder'), score = Herd.lastEvent(a, 'score');
    final month = a['month'] is Map ? a['month'] as Map : const {}, life = Herd.life(s, a);
    final profit = here.can('see.money') ? Herd.profits(s).where((p) => p['id'] == id).firstOrNull : null;
    final waiting = here.list('calvings').where((c) => c['animal_id'] == id && c['placenta'] == 'waiting').lastOrNull;
    final mother = Herd.find(s, a['mother_id']), first = _firstService(s, a, grown);
    List<({int at, int value})> weeks(Json lap) => [
      for (final w in (lap['weeks'] as List).cast<List>()) (at: w[0] as int, value: w[1] as int),
    ];
    final sale = here.list('shares').where((x) => x['about_id'] == id).firstOrNull;
    final weights = (grown['weights'] as List? ?? const []).cast<List>();
    return [
      Portraits(id),
      if (waiting != null)
        Line(
          icon: 'ui/warning',
          title: tr('ফুল পড়েনি', 'The afterbirth is not out'),
          under: tr('২৪ ঘণ্টায় না পড়লে ডাক্তার ডাকুন', 'Call the vet if it is not out after 24 hours'),
          onTap: here.can('daily') ? () => placentaOut(context, waiting['id'] as String) : null,
        ),
      if (a['state'] == 'calf')
        Line(
          icon: 'farm/calf',
          title: tr('বাছুরের যত্ন', 'Care of the calf'),
          under: tr('শালদুধ, নাভি, ওজন, দুধ ছাড়ানো', 'First milk, navel, weight, weaning'),
          onTap: () => open(context, CalfPage(id)),
        ),
      if (first != null)
        Line(icon: 'farm/semen-straw', title: tr('প্রথম বীজের আগে', 'Before the first service'), under: first),
      if (laps.isNotEmpty && weeks(laps.first).length > 1) ...[
        Over(tr('দুধের রেখা', 'Line of the milk')),
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: 8),
          child: TwoLines(
            now: weeks(laps.first),
            before: laps.length > 1 ? weeks(laps[1]) : const [],
            value: (v) => Say.fixed(Calc.ratio([v], [100]), 1),
            from: tr('প্রসব', 'Calving'),
            to: tr('${Say.number(weeks(laps.first).last.at + 1)} সপ্তাহ', 'week ${weeks(laps.first).last.at + 1}'),
            words: tr(
              'দিনে গড় দুধ, সপ্তাহ ধরে। শেষ সপ্তাহে ${Units.litre(weeks(laps.first).last.value)}',
              'Average milk a day, by week. In the last week ${Units.litre(weeks(laps.first).last.value)}',
            ),
          ),
        ),
        Small(
          laps.length > 1
              ? tr(
                  'দিনে লিটার। মোটা রেখা এবার, কাটা রেখা আগের বার।',
                  'Litres a day. The full line is this time, the dashes the time before.',
                )
              : tr('দিনে লিটার, প্রসবের পর থেকে।', 'Litres a day since the calving.'),
        ),
      ],
      if (weights.length > 1) ...[
        Over(tr('ওজন', 'Weight')),
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: 8),
          child: TwoLines(
            now: [
              for (final w in weights)
                (at: Calc.ageDays(placedOn: weights.first[0] as String, on: w[0] as String), value: w[1] as int),
            ],
            value: (v) => Say.number(Calc.ratio([v], [1000])),
            zero: false,
            height: 150,
            from: Say.date(weights.first[0] as String),
            to: Say.date(weights.last[0] as String),
            words: tr(
              'ওজনের রেখা, এখন ${Units.kg(grown['last_g'] as int)}',
              'Line of the weight, now ${Units.kg(grown['last_g'] as int)}',
            ),
          ),
        ),
      ],
      if (grown['last_g'] != null)
        Line(
          icon: 'farm/weigh',
          title: grown['guess'] == true
              ? tr('শেষ ওজন, আনুমানিক', 'Last weight, a guess')
              : tr('শেষ ওজন', 'Last weight'),
          under: [
            Say.when(grown['last_on'] as String, here.today),
            if (grown['gain_g'] != null)
              tr('দিনে ${Say.number(grown['gain_g'] as int)} গ্রাম', '${Say.number(grown['gain_g'] as int)} g a day'),
            if (grown['stalled'] == true) tr('আর বাড়ছে না', 'not growing any more'),
          ].join(', '),
          value: Units.kg(grown['last_g'] as int),
          valueColor: grown['stalled'] == true ? look.watch : null,
          onTap: here.can('weigh') ? () => open(context, AnimalWeighPage(id)) : null,
        ),
      // A cow in milk eats for her milk.
      if (grown['kg_cost_p'] != null && (a['state'] != 'milking' || a['lot'] != null))
        Line(
          icon: 'ui/coins',
          title: tr('১ কেজি বাড়াতে খরচ', 'Cost of one kg gained'),
          under: tr(
            'কেনা দাম ছাড়া, প্রথম থেকে শেষ ওজন পর্যন্ত',
            'Without its price, from the first weighing to the last',
          ),
          value: Say.taka(grown['kg_cost_p'] as int),
        ),
      if (a['lot'] != null)
        Line(
          icon: 'farm/bull',
          title: a['lot'] as String,
          under: grown['target_g'] == null
              ? null
              : tr('লক্ষ্য ${Units.kg(grown['target_g'] as int)}', 'Target ${Units.kg(grown['target_g'] as int)}'),
          value: grown['days_left'] == null
              ? null
              : tr('বাকি ${Say.days(grown['days_left'] as int)}', '${Say.days(grown['days_left'] as int)} left'),
          onTap: () => open(context, const LotsOfCattlePage()),
        ),
      if (profit != null)
        Line(
          icon: 'ui/scales',
          title: tr('৩০ দিনে দিল', 'In 30 days she brought'),
          under: tr(
            'দুধ ${profit['milk_p'] == null ? Units.litre(profit['ml'] as int) : Say.taka(profit['milk_p'] as int, short: true)}, খাদ্য ${Say.taka(profit['feed_p'] as int, short: true)}, অন্য ${Say.taka(profit['other_p'] as int, short: true)}',
            'Milk ${profit['milk_p'] == null ? Units.litre(profit['ml'] as int) : Say.taka(profit['milk_p'] as int, short: true)}, feed ${Say.taka(profit['feed_p'] as int, short: true)}, other ${Say.taka(profit['other_p'] as int, short: true)}',
          ),
          value: profit['profit_p'] == null
              ? tr('দাম জানা নেই', 'no price yet')
              : Say.taka(profit['profit_p'] as int, short: true),
          valueColor: (profit['profit_p'] as int? ?? 0) < 0 ? look.alarm : null,
          onTap: () => open(context, const EarnersPage()),
        )
      else if ((month['ml'] as int? ?? 0) > 0)
        Line(
          icon: 'farm/milk-can',
          title: tr('৩০ দিনের দুধ', 'Milk in 30 days'),
          value: Units.litre(month['ml'] as int),
        ),
      if (udder != null) ...[
        Over(
          tr(
            'ওলান, ${Say.when(udder['on'] as String, here.today)}',
            'Udder, ${Say.when(udder['on'] as String, here.today)}',
          ),
        ),
        Padding(
          padding: const EdgeInsets.fromLTRB(20, 0, 20, 8),
          child: UdderPicture(
            {for (final q in HerdWords.quarters) q: udder[q] as int?},
            ink: look.soft,
            sheet: look.sheet,
          ),
        ),
      ],
      if (score != null)
        Line(
          icon: 'farm/cow',
          title: tr('শরীরের অবস্থা', 'Body condition'),
          under: HerdWords.score(Calc.ratio([score['x100'] as int], [100])),
          value: HerdWords.scoreSays(score['x100'] as int),
        ),
      if (sale != null)
        Line(
          icon: 'ui/share-network',
          title: tr('বিক্রির কার্ড চালু আছে', 'Its card for sale is open'),
          under: tr('${Say.date(sale['until'] as String)} পর্যন্ত', 'until ${Say.date(sale['until'] as String)}'),
          onTap: () => open(context, SaleCardPage(id)),
        ),
      Over(tr('পরিচয়', 'Who it is')),
      for (final (icon, words, value) in [
        ('farm/ear-tag', tr('ট্যাগ', 'Tag'), a['tag'] as String?),
        ('ui/contactless-payment', tr('চিপ বা RFID', 'Chip or RFID'), a['chip'] as String?),
        ('farm/cow', tr('জাত', 'Breed'), a['breed'] as String?),
        ('ui/calendar-blank', tr('জন্ম', 'Born'), a['born_on'] == null ? null : Say.date(a['born_on'] as String)),
        ('farm/cow', tr('মা', 'Mother'), mother == null ? null : TaskWords.animalName(mother)),
        ('farm/bull', tr('বাবা', 'Father'), a['father'] as String?),
        (
          'farm/barn',
          tr('গোয়াল', 'Barn'),
          here.find('units', a['unit_id'])?['name'] as String? ?? tr('ঠিক করা নেই', 'not set'),
        ),
        ('ui/users-three', tr('দল', 'Group'), HerdWords.group(Herd.group(s, a))),
      ])
        if (value != null) Line(icon: icon, title: words, value: value),
      if (life.isNotEmpty) ...[Over(tr('জীবনের রেখা', 'Its life')), LifeLine(life)],
      ...healthLines(context, id, animal: true),
      Notes(field: 'animal_id', id: id, dairy: true),
      const SizedBox(height: 16),
    ];
  }

  /// A heifer is served by weight and age, not by age alone. Only what the farm knows is said.
  static String? _firstService(Json s, Json a, Json grown) {
    if (a['state'] != 'heifer' || Herd.services(s, a['id'] as String).isNotEmpty) return null;
    final born = a['born_on'] as String?;
    return [
      born == null
          ? tr('জন্মের দিন লেখা নেই', 'her birth is not written')
          : tr(
              'বয়স ${Say.number(Calc.ageDays(placedOn: born, on: s['today'] as String) ~/ 30)} মাস',
              '${Calc.ageDays(placedOn: born, on: s['today'] as String) ~/ 30} months old',
            ),
      grown['last_g'] == null ? tr('ওজন লেখা নেই', 'no weight yet') : Units.kg(grown['last_g'] as int),
      tr('জাত ধরে ঠিক বয়স ও ওজন ডাক্তারকে জিজ্ঞেস করুন', 'ask the vet for the right age and weight of her breed'),
    ].join(', ');
  }

  void _more(BuildContext context, Json a) {
    final here = Here.read(context);
    showModalBottomSheet<void>(
      context: context,
      isScrollControlled: true,
      constraints: roomAbove(context),
      backgroundColor: Look.of(context).sheet,
      builder: (sheet) {
        void go(Widget page) {
          Navigator.pop(sheet);
          open(context, page);
        }

        return SafeArea(
          child: SingleChildScrollView(
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                const SizedBox(height: 10),
                if (here.can('batch.open'))
                  Line(
                    icon: 'ui/pencil-simple-line',
                    title: tr('তথ্য বদলান', 'Change'),
                    onTap: () => go(AnimalPage(animal: a)),
                  ),
                if (here.can('sell'))
                  Line(
                    icon: 'ui/share-network',
                    title: tr('বিক্রির কার্ড', 'Card for sale'),
                    under: tr('ছবি, ওজন ও দামের লিংক পাঠান', 'Send a link with photos, weight and price'),
                    onTap: () => go(SaleCardPage(id)),
                  ),
                if (here.can('see.production'))
                  Line(
                    icon: 'ui/file-pdf',
                    title: tr('পশুর ফাইল (PDF)', 'File of the animal (PDF)'),
                    under: tr('বিমা, ঋণ বা বিক্রির জন্য', 'For insurance, a loan or a sale'),
                    onTap: () {
                      Navigator.pop(sheet);
                      sharePaper(context, 'animal/$id', '${a['tag'] ?? a['name']}.pdf');
                    },
                  ),
                Line(
                  icon: 'ui/qr-code',
                  title: tr('QR ট্যাগ', 'QR tag'),
                  under: tr('ছাপিয়ে কানে বা খুঁটিতে লাগান', 'Print it for the ear or the stall'),
                  onTap: () => go(TagPage(id)),
                ),
                Line(
                  icon: 'ui/clock-counter-clockwise',
                  title: tr('কে কী লিখলেন', 'Who wrote what'),
                  last: true,
                  onTap: () => go(HistoryPage(about: id)),
                ),
                const SizedBox(height: 10),
              ],
            ),
          ),
        );
      },
    );
  }
}

/// Its whole life in one line, the newest on top.
class LifeLine extends StatefulWidget {
  const LifeLine(this.events, {super.key});

  final List<Json> events;

  @override
  State<LifeLine> createState() => _LifeLineState();
}

class _LifeLineState extends State<LifeLine> {
  static const _few = 8;
  bool _all = false;

  @override
  Widget build(BuildContext context) {
    final look = Look.of(context), here = Here.of(context);
    final shown = _all ? widget.events : widget.events.take(_few).toList();
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        for (final (i, e) in shown.indexed)
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 20),
            child: IntrinsicHeight(
              child: MergeSemantics(
                child: Row(
                  crossAxisAlignment: CrossAxisAlignment.stretch,
                  children: [
                    SizedBox(
                      width: 42,
                      child: CustomPaint(
                        painter: _StemPainter(look, first: i == 0, last: i == shown.length - 1),
                        child: Align(
                          alignment: const Alignment(0, -.5),
                          child: Container(
                            width: 36,
                            height: 36,
                            decoration: BoxDecoration(shape: BoxShape.circle, color: look.milk),
                            child: Center(child: Pic(e['icon'] as String, size: 22)),
                          ),
                        ),
                      ),
                    ),
                    const SizedBox(width: 12),
                    Expanded(
                      child: Padding(
                        padding: const EdgeInsets.symmetric(vertical: 10),
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(e['title'] as String, style: Words.strong.copyWith(color: look.ink)),
                            if ((e['under'] as String? ?? '') != '')
                              Text(e['under'] as String, style: Words.small.copyWith(color: look.soft)),
                          ],
                        ),
                      ),
                    ),
                    Padding(
                      padding: const EdgeInsets.only(top: 12, left: 8),
                      child: Text(
                        Say.when(e['on'] as String, here.today),
                        style: Words.small.copyWith(color: look.soft),
                      ),
                    ),
                  ],
                ),
              ),
            ),
          ),
        if (!_all && widget.events.length > _few)
          Padding(
            padding: const EdgeInsets.fromLTRB(16, 6, 16, 6),
            child: Quiet(
              tr('পুরো জীবন দেখুন (${Say.number(widget.events.length)}টি)', 'The whole life (${widget.events.length})'),
              () => setState(() => _all = true),
            ),
          ),
      ],
    );
  }
}

class _StemPainter extends CustomPainter {
  const _StemPainter(this.look, {required this.first, required this.last});

  final Look look;
  final bool first, last;

  @override
  void paint(Canvas canvas, Size size) => canvas.drawLine(
    Offset(size.width / 2, first ? size.height * .3 : 0),
    Offset(size.width / 2, last ? size.height * .3 : size.height),
    Paint()
      ..color = look.line
      ..strokeWidth = 3,
  );

  @override
  bool shouldRepaint(_StemPainter old) => old.first != first || old.last != last || old.look != look;
}

/// Everything that can be written about this animal, what fits its state first.
void writeAbout(BuildContext context, String id) {
  final here = Here.read(context), a = here.find('animals', id);
  if (a == null) return;
  final daily = here.can('daily'),
      look = here.can('look'),
      state = a['state'],
      cow = a['sex'] == 'f' && state != 'calf';
  final running = cow ? Herd.running(here.farm, id) : null, pregnant = running?['state'] == 'pregnant';
  final waiting = here.list('calvings').where((c) => c['animal_id'] == id && c['placenta'] == 'waiting').lastOrNull;
  final things = <(String, String, void Function())>[
    if (waiting != null && daily)
      ('ui/warning', tr('ফুল পড়েছে', 'The afterbirth is out'), () => placentaOut(context, waiting['id'] as String)),
    if (pregnant && daily) ('farm/calf', tr('প্রসব', 'Calving'), () => open(context, CalvePage(id))),
    if (pregnant && daily && state == 'milking')
      ('farm/milk-can', tr('দুধ শুকানো', 'Drying off'), () => open(context, DryPage(id))),
    if (running != null && !pregnant && look)
      ('ui/stethoscope', tr('গর্ভ পরীক্ষা', 'Pregnancy test'), () => open(context, CheckPage(id))),
    if (cow && !pregnant && daily) ...[
      ('farm/cow', tr('গরম হয়েছে', 'In heat'), () => open(context, HeatPage(id))),
      ('farm/semen-straw', tr('বীজ দেওয়া', 'Service'), () => open(context, ServePage(id))),
      ('farm/calf', tr('প্রসব', 'Calving'), () => open(context, CalvePage(id))),
      if (state == 'milking') ('farm/milk-can', tr('দুধ শুকানো', 'Drying off'), () => open(context, DryPage(id))),
    ],
    if (pregnant && look)
      ('ui/stethoscope', tr('আবার গর্ভ পরীক্ষা', 'Another pregnancy test'), () => open(context, CheckPage(id))),
    if (state == 'calf') ('farm/calf', tr('বাছুরের যত্ন', 'Care of the calf'), () => open(context, CalfPage(id))),
    if (here.can('weigh')) ('farm/weigh', tr('ওজন', 'Weight'), () => open(context, AnimalWeighPage(id))),
    if (cow && look) ('farm/drinker', tr('ওলান পরীক্ষা', 'Udder test'), () => open(context, UdderPage(id))),
    if (look && state != 'calf')
      ('farm/cow', tr('শরীরের অবস্থা', 'Body condition'), () => open(context, ScorePage(id))),
    if (daily) ('ui/camera', tr('ছবি বা কথা', 'Photo or spoken note'), () => addNote(context, {'animal_id': id})),
    if (running != null && look) ('ui/warning', tr('গর্ভপাত', 'She lost the calf'), () => loseCalf(context, id)),
    if (here.can('sell') || daily)
      ('ui/handshake', tr('বিক্রি, মৃত্যু বা চুরি', 'Sold, dead or stolen'), () => open(context, LeavePage(id))),
  ];
  showModalBottomSheet<void>(
    context: context,
    isScrollControlled: true,
    constraints: roomAbove(context),
    backgroundColor: Look.of(context).sheet,
    builder: (sheet) => SafeArea(
      child: SingleChildScrollView(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Over(TaskWords.animalName(a)),
            for (final (i, (icon, words, go)) in things.indexed)
              Line(
                icon: icon,
                title: words,
                last: i == things.length - 1,
                onTap: () {
                  Navigator.pop(sheet);
                  go();
                },
              ),
          ],
        ),
      ),
    ),
  );
}

/// Face and both sides, the three photos by which an animal is known again (F039).
class Portraits extends StatelessWidget {
  const Portraits(this.id, {super.key});

  final String id;

  static String name(String part) => switch (part) {
    'face' => tr('মুখ', 'Face'),
    'left' => tr('বাঁ পাশ', 'Left side'),
    _ => tr('ডান পাশ', 'Right side'),
  };

  /// The newest photo of each part, also one that is still on this phone.
  static Map<String, ({String id, bool sent})> of(Here here, String animal) {
    final found = <String, ({String id, bool sent})>{};
    // The newest stands first.
    for (final f in here.list('files')) {
      if (f['animal_id'] == animal && f['part'] != null) {
        found.putIfAbsent(f['part'] as String, () => (id: f['id'] as String, sent: true));
      }
    }
    for (final f in here.store.files(sent: false)) {
      if (f.about['animal_id'] == animal && f.about['part'] != null) found[f.about['part']!] = (id: f.id, sent: false);
    }
    return found;
  }

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), look = Look.of(context), have = of(here, id), may = here.can('daily');
    if (have.isEmpty && !may) return const SizedBox.shrink();
    return Padding(
      padding: const EdgeInsets.fromLTRB(16, 14, 16, 8),
      child: Row(
        children: [
          for (final part in const ['left', 'face', 'right'])
            Expanded(
              child: Padding(
                padding: const EdgeInsets.symmetric(horizontal: 4),
                child: Semantics(
                  button: true,
                  label: tr('ছবি: ${name(part)}', 'Photo: ${name(part)}'),
                  child: InkWell(
                    borderRadius: BorderRadius.circular(10),
                    onTap: have[part] != null
                        ? () => open(
                            context,
                            PhotoPage(have[part]!.id, name(part), onAgain: may ? () => _take(context, part) : null),
                          )
                        : (may ? () => _take(context, part) : null),
                    child: AspectRatio(
                      aspectRatio: 1,
                      child: ClipRRect(
                        borderRadius: BorderRadius.circular(10),
                        child: have[part] == null
                            ? Container(
                                decoration: BoxDecoration(
                                  borderRadius: BorderRadius.circular(10),
                                  color: look.ground,
                                  border: Border.all(color: look.line, width: 1.4),
                                ),
                                child: Center(
                                  child: FittedBox(
                                    fit: BoxFit.scaleDown,
                                    child: Column(
                                      children: [
                                        Pic('ui/camera', size: 26, color: look.soft),
                                        Text(name(part), style: Words.small.copyWith(color: look.soft)),
                                      ],
                                    ),
                                  ),
                                ),
                              )
                            : FarmPhoto(have[part]!.id, small: true, key: ValueKey(have[part]!.id)),
                      ),
                    ),
                  ),
                ),
              ),
            ),
        ],
      ),
    );
  }

  Future<void> _take(BuildContext context, String part) => takePhoto(context, {'animal_id': id, 'part': part});
}

/// Finds an animal by its tag (F040): with the camera, by NFC, or by a reader that types.
void findByTag(BuildContext context) => open(context, const TagFinder());

class TagFinder extends StatefulWidget {
  const TagFinder({super.key});

  @override
  State<TagFinder> createState() => _TagFinderState();
}

class _TagFinderState extends State<TagFinder> {
  final _text = TextEditingController();
  String? _missing;
  bool _listening = false;

  void _look(String text) {
    final here = Here.read(context), a = Herd.byTag(here.farm, text);
    if (a == null) {
      setState(() => _missing = text);
      return;
    }
    Navigator.of(context).pushReplacement(MaterialPageRoute<void>(builder: (_) => AnimalView(a['id'] as String)));
  }

  Future<void> _nfc() async {
    final words = tr('ট্যাগটি ফোনের পেছনে ধরুন', 'Hold the tag to the back of the phone');
    final tags = await Here.read(context).phone.tags(words: words);
    if (!mounted) return;
    if (tags == null) {
      return tell(context, tr('এই ফোনে NFC নেই বা বন্ধ আছে', 'This phone has no NFC, or it is turned off'));
    }
    setState(() => _listening = true);
    await for (final id in tags) {
      if (!mounted) return;
      _look(id);
      break;
    }
    if (mounted) setState(() => _listening = false);
  }

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context);
    return Sheet(
      title: tr('ট্যাগ স্ক্যান', 'Scan a tag'),
      icon: 'farm/ear-tag',
      dairy: true,
      children: [
        Line(
          icon: 'ui/qr-code',
          title: tr('ক্যামেরায় QR ট্যাগ', 'QR tag with the camera'),
          onTap: () => open(
            context,
            ScanPage(
              words: tr('কানের বা খুঁটির QR ক্যামেরার সামনে ধরুন।', 'Hold the QR of the ear or stall to the camera.'),
              onFound: _look,
            ),
          ),
        ),
        Line(
          icon: 'ui/contactless-payment',
          title: _listening
              ? tr('ট্যাগটি ফোনের পেছনে ধরুন', 'Hold the tag to the back of the phone')
              : tr('NFC ট্যাগ', 'NFC tag'),
          under: tr(
            'ফোন শুধু NFC পড়ে, সাধারণ পশুর RFID নয়',
            'A phone reads NFC only, not the usual RFID of livestock',
          ),
          onTap: _listening ? null : _nfc,
        ),
        Padding(
          padding: const EdgeInsets.only(top: 6),
          child: TextField(
            controller: _text,
            onSubmitted: _look,
            textInputAction: TextInputAction.search,
            style: Words.body.copyWith(color: Look.of(context).ink),
            decoration: InputDecoration(
              contentPadding: const EdgeInsets.symmetric(horizontal: 20, vertical: 18),
              labelText: tr('RFID রিডার বা হাতে লেখা নম্বর', 'Number from an RFID reader, or typed'),
              border: InputBorder.none,
            ),
          ),
        ),
        Small(
          tr(
            'যে RFID রিডার কিবোর্ডের মতো কাজ করে, সেটি Bluetooth বা তার দিয়ে জুড়ে ওপরের ঘরে চাপ দিয়ে স্ক্যান করুন।',
            'Connect an RFID reader that works like a keyboard, tap the field above and scan.',
          ),
        ),
        if (_missing != null)
          Empty(
            icon: 'ui/magnifying-glass',
            title: tr('এই ট্যাগের পশু নেই', 'No animal has this tag'),
            words: _missing!.startsWith(Herd.tagMark)
                ? tr('পশুটি বিক্রি হয়ে গেছে, বা অন্য খামারের।', 'It was sold, or belongs to another farm.')
                : tr(
                    'নম্বর: $_missing। পশুর তথ্যে "চিপ বা RFID নম্বর" ঘরে লিখে দিন।',
                    'Number: $_missing. Write it in the field "Chip or RFID" of the animal.',
                  ),
            go: _missing!.startsWith(Herd.tagMark) || !here.can('batch.open')
                ? null
                : tr('কোন পশুর, বেছে দিন', 'Choose its animal'),
            onGo: () => chooseAnimal(
              context,
              here.list('animals'),
              title: tr('ট্যাগটি কার?', 'Whose tag is it?'),
              go: (a) {
                here.write('animal.save', {
                  for (final k in const [
                    'id',
                    'species',
                    'sex',
                    'name',
                    'tag',
                    'breed',
                    'born_on',
                    'unit_id',
                    'mother_id',
                    'father',
                    'state',
                  ])
                    k: a[k],
                  'chip': _missing,
                });
                _look(_missing!);
              },
            ),
          ),
      ],
    );
  }
}
