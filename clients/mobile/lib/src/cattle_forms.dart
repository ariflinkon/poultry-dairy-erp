import 'package:farm_core/farm_core.dart';
import 'package:flutter/services.dart';
import 'package:material_ui/material_ui.dart';
import 'package:url_launcher/url_launcher.dart';

import 'form.dart';
import 'here.dart';
import 'look.dart';
import 'parts.dart';
import 'pay.dart';
import 'signs/body.dart';
import 'work.dart';

/// 14:05 in Dhaka.
String clockNow(Here here) {
  final minute = (here.store.now + 6 * 3600) % 86400 ~/ 60;
  return clockOf(minute);
}

String clockOf(int minute) => '${'${minute ~/ 60}'.padLeft(2, '0')}:${'${minute % 60}'.padLeft(2, '0')}';
int minuteOf(String time) => int.parse(time.substring(0, 2)) * 60 + int.parse(time.substring(3));

String? said(TextEditingController t) => t.text.trim().isEmpty ? null : t.text.trim();

void callVet(BuildContext context) {
  final phone = Here.read(context).setting('vet_phone') as String?;
  if (phone != null) launchUrl(Uri(scheme: 'tel', path: phone));
}

/// The number of the vet, one tap away where it matters.
class VetLine extends StatelessWidget {
  const VetLine({super.key, this.last = false, this.change = false});

  /// With [change] a tap asks for the number instead of calling it.
  final bool last, change;

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), phone = here.setting('vet_phone') as String?;
    if (phone == null && !here.can('farm.manage')) return const SizedBox.shrink();
    return Line(
      icon: 'ui/phone',
      title: phone == null
          ? tr('ডাক্তারের নম্বর লিখে রাখুন', 'Write the number of your vet')
          : (change ? tr('ডাক্তারের ফোন', 'Phone of the vet') : tr('ডাক্তারকে ফোন', 'Call the vet')),
      value: phone == null ? null : Say.digits(phone),
      last: last,
      onTap: phone == null || change ? () => _askPhone(context) : () => callVet(context),
    );
  }

  static void _askPhone(BuildContext context) {
    final text = TextEditingController();
    showModalBottomSheet<void>(
      context: context,
      isScrollControlled: true,
      constraints: roomAbove(context),
      backgroundColor: Look.of(context).sheet,
      builder: (sheet) => SafeArea(
        child: Padding(
          padding: EdgeInsets.only(bottom: MediaQuery.viewInsetsOf(sheet).bottom),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              TextRow(title: tr('ডাক্তারের ফোন', 'Phone of the vet'), text: text, phone: true),
              Padding(
                padding: const EdgeInsets.all(16),
                child: Go(tr('সেভ করুন', 'Save'), () {
                  if (text.text.trim().isNotEmpty) {
                    Here.read(context).write('farm.save', {
                      'settings': {'vet_phone': text.text.trim()},
                    });
                  }
                  Navigator.pop(sheet);
                }),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class TimeRow extends StatelessWidget {
  const TimeRow({super.key, required this.title, required this.time, required this.onChanged});

  final String title, time;
  final ValueChanged<String> onChanged;

  @override
  Widget build(BuildContext context) => Line(
    icon: 'ui/clock-counter-clockwise',
    title: title,
    value: Say.clock(time),
    onTap: () async {
      final now = minuteOf(time);
      final t = await showTimePicker(
        context: context,
        initialTime: TimeOfDay(hour: now ~/ 60, minute: now % 60),
      );
      if (t != null) onChanged(clockOf(t.hour * 60 + t.minute));
    },
  );
}

/// Quiet words under a part of a form: where a number comes from, or what to look at.
class Small extends StatelessWidget {
  const Small(this.words, {super.key});

  final String words;

  @override
  Widget build(BuildContext context) => Padding(
    padding: const EdgeInsets.fromLTRB(20, 10, 20, 8),
    child: Text(words, style: Words.small.copyWith(color: Look.of(context).soft)),
  );
}

/// Steps of a list, numbered, because their order matters.
class Steps extends StatelessWidget {
  const Steps(this.steps, {super.key, this.numbered = true});

  final List<String> steps;
  final bool numbered;

  @override
  Widget build(BuildContext context) {
    final look = Look.of(context);
    return Padding(
      padding: const EdgeInsets.fromLTRB(20, 4, 20, 10),
      child: Column(
        children: [
          for (final (i, s) in steps.indexed)
            Padding(
              padding: const EdgeInsets.symmetric(vertical: 6),
              child: Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  SizedBox(
                    width: 30,
                    child: numbered
                        ? Text(Say.number(i + 1), style: Words.strong.copyWith(color: look.blue))
                        : Pic('ui/check', size: 20, color: look.blue),
                  ),
                  Expanded(
                    child: Text(s, style: Words.body.copyWith(color: look.ink)),
                  ),
                ],
              ),
            ),
        ],
      ),
    );
  }
}

/// She is in heat (F051): the signs, the next time, and when to serve her.
class HeatPage extends StatefulWidget {
  const HeatPage(this.id, {super.key});

  final String id;

  @override
  State<HeatPage> createState() => _HeatPageState();
}

class _HeatPageState extends State<HeatPage> {
  late String _day = Here.read(context).today, _time = clockNow(Here.read(context));
  final _signs = <String>{};

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), a = here.find('animals', widget.id);
    if (a == null) return const Gone();
    final rules = Herd.rules(settingsOf(here), a['species'] as String), turn = Herd.turn(here.farm, a);
    final best = Calc.serveAt(seen: _day, minute: minuteOf(_time));
    final waited = a['calved_on'] == null ? null : Calc.ageDays(placedOn: a['calved_on'] as String, on: _day);
    return Sheet(
      about: 'cow.heat',
      title: tr('গরম হয়েছে', 'In heat'),
      under: TaskWords.animalName(a),
      icon: animalIcon(a),
      dairy: true,
      top: waited != null && waited < rules.wait
          ? OnField(
              over: tr('প্রসবের পর ${Say.days(waited)}', '${Say.days(waited)} after calving'),
              words: tr('এখনও বিশ্রামের সময়, পরের গরমে বীজ দিন', 'She still rests. Serve her at the next heat'),
            )
          : OnField(
              over: tr('বীজ দেওয়ার ভালো সময়', 'Good time to serve her'),
              words: '${Say.when(best.on, here.today)}, ${Say.clock(clockOf(best.minute))}',
            ),
      foot: Go(tr('সেভ করুন', 'Save'), () {
        here.write('cow.heat', {'animal_id': widget.id, 'time': _time, 'signs': _signs.toList()}, day: _day);
        finish(context);
      }),
      children: [
        if (turn['pregnant'] == true)
          Line(
            icon: 'ui/warning',
            title: tr('লেখা আছে সে গাভিন', 'She is written as pregnant'),
            under: tr(
              'ডাক্তার দিয়ে আবার পরীক্ষা করান, তার আগে বীজ দেবেন না',
              'Have the vet test her again before any service',
            ),
          )
        else if (turn['served_on'] != null)
          Line(
            icon: 'farm/semen-straw',
            title: tr('আগের বীজ ধরেনি', 'The last service did not take'),
            under: tr(
              '${Say.date(turn['served_on'] as String)}-এর বীজ, সেভ করলে "ফিরেছে" লেখা হবে',
              'Of ${Say.date(turn['served_on'] as String)}; saving writes that she came back',
            ),
          ),
        PickRow<String>(
          many: true,
          title: tr('কী দেখলেন?', 'What did you see?'),
          choices: [for (final s in HerdWords.signs) (value: s, words: HerdWords.sign(s), icon: null)],
          chosen: _signs,
          onTap: (s) => setState(() => _signs.contains(s) ? _signs.remove(s) : _signs.add(s)),
        ),
        DayRow(
          title: tr('কোন দিন', 'Which day'),
          day: _day,
          today: here.today,
          onChanged: (d) => setState(() => _day = d),
        ),
        TimeRow(
          title: tr('প্রথম কখন দেখলেন', 'First seen at'),
          time: _time,
          onChanged: (t) => setState(() => _time = t),
        ),
        Line(
          icon: 'ui/calendar-blank',
          title: tr('পরের গরমের সম্ভাব্য দিন', 'Next heat expected'),
          value: rules.cycle == null
              ? tr('চক্রের দিন লেখা নেই', 'cycle not written')
              : Say.when(Calc.addDays(_day, rules.cycle!), here.today),
          last: true,
        ),
        Small(
          tr(
            'সময়টি প্রথম লক্ষণ দেখার ১২ ঘণ্টা পর ধরে। দাঁড়িয়ে থাকাই সবচেয়ে নিশ্চিত লক্ষণ। সূত্র: Western Canadian Dairy Seminar, 1997। টেকনিশিয়ান অন্য সময় বললে তার কথা শুনুন।',
            'The time is 12 hours after the first sign. Standing to be mounted is the surest one. Source: Western Canadian Dairy Seminar, 1997. Follow your technician when they say otherwise.',
          ),
        ),
      ],
    );
  }
}

Map settingsOf(Here here) => switch ((here.farm['farm'] as Json)['settings']) {
  final Map m => m,
  _ => const {},
};

/// What the page says first, on its field.
class OnField extends StatelessWidget {
  const OnField({super.key, required this.over, required this.words});

  final String over, words;

  @override
  Widget build(BuildContext context) {
    final on = Look.of(context).onField;
    return Padding(
      padding: const EdgeInsets.fromLTRB(20, 14, 20, 0),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(over, style: Words.body.copyWith(color: on)),
          const SizedBox(height: 4),
          Text(words, style: Words.big.copyWith(color: on)),
        ],
      ),
    );
  }
}

