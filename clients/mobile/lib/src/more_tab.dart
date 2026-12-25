import 'dart:async';

import 'package:farm_core/farm_core.dart';
import 'package:material_ui/material_ui.dart';

import 'asking.dart';
import 'cattle_forms.dart' show Small;
import 'face.dart';
import 'form.dart';
import 'hear.dart';
import 'herd_rules.dart';
import 'here.dart';
import 'history.dart';
import 'lessons.dart';
import 'look.dart';
import 'owner.dart';
import 'papers.dart';
import 'parts.dart';
import 'people.dart';
import 'sign_in.dart';
import 'support.dart';
import 'take.dart';
import 'vet_links.dart';
import 'waiting.dart';
import 'work.dart';

class MoreTab extends StatelessWidget {
  const MoreTab({super.key});

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context),
        manage = here.can('farm.manage'),
        waiting = here.list('waiting').where((w) => w['status'] == 'review').length;
    return Sheet(
      title: here.me['name'] as String,
      under: '${StateWords.role(here.me['role'] as String)}, ${(here.farm['farm'] as Json)['name']}',
      icon: 'ui/user-circle',
      dairy: here.cattle && !here.birds,
      children: [
        if (here.sample != null)
          Line(
            icon: 'ui/eye',
            title: here.sample == 'own'
                ? tr('নমুনা খামার মুছে ফেলুন', 'Throw the sample farm away')
                : tr('নমুনা খামার থেকে বের হন', 'Leave the sample farm'),
            under: here.sample == 'own'
                ? tr('সব নমুনা তথ্য যাবে, নিজের খামার খুলবে', 'All of it goes, and your own farm opens')
                : tr('এখানে যা লেখেন তা জমা থাকে না', 'What you write here is not kept'),
            onTap: () => here.sample == 'own' ? _throwAway(context) : unawaited(here.leave()),
          ),
        if (here.erasedAt != null) const GoesLine(),
        if (waiting > 0)
          Line(
            icon: 'ui/question',
            title: tr('সিদ্ধান্ত দরকার', 'Waiting for a decision'),
            value: Say.number(waiting),
            onTap: () => open(context, const WaitingPage()),
          ),
        if (here.can('see.production') && !here.desk)
          Line(
            icon: 'ui/calendar-blank',
            title: tr('খামারের ক্যালেন্ডার', 'Calendar of the farm'),
            under: tr('ঈদ, মৌসুম, পরিকল্পনা ও গত বছর', 'Feasts, seasons, plans and last year'),
            onTap: () => open(context, const CalendarPage()),
          ),
        Line(
          icon: 'ui/house-line',
          title: tr('আমার সব খামার', 'All my farms'),
          under: tr('বদলান বা একসঙ্গে মেলান', 'Change, or compare them'),
          onTap: () => open(context, const FarmsPage()),
        ),
        if (here.can('people'))
          Line(
            icon: 'ui/users-three',
            title: tr('কর্মী ও ফোন', 'People and phones'),
            onTap: () => open(context, const PeopleAndPhonesPage()),
          ),
        if (here.can('people') && !here.desk)
          Line(
            icon: 'ui/stethoscope',
            title: tr('ডাক্তারকে দেখতে দিন', 'Let a vet look'),
            under: tr(
              'লিঙ্ক দিয়ে, নির্দিষ্ট দিন পর্যন্ত, টাকার হিসাব ছাড়া',
              'With a link, for some days, without the money',
            ),
            onTap: () => open(context, const VetLinksPage()),
          ),
        Line(
          icon: 'ui/clock-counter-clockwise',
          title: tr('কাজের ইতিহাস', 'History'),
          under: tr('কে কখন কী লিখলেন', 'Who wrote what, and when'),
          onTap: () => open(context, const HistoryPage()),
        ),
        if (manage) ...[
          Over(tr('খামার', 'The farm')),
          if (!here.desk)
            Line(
              icon: 'ui/squares-four',
              title: tr('কী কী পালন করেন', 'What you keep'),
              under: here.kinds.map(Kinds.name).join(', '),
              onTap: () => open(context, const KindsPage()),
            ),
          Line(
            icon: 'ui/scales',
            title: tr('একক', 'Units'),
            under: [Units.feedName(here.units.feedUnit), if (here.birds) Units.eggName(here.units.eggUnit)].join(', '),
            onTap: () => open(context, const UnitsPage()),
          ),
          if (here.cattle)
            Line(
              icon: 'farm/cow',
              title: tr('গোয়ালের নিয়ম', 'Rules of the herd'),
              under: tr('চক্র, গর্ভকাল, দুধ শুকানো, দুধের দাম', 'Cycle, pregnancy, drying off, price of milk'),
              onTap: () => open(context, const HerdRulesPage()),
            ),
          Line(
            icon: 'ui/bell',
            title: tr('মনে করানোর সময়', 'Times of the reminders'),
            onTap: () => open(context, const TimesPage()),
          ),
          Line(
            icon: 'ui/funnel-simple',
            title: tr('কোন কোন সুবিধা দেখাবে', 'What is shown'),
            under: here.simple ? tr('সহজ মোড', 'Easy mode') : tr('পূর্ণ মোড', 'Full mode'),
            onTap: () => open(context, const ModePage()),
          ),
        ],
        if (here.can('see.production') && !here.desk && here.setting('ask_own') == true)
          Line(
            icon: 'ui/question',
            title: tr('নিজের তথ্যকে প্রশ্ন', 'Ask your own numbers'),
            under: tr('যেমন, গত ব্যাচে লাভ কম কেন?', 'Such as, why did the last batch earn less?'),
            onTap: () => open(context, const AskPage()),
          ),
        if (!here.desk && TakeReport.kinds(here.farm).isNotEmpty)
          Line(
            icon: 'ui/file-pdf',
            title: tr('রিপোর্ট (PDF ও Excel)', 'Reports (PDF and Excel)'),
            under: tr('উৎপাদন, খাদ্য, স্বাস্থ্য ও টাকা', 'Production, feed, health and money'),
            onTap: () => open(context, const TakeReport()),
          ),
        if (here.can('see.production') && here.can('see.money') && !here.desk)
          Line(
            icon: 'ui/file-pdf',
            title: tr('খামারের ফাইল (PDF)', 'File of the farm (PDF)'),
            under: tr(
              'বিমা বা ঋণের জন্য: পশু, ব্যাচ, আয় ও খরচ',
              'For insurance or a loan: animals, batches, income and costs',
            ),
            onTap: () => sharePaper(context, 'farm', 'farm.pdf'),
          ),
        Over(tr('এই ফোন', 'This phone')),
        Line(
          icon: 'ui/moon-stars',
          title: here.barnName,
          under: tr('গাঢ়, বড় অক্ষর, স্ক্রিন জেগে থাকে', 'Dark, large, and the screen stays awake'),
          value: here.barnMode ? tr('চালু', 'On') : tr('বন্ধ', 'Off'),
          onTap: () => here.setBarnMode(!here.barnMode),
        ),
        Line(
          icon: 'ui/speaker-high',
          title: tr('ছবি ও শব্দের মোড', 'Pictures and sound'),
          under: tr('বড় ছবি, চাপ দিলে পড়ে শোনায়', 'Large pictures, and a tap reads aloud'),
          value: here.pictures ? tr('চালু', 'On') : tr('বন্ধ', 'Off'),
          onTap: () => here.choose('pictures', !here.pictures),
        ),
        if (here.birds && here.can('daily'))
          Line(
            icon: 'ui/microphone',
            title: tr('মুখে বলে লেখা', 'Write by voice'),
            under: tr('শেডের হিসাব বলুন, সংখ্যা নিজে বসবে', 'Say the day of a shed, the numbers fill in'),
            value: here.voice ? tr('চালু', 'On') : tr('বন্ধ', 'Off'),
            onTap: () => askForVoice(context),
          ),
        PickRow<String>(
          title: tr('আলো', 'Light'),
          choices: [
            (value: 'system', words: tr('ফোনের মতো', 'As the phone'), icon: null),
            (value: 'light', words: tr('দিন', 'Day'), icon: 'ui/sun'),
            (value: 'dark', words: tr('রাত', 'Night'), icon: 'ui/moon-stars'),
          ],
          chosen: {here.choice('theme') as String? ?? 'system'},
          onTap: (t) => here.choose('theme', t),
        ),
        PickRow<String>(
          title: tr('ভাষা', 'Language'),
          choices: const [(value: 'bn', words: 'বাংলা', icon: null), (value: 'en', words: 'English', icon: null)],
          chosen: {here.choice('locale') as String? ?? 'bn'},
          onTap: (l) => here.choose('locale', l),
        ),
        const SizedBox(height: 10),
        Line(
          icon: 'ui/camera',
          title: tr('ছবি শুধু Wi-Fi দিয়ে পাঠাও', 'Send photos over Wi-Fi only'),
          value: here.choice('wifi_only') == true ? tr('চালু', 'On') : tr('বন্ধ', 'Off'),
          onTap: () => here.choose('wifi_only', here.choice('wifi_only') != true),
        ),
        if (here.list('lessons').isNotEmpty)
          Line(
            icon: 'ui/graduation-cap',
            title: tr('শেখা', 'Learn'),
            under: tr('এক মিনিট করে, কাজ ধরে ধরে', 'A minute each, by the work'),
            onTap: () => open(context, const LearnPage()),
          ),
        Line(
          icon: 'ui/question',
          title: tr('সাহায্য', 'Help'),
          under: tr('সাপোর্ট ও অ্যাপের সংস্করণ', 'Support and the version of the app'),
          onTap: () => open(context, const SupportPage()),
        ),
        if (here.me['role'] == 'owner' && here.sample == null && here.erasedAt == null)
          Line(
            icon: 'ui/trash',
            title: tr('অ্যাকাউন্ট ও সব তথ্য মুছুন', 'Delete the account and all data'),
            under: tr('৭ দিন সময় থাকে, তারপর ফেরানো যায় না', 'You have 7 days, after that there is no way back'),
            onTap: () => _forGood(context),
          ),
        Line(icon: 'ui/sign-out', title: tr('বের হন', 'Leave'), last: true, onTap: () => _leave(context)),
        const Center(
          child: Padding(padding: EdgeInsets.only(top: 24), child: FaceMark(size: 36)),
        ),
        const SizedBox(height: 24),
      ],
    );
  }

  Future<void> _forGood(BuildContext context) async {
    final here = Here.read(context);
    final yes = await sure(
      context,
      title: tr('অ্যাকাউন্ট ও সব তথ্য মুছবেন?', 'Delete the account and all data?'),
      words: tr(
        'আপনার সব খামার, সব লেখা, ছবি, নাম ও ফোন নম্বর ৭ দিন পরে মুছে যাবে, আর সব কর্মীর প্রবেশ বন্ধ হবে। রাখতে চাইলে আগে রিপোর্টের পাতা থেকে নামিয়ে নিন। ৭ দিনের মধ্যে এখান থেকেই ফেরানো যায়।',
        'All your farms, entries, photos, names and phone numbers go after 7 days, and no worker can come in any more. To keep a copy, download it first from the page of the reports. Within 7 days you can call it off here.',
      ),
      yes: tr('৭ দিন পরে সব মুছুন', 'Delete it all in 7 days'),
      no: tr('না, থাক', 'No, keep it'),
      alarm: true,
    );
    if (!yes) return;
    try {
      await here.leaveForGood(true);
    } on ApiError catch (e) {
      if (context.mounted) tell(context, wrong(e));
    }
  }

  Future<void> _throwAway(BuildContext context) async {
    final here = Here.read(context);
    final yes = await sure(
      context,
      title: tr('নমুনা খামার মুছবেন?', 'Throw the sample farm away?'),
      words: tr(
        'এতে যা লিখেছেন তাও যাবে। নিজের খামারের কিছু বদলাবে না।',
        'What you wrote in it goes too. Nothing changes in your own farm.',
      ),
      yes: tr('মুছে ফেলুন', 'Throw it away'),
      no: tr('থাক', 'Keep it'),
      alarm: true,
    );
    if (!yes) return;
    try {
      await here.endSample();
    } on ApiError catch (e) {
      if (context.mounted) tell(context, wrong(e));
    }
  }

  Future<void> _leave(BuildContext context) async {
    final here = Here.read(context),
        linked = await here.phone.secret('linked') != null,
        unsent = here.store.unsent + here.store.unsentFiles;
    if (!context.mounted) return;
    // On a shared phone nothing is lost: the next person comes in and the entries stay.
    if (linked) return here.leave();
    final yes = await sure(
      context,
      title: unsent > 0
          ? tr('${Say.number(unsent)}টি লেখা এখনও পাঠানো হয়নি', '$unsent entries are not sent yet')
          : tr('বের হবেন?', 'Leave?'),
      words: unsent > 0
          ? tr(
              'এখন বের হলে এগুলো হারিয়ে যাবে। নেট চালু করে আগে পাঠান।',
              'If you leave now they are lost. Turn the network on and send them first.',
            )
          : tr(
              'এই ফোন থেকে খামারের তথ্য মুছে যাবে। সার্ভারে সব থাকবে।',
              'The copy on this phone is deleted. Everything stays on the server.',
            ),
      yes: unsent > 0 ? tr('তবু বের হব, লেখা হারাক', 'Leave and lose them') : tr('বের হন', 'Leave'),
      no: tr('থাকি', 'Stay'),
      alarm: unsent > 0,
    );
    if (yes) await here.leave();
  }
}

