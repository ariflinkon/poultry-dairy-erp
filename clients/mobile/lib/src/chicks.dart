import 'package:farm_core/farm_core.dart';
import 'package:flutter/services.dart';
import 'package:material_ui/material_ui.dart';

import 'form.dart';
import 'here.dart';
import 'look.dart';
import 'notes.dart';
import 'parts.dart';
import 'work.dart';

/// Chicks under a brooder, seen from above. The farmer picks the picture that looks like the shed.
class BroodPicture extends StatelessWidget {
  const BroodPicture(this.sign, {super.key});

  final String sign;

  @override
  Widget build(BuildContext context) =>
      AspectRatio(aspectRatio: 1, child: CustomPaint(painter: _BroodPainter(sign, Look.of(context))));
}

class _BroodPainter extends CustomPainter {
  _BroodPainter(this.sign, this.look);

  final String sign;
  final Look look;

  @override
  void paint(Canvas canvas, Size size) {
    final r = size.width / 2, c = Offset(r, r);
    canvas.drawCircle(c, r, Paint()..color = look.dark ? const Color(0xff3a3122) : const Color(0xfff3ead8));
    // The heat, strongest in the middle.
    canvas.drawCircle(
      c,
      r * .62,
      Paint()
        ..shader = const RadialGradient(
          colors: [Color(0xddff8a1f), Color(0x55ffb347), Color(0x00ffb347)],
          stops: [0, .55, 1],
        ).createShader(Rect.fromCircle(center: c, radius: r * .62)),
    );
    canvas.drawCircle(
      c,
      r - 1,
      Paint()
        ..color = look.soft
        ..style = PaintingStyle.stroke
        ..strokeWidth = 2,
    );
    for (final (i, d) in Birds.broodDots(sign).indexed) {
      // Drawn a little towards the middle, so that nobody sits on the wall.
      final at = c + Offset(d[0] - 50, d[1] - 50) * (size.width / 100 * .88), s = size.width * .052;
      final turn = i * 2.4, head = at + Offset.fromDirection(turn, s * 1.05);
      final body = Paint()..color = Look.yolk,
          edge = Paint()
            ..color = Look.onYolk
            ..style = PaintingStyle.stroke
            ..strokeWidth = 1.2;
      canvas
        ..drawCircle(at, s, body)
        ..drawCircle(at, s, edge)
        ..drawCircle(head, s * .62, body)
        ..drawCircle(head, s * .62, edge);
    }
  }

  @override
  bool shouldRepaint(_BroodPainter old) => old.sign != sign || old.look != look;
}

/// The first two weeks (F020): how the chicks lie, how warm it is, and when to give them more room.
class BroodPage extends StatefulWidget {
  const BroodPage(this.batch, {super.key});

  final String batch;

  static const days = 14;

  @override
  State<BroodPage> createState() => _BroodPageState();
}