/// A service (F052): by straw or by a bull, by whom, what it cost, and a warning when the bull is near kin.
class ServePage extends StatefulWidget {
  const ServePage(this.id, {super.key});

  final String id;

  @override
  State<ServePage> createState() => _ServePageState();
}

class _ServePageState extends State<ServePage> {
  final _sire = TextEditingController(), _breed = TextEditingController();
  late String _day = Here.read(context).today, _time = clockNow(Here.read(context));
  String _way = 'straw';
  String? _bull, _straw, _by;
  int? _cost;
  final _pay = Pay();

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), a = here.find('animals', widget.id);
    if (a == null) return const Gone();
    final bulls = here
        .list('animals')
        .where((b) => b['sex'] == 'm' && b['state'] != 'calf' && b['species'] == a['species'])
        .toList();
    final straws = here.list('items').where((i) => i['kind'] == 'semen').toList();
    final bull = _way == 'bull' ? here.find('animals', _bull) : null;
    final kin = Herd.kin(here.farm, a, sire: said(_sire), sireId: bull?['id'] as String?),
        turn = Herd.turn(here.farm, a);
    final rules = Herd.rules(settingsOf(here), a['species'] as String), pays = here.can('expense');
    final cost = _cost ?? 0;
    return Sheet(
      about: 'cow.serve',
      title: tr('বীজ দেওয়া', 'Service'),
      under: TaskWords.animalName(a),
      icon: 'farm/semen-straw',
      dairy: true,
      top: rules.gestation == null
          ? null
          : OnField(
              over: tr('গর্ভ ধরলে সম্ভাব্য প্রসব', 'If she takes, she calves about'),
              words: Say.date(Calc.addDays(_day, rules.gestation!)),
            ),
      foot: Go(
        tr('সেভ করুন', 'Save'),
        turn['pregnant'] == true ||
                (_way == 'bull' && bull == null && said(_sire) == null) ||
                (cost > 0 && pays && !_pay.ok(cost))
            ? null
            : () async {
                if (kin != null) {
                  final go = await sure(
                    context,
                    title: HerdWords.kin(kin),
                    words: tr(
                      'কাছের আত্মীয়ের বাচ্চা দুর্বল ও রোগা হতে পারে। অন্য ষাঁড় বা অন্য বীজ নিন।',
                      'Calves of close kin may be weak and sick. Take another bull or straw.',
                    ),
                    yes: tr('দেওয়া হয়ে গেছে, লিখে রাখি', 'It is done already, write it'),
                    no: tr('ফিরে যাই', 'Go back'),
                    alarm: true,
                  );
                  if (!go || !context.mounted) return;
                }
                here.write('cow.serve', {
                  'id': Store.newId(),
                  'animal_id': widget.id,
                  'time': _time,
                  'way': _way,
                  'sire': bull == null ? said(_sire) : TaskWords.animalName(bull),
                  if (bull != null) 'sire_id': bull['id'],
                  'breed': bull == null ? said(_breed) : bull['breed'],
                  'technician_id': ?_by,
                  if (_way == 'straw' && _straw != null) 'item_id': _straw,
                  if (cost > 0) ...{'cost_p': cost, if (pays) ..._pay.data(cost)..remove('party_id')},
                }, day: _day);
                finish(context);
              },
      ),
      children: [
        if (turn['pregnant'] == true)
          Line(
            icon: 'ui/warning',
            title: tr('সে গাভিন, বীজ দেওয়া যাবে না', 'She is pregnant and cannot be served'),
            under: tr('ভুল হলে আগে গর্ভ পরীক্ষার ফল লিখুন', 'If that is wrong, write a new pregnancy test first'),
          ),
        PickRow<String>(
          choices: [
            (value: 'straw', words: tr('কৃত্রিম বীজ', 'By straw'), icon: 'farm/semen-straw'),
            (
              value: 'bull',
              words: _male(a['species'] as String),
              icon: a['species'] == 'goat' ? 'farm/goat' : 'farm/bull',
            ),
          ],
          chosen: {_way},
          onTap: (w) => setState(() => _way = w),
        ),
        if (_way == 'bull' && bulls.isNotEmpty)
          PickRow<String>(
            title: tr('খামারের কোনটি?', 'Which one of the farm?'),
            choices: [
              for (final b in bulls) (value: b['id'] as String, words: TaskWords.animalName(b), icon: animalIcon(b)),
            ],
            chosen: {?_bull},
            onTap: (b) => setState(() => _bull = _bull == b ? null : b),
          ),
        if (bull == null) ...[
          TextRow(
            title: _way == 'straw'
                ? tr('ষাঁড়ের নাম বা স্ট্র নম্বর', 'Name of the bull or number of the straw')
                : tr('বাইরের ষাঁড়ের নাম', 'Name of a bull from outside'),
            hint: tr('স্ট্রর গায়ে লেখা থাকে', 'It is written on the straw'),
            text: _sire,
            onChanged: (_) => setState(() {}),
          ),
          TextRow(title: tr('জাত', 'Breed'), hint: tr('না দিলেও চলে', 'Optional'), text: _breed),
        ],
        if (kin != null)
          Line(
            icon: 'ui/warning-diamond',
            title: HerdWords.kin(kin),
            under: tr('কাছের আত্মীয়। অন্যটি নিন।', 'Close kin. Take another one.'),
          ),
        if (_way == 'straw' && straws.isNotEmpty)
          PickRow<String>(
            title: tr('মজুদ থেকে নিলেন?', 'Taken from your store?'),
            choices: [
              for (final i in straws)
                (value: i['id'] as String, words: '${i['name']} (${Say.number(i['in_store'] as int)})', icon: null),
            ],
            chosen: {?_straw},
            onTap: (i) => setState(() => _straw = _straw == i ? null : i),
          ),
        PartyRow(kind: 'technician', chosen: _by, onChanged: (p) => setState(() => _by = p)),
        DayRow(
          title: tr('কোন দিন', 'Which day'),
          day: _day,
          today: here.today,
          onChanged: (d) => setState(() => _day = d),
        ),
        TimeRow(title: tr('কয়টায়', 'At'), time: _time, onChanged: (t) => setState(() => _time = t)),
        NumberRow(
          title: tr('খরচ', 'Cost'),
          under: pays ? null : tr('মালিক মেনে নিলে হিসাবে যাবে', 'Goes into the books when the owner accepts it'),
          icon: 'ui/coins',
          unit: tr('টাকা', 'taka'),
          places: 2,
          value: _cost,
          onChanged: (v) => setState(() => _cost = v),
        ),
        if (cost > 0 && pays)
          PayPart(
            _pay..party = _by,
            amount: cost,
            kind: 'technician',
            onChanged: () => setState(() => _by = _pay.party),
          ),
        const SizedBox(height: 16),
      ],
    );
  }

  static String _male(String species) => switch (species) {
    'goat' => tr('পাঁঠা', 'By a buck'),
    'sheep' => tr('ভেড়া', 'By a ram'),
    _ => tr('ষাঁড়', 'By a bull'),
  };
}