/// Everybody in the farm sees that it goes; the owner calls it off with a tap.
class GoesLine extends StatelessWidget {
  const GoesLine({super.key});

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), at = here.erasedAt;
    if (at == null) return const SizedBox.shrink();
    final day = Say.date(at.toUtc().add(const Duration(hours: 6)).toIso8601String().substring(0, 10)),
        owner = here.me['role'] == 'owner';
    return Line(
      icon: 'ui/trash',
      held: true,
      title: tr('$day তারিখে সব তথ্য মুছে যাবে', 'Everything is deleted on $day'),
      under: owner
          ? tr('মোছা বাতিল করতে চাপুন', 'Tap to call it off')
          : tr('খামারের মালিক মুছতে বলেছেন', 'The owner of the farm asked for it'),
      onTap: !owner
          ? null
          : () async {
              try {
                await here.leaveForGood(false);
              } on ApiError catch (e) {
                if (context.mounted) tell(context, wrong(e));
              }
            },
    );
  }
}

/// Several farms of one person, beside each other (F005).
class FarmsPage extends StatelessWidget {
  const FarmsPage({super.key});

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), look = Look.of(context), owner = here.me['role'] == 'owner';
    return Sheet(
      title: tr('আমার সব খামার', 'All my farms'),
      icon: 'ui/house-line',
      foot: owner
          ? Go(
              tr('নতুন খামার বা শাখা', 'New farm or branch'),
              () => open(context, const NewFarmPage()),
              icon: 'ui/plus',
            )
          : null,
      children: [
        FromServer<List<Json>>(
          load: (api) async => ((await api.get('farms'))['farms'] as List).cast<Json>(),
          build: (context, farms, _) => Column(
            children: [
              if (owner && !farms.any((f) => f['sample'] == true))
                Line(
                  icon: 'ui/eye',
                  title: tr('নমুনা খামারে চর্চা করুন', 'Try things out in a sample farm'),
                  under: tr('বানানো তথ্যে ভরা, পরে এক চাপে মুছবেন', 'Full of invented work; one press throws it away'),
                  onTap: () async {
                    try {
                      await here.trySample();
                    } on ApiError catch (e) {
                      if (context.mounted) tell(context, wrong(e));
                    }
                  },
                ),
              for (final f in farms)
                InkWell(
                  onTap: f['here'] == true
                      ? null
                      : () async {
                          try {
                            await here.goToFarm(f['person'] as int);
                          } on ApiError catch (e) {
                            if (context.mounted) tell(context, wrong(e));
                          }
                        },
                  child: Container(
                    width: double.infinity,
                    padding: const EdgeInsets.fromLTRB(20, 16, 20, 16),
                    decoration: BoxDecoration(
                      border: Border(
                        left: BorderSide(color: f['here'] == true ? Look.yolk : Colors.transparent, width: 5),
                        bottom: BorderSide(color: look.line),
                      ),
                    ),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(f['name'] as String, style: Words.title.copyWith(color: look.ink)),
                        Text(
                          [
                            StateWords.role(f['role'] as String),
                            if (f['here'] == true) tr('এখন খোলা', 'open now'),
                          ].join(', '),
                          style: Words.small.copyWith(color: look.soft),
                        ),
                        if (f['birds'] != null) ...[
                          const SizedBox(height: 10),
                          Wrap(
                            spacing: 24,
                            runSpacing: 8,
                            children: [
                              for (final (words, value) in [
                                if (f['birds'] as int > 0) (tr('পাখি', 'Birds'), birds(f['birds'] as int)),
                                if (((f['day'] as Map)['milk_ml'] as int? ?? 0) > 0)
                                  (tr('আজ দুধ', 'Milk today'), Units.litre((f['day'] as Map)['milk_ml'] as int)),
                                (tr('আজ মরেছে', 'Died today'), birds((f['day'] as Map)['dead'] as int? ?? 0)),
                                if (f['month'] is Map)
                                  (
                                    tr('এই মাসে খরচ', 'Costs this month'),
                                    Say.taka((f['month'] as Map)['cost_p'] as int, short: true),
                                  ),
                                if (f['month'] is Map)
                                  (
                                    tr('এই মাসে বিক্রি', 'Sales this month'),
                                    Say.taka((f['month'] as Map)['income_p'] as int, short: true),
                                  ),
                                if (f['year'] case {'fcr_x100': final int fcr})
                                  (tr('১২ মাসের গড় FCR', 'FCR of 12 months'), Say.fixed(fcr, 2)),
                                if (f['year'] case {'death_x10': final int died})
                                  (tr('১২ মাসের গড় মৃত্যু', 'Deaths of 12 months'), '${Say.fixed(died, 1)}%'),
                                if (f['year'] case {'profit_p': final int p})
                                  (tr('১২ মাসের লাভ', 'Profit of 12 months'), Say.taka(p, short: true)),
                              ])
                                Column(
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                    Text(value, style: Words.strong.copyWith(color: look.ink)),
                                    Text(words, style: Words.small.copyWith(color: look.soft)),
                                  ],
                                ),
                            ],
                          ),
                        ],
                      ],
                    ),
                  ),
                ),
            ],
          ),
        ),
      ],
    );
  }
}

