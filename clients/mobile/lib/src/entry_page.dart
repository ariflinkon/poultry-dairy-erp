import 'package:farm_core/farm_core.dart';
import 'package:material_ui/material_ui.dart';

import 'cattle_forms.dart';
import 'form.dart';
import 'here.dart';
import 'look.dart';
import 'parts.dart';
import 'pay.dart';
import 'work.dart';

/// One of the forms that the phone and the web share (Forms in the core). It is saved on the phone at once.
class EntryPage extends StatefulWidget {
  const EntryPage(this.type, {super.key, this.given = const {}, this.under, this.day});

  final String type;
  final Json given;
  final String? under, day;

  @override
  State<EntryPage> createState() => _EntryPageState();
}

class _EntryPageState extends State<EntryPage> {
  late final Json _answers = Forms.start(Here.read(context).farm, widget.type, widget.given);
  late String _day = widget.day ?? Here.read(context).today;

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), form = Forms.of(here.farm, widget.type);
    final lacks = Forms.lacks(here.farm, widget.type, _answers);
    return Sheet(
      about: widget.type,
      title: form.title,
      under: widget.under,
      icon: form.icon,
      dairy: here.cattle && !here.birds,
      foot: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          if (lacks != null)
            Padding(
              padding: const EdgeInsets.only(bottom: 6),
              child: Text(
                tr('বাকি: $lacks', 'Still needed: $lacks'),
                textAlign: TextAlign.center,
                style: Words.small.copyWith(color: Look.of(context).soft),
              ),
            ),
          Go(
            tr('সেভ করুন', 'Save'),
            lacks != null
                ? null
                : () {
                    here.write(
                      widget.type,
                      Forms.data(here.farm, widget.type, _answers, id: Store.newId()),
                      day: form.dated && widget.given['id'] == null ? _day : null,
                    );
                    finish(context);
                  },
          ),
        ],
      ),
      children: [
        if (form.words != null) Small(form.words!),
        Asks(form.asks, _answers, () => setState(() {})),
        for (final n in Forms.notes(here.farm, widget.type, _answers))
          Line(icon: n.stop ? 'ui/warning' : 'ui/coins', title: n.words),
        // A line that is changed keeps its first day.
        if (form.dated && widget.given['id'] == null)
          DayRow(
            title: tr('কোন দিনের', 'Which day'),
            day: _day,
            today: here.today,
            onChanged: (d) => setState(() => _day = d),
          ),
        const SizedBox(height: 16),
      ],
    );
  }
}

/// The questions of a form, each as the row that fits it. The answers go straight into [answers].
class Asks extends StatelessWidget {
  const Asks(this.asks, this.answers, this.changed, {super.key});

  final List<Ask> asks;
  final Json answers;
  final VoidCallback changed;

  void _set(String key, Object? value) {
    value == null ? answers.remove(key) : answers[key] = value;
    changed();
  }

  @override
  Widget build(BuildContext context) => Column(
    crossAxisAlignment: CrossAxisAlignment.stretch,
    children: [
      for (final q in asks)
        if (q.asked(answers)) _one(context, q),
    ],
  );