/// The test after a service (F053).
class CheckPage extends StatefulWidget {
  const CheckPage(this.id, {super.key});

  final String id;

  @override
  State<CheckPage> createState() => _CheckPageState();
}

class _CheckPageState extends State<CheckPage> {
  late String _day = Here.read(context).today;
  final _by = TextEditingController();
  String? _result;

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), a = here.find('animals', widget.id);
    final turn = a == null ? null : Herd.turn(here.farm, a);
    if (a == null || turn!['service_id'] == null) return const Gone();
    final served = turn['served_on'] as String, since = Calc.ageDays(placedOn: served, on: _day);
    return Sheet(
      about: 'cow.check',
      title: tr('গর্ভ পরীক্ষা', 'Pregnancy test'),
      under: TaskWords.animalName(a),
      icon: 'ui/stethoscope',
      dairy: true,
      top: OnField(
        over: tr('${Say.date(served)} তারিখে বীজ', 'Served on ${Say.date(served)}'),
        words: tr('${Say.days(since)} হয়েছে', '${Say.days(since)} ago'),
      ),
      foot: Go(
        tr('সেভ করুন', 'Save'),
        _result == null
            ? null
            : () {
                here.write('cow.check', {
                  'service_id': turn['service_id'],
                  'result': _result,
                  'by': ?said(_by),
                }, day: _day);
                finish(context);
              },
      ),
      children: [
        PickRow<String>(
          title: tr('ফল কী?', 'The result'),
          choices: [
            (value: 'pregnant', words: tr('গাভিন', 'Pregnant'), icon: 'farm/calf'),
            (value: 'empty', words: tr('গাভিন নয়', 'Not pregnant'), icon: 'farm/cow'),
            (value: 'unknown', words: tr('বোঝা যায়নি', 'Not clear'), icon: 'ui/question'),
          ],
          chosen: {?_result},
          onTap: (r) => setState(() => _result = r),
        ),
        if (_result == 'pregnant' && turn['calving_on'] != null)
          Line(
            icon: 'farm/calf',
            title: tr('সম্ভাব্য প্রসব', 'Calving expected'),
            value: Say.date(turn['calving_on'] as String),
          ),
        TextRow(title: tr('কে পরীক্ষা করলেন', 'Tested by'), hint: tr('না দিলেও চলে', 'Optional'), text: _by),
        DayRow(
          title: tr('কোন দিন', 'Which day'),
          day: _day,
          today: here.today,
          first: served,
          onChanged: (d) => setState(() => _day = d),
        ),
        Small(
          tr(
            'হাত দিয়ে পরীক্ষা সাধারণত ৩৫ দিনের পর, আলট্রাসাউন্ডে ৩০ দিনের পর। পরীক্ষা অভিজ্ঞ লোক দিয়ে করান। সূত্র: University of Wisconsin Extension।',
            'By hand usually from 35 days on, by ultrasound from 30. Let a skilled person do it. Source: University of Wisconsin Extension.',
          ),
        ),
      ],
    );
  }
}