class NewFarmPage extends StatefulWidget {
  const NewFarmPage({super.key});

  @override
  State<NewFarmPage> createState() => _NewFarmPageState();
}

class _NewFarmPageState extends State<NewFarmPage> {
  final _name = TextEditingController();
  final _kinds = <String>{};
  bool _busy = false;

  @override
  Widget build(BuildContext context) => Sheet(
    title: tr('নতুন খামার', 'New farm'),
    under: tr('এর হিসাব আলাদা থাকবে', 'It has books of its own'),
    icon: 'ui/house-line',
    foot: Go(
      _busy ? tr('একটু অপেক্ষা করুন', 'One moment') : tr('খামার খুলুন', 'Open the farm'),
      _busy || _name.text.trim().isEmpty || _kinds.isEmpty
          ? null
          : () async {
              final here = Here.read(context);
              setState(() => _busy = true);
              try {
                final got = await here.api.post('farms', {'name': _name.text.trim(), 'kinds': _kinds.toList()});
                await here.goToFarm(got['person'] as int);
              } on ApiError catch (e) {
                if (!context.mounted) return;
                tell(context, wrong(e));
                setState(() => _busy = false);
              }
            },
    ),
    children: [
      TextRow(title: tr('খামারের নাম', 'Name of the farm'), text: _name, onChanged: (_) => setState(() {})),
      if (Here.of(context).farm['may_desk'] == true)
        PickRow<bool>(
          title: tr('কী খুলছেন?', 'What do you open?'),
          choices: [
            (value: false, words: tr('খামার', 'A farm'), icon: 'farm/shed'),
            (value: true, words: Kinds.name('desk'), icon: Kinds.icon('desk')),
          ],
          chosen: {_kinds.contains('desk')},
          onTap: (desk) => setState(() {
            _kinds.clear();
            if (desk) _kinds.add('desk');
          }),
        ),
      if (_kinds.contains('desk'))
        Small(
          tr(
            'যে খামারিরা অনুমতি দেবেন, তাদের খামার এখানে এক জায়গায় দেখবেন।',
            'The farms of those who allow it stand here in one place.',
          ),
        )
      else
        KindsPick(_kinds, (k) => setState(() => _kinds.contains(k) ? _kinds.remove(k) : _kinds.add(k))),
    ],
  );
}