  Widget _one(BuildContext context, Ask q) {
    final here = Here.of(context), v = answers[q.key], optional = tr('না দিলেও চলে', 'Optional');
    List<Choice<String>> named(Iterable<Json> list, String Function(Json x) icon) => [
      for (final x in list) (value: x['id'] as String, words: x['name'] as String? ?? '', icon: icon(x)),
    ];
    Widget one(List<Choice<String>> choices, {String? title}) => PickRow<String>(
      title: title ?? q.title,
      choices: choices,
      chosen: {?v as String?},
      // A second tap takes an answer back that need not be there.
      onTap: (x) => _set(q.key, !q.must && x == v ? null : x),
    );
    switch (q.kind) {
      case 'known':
        final line = Forms.known(here.farm, q.of!).where((k) => k['id'] == v).firstOrNull;
        return Line(
          icon: 'ui/list-checks',
          title: q.title,
          under: line == null ? q.hint : '${line['source']}',
          value: line == null ? optional : '${line['name']}',
          valueColor: line == null ? Look.of(context).soft : null,
          onTap: () async {
            final id = await Navigator.push<String>(context, MaterialPageRoute(builder: (_) => _KnownPage(q)));
            if (id == null) return;
            for (final MapEntry(:key, :value) in Forms.fill(
              here.farm,
              q.of == 'medicine' ? 'treatment.save' : 'nutrient.save',
              id,
            ).entries) {
              value == null ? answers.remove(key) : answers[key] = value;
            }
            changed();
          },
        );
      case 'text' || 'long':
        // A line of the list writes into the fields, so they begin anew with it.
        return _TextAnswer(
          key: ValueKey('${q.key} ${answers['known']}'),
          q,
          v as String? ?? '',
          (text) => _set(q.key, text),
        );
      case 'number' || 'qty':
        final of = answers[q.of];
        final measure = q.kind == 'number'
            ? (unit: q.unit, places: q.places)
            : Forms.measure(q.of == 'kind' ? {'kind': of} : here.find('items', of));
        return NumberRow(
          title: q.title,
          under: q.hint,
          icon: q.icon ?? 'ui/scales',
          unit: measure.unit,
          places: measure.places,
          must: q.must,
          value: v as int?,
          onChanged: (n) => _set(q.key, n),
        );
      case 'pick':
        return one([for (final c in q.choices) (value: c.value, words: c.words, icon: c.icon)]);
      case 'many':
        final chosen = {...(v as List? ?? const []).cast<String>()};
        return PickRow<String>(
          title: q.title,
          many: true,
          choices: [for (final c in q.choices) (value: c.value, words: c.words, icon: c.icon)],
          chosen: chosen,
          onTap: (x) => _set(q.key, [...(chosen.contains(x) ? (chosen..remove(x)) : (chosen..add(x)))]),
        );
      case 'yes':
        return PickRow<bool>(
          title: q.hint == null ? q.title : '${q.title} ${q.hint}',
          choices: [
            (value: true, words: tr('হ্যাঁ', 'Yes'), icon: null),
            (value: false, words: tr('না', 'No'), icon: null),
          ],
          chosen: {?v as bool?},
          onTap: (x) => _set(q.key, x == v ? null : x),
        );
      case 'checks':
        final all = {...(v as Map? ?? const {}).cast<String, dynamic>()};
        return Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            for (final c in q.choices)
              PickRow<bool>(
                title: c.words,
                choices: [
                  (value: true, words: tr('ঠিক আছে', 'In order'), icon: null),
                  (value: false, words: tr('ঠিক নেই', 'Not in order'), icon: null),
                ],
                chosen: {?all[c.value] as bool?},
                onTap: (x) {
                  all[c.value] == x ? all.remove(c.value) : all[c.value] = x;
                  _set(q.key, all);
                },
              ),
          ],
        );
      case 'day' || 'ahead' || 'any':
        return _DayAnswer(q, v as String?, (d) => _set(q.key, d));
      case 'choose':
        final now = q.choices.where((c) => c.value == v).firstOrNull;
        return Line(
          icon: q.icon ?? 'ui/list-checks',
          title: q.title,
          under: q.choices.isEmpty
              ? tr('বেছে নেওয়ার কিছু নেই', 'There is nothing to choose from')
              : now?.words ?? q.hint,
          value: now == null ? (q.must ? tr('বেছে দিন', 'Choose') : optional) : tr('বদলান', 'Change'),
          valueColor: now == null && q.must ? Look.of(context).watch : Look.of(context).soft,
          onTap: q.choices.isEmpty
              ? null
              : () => showModalBottomSheet<void>(
                  context: context,
                  isScrollControlled: true,
                  constraints: roomAbove(context),
                  backgroundColor: Look.of(context).sheet,
                  builder: (sheet) => SafeArea(
                    child: ListView(
                      shrinkWrap: true,
                      children: [
                        Over(q.title),
                        for (final c in q.choices)
                          Line(
                            icon: c.value == v ? 'ui/check-circle' : q.icon ?? 'ui/storefront',
                            title: c.words,
                            last: c == q.choices.last,
                            onTap: () {
                              Navigator.pop(sheet);
                              _set(q.key, c.value);
                            },
                          ),
                      ],
                    ),
                  ),
                ),
        );
      case 'party':
        return PartyRow(kind: q.of ?? 'other', chosen: v as String?, must: q.must, onChanged: (p) => _set(q.key, p));
      case 'unit':
        final units = here.list('units');
        return units.isEmpty
            ? const SizedBox.shrink()
            : one(named(units, (u) => u['type'] == 'shed' ? 'farm/shed' : 'farm/barn'));
      case 'batch':
        final batches = here.list('batches');
        return batches.isEmpty ? const SizedBox.shrink() : one(named(batches, (b) => Kinds.icon(b['kind'] as String)));
      case 'about':
        final batches = here.list('batches'), animals = here.list('animals'), animal = here.find('animals', v);
        return Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            if (batches.isNotEmpty) one(named(batches, (b) => Kinds.icon(b['kind'] as String))),
            if (animals.isNotEmpty)
              Line(
                icon: 'farm/cow',
                title: batches.isEmpty ? q.title : tr('অথবা একটি পশু', 'Or an animal'),
                value: animal == null
                    ? (q.must && v == null ? tr('বেছে দিন', 'Choose') : optional)
                    : TaskWords.animalName(animal),
                valueColor: animal == null ? Look.of(context).soft : null,
                onTap: () async {
                  final found = await _chooseAnimals(context, {?animal?['id'] as String?}, many: false);
                  if (found != null) _set(q.key, found.firstOrNull);
                },
              ),
          ],
        );
      case 'animals':
        final chosen = {...(v as List? ?? const []).cast<String>()};
        return Line(
          icon: 'farm/cow',
          title: q.title,
          value: chosen.isEmpty ? tr('বেছে দিন', 'Choose') : birds(chosen.length),
          valueColor: chosen.isEmpty ? Look.of(context).watch : null,
          onTap: () async {
            final found = await _chooseAnimals(context, chosen, many: true);
            if (found != null) _set(q.key, [...found]);
          },
        );
      case 'item':
        // Medicine and vaccine stand together in one cupboard, but each form asks for its own.
        final items = here.list('items').where((i) => q.of == null || i['kind'] == q.of);
        return Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            if (items.isNotEmpty) one(named(items, (i) => itemIcon('${i['kind']}'))),
            if (here.can('buy'))
              Line(
                icon: 'ui/plus',
                title: items.isEmpty ? q.title : tr('অন্য কিছু', 'Something else'),
                under: tr('মজুদে নতুন নাম যোগ করুন', 'Add a new name to the store'),
                onTap: () => open(context, EntryPage('item.save', given: {'kind': ?q.of})),
              ),
          ],
        );
      case 'pay':
        final now = (v as Map? ?? const {}).cast<String, dynamic>();
        final pay = Pay()
          ..way = now['way'] as String? ?? 'all'
          ..account = now['account'] as String? ?? 'cash'
          ..paid = now['paid'] as int?
          ..party = now['party'] as String?;
        return PayPart(
          pay,
          amount: answers[q.of] as int? ?? 0,
          kind: const {'amount_p'}.contains(q.of) ? 'buyer' : 'dealer',
          onChanged: () => _set(q.key, {'way': pay.way, 'account': pay.account, 'paid': pay.paid, 'party': pay.party}),
        );
      case 'lines':
        return _LineAnswers(q, [...(v as List? ?? const []).cast<Json>()], (list) => _set(q.key, list));
    }
    throw StateError(q.kind);
  }
}