Future<void> loseCalf(BuildContext context, String animal) async {
  final here = Here.read(context), a = here.find('animals', animal);
  final service = a == null ? null : Herd.running(here.farm, animal);
  if (service == null) return;
  final yes = await sure(
    context,
    title: tr('গর্ভপাত লিখবেন?', 'Write that she lost the calf?'),
    words: tr(
      'গর্ভপাত ছোঁয়াচে রোগেও হয়। বাচ্চা ও ফুল খালি হাতে ধরবেন না, গাভীকে আলাদা রাখুন, ডাক্তারকে জানান।',
      'It may come from a disease that spreads, also to people. Do not touch the calf or afterbirth with bare hands, keep her apart, and tell the vet.',
    ),
    yes: tr('হ্যাঁ, লিখুন', 'Yes, write it'),
    alarm: true,
  );
  if (!yes || !context.mounted) return;
  here.write('cow.lost', {'service_id': service['id']});
  tell(context, tr('লেখা হয়েছে', 'Written'));
}

class _Young {
  final id = Store.newId();
  final name = TextEditingController(), tag = TextEditingController();
  String sex = 'f';
  bool alive = true;
  int? weight;
}

/// Before and at the calving (F054, F059): what to have ready, whom to call, how it went, and the young ones.
class CalvePage extends StatefulWidget {
  const CalvePage(this.id, {super.key});

  final String id;

  @override
  State<CalvePage> createState() => _CalvePageState();
}

class _CalvePageState extends State<CalvePage> {
  late String _day = Here.read(context).today, _time = clockNow(Here.read(context));
  bool _born = false;
  String _ease = 'easy', _placenta = 'waiting';
  final _young = [_Young()];

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), look = Look.of(context), a = here.find('animals', widget.id);
    if (a == null) return const Gone();
    final turn = Herd.turn(here.farm, a), left = turn['days_left'] as int?;
    return Sheet(
      about: 'cow.calve',
      title: _born ? tr('প্রসব', 'Calving') : tr('প্রসবের প্রস্তুতি', 'Ready for calving'),
      under: TaskWords.animalName(a),
      icon: 'farm/calf',
      dairy: true,
      top: _born || left == null
          ? null
          : OnField(
              over: tr(
                'সম্ভাব্য দিন ${Say.date(turn['calving_on'] as String)}',
                'Expected on ${Say.date(turn['calving_on'] as String)}',
              ),
              words: left > 0
                  ? tr('আর ${Say.days(left)}', '${Say.days(left)} left')
                  : (left == 0 ? tr('আজ', 'Today') : tr('${Say.days(-left)} পার হয়েছে', '${Say.days(-left)} over')),
            ),
      foot: _born
          ? Go(tr('সেভ করুন', 'Save'), () {
              here.write('cow.calve', {
                'id': Store.newId(),
                'animal_id': widget.id,
                'time': _time,
                'ease': _ease,
                'placenta': _placenta,
                'young': [
                  for (final y in _young)
                    {
                      'id': y.id,
                      'sex': y.sex,
                      'alive': y.alive,
                      'name': ?said(y.name),
                      'tag': ?said(y.tag),
                      'weight_g': ?y.weight,
                    },
                ],
              }, day: _day);
              finish(context);
            })
          : Go(
              tr('বাচ্চা হয়েছে, লিখুন', 'It is born, write it'),
              () => setState(() => _born = true),
              icon: 'farm/calf',
            ),
      children: !_born
          ? [
              const VetLine(),
              Over(tr('হাতের কাছে রাখুন', 'Have at hand')),
              Steps(HerdWords.prepare(), numbered: false),
              Small(
                tr(
                  'অনেকক্ষণ চেষ্টার পরও বাচ্চা না এলে, বা পা ও মাথা উল্টো দেখলে টানবেন না, ডাক্তার ডাকুন।',
                  'If the calf does not come after long straining, or legs and head look wrong, do not pull. Call the vet.',
                ),
              ),
            ]
          : [
              for (final (i, y) in _young.indexed) ...[
                if (_young.length > 1)
                  Over(
                    tr('${Say.number(i + 1)} নম্বর বাচ্চা', 'Young number ${i + 1}'),
                    action: i == 0
                        ? null
                        : IconButton(
                            constraints: const BoxConstraints(minWidth: 48, minHeight: 48),
                            onPressed: () => setState(() => _young.removeAt(i)),
                            icon: Pic('ui/x', label: tr('বাদ দিন', 'Take away')),
                          ),
                  ),
                PickRow<String>(
                  choices: [
                    (value: 'f', words: tr('মাদি', 'Female'), icon: 'farm/calf'),
                    (value: 'm', words: tr('মর্দা', 'Male'), icon: 'farm/calf'),
                  ],
                  chosen: {y.sex},
                  onTap: (s) => setState(() => y.sex = s),
                ),
                PickRow<bool>(
                  choices: [
                    (value: true, words: tr('জীবিত', 'Alive'), icon: 'ui/check-circle'),
                    (value: false, words: tr('মৃত', 'Dead'), icon: 'ui/x'),
                  ],
                  chosen: {y.alive},
                  onTap: (s) => setState(() => y.alive = s),
                ),
                if (y.alive) ...[
                  TextRow(title: tr('নাম', 'Name'), hint: tr('পরেও দেওয়া যাবে', 'Can come later'), text: y.name),
                  TextRow(
                    title: tr('কানের ট্যাগ', 'Ear tag'),
                    hint: tr('পরেও দেওয়া যাবে', 'Can come later'),
                    text: y.tag,
                  ),
                  NumberRow(
                    title: tr('ওজন', 'Weight'),
                    icon: 'farm/weigh',
                    unit: tr('কেজি', 'kg'),
                    places: 3,
                    value: y.weight,
                    onChanged: (v) => setState(() => y.weight = v),
                  ),
                ],
              ],
              if (_young.length < 6)
                Line(
                  icon: 'ui/plus',
                  title: tr('আরও একটি বাচ্চা', 'One more'),
                  onTap: () => setState(() => _young.add(_Young())),
                ),
              PickRow<String>(
                title: tr('প্রসব কেমন হলো?', 'How did it go?'),
                choices: [
                  for (final e in const ['easy', 'helped', 'hard']) (value: e, words: HerdWords.ease(e), icon: null),
                ],
                chosen: {_ease},
                onTap: (e) => setState(() => _ease = e),
              ),
              PickRow<String>(
                title: tr('ফুল পড়েছে?', 'Is the afterbirth out?'),
                choices: [
                  (value: 'out', words: tr('পড়েছে', 'Yes'), icon: 'ui/check-circle'),
                  (value: 'waiting', words: tr('এখনও না', 'Not yet'), icon: 'ui/clock-counter-clockwise'),
                ],
                chosen: {_placenta},
                onTap: (p) => setState(() => _placenta = p),
              ),
              if (_placenta == 'waiting')
                Small(
                  tr(
                    'পড়লে এসে লিখবেন, আজকের কাজে মনে করানো হবে। ২৪ ঘণ্টায় না পড়লে ডাক্তার ডাকুন, টেনে বের করবেন না। সূত্র: extension.org।',
                    'Write it when it is out; today\'s work reminds you. Call the vet when it is not out after 24 hours, and never pull it. Source: extension.org.',
                  ),
                ),
              DayRow(
                title: tr('কোন দিন', 'Which day'),
                day: _day,
                today: here.today,
                onChanged: (d) => setState(() => _day = d),
              ),
              TimeRow(title: tr('কয়টায়', 'At'), time: _time, onChanged: (t) => setState(() => _time = t)),
              const VetLine(last: true),
              SizedBox(height: 16, child: ColoredBox(color: look.sheet)),
            ],
    );
  }
}