class KindsPick extends StatelessWidget {
  const KindsPick(this.chosen, this.onTap, {super.key});

  final Set<String> chosen;
  final ValueChanged<String> onTap;

  @override
  Widget build(BuildContext context) => Column(
    children: [
      for (final (title, kinds) in [
        (tr('পাখি', 'Birds'), Kinds.birds),
        (tr('গরু ও ছাগল', 'Cattle and goats'), Kinds.cattle),
      ])
        PickRow<String>(
          title: title,
          many: true,
          choices: [for (final k in kinds) (value: k, words: Kinds.name(k), icon: Kinds.icon(k))],
          chosen: chosen,
          onTap: onTap,
        ),
      const SizedBox(height: 16),
    ],
  );
}

class KindsPage extends StatefulWidget {
  const KindsPage({super.key});

  @override
  State<KindsPage> createState() => _KindsPageState();
}

class _KindsPageState extends State<KindsPage> {
  late final _kinds = {...Here.read(context).kinds};

  @override
  Widget build(BuildContext context) {
    final here = Here.read(context);
    final used = {
      for (final b in here.list('batches')) b['kind'] as String,
      if (here.list('animals').isNotEmpty) ...here.kinds.where(Kinds.cattle.contains),
    };
    return Sheet(
      title: tr('কী কী পালন করেন', 'What you keep'),
      under: tr('শুধু এগুলোর কাজ দেখানো হবে', 'Only the work of these is shown'),
      icon: 'ui/squares-four',
      foot: Go(
        tr('সেভ করুন', 'Save'),
        _kinds.isEmpty
            ? null
            : () {
                here.write('farm.save', {'kinds': _kinds.toList()});
                finish(context);
              },
      ),
      children: [
        KindsPick(_kinds, (k) {
          if (_kinds.contains(k) && used.contains(k)) {
            return tell(
              context,
              tr(
                '${Kinds.name(k)} খামারে আছে, তাই বাদ দেওয়া যাবে না',
                '${Kinds.name(k)} is on the farm, so it cannot be taken out',
              ),
            );
          }
          setState(() => _kinds.contains(k) ? _kinds.remove(k) : _kinds.add(k));
        }),
      ],
    );
  }
}