class _BroodPageState extends State<BroodPage> {
  String? _sign;
  int? _temp;

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), look = Look.of(context), batch = here.find('batches', widget.batch);
    if (batch == null) return const Gone();
    final age = (batch['figures'] as Json)['age_days'] as int, placed = batch['placed_on'] as String;
    final plan = batch['plan'] is Map ? batch['plan'] as Map : const {};
    final widen = [...(plan['widen'] as List? ?? const []).cast<int>()]..sort();
    final standards = here.farm['standards'], standard = standards is Map ? standards['${batch['standard_id']}'] : null;
    final wanted = [
      if (standard is Map)
        for (final d in (standard['days'] as List).cast<Map>())
          if (d['day'] == age && d['temp_c10'] != null) d['temp_c10'] as int,
    ].firstOrNull;
    final seen = [
      for (final d in (batch['days'] as List).cast<Json>().reversed)
        if (d['brood'] != null) d,
    ];
    void keepWiden(List<int> days) => here.write('batch.set', {
      'batch_id': widget.batch,
      'plan': {'widen': days..sort()},
    });
    return Sheet(
      about: 'batch.brood',
      title: tr('ব্রুডিং', 'Brooding'),
      under: '${batch['name']}, ${tr('${Say.number(age)} দিন বয়স', '${Say.days(age)} old')}',
      icon: 'farm/brooder',
      top: Padding(
        padding: const EdgeInsets.fromLTRB(20, 14, 20, 0),
        child: Text(
          _sign == null
              ? tr(
                  'বাচ্চারা এখন কেমন আছে? মেলে এমন ছবিতে চাপ দিন।',
                  'How do the chicks lie now? Tap the picture that fits.',
                )
              : Birds.broodMeans(_sign!),
          style: Words.title.copyWith(color: look.onField),
        ),
      ),
      foot: Go(
        tr('সেভ করুন', 'Save'),
        _sign == null
            ? null
            : () {
                here.write('batch.brood', {'batch_id': widget.batch, 'sign': _sign, 'temp_c10': ?_temp});
                finish(context);
              },
      ),
      children: [
        Padding(
          padding: const EdgeInsets.fromLTRB(16, 16, 16, 4),
          child: GridView.count(
            crossAxisCount: 2,
            shrinkWrap: true,
            physics: const NeverScrollableScrollPhysics(),
            mainAxisSpacing: 12,
            crossAxisSpacing: 12,
            childAspectRatio: MediaQuery.textScalerOf(context).scale(1) > 1.3 ? .66 : .8,
            children: [
              for (final s in Birds.broods)
                Semantics(
                  button: true,
                  selected: _sign == s,
                  child: InkWell(
                    borderRadius: BorderRadius.circular(12),
                    onTap: () {
                      HapticFeedback.selectionClick();
                      setState(() => _sign = s);
                    },
                    child: Container(
                      padding: const EdgeInsets.all(10),
                      decoration: BoxDecoration(
                        borderRadius: BorderRadius.circular(12),
                        gradient: _sign == s ? Look.yolkButton : null,
                        border: Border.all(
                          color: _sign == s ? const Color(0xffd99a00) : look.soft.withValues(alpha: .45),
                          width: 1.4,
                        ),
                      ),
                      child: Column(
                        children: [
                          Expanded(child: BroodPicture(s)),
                          const SizedBox(height: 8),
                          Text(
                            Birds.brood(s),
                            textAlign: TextAlign.center,
                            style: Words.strong.copyWith(color: _sign == s ? Look.onYolk : look.ink),
                          ),
                        ],
                      ),
                    ),
                  ),
                ),
            ],
          ),
        ),
        NumberRow(
          title: tr('তাপমাত্রা', 'Temperature'),
          under: wanted == null
              ? tr('ব্রুডারের নিচে, বাচ্চার উচ্চতায় মাপুন', 'Under the brooder, at the height of the chicks')
              : tr(
                  'জাতের তালিকায় আজ ${Say.fixed(wanted, 1)}°',
                  '${Say.fixed(wanted, 1)}° in the list of the breed today',
                ),
          icon: 'ui/thermometer-simple',
          unit: tr('°সে', '°C'),
          places: 1,
          value: _temp,
          onChanged: (v) => setState(() => _temp = v),
        ),
        if (here.can('batch.open')) ...[
          Over(tr('ব্রুডারের জায়গা বাড়ানোর দিন', 'Days to widen the brooder')),
          for (final day in widen)
            Line(
              icon: 'ui/calendar-check',
              title: tr('${Say.number(day)} দিন বয়সে', 'At $day days'),
              value: Say.date(Calc.addDays(placed, day)),
              onTap: () async {
                final go = await sure(
                  context,
                  title: tr('এই দিনটি বাদ দেবেন?', 'Take this day away?'),
                  words: tr('আজকের কাজে আর আসবে না।', 'It will not come up in the list of today.'),
                  yes: tr('বাদ দিন', 'Take it away'),
                );
                if (go) keepWiden([...widen]..remove(day));
              },
            ),
          Line(
            icon: 'ui/plus',
            title: tr('দিন যোগ করুন', 'Add a day'),
            under: tr('সেদিন আজকের কাজে মনে করিয়ে দেবে', 'It comes up in the list of that day'),
            onTap: () async {
              final v = await askNumber(
                context,
                title: tr('কত দিন বয়সে জায়গা বাড়াবেন?', 'At how many days?'),
                unit: tr('দিন', 'days'),
              );
              if (v?.value case final int day when day > 0 && day <= 60 && !widen.contains(day)) {
                keepWiden([...widen, day]);
              }
            },
          ),
        ],
        if (seen.isNotEmpty) ...[
          Over(tr('আগে যা দেখেছেন', 'What you saw before')),
          for (final d in seen.take(BroodPage.days))
            Line(
              icon: 'farm/brooder',
              title: Birds.brood(d['brood'] as String),
              under: Say.when(d['on'] as String, here.today),
              value: d['temp_c10'] == null ? null : '${Say.fixed(d['temp_c10'] as int, 1)}°',
            ),
        ],
        const SizedBox(height: 16),
      ],
    );
  }
}