Future<void> placentaOut(BuildContext context, String calving) async {
  final here = Here.read(context);
  final out = await sure(
    context,
    title: tr('ফুল পড়েছে?', 'Is the afterbirth out?'),
    words: tr(
      'পুরোটা বেরিয়েছে কি না দেখে নিন। ২৪ ঘণ্টায় না পড়লে ডাক্তার ডাকুন, টানবেন না।',
      'See that all of it is out. If it is not after 24 hours, call the vet and do not pull.',
    ),
    yes: tr('হ্যাঁ, পুরোটা পড়েছে', 'Yes, all of it'),
    no: tr('এখনও না', 'Not yet'),
  );
  if (!out || !context.mounted) return;
  here.write('cow.placenta', {'calving_id': calving});
  tell(context, tr('লেখা হয়েছে', 'Written'));
}

/// Drying off (F055), step by step.
class DryPage extends StatefulWidget {
  const DryPage(this.id, {super.key});

  final String id;

  @override
  State<DryPage> createState() => _DryPageState();
}

class _DryPageState extends State<DryPage> {
  late String _day = Here.read(context).today;

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), a = here.find('animals', widget.id);
    if (a == null) return const Gone();
    final turn = Herd.turn(here.farm, a), left = turn['days_left'] as int?, ml = Herd.mlPerDay(here.farm, widget.id);
    return Sheet(
      about: 'cow.dry',
      title: tr('দুধ শুকানো', 'Drying off'),
      under: TaskWords.animalName(a),
      icon: 'farm/milk-can',
      dairy: true,
      top: left == null ? null : OnField(over: tr('প্রসবের বাকি', 'To calving'), words: Say.days(left < 0 ? 0 : left)),
      foot: Go(tr('শেষ দোহানো হয়ে গেছে', 'The last milking is done'), () {
        here.write('cow.dry', {'animal_id': widget.id}, day: _day);
        finish(context);
      }, icon: 'ui/check'),
      children: [
        if (ml != null)
          Line(icon: 'farm/milk-can', title: tr('এখন দিনে দুধ', 'Milk a day now'), value: Units.litre(ml), last: true),
        Over(tr('যেভাবে করবেন', 'How to do it')),
        Steps(HerdWords.drying()),
        DayRow(
          title: tr('শেষ কোন দিন দোহালেন', 'Day of the last milking'),
          day: _day,
          today: here.today,
          onChanged: (d) => setState(() => _day = d),
        ),
        const VetLine(last: true),
        const SizedBox(height: 16),
      ],
    );
  }
}

/// A calf (F058): first milk, navel, and the end of the milk.
class CalfPage extends StatefulWidget {
  const CalfPage(this.id, {super.key});

  final String id;

  @override
  State<CalfPage> createState() => _CalfPageState();
}

class _CalfPageState extends State<CalfPage> {
  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), a = here.find('animals', widget.id);
    if (a == null) return const Gone();
    final care = a['care'] is Map ? a['care'] as Map : const {}, born = a['born_on'] as String?;
    final minutes = care['colostrum_min'] as int?, navel = care['navel_on'] as String?, may = here.can('daily');
    final age = born == null ? null : Calc.ageDays(placedOn: born, on: here.today),
        wean = here.setting('wean_days') as int?;
    final calf = a['state'] == 'calf';
    return Sheet(
      about: 'calf.care',
      title: tr('বাছুরের যত্ন', 'Care of the calf'),
      under: TaskWords.animalName(a),
      icon: 'farm/calf',
      dairy: true,
      top: age == null ? null : OnField(over: tr('বয়স', 'Age'), words: Say.days(age)),
      children: [
        Line(
          icon: 'farm/milk-can',
          title: tr('প্রথম শালদুধ', 'First milk'),
          under: minutes == null ? tr('জন্মের কতক্ষণ পর খেল?', 'How long after the birth?') : null,
          value: minutes == null ? tr('লিখুন', 'Write') : _after(minutes),
          valueColor: minutes == null ? Look.of(context).watch : null,
          onTap: !may || !calf
              ? null
              : () async {
                  final v = await askNumber(
                    context,
                    title: tr('জন্মের কত মিনিট পর?', 'How many minutes after the birth?'),
                    under: tr('এক ঘণ্টা মানে ৬০', 'One hour is 60'),
                    unit: tr('মিনিট', 'minutes'),
                    value: minutes,
                  );
                  if (v?.value case final int m when m <= 2880) {
                    here.write('calf.care', {'animal_id': widget.id, 'colostrum_min': m});
                  }
                },
        ),
        Line(
          icon: 'ui/first-aid-kit',
          title: tr('নাভির যত্ন', 'Care of the navel'),
          under: navel == null ? tr('ডাক্তারের বলা জীবাণুনাশক দিন', 'Use the disinfectant your vet advised') : null,
          value: navel == null ? tr('দেওয়া হয়েছে?', 'Done?') : Say.when(navel, here.today),
          valueColor: navel == null ? Look.of(context).watch : null,
          onTap: !may || !calf || navel != null
              ? null
              : () => here.write('calf.care', {'animal_id': widget.id, 'navel': true}),
        ),
        Line(
          icon: 'farm/weigh',
          title: tr('ওজন', 'Weight'),
          value: switch (Herd.growth(here.farm, a)['last_g']) {
            final int g => Units.kg(g),
            _ => tr('লেখা হয়নি', 'not written'),
          },
          onTap: here.can('weigh') ? () => open(context, AnimalWeighPage(widget.id)) : null,
        ),
        if (calf)
          Line(
            icon: 'farm/hay',
            title: tr('দুধ ছাড়ানো হয়েছে', 'It is weaned'),
            under: wean == null
                ? tr(
                    'বয়সটি খামারের নিয়মে লিখলে মনে করানো হবে',
                    'Write the age in the rules of the farm to be reminded',
                  )
                : tr('খামারের নিয়ম: ${Say.days(wean)}', 'Rule of the farm: ${Say.days(wean)}'),
            last: true,
            onTap: !may
                ? null
                : () async {
                    final yes = await sure(
                      context,
                      title: tr('দুধ ছাড়ানো হয়েছে?', 'Is it weaned?'),
                      words: a['sex'] == 'f'
                          ? tr('এরপর সে বকনার দলে যাবে।', 'It joins the heifers from now on.')
                          : tr('এরপর সে ষাঁড়ের দলে যাবে।', 'It joins the bulls from now on.'),
                      yes: tr('হ্যাঁ', 'Yes'),
                    );
                    if (yes && context.mounted) {
                      here.write('calf.wean', {'animal_id': widget.id});
                      finish(context);
                    }
                  },
          ),
        Small(
          tr(
            'জন্মের পর প্রথম দুই ঘণ্টার মধ্যে শালদুধ খাওয়ানোর চেষ্টা করুন, নিয়মটি ডাক্তারের সঙ্গে মিলিয়ে নিন।',
            'Try to give the first milk soon after the birth, and settle the rule with your vet.',
          ),
        ),
        const VetLine(last: true),
        const SizedBox(height: 16),
      ],
    );
  }

  static String _after(int m) => m < 60
      ? tr('${Say.number(m)} মিনিটে', 'after $m min')
      : tr('${Say.fixed(Calc.ratio([m], [6]), 1)} ঘণ্টায়', 'after ${Say.fixed(Calc.ratio([m], [6]), 1)} h');
}