/// The approved list, by name.
class _KnownPage extends StatefulWidget {
  const _KnownPage(this.ask);

  final Ask ask;

  @override
  State<_KnownPage> createState() => _KnownPageState();
}

class _KnownPageState extends State<_KnownPage> {
  final _find = TextEditingController();

  @override
  void dispose() {
    _find.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final text = _find.text.trim().toLowerCase(), all = Forms.known(Here.of(context).farm, widget.ask.of!);
    final shown = all.where((k) => '${k['name']} ${k['maker'] ?? ''}'.toLowerCase().contains(text)).take(100);
    return Sheet(
      title: widget.ask.title,
      icon: 'ui/list-checks',
      children: [
        TextRow(title: tr('নাম লিখে খুঁজুন', 'Type to find it'), text: _find, onChanged: (_) => setState(() {})),
        for (final k in shown)
          Line(
            icon: itemIcon(widget.ask.of == 'medicine' ? 'medicine' : 'feed'),
            title: '${k['name']}',
            under: [k['maker'], tr('সূত্র: ${k['source']}', 'Source: ${k['source']}')].nonNulls.join('\n'),
            onTap: () => Navigator.pop(context, k['id'] as String),
          ),
        if (shown.isEmpty)
          Small(tr('এই নামে কিছু নেই। ফিরে গিয়ে নিজে লিখুন।', 'Nothing by this name. Go back and write it yourself.')),
      ],
    );
  }
}

