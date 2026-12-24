import 'dart:async';

import 'package:farm_core/farm_core.dart';
import 'package:material_ui/material_ui.dart';

import 'form.dart';
import 'here.dart';
import 'look.dart';
import 'parts.dart';
import 'work.dart';

/// Off until the person has read where the voice goes, and has said yes.
Future<void> askForVoice(BuildContext context) async {
  final here = Here.read(context);
  if (here.voice) return here.choose('voice', false);
  final yes = await sure(
    context,
    title: tr('মুখে বলে লেখা চালু করবেন?', 'Turn on writing by voice?'),
    words: tr(
      'কথা থেকে লেখা বানায় আপনার ফোনের নিজের সেবা: Android-এ সাধারণত Google, iPhone-এ Apple। তাই কথা তাদের কাছে যেতে পারে। খামারের সার্ভারে কথা যায় না, শুধু আপনি যা সেভ করবেন সেই সংখ্যা যায়।',
      'Your phone\'s own service turns speech into words: usually Google on Android, Apple on iPhone. So what you say may go to them. The farm\'s server does not get your voice, only the numbers that you save.',
    ),
    yes: tr('চালু করুন', 'Turn on'),
    no: tr('না', 'No'),
  );
  if (yes) here.choose('voice', true);
}

/// Say the day of a shed: "তিন নম্বর শেডে পাঁচটা মরেছে, খাদ্য চার বস্তা". What was understood goes to the daily page,
/// where the person looks at it and saves it (F012).
class HearPage extends StatefulWidget {
  const HearPage({super.key});

  @override
  State<HearPage> createState() => _HearPageState();
}

class _HearPageState extends State<HearPage> {
  late final Here _here = Here.read(context);
  String _text = '', _wrong = '';
  bool _listening = false;
  String? _batch;

  @override
  void initState() {
    super.initState();
    unawaited(_listen());
  }

  @override
  void dispose() {
    if (_listening) unawaited(_here.phone.hush());
    super.dispose();
  }

  Future<void> _listen() async {
    setState(() {
      _listening = true;
      _text = _wrong = '';
      _batch = null;
    });
    final ok = await _here.phone.hear(
      bangla: Say.inBangla,
      heard: (words, {required done}) {
        if (!mounted) return;
        setState(() {
          _text = words;
          if (done) _listening = false;
        });
      },
      ended: () {
        if (mounted) setState(() => _listening = false);
      },
    );
    if (!mounted) return ok ? await _here.phone.hush() : null;
    if (!ok) {
      setState(() {
        _listening = false;
        _wrong = tr(
          'এই ফোনে এখন কথা শোনা যাচ্ছে না। মাইকের অনুমতি ও নেট দেখুন, না হলে হাতে লিখুন।',
          'This phone cannot listen now. Look at the microphone permission and the network, or write by hand.',
        );
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), look = Look.of(context), heard = Heard.of(_text, here.farm);
    final feeds = here.list('items').any((i) => i['kind'] == 'feed');
    final (amounts, unit) = heard.whole(here.units.feedUnit, (u) => here.units.feedG(u));
    final running = here.list('batches').where((b) => const {'running', 'selling'}.contains(b['state'])).toList();
    if (running.isEmpty) return const Gone();
    final chosen = _batch ?? heard.batch, understood = {...amounts}..removeWhere((k, _) => k == 'feed' && !feeds);
    String shed(Json b) => here.find('units', b['unit_id'])?['name'] as String? ?? b['name'] as String;
    final left = [
      ...heard.unclear,
      if (amounts.containsKey('feed') && !feeds)
        tr('খাদ্য (আগে খাদ্য কেনা লিখুন)', 'feed (write the feed you bought first)'),
    ];
    return Sheet(
      title: tr('মুখে বলে লেখা', 'Write by voice'),
      icon: 'ui/microphone',
      top: Padding(
        padding: const EdgeInsets.fromLTRB(20, 4, 20, 20),
        child: Semantics(
          liveRegion: true,
          child: Text(
            _text.isEmpty
                ? (_listening ? tr('শুনছি, বলুন', 'Listening') : tr('কিছু শোনা যায়নি', 'Nothing was heard'))
                : _text,
            style: Words.big.copyWith(color: look.onField),
          ),
        ),
      ),
      foot: _listening
          ? Go(tr('বলা শেষ', 'That is all'), () => unawaited(here.phone.hush()), icon: 'ui/check')
          : chosen == null || understood.isEmpty
          ? Go(tr('আবার বলুন', 'Say it again'), () => unawaited(_listen()), icon: 'ui/microphone')
          : Go(
              tr('ঠিক আছে, দেখে সেভ করি', 'Right, look and save'),
              () => Navigator.pushReplacement(
                context,
                MaterialPageRoute<void>(
                  builder: (_) => DayPage(chosen, said: understood, unit: unit),
                ),
              ),
              icon: 'ui/check',
            ),
      children: [
        if (_wrong.isNotEmpty)
          Padding(
            padding: const EdgeInsets.all(20),
            child: Text(_wrong, style: Words.body.copyWith(color: look.alarm)),
          ),
        if (understood.isEmpty && _wrong.isEmpty)
          Padding(
            padding: const EdgeInsets.all(20),
            child: Text(
              tr(
                'এভাবে বলুন: “${shed(running.first)}, পাঁচটা মরেছে, খাদ্য চার বস্তা, পানি দুইশ লিটার”',
                'Say it like this: "${shed(running.first)}, 5 died, feed 4 bags, water 200 litres"',
              ),
              style: Words.body.copyWith(color: look.ink),
            ),
          ),
        for (final (key, icon, title, one) in [
          ('dead', 'ui/skull', tr('মরেছে', 'Died'), tr('টি', 'birds')),
          ('culled', 'ui/x', tr('বাতিল', 'Culled'), tr('টি', 'birds')),
          ('feed', 'farm/feed-sack', tr('খাদ্য', 'Feed'), Units.feedName(unit)),
          ('water', 'farm/drinker', tr('পানি', 'Water'), tr('লিটার', 'litres')),
          ('temp', 'ui/thermometer-simple', tr('তাপমাত্রা', 'Temperature'), tr('°সে', '°C')),
        ])
          if (understood[key] case final int n) Line(icon: icon, title: title, value: '${Say.number(n)} $one'),
        if (left.isNotEmpty)
          Padding(
            padding: const EdgeInsets.fromLTRB(20, 14, 20, 6),
            child: Text(
              tr(
                'এগুলো বোঝা যায়নি, তাই নেওয়া হয়নি: ${left.join('; ')}',
                'Not understood, so not taken: ${left.join('; ')}',
              ),
              style: Words.body.copyWith(color: look.watch),
            ),
          ),
        if (_text.isNotEmpty && (running.length > 1 || chosen == null))
          PickRow<String>(
            title: tr('কোন শেড?', 'Which shed?'),
            choices: [
              for (final b in running)
                (value: b['id'] as String, words: shed(b), icon: Kinds.icon(b['kind'] as String)),
            ],
            chosen: {?chosen},
            onTap: (b) => setState(() => _batch = b),
          ),
        if (!_listening && chosen != null && understood.isNotEmpty)
          Line(
            icon: 'ui/microphone',
            title: tr('আবার বলুন', 'Say it again'),
            onTap: () => unawaited(_listen()),
            last: true,
          ),
      ],
    );
  }
}