/// The weight on a scale, or by the tape with its formula in sight (F061).
class AnimalWeighPage extends StatefulWidget {
  const AnimalWeighPage(this.id, {super.key});

  final String id;

  @override
  State<AnimalWeighPage> createState() => _AnimalWeighPageState();
}

class _AnimalWeighPageState extends State<AnimalWeighPage> {
  late String _day = Here.read(context).today;
  late String _way = Here.read(context).store.choice('weigh_way') ?? 'tape';
  int? _g, _girth, _length;

  /// 72 inches are 183 cm: a tape of a tailor has inches.
  late bool _inch = Here.read(context).store.choice('tape_inch') != 'no';

  int _cm(int v) => _inch ? Calc.ratio([v, 254], [1000]) : Calc.ratio([v], [10]);

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), a = here.find('animals', widget.id);
    if (a == null) return const Gone();
    final tape = _way == 'tape', before = Herd.growth(here.farm, a);
    final girth = _girth == null ? null : _cm(_girth!), length = _length == null ? null : _cm(_length!);
    final fits = girth != null && length != null && girth >= 20 && girth <= 350 && length >= 20 && length <= 350;
    final g = tape ? (fits ? Calc.tapeWeight(girthCm: girth, lengthCm: length) : null) : _g;
    final last = before['last_on'] as String?;
    final gain = g == null || last == null || last.compareTo(_day) >= 0
        ? null
        : Calc.dailyGain(
            fromG: before['last_g'] as int,
            toG: g,
            days: Calc.ageDays(placedOn: last, on: _day),
          );
    final unit = _inch ? tr('ইঞ্চি', 'inches') : tr('সেমি', 'cm');
    return Sheet(
      about: 'animal.weigh',
      title: tr('ওজন', 'Weight'),
      under: TaskWords.animalName(a),
      icon: 'farm/weigh',
      dairy: true,
      top: g == null
          ? null
          : OnField(over: tape ? tr('আনুমানিক', 'A guess') : tr('দাঁড়িপাল্লায়', 'On the scale'), words: Units.kg(g)),
      foot: Go(
        tr('সেভ করুন', 'Save'),
        g == null || g < 200 || g > 2000000
            ? null
            : () {
                here.store.choose('weigh_way', _way);
                here.write('animal.weigh', {
                  'animal_id': widget.id,
                  if (tape) ...{'girth_cm': girth, 'length_cm': length} else 'weight_g': g,
                }, day: _day);
                finish(context);
              },
      ),
      children: [
        PickRow<String>(
          choices: [
            (value: 'tape', words: tr('ফিতা দিয়ে', 'By tape'), icon: 'farm/cow'),
            (value: 'scale', words: tr('দাঁড়িপাল্লায়', 'On a scale'), icon: 'farm/weigh'),
          ],
          chosen: {_way},
          onTap: (w) => setState(() => _way = w),
        ),
        if (tape) ...[
          TapePicture(goat: const {'goat', 'sheep'}.contains(a['species'])),
          PickRow<bool>(
            choices: [
              (value: true, words: tr('ইঞ্চি', 'Inches'), icon: null),
              (value: false, words: tr('সেন্টিমিটার', 'Centimetres'), icon: null),
            ],
            chosen: {_inch},
            onTap: (i) => setState(() {
              _inch = i;
              _girth = _length = null;
              here.store.choose('tape_inch', i ? 'yes' : 'no');
            }),
          ),
          NumberRow(
            title: tr('ক: বুকের বেড়', 'A: around the chest'),
            under: tr('সামনের পায়ের ঠিক পেছনে', 'Just behind the front legs'),
            icon: 'farm/bull',
            unit: unit,
            places: 1,
            must: true,
            value: _girth,
            onChanged: (v) => setState(() => _girth = v),
          ),
          NumberRow(
            title: tr('খ: শরীরের দৈর্ঘ্য', 'B: length of the body'),
            under: tr('কাঁধের মাথা থেকে পাছার হাড় পর্যন্ত', 'From the point of the shoulder to the pin bone'),
            icon: 'farm/cow',
            unit: unit,
            places: 1,
            must: true,
            value: _length,
            onChanged: (v) => setState(() => _length = v),
          ),
        ] else
          NumberRow(
            title: tr('ওজন', 'Weight'),
            icon: 'farm/weigh',
            unit: tr('কেজি', 'kg'),
            places: 3,
            must: true,
            value: _g,
            onChanged: (v) => setState(() => _g = v),
          ),
        if (last != null)
          Line(
            icon: 'ui/clock-counter-clockwise',
            title: tr('আগের ওজন', 'Last weight'),
            under: Say.when(last, here.today),
            value: Units.kg(before['last_g'] as int),
          ),
        if (gain != null)
          Line(
            icon: gain > 0 ? 'ui/trend-up' : 'ui/trend-down',
            title: tr('দিনে বেড়েছে', 'Gain a day'),
            value: tr('${Say.number(gain)} গ্রাম', '${Say.number(gain)} g'),
          ),
        DayRow(
          title: tr('কোন দিন', 'Which day'),
          day: _day,
          today: here.today,
          onChanged: (d) => setState(() => _day = d),
        ),
        if (tape)
          Small(
            tr(
              'সূত্র: বেড় × বেড় × দৈর্ঘ্য ÷ ৩০০ (ইঞ্চিতে, ফল পাউন্ডে), তারপর কেজিতে। এটি আনুমানিক, দাঁড়িপাল্লার সমান নয়। উৎস: Washington State University Extension।',
              'Formula: chest × chest × length ÷ 300 (inches give pounds), then into kg. A guess, not a scale. Source: Washington State University Extension.',
            ),
          ),
        const SizedBox(height: 12),
      ],
    );
  }
}