String itemIcon(String kind) => switch (kind) {
  'medicine' => 'farm/syringe',
  'vaccine' => 'farm/vial',
  'semen' => 'farm/semen-straw',
  'feed' => 'farm/feed-sack',
  _ => 'ui/recycle',
};

class _TextAnswer extends StatefulWidget {
  const _TextAnswer(this.ask, this.text, this.onChanged, {super.key});

  final Ask ask;
  final String text;
  final ValueChanged<String> onChanged;

  @override
  State<_TextAnswer> createState() => _TextAnswerState();
}

class _TextAnswerState extends State<_TextAnswer> {
  late final _text = TextEditingController(text: widget.text);

  @override
  void dispose() {
    _text.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => TextRow(
    title: widget.ask.title,
    hint: widget.ask.hint,
    text: _text,
    lines: widget.ask.kind == 'long' ? 5 : 1,
    phone: widget.ask.key == 'phone',
    onChanged: widget.onChanged,
  );
}

class _DayAnswer extends StatelessWidget {
  const _DayAnswer(this.ask, this.day, this.onChanged);

  final Ask ask;
  final String? day;
  final ValueChanged<String> onChanged;

  @override
  Widget build(BuildContext context) {
    final today = Here.of(context).today, now = DateTime.parse(today);
    return Line(
      icon: 'ui/calendar-blank',
      title: ask.title,
      under: ask.hint,
      value: day == null
          ? (ask.must ? tr('বেছে দিন', 'Choose') : tr('না দিলেও চলে', 'Optional'))
          : Say.when(day!, today),
      valueColor: day == null ? (ask.must ? Look.of(context).watch : Look.of(context).soft) : null,
      onTap: () async {
        final first = ask.kind == 'ahead' ? now : now.subtract(const Duration(days: 3 * 366));
        final last = ask.kind == 'day' ? now : now.add(const Duration(days: 5 * 366));
        var at = DateTime.parse(day ?? today);
        if (at.isBefore(first)) at = first;
        if (at.isAfter(last)) at = last;
        final picked = await showDatePicker(context: context, initialDate: at, firstDate: first, lastDate: last);
        if (picked != null) onChanged(picked.toIso8601String().substring(0, 10));
      },
    );
  }
}

/// Lines of an order, a recipe or a ration: each opens its own small sheet.
class _LineAnswers extends StatelessWidget {
  const _LineAnswers(this.ask, this.lines, this.onChanged);

  final Ask ask;
  final List<Json> lines;
  final ValueChanged<List<Json>> onChanged;

  String _words(Here here, Json l) {
    final item = here.find('items', l['item_id']);
    return [
      l['name'] ?? item?['name'],
      if (l['on'] is String) Say.date(l['on'] as String),
      for (final q in ask.lines)
        if (l[q.key] case final int n)
          q.kind == 'qty'
              ? Forms.amount(item, n)
              : (q.unit == Forms.taka ? Say.taka(n, short: true) : '${NumberRow.show(n, q.places)} ${q.unit}'),
    ].nonNulls.join(', ');
  }

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context);
    Future<void> edit(int? at) async {
      final done = await showModalBottomSheet<({Json? line})>(
        context: context,
        isScrollControlled: true,
        constraints: roomAbove(context),
        backgroundColor: Look.of(context).sheet,
        builder: (_) => _LineSheet(ask, at == null ? {} : {...lines[at]}, old: at != null),
      );
      if (done == null) return;
      final list = [...lines];
      if (done.line == null) {
        list.removeAt(at!);
      } else {
        at == null ? list.add(done.line!) : list[at] = done.line!;
      }
      onChanged(list);
    }

    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Over(ask.title),
        for (final (i, l) in lines.indexed) Line(icon: 'ui/list-checks', title: _words(here, l), onTap: () => edit(i)),
        Line(icon: 'ui/plus', title: tr('একটি লাইন যোগ করুন', 'Add a line'), onTap: () => edit(null)),
      ],
    );
  }
}

