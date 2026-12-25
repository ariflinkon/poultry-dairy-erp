import 'dart:async';

import 'package:farm_core/farm_core.dart';
import 'package:material_ui/material_ui.dart';

import 'entry_page.dart';
import 'cattle.dart';
import 'dealers.dart';
import 'farm_tab.dart';
import 'milk.dart';
import 'hear.dart';
import 'face.dart';
import 'here.dart';
import 'look.dart';
import 'money_tab.dart';
import 'more_tab.dart';
import 'pages/farm_page.dart';
import 'parts.dart';
import 'sign_in.dart';
import 'today_tab.dart';
import 'work.dart';

class FarmApp extends StatelessWidget {
  const FarmApp(this.here, {super.key});

  final Here here;

  @override
  Widget build(BuildContext context) => HereScope(
    here: here,
    child: Builder(
      builder: (context) {
        final here = Here.of(context), theme = here.choice('theme') as String? ?? 'system';
        Look.wear(here.face);
        return MaterialApp(
          // Another farm, another person or another language: no page of the one before stays open.
          key: ValueKey((here.stage, here.stage == Stage.ready ? here.choice('person') : null, Say.inBangla)),
          title: faceName(here.face) ?? tr('খামার', 'Farm'),
          debugShowCheckedModeBanner: false,
          theme: themeOf(Look.light),
          darkTheme: themeOf(Look.night),
          themeMode: here.barnMode ? ThemeMode.dark : ThemeMode.values.byName(theme),
          themeAnimationDuration: Duration.zero,
          locale: Locale(Say.inBangla ? 'bn' : 'en'),
          supportedLocales: const [Locale('bn'), Locale('en')],
          localizationsDelegates: GlobalMaterialLocalizations.delegates,
          builder: (context, child) => HereScope(
            here: here,
            child: Ways(
              speak: here.pictures ? (words) => here.phone.speak(words, bangla: Say.inBangla) : null,
              child: here.barnMode
                  ? MediaQuery(
                      data: MediaQuery.of(context).copyWith(textScaler: _Larger(MediaQuery.textScalerOf(context))),
                      child: child!,
                    )
                  : child!,
            ),
          ),
          home: switch (here.stage) {
            Stage.starting => const Scaffold(),
            Stage.signIn => const SignInPage(),
            Stage.people => const PeoplePage(),
            Stage.ready => const Home(),
          },
        );
      },
    ),
  );
}

/// A quarter larger than the person has set on the phone.
class _Larger extends TextScaler {
  const _Larger(this.own);

  final TextScaler own;

  @override
  double scale(double fontSize) => own.scale(fontSize) * 1.25;

  @override
  double get textScaleFactor => scale(14) / 14;

  @override
  bool operator ==(Object other) => other is _Larger && other.own == own;

  @override
  int get hashCode => own.hashCode;
}

class Home extends StatefulWidget {
  const Home({super.key});

  @override
  State<Home> createState() => _HomeState();
}

class _HomeState extends State<Home> {
  int _at = 0;
  late final StreamSubscription<void> _asked;

  @override
  void initState() {
    super.initState();
    // On top of whatever is open, so that nothing half written is lost.
    _asked = Here.read(context).phone.writeAsked.listen((_) => mounted ? writeSomething(context) : null);
  }

  @override
  void dispose() {
    unawaited(_asked.cancel());
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), money = here.can('see.money') || here.can('expense');
    return PopScope(
      canPop: _at == 0,
      onPopInvokedWithResult: (popped, _) => popped ? null : setState(() => _at = 0),
      child: Scaffold(
        body: switch (_at) {
          0 => const TodayTab(),
          1 => here.desk ? const ClientsTab() : const FarmTab(),
          2 => const MoneyTab(),
          _ => const MoreTab(),
        },
        bottomNavigationBar: FarmBar(
          at: _at,
          onGo: (i) => setState(() => _at = i),
          onWrite: () => writeSomething(context),
          money: money,
          desk: here.desk,
        ),
      ),
    );
  }
}