/// Body condition from 1 to 5, beside the picture that looks like her (F045).
class ScorePage extends StatefulWidget {
  const ScorePage(this.id, {super.key});

  final String id;

  @override
  State<ScorePage> createState() => _ScorePageState();
}

class _ScorePageState extends State<ScorePage> {
  late int _x100 = _last ?? 300;

  int? get _last {
    final here = Here.read(context), a = here.find('animals', widget.id);
    return a == null ? null : Herd.lastEvent(a, 'score')?['x100'] as int?;
  }

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), look = Look.of(context), a = here.find('animals', widget.id);
    if (a == null) return const Gone();
    return Sheet(
      title: tr('শরীরের অবস্থা', 'Body condition'),
      under: TaskWords.animalName(a),
      icon: animalIcon(a),
      dairy: true,
      top: Column(
        children: [
          SizedBox(height: 190, child: RumpPicture(_x100, look.onField)),
          Text(HerdWords.scoreSays(_x100), style: Words.main.copyWith(color: look.onField)),
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 24),
            child: Text(
              HerdWords.score(Calc.ratio([_x100], [100])),
              textAlign: TextAlign.center,
              style: Words.body.copyWith(color: look.onField),
            ),
          ),
        ],
      ),
      foot: Go(tr('সেভ করুন', 'Save'), () {
        here.write('animal.score', {'animal_id': widget.id, 'score_x100': _x100});
        finish(context);
      }),
      children: [
        Small(
          tr(
            'পেছন থেকে গাভীকে দেখুন, যে ছবিটি মেলে সেটি চাপুন।',
            'Look at her from behind and tap the picture that fits.',
          ),
        ),
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: 12),
          child: Row(
            children: [
              for (final whole in const [100, 200, 300, 400, 500])
                Expanded(
                  child: Semantics(
                    button: true,
                    selected: _x100 == whole,
                    label: '${HerdWords.scoreSays(whole)}. ${HerdWords.score(whole ~/ 100)}',
                    child: InkWell(
                      borderRadius: BorderRadius.circular(10),
                      onTap: () {
                        HapticFeedback.selectionClick();
                        setState(() => _x100 = whole);
                      },
                      child: Container(
                        margin: const EdgeInsets.all(3),
                        padding: const EdgeInsets.fromLTRB(4, 8, 4, 4),
                        decoration: BoxDecoration(
                          borderRadius: BorderRadius.circular(10),
                          border: Border.all(
                            color: _x100 == whole ? look.ink : look.line,
                            width: _x100 == whole ? 2.4 : 1.4,
                          ),
                        ),
                        child: Column(
                          children: [
                            SizedBox(height: 56, child: RumpPicture(whole, look.ink)),
                            ExcludeSemantics(
                              child: Text(Say.number(whole ~/ 100), style: Words.strong.copyWith(color: look.ink)),
                            ),
                          ],
                        ),
                      ),
                    ),
                  ),
                ),
            ],
          ),
        ),
        Padding(
          padding: const EdgeInsets.fromLTRB(16, 8, 16, 0),
          child: Row(
            children: [
              Expanded(
                child: Quiet(
                  tr('একটু রোগা', 'A little leaner'),
                  _x100 <= 100 ? null : () => setState(() => _x100 -= 25),
                ),
              ),
              const SizedBox(width: 10),
              Expanded(
                child: Quiet(
                  tr('একটু মোটা', 'A little fatter'),
                  _x100 >= 500 ? null : () => setState(() => _x100 += 25),
                ),
              ),
            ],
          ),
        ),
        Small(
          tr(
            'ছবিগুলো বোঝার জন্য আঁকা। প্রসবের সময় ৩ থেকে ৩.৫ আর ভরা দুধে ২.৫ থেকে ৩ সাধারণত ভালো ধরা হয়। এটি বিদেশি দুধের গরুর মান; দেশি গরুর জন্য ডাক্তারের সঙ্গে মেলান। সূত্র: University of Wisconsin Extension।',
            'The pictures are drawn as a help. 3 to 3.5 at calving and 2.5 to 3 in full milk are usually seen as good. That is for foreign dairy breeds; settle it with your vet for local cattle. Source: University of Wisconsin Extension.',
          ),
        ),
      ],
    );
  }
}

/// Each quarter by itself (F046), with the paddle test that is done beside the cow.
class UdderPage extends StatefulWidget {
  const UdderPage(this.id, {super.key});

  final String id;

  @override
  State<UdderPage> createState() => _UdderPageState();
}

class _UdderPageState extends State<UdderPage> {
  final _q = <String, int?>{};
  late String _day = Here.read(context).today;