class _LineSheet extends StatefulWidget {
  const _LineSheet(this.ask, this.line, {required this.old});

  final Ask ask;
  final Json line;
  final bool old;

  @override
  State<_LineSheet> createState() => _LineSheetState();
}

class _LineSheetState extends State<_LineSheet> {
  @override
  Widget build(BuildContext context) {
    final lacks = Forms.lacking(widget.ask.lines, widget.line);
    return SafeArea(
      child: Padding(
        padding: EdgeInsets.only(bottom: MediaQuery.viewInsetsOf(context).bottom),
        child: SingleChildScrollView(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Over(widget.ask.title),
              Asks(widget.ask.lines, widget.line, () => setState(() {})),
              if (widget.old)
                Line(
                  icon: 'ui/trash',
                  title: tr('এই লাইন বাদ দিন', 'Take this line out'),
                  onTap: () => Navigator.pop(context, (line: null)),
                ),
              Padding(
                padding: const EdgeInsets.all(16),
                child: Go(
                  tr('ঠিক আছে', 'Done'),
                  lacks == null ? () => Navigator.pop(context, (line: widget.line)) : null,
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

/// Animals picked from the whole herd, by name, tag or group.
Future<Set<String>?> _chooseAnimals(BuildContext context, Set<String> chosen, {required bool many}) =>
    showModalBottomSheet<Set<String>>(
      context: context,
      isScrollControlled: true,
      constraints: roomAbove(context),
      backgroundColor: Look.of(context).sheet,
      builder: (_) => _AnimalSheet({...chosen}, many: many),
    );

class _AnimalSheet extends StatefulWidget {
  const _AnimalSheet(this.chosen, {required this.many});

  final Set<String> chosen;
  final bool many;

  @override
  State<_AnimalSheet> createState() => _AnimalSheetState();
}

class _AnimalSheetState extends State<_AnimalSheet> {
  final _find = TextEditingController();

  @override
  void dispose() {
    _find.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), all = here.list('animals'), text = _find.text.trim().toLowerCase();
    final shown = [
      for (final a in all)
        if (text.isEmpty || '${a['name'] ?? ''} ${a['tag'] ?? ''}'.toLowerCase().contains(text)) a,
    ];
    return SafeArea(
      child: Padding(
        padding: EdgeInsets.only(bottom: MediaQuery.viewInsetsOf(context).bottom),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            if (all.length > 8)
              TextRow(title: tr('নাম বা ট্যাগ', 'Name or tag'), text: _find, onChanged: (_) => setState(() {})),
            Flexible(
              child: ListView(
                shrinkWrap: true,
                children: [
                  if (widget.many && shown.length > 1)
                    Line(
                      icon: 'ui/list-checks',
                      title: tr('সবগুলো', 'All of these'),
                      value: birds(shown.length),
                      onTap: () => setState(() => widget.chosen.addAll([for (final a in shown) a['id'] as String])),
                    ),
                  for (final a in shown)
                    Line(
                      icon: animalIcon(a),
                      title: TaskWords.animalName(a),
                      // The weight stands here because a dose often follows it.
                      under: [
                        StateWords.animal('${a['state']}'),
                        if (Herd.weight(a) case final int g) Units.kg(g),
                      ].join(', '),
                      value: widget.chosen.contains(a['id']) ? tr('বাছা হয়েছে', 'Chosen') : null,
                      onTap: () {
                        final id = a['id'] as String;
                        if (!widget.many) return Navigator.pop(context, {id});
                        setState(() => widget.chosen.contains(id) ? widget.chosen.remove(id) : widget.chosen.add(id));
                      },
                    ),
                ],
              ),
            ),
            if (widget.many)
              Padding(
                padding: const EdgeInsets.all(16),
                child: Go(tr('ঠিক আছে', 'Done'), () => Navigator.pop(context, widget.chosen)),
              ),
          ],
        ),
      ),
    );
  }
}