/// The large button in the middle: everything this person can write here, with a picture for each.
void writeSomething(BuildContext context) {
  final here = Here.read(context);
  final running = here.list('batches').where((b) => const {'running', 'selling'}.contains(b['state'])).toList();
  final daily = here.can('daily');
  final things = <(String, String, VoidCallback)>[
    for (final (type, words) in [
      ('visit.save', tr('খামার পরিদর্শন', 'Visit to a farm')),
      ('lift.save', tr('মুরগি তোলার পরিকল্পনা', 'Plan to lift birds')),
    ])
      if (here.desk && Forms.may(here.farm, type))
        (Forms.of(here.farm, type).icon, words, () => open(context, EntryPage(type))),
    if (daily && here.voice && running.isNotEmpty)
      ('ui/microphone', tr('মুখে বলে লিখুন', 'Write by voice'), () => open(context, const HearPage())),
    if (daily)
      for (final b in running)
        (
          Kinds.icon(b['kind'] as String),
          tr('${_shed(here, b)}: আজকের হিসাব', '${_shed(here, b)}: today'),
          () => writeDay(context, b),
        ),
    if (daily && here.list('animals').any((a) => a['state'] == 'milking'))
      ('farm/milk-can', tr('দুধ', 'Milk'), () => writeMilk(context)),
    if (here.can('weigh') && here.has('weigh') && running.isNotEmpty)
      (
        'farm/weigh',
        tr('মুরগির ওজন', 'Weigh birds'),
        () => chooseBatch(context, running, (b) => open(context, WeighPage(b))),
      ),
    if (here.list('animals').isNotEmpty && (daily || here.can('look') || here.can('weigh')))
      (
        'farm/cow',
        tr('একটি পশুর কথা', 'About one animal'),
        () => chooseAnimal(
          context,
          here.list('animals'),
          title: tr('কোন পশু?', 'Which animal?'),
          scan: () => findByTag(context),
          go: (a) => writeAbout(context, a['id'] as String),
        ),
      ),
    if (here.can('sell') && here.list('milk').isNotEmpty)
      ('ui/hand-coins', tr('দুধ বিক্রি', 'Milk sold'), () => open(context, const SellMilkPage())),
    if (here.can('expense')) ('ui/hand-coins', tr('খরচ', 'Expense'), () => open(context, const ExpensePage())),
    if (here.can('buy') && !here.desk)
      ('farm/feed-sack', tr('খাদ্য কেনা', 'Feed bought'), () => open(context, const BuyFeedPage())),
    if (Forms.may(here.farm, 'treatment.save'))
      ('farm/syringe', tr('ওষুধ দেওয়া', 'Medicine given'), () => open(context, const EntryPage('treatment.save'))),
    if (Forms.may(here.farm, 'sick.save'))
      (
        'ui/stethoscope',
        tr('অসুস্থ মনে হচ্ছে', 'Something looks ill'),
        () => open(context, const EntryPage('sick.save')),
      ),
    if (here.can('batch.open') && here.birds)
      ('farm/chick', tr('বাচ্চা তোলা', 'New chicks'), () => open(context, const PlacePage())),
    if (here.can('batch.open') && here.cattle)
      ('farm/ear-tag', tr('নতুন পশু', 'New animal'), () => open(context, const AnimalPage())),
    if (daily && here.has('tasks'))
      ('ui/calendar-check', tr('নিজের কাজ', 'Own task'), () => open(context, const TaskPage())),
  ];
  showModalBottomSheet<void>(
    context: context,
    isScrollControlled: true,
    constraints: roomAbove(context),
    backgroundColor: Look.of(context).sheet,
    builder: (sheet) => SafeArea(
      child: SingleChildScrollView(
        padding: const EdgeInsets.fromLTRB(12, 18, 12, 12),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          mainAxisSize: MainAxisSize.min,
          children: [
            Padding(
              padding: const EdgeInsets.only(left: 8, bottom: 8),
              child: Text(
                tr('কী লিখবেন?', 'What do you want to write?'),
                style: Words.title.copyWith(color: Look.of(sheet).ink),
              ),
            ),
            for (final (icon, words, go) in things)
              Line(
                icon: icon,
                title: words,
                onTap: () {
                  Navigator.pop(sheet);
                  go();
                },
                last: words == things.last.$2,
              ),
            if (things.isEmpty)
              Padding(
                padding: const EdgeInsets.all(8),
                child: Text(
                  tr('আপনার লেখার কিছু নেই। মালিককে বলুন।', 'There is nothing for you to write. Ask the owner.'),
                  style: Words.body.copyWith(color: Look.of(sheet).soft),
                ),
              ),
          ],
        ),
      ),
    ),
  );
}

String _shed(Here here, Json batch) =>
    here.find('units', batch['unit_id'])?['name'] as String? ?? batch['name'] as String;

void chooseBatch(BuildContext context, List<Json> batches, ValueChanged<Json> go) {
  if (batches.length == 1) return go(batches.single);
  final here = Here.read(context);
  showModalBottomSheet<void>(
    context: context,
    isScrollControlled: true,
    constraints: roomAbove(context),
    backgroundColor: Look.of(context).sheet,
    builder: (sheet) => SafeArea(
      child: SingleChildScrollView(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            Over(tr('কোন শেড?', 'Which shed?')),
            for (final b in batches)
              Line(
                icon: Kinds.icon(b['kind'] as String),
                title: _shed(here, b),
                under: b['name'] as String,
                last: b == batches.last,
                onTap: () {
                  Navigator.pop(sheet);
                  go(b);
                },
              ),
          ],
        ),
      ),
    ),
  );
}