  Future<void> _ask(String quarter) async {
    final look = Look.of(context);
    final v = await showModalBottomSheet<int>(
      context: context,
      isScrollControlled: true,
      constraints: roomAbove(context),
      backgroundColor: look.sheet,
      builder: (sheet) => SafeArea(
        child: SingleChildScrollView(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Over(HerdWords.quarter(quarter)),
              for (final n in const [0, 1, 2, 3, 4])
                Line(
                  icon: 'farm/drinker',
                  title: HerdWords.cmt(n),
                  under: HerdWords.cmtMeans(n),
                  onTap: () => Navigator.pop(sheet, n),
                ),
              Line(
                icon: 'ui/x',
                title: HerdWords.cmt(null),
                under: tr('এই বাঁট বন্ধ', 'This quarter is blind'),
                last: true,
                onTap: () => Navigator.pop(sheet, -1),
              ),
            ],
          ),
        ),
      ),
    );
    if (v != null) setState(() => _q[quarter] = v < 0 ? null : v);
  }

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), look = Look.of(context), a = here.find('animals', widget.id);
    if (a == null) return const Gone();
    final bad = _q.values.any((v) => (v ?? 0) >= 2);
    return Sheet(
      about: 'cow.udder',
      title: tr('ওলান পরীক্ষা', 'Udder test'),
      under: TaskWords.animalName(a),
      icon: 'farm/drinker',
      dairy: true,
      top: Padding(
        padding: const EdgeInsets.fromLTRB(24, 12, 24, 0),
        child: UdderPicture(_q, ask: _ask, ink: look.onField, sheet: look.sheet),
      ),
      foot: Go(
        tr('সেভ করুন', 'Save'),
        _q.length < 4
            ? null
            : () {
                here.write('cow.udder', {
                  'animal_id': widget.id,
                  'quarters': {for (final q in HerdWords.quarters) q: _q[q]},
                }, day: _day);
                finish(context);
              },
      ),
      children: [
        if (_q.length < 4)
          Line(
            icon: 'ui/check-circle',
            title: tr('চারটিই ভালো', 'All four are clean'),
            onTap: () => setState(() {
              for (final q in HerdWords.quarters) {
                _q[q] ??= 0;
              }
            }),
          ),
        if (bad) ...[
          Line(
            icon: 'ui/warning',
            title: tr('প্রদাহের লক্ষণ', 'Signs of inflammation'),
            under: tr(
              'এই গাভীকে শেষে দোহান, হাত ধুয়ে নিন, ডাক্তার দেখান',
              'Milk her last, wash your hands, and see the vet',
            ),
          ),
          const VetLine(),
        ],
        DayRow(
          title: tr('কোন দিন', 'Which day'),
          day: _day,
          today: here.today,
          onChanged: (d) => setState(() => _day = d),
        ),
        Small(
          tr(
            'দোহানোর আগে, প্রথম কয়েক ফোঁটা ফেলে, প্রতি বাঁটের একটু দুধে সমান CMT তরল মিশিয়ে ঘোরান। প্রসবের প্রথম ৩ দিন ও শুকানোর সময় ফল ঠিক আসে না। সূত্র: University of Missouri Extension, G3653।',
            'Before milking, throw the first drops away, mix a little milk of each quarter with the same amount of CMT liquid and swirl. It misleads in the first 3 days after calving and at drying off. Source: University of Missouri Extension, G3653.',
          ),
        ),
      ],
    );
  }
}

/// The animal leaves (F048): sold, with its hold in the way when there is one; dead or stolen, with the reason.
class LeavePage extends StatefulWidget {
  const LeavePage(this.id, {super.key, this.way});

  final String id;
  final String? way;

  @override
  State<LeavePage> createState() => _LeavePageState();
}

class _LeavePageState extends State<LeavePage> {
  late String _way = widget.way ?? (Here.read(context).can('sell') ? 'sold' : 'dead');
  late String _day = Here.read(context).today;
  final _why = TextEditingController(), _pass = TextEditingController(), _pay = Pay();
  int? _price, _g;

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), a = here.find('animals', widget.id);
    if (a == null) return const Gone();
    final sold = _way == 'sold', price = _price ?? 0;
    final holds = sold
        ? Holds.on(here.list('holds'), product: 'meat', date: _day, animalId: widget.id)
        : const <Json>[];
    return Sheet(
      about: 'animal.sell',
      title: tr('বিক্রি, মৃত্যু বা চুরি', 'Sold, dead or stolen'),
      under: TaskWords.animalName(a),
      icon: animalIcon(a),
      dairy: true,
      foot: Go(
        tr('সেভ করুন', 'Save'),
        sold
            ? (_price == null || !_pay.ok(price) || !HoldPart.ok(here, holds, _pass)
                  ? null
                  : () => _save(here, a, price, holds))
            : (said(_why) == null ? null : () => _save(here, a, price, holds)),
      ),
      children: [
        PickRow<String>(
          choices: [
            if (here.can('sell')) (value: 'sold', words: tr('বিক্রি', 'Sold'), icon: 'ui/handshake'),
            (value: 'dead', words: tr('মারা গেছে', 'Dead'), icon: 'ui/skull'),
            (value: 'stolen', words: tr('চুরি', 'Stolen'), icon: 'ui/warning'),
          ],
          chosen: {_way},
          onTap: (w) => setState(() => _way = w),
        ),
        if (sold) ...[
          HoldPart(holds: holds, product: 'meat', reason: _pass, onChanged: () => setState(() {})),
          NumberRow(
            title: tr('দাম', 'Price'),
            icon: 'ui/coins',
            unit: tr('টাকা', 'taka'),
            places: 2,
            must: true,
            value: _price,
            onChanged: (v) => setState(() => _price = v),
          ),
          NumberRow(
            title: tr('ওজন', 'Weight'),
            icon: 'farm/weigh',
            unit: tr('কেজি', 'kg'),
            places: 3,
            value: _g,
            onChanged: (v) => setState(() => _g = v),
          ),
          if (price > 0) PayPart(_pay, amount: price, kind: 'buyer', onChanged: () => setState(() {})),
        ],
        TextRow(
          title: sold ? tr('কেন বেচলেন', 'Why it was sold') : tr('কারণ বা কী হয়েছিল', 'The reason, or what happened'),
          hint: sold ? tr('না দিলেও চলে', 'Optional') : null,
          text: _why,
          lines: 3,
          onChanged: (_) => setState(() {}),
        ),
        DayRow(
          title: tr('কোন দিন', 'Which day'),
          day: _day,
          today: here.today,
          onChanged: (d) => setState(() => _day = d),
        ),
        if (_way == 'dead')
          Small(
            tr(
              'ছবি রাখতে চাইলে সেভ করার আগে পশুর পাতায় যোগ করুন। হঠাৎ মৃত্যু হলে ছোঁয়ার আগে ডাক্তারকে জানান।',
              'Add photos on the page of the animal before you save. After a sudden death, call the vet before touching it.',
            ),
          ),
        const SizedBox(height: 12),
      ],
    );
  }

  Future<void> _save(Here here, Json a, int price, List<Json> holds) async {
    final yes = await sure(
      context,
      title: tr(
        '${TaskWords.animalName(a)}-এর হিসাব এখানেই শেষ হবে',
        'The book of ${TaskWords.animalName(a)} ends here',
      ),
      words: tr(
        'আগের সব লেখা থাকবে, নতুন কিছু আর লেখা যাবে না।',
        'All that was written stays; nothing new can be added.',
      ),
      yes: tr('হ্যাঁ, সেভ করুন', 'Yes, save'),
    );
    if (!yes || !mounted) return;
    if (_way == 'sold') {
      here.write('animal.sell', {
        'animal_id': widget.id,
        'price_p': price,
        ..._pay.data(price),
        'weight_g': ?_g,
        'reason': ?said(_why),
        if (holds.isNotEmpty) 'override_reason': _pass.text.trim(),
      }, day: _day);
    } else {
      here.write('animal.gone', {'animal_id': widget.id, 'way': _way, 'reason': said(_why)}, day: _day);
    }
    finish(context);
  }
}