/// Everything inside stays grams and pieces; these are only the words of the farm (F007).
class UnitsPage extends StatelessWidget {
  const UnitsPage({super.key});

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), u = here.units;
    void keep(String k, Object? v) => here.write('farm.save', {
      'settings': {k: v},
    });
    return Sheet(
      title: tr('একক', 'Units'),
      under: tr('বদলালে পুরোনো হিসাব ঠিকই থাকে', 'Old entries stay right when you change this'),
      icon: 'ui/scales',
      children: [
        PickRow<String>(
          title: tr('খাদ্য লিখবেন', 'Feed is written in'),
          choices: [
            for (final x in const ['bag', 'kg', 'mon']) (value: x, words: Units.feedName(x), icon: null),
          ],
          chosen: {u.feedUnit},
          onTap: (x) => keep('feed_unit', x),
        ),
        PickRow<int>(
          title: tr('এক বস্তায়', 'One bag holds'),
          choices: [
            for (final kg in const [25, 50]) (value: kg, words: tr('${Say.number(kg)} কেজি', '$kg kg'), icon: null),
          ],
          chosen: {u.bagG ~/ 1000},
          onTap: (kg) => keep('bag_kg', kg),
        ),
        PickRow<int>(
          title: tr('এক মণ', 'One maund'),
          choices: [
            (value: 40000, words: tr('৪০ কেজি', '40 kg'), icon: null),
            (value: 37324, words: tr('৩৭.৩২ কেজি', '37.32 kg'), icon: null),
          ],
          chosen: {u.monG},
          onTap: (g) => keep('mon_g', g),
        ),
        if (here.birds)
          PickRow<String>(
            title: tr('ডিম গোনেন', 'Eggs are counted in'),
            choices: [for (final x in Units.eggs.keys) (value: x, words: Units.eggName(x), icon: null)],
            chosen: {u.eggUnit},
            onTap: (x) => keep('egg_unit', x),
          ),
        const SizedBox(height: 16),
      ],
    );
  }
}