/// What was seen on the dead of one day (F024). The numbers may stay below the deaths; the rest is not known.
class SignsPage extends StatefulWidget {
  const SignsPage(this.batch, this.day, {super.key});

  final String batch, day;

  @override
  State<SignsPage> createState() => _SignsPageState();
}

class _SignsPageState extends State<SignsPage> {
  late final Map<String, int> _n = {
    for (final e
        in (dayOf(Here.read(context).find('batches', widget.batch)!, widget.day)?['signs'] as Map? ?? const {}).entries)
      e.key as String: e.value as int,
  };

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), look = Look.of(context), batch = here.find('batches', widget.batch);
    if (batch == null) return const Gone();
    final dead = dayOf(batch, widget.day)?['dead'] as int? ?? 0, sum = _n.values.fold(0, (a, b) => a + b);
    void change(String s, int by) {
      if (by > 0 && sum >= dead) return;
      HapticFeedback.selectionClick();
      setState(() => _n[s] = ((_n[s] ?? 0) + by).clamp(0, dead));
    }

    return Sheet(
      about: 'batch.signs',
      title: tr('কী দেখে মরেছে', 'What was seen on the dead'),
      under: '${batch['name']}, ${Say.when(widget.day, here.today)}',
      icon: Kinds.icon(batch['kind'] as String),
      top: Padding(
        padding: const EdgeInsets.fromLTRB(20, 14, 20, 0),
        child: Text(
          sum > dead
              ? tr(
                  '${birds(dead)} মরেছে, লেখা হয়েছে ${birds(sum)}। কমিয়ে নিন।',
                  '$dead died, but $sum are written. Take some away.',
                )
              : sum == dead
              ? tr('${birds(dead)}র সব লেখা হয়েছে', 'All $dead are written')
              : tr(
                  '${birds(dead)}র মধ্যে ${birds(dead - sum)} বাকি। না জানলে রেখে দিন।',
                  '${dead - sum} of $dead are open. Leave them if you do not know.',
                ),
          style: Words.title.copyWith(color: look.onField),
        ),
      ),
      foot: Go(
        tr('সেভ করুন', 'Save'),
        sum > dead
            ? null
            : () {
                here.write('batch.signs', {
                  'batch_id': widget.batch,
                  'signs': {
                    for (final e in _n.entries)
                      if (e.value > 0) e.key: e.value,
                    if (sum == 0) 'unknown': 0,
                  },
                }, day: widget.day);
                finish(context);
              },
      ),
      children: [
        for (final s in [...Birds.signs.skip(1), 'unknown'])
          Container(
            margin: const EdgeInsets.symmetric(horizontal: 20),
            constraints: const BoxConstraints(minHeight: 64),
            decoration: BoxDecoration(
              border: Border(bottom: BorderSide(color: look.line)),
            ),
            child: Row(
              children: [
                Pic(Birds.signIcon(s), size: 30),
                const SizedBox(width: 14),
                Expanded(
                  child: Text(Birds.sign(s), style: Words.strong.copyWith(color: look.ink)),
                ),
                if ((_n[s] ?? 0) > 0) ...[
                  IconButton(
                    onPressed: () => change(s, -1),
                    constraints: const BoxConstraints(minWidth: 48, minHeight: 48),
                    icon: Pic('ui/x', size: 20, label: tr('একটি কম', 'One less')),
                  ),
                  Text(Say.number(_n[s]!), style: Words.title.copyWith(color: look.ink)),
                ],
                IconButton(
                  key: ValueKey('more-$s'),
                  onPressed: sum >= dead ? null : () => change(s, 1),
                  constraints: const BoxConstraints(minWidth: 56, minHeight: 56),
                  icon: Pic('ui/plus', color: sum >= dead ? look.line : null, label: tr('একটি বেশি', 'One more')),
                ),
              ],
            ),
          ),
        Line(
          icon: 'ui/camera',
          title: tr('ছবি যোগ করুন', 'Add a photo'),
          under: tr('ডাক্তারকে দেখাতে কাজে লাগবে', 'Useful to show the vet'),
          onTap: () => addNote(context, {'batch_id': widget.batch, 'work_date': widget.day}),
        ),
        Padding(
          padding: const EdgeInsets.fromLTRB(20, 14, 20, 20),
          child: Text(
            tr(
              'এগুলো লক্ষণ, রোগের নাম নয়। একসঙ্গে অনেক মরলে বা একই লক্ষণ বাড়লে পশু ডাক্তার ডাকুন।',
              'These are signs, not the name of an illness. When many die at once, or one sign grows, call a vet.',
            ),
            style: Words.body.copyWith(color: look.soft),
          ),
        ),
      ],
    );
  }
}