class TimesPage extends StatelessWidget {
  const TimesPage({super.key});

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context);
    void keep(String k, Object? v) => here.write('farm.save', {
      'settings': {k: v},
    });
    final times = [
      if (here.birds) ('time_daily', '07:00', 'ui/note-pencil', tr('শেডের দৈনিক হিসাব', 'Daily entry of a shed')),
      if (here.cattle) ('time_am', '06:00', 'ui/sun', tr('সকালের দুধ', 'Morning milk')),
      if (here.cattle) ('time_pm', '16:00', 'ui/moon-stars', tr('বিকালের দুধ', 'Evening milk')),
    ];
    return Sheet(
      title: tr('মনে করানোর সময়', 'Times of the reminders'),
      under: tr('নেট না থাকলেও ফোন মনে করাবে', 'The phone reminds you without a network too'),
      icon: 'ui/bell',
      children: [
        for (final (key, usual, icon, words) in times)
          Line(
            icon: icon,
            title: words,
            value: Say.clock(here.setting(key) as String? ?? usual),
            onTap: () async {
              final now = (here.setting(key) as String? ?? usual).split(':').map(int.parse).toList();
              final t = await showTimePicker(
                context: context,
                initialTime: TimeOfDay(hour: now[0], minute: now[1]),
              );
              if (t != null) keep(key, '${'${t.hour}'.padLeft(2, '0')}:${'${t.minute}'.padLeft(2, '0')}');
            },
          ),
        if (here.birds && here.has('weigh'))
          PickRow<int>(
            title: tr('কত দিন পর পর ওজন নেবেন?', 'Weigh every'),
            choices: [
              for (final d in const [3, 7, 14]) (value: d, words: Say.days(d), icon: null),
            ],
            chosen: {here.setting('weigh_days') as int? ?? 7},
            onTap: (d) => keep('weigh_days', d),
          ),
        PickRow<int>(
          title: tr(
            'সংখ্যা আগের দিনের কত গুণ হলে জিজ্ঞেস করবে?',
            'Ask when a number is this many times the day before',
          ),
          choices: [
            for (final n in const [2, 3, 5, 10]) (value: n, words: tr('${Say.number(n)} গুণ', '$n times'), icon: null),
          ],
          chosen: {here.setting('unusual_times') as int? ?? 3},
          onTap: (n) => keep('unusual_times', n),
        ),
        const SizedBox(height: 16),
      ],
    );
  }
}

/// A small farm sees the daily entry, money and vaccines. The rest is turned on one by one, and turning it off loses nothing.
class ModePage extends StatelessWidget {
  const ModePage({super.key});

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), extras = (here.setting('extras') as List? ?? const []).cast<String>().toSet();
    return Sheet(
      title: tr('কোন কোন সুবিধা দেখাবে', 'What is shown'),
      under: tr('বদলালে কোনো তথ্য হারায় না', 'Nothing is lost when you change this'),
      icon: 'ui/funnel-simple',
      children: [
        PickRow<String>(
          choices: [
            (value: 'easy', words: tr('সহজ মোড', 'Easy mode'), icon: null),
            (value: 'full', words: tr('পূর্ণ মোড', 'Full mode'), icon: null),
          ],
          chosen: {here.simple ? 'easy' : 'full'},
          onTap: (m) => here.write('farm.save', {'mode': m}),
        ),
        Padding(
          padding: const EdgeInsets.fromLTRB(20, 6, 20, 10),
          child: Text(
            here.simple
                ? tr(
                    'দৈনিক লেখা, টাকা আর টিকা সব সময় থাকে। আর কী চান, বেছে নিন।',
                    'The daily entry, money and vaccines are always there. Choose what else you want.',
                  )
                : tr('সব সুবিধা দেখানো হচ্ছে।', 'Everything is shown.'),
            style: Words.body.copyWith(color: Look.of(context).soft),
          ),
        ),
        if (here.simple)
          PickRow<String>(
            many: true,
            choices: [
              if (here.birds)
                (value: 'weigh', words: tr('ওজন নেওয়া মনে করানো', 'Reminders to weigh'), icon: 'farm/weigh'),
              (value: 'safety', words: tr('জৈব নিরাপত্তার খাতা', 'Safety books'), icon: 'ui/lock-key'),
              (value: 'store', words: tr('মজুদ, মিশ্রণ ও অর্ডার', 'Store, mixing and orders'), icon: 'farm/feed-sack'),
              (
                value: 'money',
                words: tr('ঋণ, অংশীদার ও আরও হিসাব', 'Loans, partners and more books'),
                icon: 'ui/handshake',
              ),
              (value: 'office', words: tr('কাগজপত্র', 'Papers'), icon: 'ui/file-text'),
              (value: 'tasks', words: tr('নিজের কাজ', 'Own tasks'), icon: 'ui/calendar-check'),
              (value: 'map', words: tr('খামারের নকশা সাজানো', 'Arranging the farm'), icon: 'ui/map-trifold'),
            ],
            chosen: extras,
            onTap: (x) => here.write('farm.save', {
              'settings': {'extras': (extras.contains(x) ? (extras..remove(x)) : (extras..add(x))).toList()},
            }),
          ),
        if (!here.desk) ...[
          PickRow<bool>(
            title: tr('নিজের তথ্যকে প্রশ্ন করার পাতা', 'A page to ask your own numbers'),
            choices: [
              (value: true, words: tr('চালু', 'On'), icon: null),
              (value: false, words: tr('বন্ধ', 'Off'), icon: null),
            ],
            chosen: {here.setting('ask_own') == true},
            onTap: (v) => here.write('farm.save', {
              'settings': {'ask_own': v},
            }),
          ),
          Small(
            tr(
              'উত্তর এই ফোনেই তৈরি হয়, কোনো তথ্য বাইরে যায় না।',
              'The answer is made on this phone, and nothing leaves it.',
            ),
          ),
        ],
        const SizedBox(height: 16),
      ],
    );
  }
}