/// The pattern of the deaths over the last 30 days: by sign, by shed and by day.
class DeathsPage extends StatelessWidget {
  const DeathsPage({super.key, this.batch});

  final String? batch;

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), look = Look.of(context), d = Birds.deaths(here.farm, batchId: batch);
    final signs = (d['signs'] as List).cast<Json>(), sheds = (d['sheds'] as List).cast<Json>(), dead = d['dead'] as int;
    return Sheet(
      title: tr('কেন মরছে', 'Why they die'),
      under: tr('শেষ ৩০ দিন', 'The last 30 days'),
      icon: 'farm/broiler',
      top: Padding(
        padding: const EdgeInsets.fromLTRB(20, 10, 20, 0),
        child: Text(
          dead == 0 ? tr('একটিও মরেনি', 'None died') : tr('মরেছে ${birds(dead)}', '${Say.number(dead)} died'),
          style: Words.big.copyWith(color: look.onField),
        ),
      ),
      children: [
        for (final s in signs)
          Padding(
            padding: const EdgeInsets.fromLTRB(20, 14, 20, 0),
            child: Row(
              children: [
                Pic(Birds.signIcon(s['sign'] as String), size: 30),
                const SizedBox(width: 14),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.stretch,
                    children: [
                      Row(
                        children: [
                          Expanded(
                            child: Text(Birds.sign(s['sign'] as String), style: Words.strong.copyWith(color: look.ink)),
                          ),
                          Text(birds(s['n'] as int), style: Words.strong.copyWith(color: look.ink)),
                        ],
                      ),
                      const SizedBox(height: 5),
                      ClipRRect(
                        borderRadius: BorderRadius.circular(4),
                        child: LinearProgressIndicator(
                          value: (s['x10'] as int) / 1000,
                          minHeight: 8,
                          backgroundColor: look.line,
                          // What nobody wrote stays grey.
                          color: s['sign'] == 'unknown' ? look.soft : Look.yolk,
                        ),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
        for (final s in sheds) ...[
          Over(
            here.find('units', here.find('batches', s['batch_id'])?['unit_id'])?['name'] as String? ??
                here.find('batches', s['batch_id'])!['name'] as String,
          ),
          for (final day in (s['days'] as List).cast<Json>().reversed)
            () {
              final seen = (day['signs'] as Map).entries.toList()
                ..sort((a, b) => (b.value as int).compareTo(a.value as int));
              return Line(
                icon: Birds.signIcon(seen.first.key as String),
                title: Say.when(day['on'] as String, here.today),
                under: [for (final e in seen) '${Birds.sign(e.key as String)} ${Say.number(e.value as int)}']
                    .join(', '),
                value: birds(day['dead'] as int),
                onTap: here.can('daily')
                    ? () => open(context, SignsPage(s['batch_id'] as String, day['on'] as String))
                    : null,
              );
            }(),
        ],
        const SizedBox(height: 20),
      ],
    );
  }
}
