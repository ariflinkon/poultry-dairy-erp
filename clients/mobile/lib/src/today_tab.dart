import 'dart:async';

import 'package:farm_core/farm_core.dart';
import 'package:flutter/services.dart';
import 'package:material_ui/material_ui.dart';

import 'around.dart';
import 'books.dart';
import 'dealers.dart';
import 'entry_page.dart';
import 'chicks.dart';
import 'cattle.dart';
import 'cattle_forms.dart';
import 'farm_tab.dart';
import 'here.dart';
import 'laying.dart';
import 'look.dart';
import 'more_tab.dart';
import 'owner.dart';
import 'parts.dart';
import 'stock.dart';
import 'take.dart';
import 'plans.dart';
import 'waiting.dart';
import 'work.dart';

/// One list: what there is to do now, the oldest first. Right is done, left is later, and a tap does the same.
class TodayTab extends StatelessWidget {
  const TodayTab({super.key});

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), look = Look.of(context), on = look.onField;
    final tasks = Today.tasks(here.farm), day = here.farm['day'] as Map? ?? const {};
    final dairy = here.cattle && !here.birds,
        waiting = here.list('waiting').where((w) => w['status'] == 'review').length;
    final mine = here.store.entries(EntryStatus.refused).length;
    int n(String k) => day[k] as int? ?? 0;
    final done = [
      if (here.birds) (words: tr('মৃত্যু', 'Died'), value: Say.number(n('dead')), ok: n('dead') > 0),
      if (here.birds) (words: tr('খাদ্য', 'Feed'), value: here.units.feed(n('feed_g')), ok: n('feed_g') > 0),
      if (here.cattle) (words: tr('দুধ', 'Milk'), value: Units.litre(n('milk_ml')), ok: n('milk_ml') > 0),
      if (here.can('see.money'))
        (words: tr('খরচ', 'Costs'), value: Say.taka(n('cost_p'), short: true), ok: n('cost_p') > 0),
    ];
    return RefreshIndicator(
      onRefresh: here.sync,
      color: Look.onYolk,
      backgroundColor: Look.yolk,
      child: ListView(
        padding: EdgeInsets.zero,
        children: [
          Field(
            dairy: dairy,
            child: Padding(
              padding: const EdgeInsets.fromLTRB(20, 12, 12, 18),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(
                              '${Say.weekday(here.today)}, ${Say.date(here.today)}',
                              style: Words.small.copyWith(color: on),
                            ),
                            Text((here.farm['farm'] as Json)['name'] as String, style: Words.title.copyWith(color: on)),
                          ],
                        ),
                      ),
                      if (here.can('see.money') && here.can('see.production') && !here.desk)
                        IconButton(
                          constraints: const BoxConstraints(minWidth: 48, minHeight: 48),
                          onPressed: () => open(context, const OwnerPage()),
                          icon: Pic('ui/eye', size: 26, color: on, label: tr('এক নজরে', 'At a glance')),
                        ),
                      if (here.can('see.production'))
                        IconButton(
                          constraints: const BoxConstraints(minWidth: 48, minHeight: 48),
                          onPressed: () => here.phone.shareText(eveningWords(here.farm)),
                          icon: Pic(
                            'ui/share-network',
                            size: 26,
                            color: on,
                            label: tr('আজকের সারাংশ পাঠান', 'Share the day'),
                          ),
                        ),
                    ],
                  ),
                  const SizedBox(height: 14),
                  Text(
                    tasks.isEmpty
                        ? tr('আজকের সব কাজ শেষ', 'All done for today')
                        : tr(
                            '${Say.number(tasks.length)}টি কাজ বাকি',
                            '${tasks.length} ${tasks.length == 1 ? 'task' : 'tasks'} open',
                          ),
                    style: Words.big.copyWith(color: on),
                  ),
                  if (here.farm['day'] != null && done.any((d) => d.ok)) ...[
                    const SizedBox(height: 14),
                    Wrap(
                      spacing: 26,
                      runSpacing: 8,
                      children: [
                        for (final d in done.where((d) => d.ok))
                          MergeSemantics(
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Text(d.value, style: Words.title.copyWith(color: on)),
                                Text(d.words, style: Words.small.copyWith(color: on)),
                              ],
                            ),
                          ),
                      ],
                    ),
                  ],
                ],
              ),
            ),
          ),
          Material(
            color: look.sheet,
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                const SyncLine(),
                if (here.erasedAt != null) const GoesLine(),
                const _BarnOffer(),
                if (mine > 0)
                  Line(
                    icon: 'ui/warning-diamond',
                    title: tr(
                      '${Say.number(mine)}টি লেখা নেওয়া হয়নি',
                      '$mine ${mine == 1 ? 'entry was' : 'entries were'} not taken',
                    ),
                    under: tr('কেন, আর কী করতে হবে দেখুন', 'See why, and what to do'),
                    onTap: () => open(context, const RefusedPage()),
                  ),
                if (waiting > 0)
                  Line(
                    icon: 'ui/question',
                    title: tr(
                      '${Say.number(waiting)}টি লেখা আপনার সিদ্ধান্তের অপেক্ষায়',
                      '$waiting waiting for your decision',
                    ),
                    onTap: () => open(context, const WaitingPage()),
                  ),
                if (tasks.isEmpty && (here.list('batches').isNotEmpty || here.list('animals').isNotEmpty))
                  Empty(
                    icon: 'ui/check-circle',
                    title: tr('এখন আর কিছু বাকি নেই', 'Nothing left for now'),
                    words: tr(
                      'নতুন কাজের সময় হলে এখানে আসবে, আর ফোন মনে করিয়ে দেবে।',
                      'The next task comes here at its time, and the phone reminds you.',
                    ),
                  ),
                if (here.desk)
                  ...deskToday(context)
                else if (here.list('batches').isEmpty && here.list('animals').isEmpty)
                  FirstSteps(here),
                for (final (i, t) in tasks.indexed) _TaskLine(t, last: i == tasks.length - 1),
                const SizedBox(height: 12),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

/// Offers the dark, large screen when it is dark outside, and the normal one again by day. "No" is asked once a day.
class _BarnOffer extends StatelessWidget {
  const _BarnOffer();

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), look = Look.of(context), dark = here.darkHour;
    if (dark == here.barnMode || here.choice('barn_not') == here.today) return const SizedBox();
    return Row(
      children: [
        Expanded(
          child: Line(
            icon: dark ? 'ui/moon-stars' : 'ui/sun',
            title: dark
                ? tr('${here.barnName} চালু করুন', 'Turn on ${here.barnName.toLowerCase()}')
                : tr('${here.barnName} বন্ধ করুন', 'Turn off ${here.barnName.toLowerCase()}'),
            under: dark
                ? tr('গাঢ়, বড় অক্ষর, স্ক্রিন জেগে থাকে', 'Dark, large, and the screen stays awake')
                : tr('দিন হয়েছে', 'It is day'),
            onTap: () => here.setBarnMode(dark),
            last: true,
          ),
        ),
        IconButton(
          constraints: const BoxConstraints(minWidth: 48, minHeight: 64),
          onPressed: () => here.choose('barn_not', here.today),
          icon: Pic('ui/x', size: 22, color: look.soft, label: tr('আজ আর না', 'Not today')),
        ),
        const SizedBox(width: 8),
      ],
    );
  }
}

class _TaskLine extends StatelessWidget {
  const _TaskLine(this.task, {required this.last});

  final Json task;
  final bool last;

  /// These are done by writing, so that nobody can say "done" for a number that nobody wrote.
  bool get _written => const {
    'daily',
    'missing',
    'weigh',
    'milk',
    'place',
    'candle',
    'hatch',
    'pregnancy',
    'dry',
    'placenta',
    'calf',
    'wean',
    'vaccine',
    'loan',
    'safety', //
  }.contains(task['kind']);

  String get _id => (task['task'] as String).split(':').last;

  void _go(BuildContext context) {
    final here = Here.read(context), batch = here.find('batches', task['about']);
    switch (task['kind']) {
      case 'daily' when batch != null:
        writeDay(context, batch);
      case 'missing' when batch != null:
        writeDay(context, batch, day: task['due_on'] as String);
      case 'weigh' when batch != null:
        open(context, WeighPage(batch));
      case 'milk':
        writeMilk(context, session: (task['task'] as String).split(':').last);
      case 'feed_low' when here.can('buy'):
        open(context, BuyFeedPage(item: task['about'] as String?));
      case 'place' when here.can('batch.open'):
        final plan = here.find('plans', _id);
        open(context, PlacePage(unit: plan?['unit_id'] as String?, plan: plan));
      case 'candle' || 'hatch' when here.can('daily'):
        open(context, HatchCount(_id, out: task['kind'] == 'hatch'));
      case 'pregnancy':
        open(context, here.can('look') ? CheckPage(_animal) : AnimalView(_animal));
      case 'dry':
        open(context, DryPage(_animal));
      case 'placenta':
        placentaOut(context, _id);
      case 'calf' || 'wean':
        open(context, CalfPage(_animal));
      case 'signal':
        open(context, SignalPage(task));
      case 'vaccine':
        open(context, VaccinePage(_id));
      case 'loan':
        open(context, RecordPage('loan', _id));
      case 'safety':
        open(context, const EntryPage('safety.save'));
      case 'stock_low' when here.can('buy'):
        open(context, ThingPage(task['about'] as String));
      default:
        _ask(context);
    }
  }

  String get _animal => task['about'] as String;

  /// Where more about it stands.
  Widget? _page(Here here) => switch (task['kind']) {
    'widen' => BroodPage(task['about'] as String),
    'light' => LayingPage(task['about'] as String),
    'rest' => UnitView(task['about'] as String),
    'book' || 'place' => const PlansPage(),
    'candle' || 'hatch' => HatchView(_id),
    'heat' || 'return' => HeatPage(_animal),
    'calve' => CalvePage(_animal),
    'milk_drop' => AnimalView(_animal),
    'feed_low' || 'stock_low' || 'expires' => ThingPage(task['about'] as String),
    'isolated' => RecordPage('isolate', _id),
    'arrives' => RecordPage('order', _id),
    'silage' => RecordPage('silage', _id),
    'cut' => RecordPage('plot', _id),
    'visit' || 'lift' || 'paper' || 'ill' => RecordPage('${task['kind']}', _id),
    'hold_ends' => MedicinePage(_id),
    'report' => TakeReport(from: task['from'] as String, to: task['to'] as String),
    'feed_step' => BatchScreen(task['about'] as String),
    'hot' || 'cold' => const AroundPage(),
    'sensor' => const BookPage('air'),
    'own' when task['group'] is String => GroupPage(task['group'] as String),
    _ => null,
  };

  void _mark(BuildContext context, {required bool done}) {
    final here = Here.read(context), next = Calc.addDays(here.today, 1);
    here.write('task.mark', {
      'task': task['task'],
      'due_on': task['due_on'],
      'state': done ? 'done' : 'later',
      if (!done) 'until': next,
    });
    HapticFeedback.mediumImpact();
    tell(context, done ? tr('হয়েছে', 'Done') : tr('কাল আবার মনে করানো হবে', 'It comes back tomorrow'));
  }

  void _ask(BuildContext context) {
    final here = Here.read(context), words = TaskWords.of(here.farm, task), page = _page(here);
    showModalBottomSheet<void>(
      context: context,
      isScrollControlled: true,
      constraints: roomAbove(context),
      backgroundColor: Look.of(context).sheet,
      builder: (sheet) => SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.fromLTRB(16, 20, 16, 12),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Text(words.title, style: Words.title.copyWith(color: Look.of(sheet).ink)),
              const SizedBox(height: 16),
              if (!_written) ...[
                Go(tr('হয়েছে', 'Done'), () {
                  Navigator.pop(sheet);
                  _mark(context, done: true);
                }, icon: 'ui/check'),
                const SizedBox(height: 8),
              ],
              if (page != null) ...[
                Quiet(
                  switch (task['kind']) {
                    'heat' || 'return' => tr('গরম হয়েছে, লিখুন', 'She is in heat, write it'),
                    _ => tr('খুলে দেখুন', 'Open it'),
                  },
                  () {
                    Navigator.pop(sheet);
                    open(context, page);
                  },
                  icon: words.icon,
                ),
                const SizedBox(height: 8),
              ],
              Quiet(tr('কাল মনে করাও', 'Remind me tomorrow'), () {
                Navigator.pop(sheet);
                _mark(context, done: false);
              }, icon: 'ui/clock-counter-clockwise'),
              if (task['kind'] == 'own') ...[
                const SizedBox(height: 8),
                Quiet(tr('এই কাজ আর লাগবে না', 'This task is not needed any more'), () {
                  Navigator.pop(sheet);
                  Here.read(context).write('task.end', {'id': (task['task'] as String).split(':').last});
                }, icon: 'ui/x'),
              ],
            ],
          ),
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), look = Look.of(context), words = TaskWords.of(here.farm, task);
    final due = task['due_on'] as String, time = task['time'] as String?, late = due.compareTo(here.today) < 0;
    final line = Line(
      icon: words.icon,
      title: words.title,
      under: words.under,
      value: task['kind'] == 'missing'
          ? null
          : late
          ? Say.when(due, here.today)
          : (time == null ? null : Say.clock(time)),
      valueColor: late ? look.watch : look.soft,
      last: last,
      onTap: () => _go(context),
    );
    Widget behind(Alignment side, String icon, String text, Color color, Color words) => Container(
      color: color,
      alignment: side,
      padding: const EdgeInsets.symmetric(horizontal: 24),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Pic(icon, color: words),
          const SizedBox(width: 8),
          Text(text, style: Words.strong.copyWith(color: words)),
        ],
      ),
    );
    return Dismissible(
      key: ValueKey('${task['task']}$due'),
      direction: _written ? DismissDirection.startToEnd : DismissDirection.horizontal,
      background: behind(
        Alignment.centerLeft,
        _written ? 'ui/note-pencil' : 'ui/check',
        _written ? tr('লিখুন', 'Write') : tr('হয়েছে', 'Done'),
        Look.yolk,
        Look.onYolk,
      ),
      secondaryBackground: behind(
        Alignment.centerRight,
        'ui/clock-counter-clockwise',
        tr('পরে', 'Later'),
        look.line,
        look.ink,
      ),
      confirmDismiss: (way) async {
        if (_written) {
          _go(context);
          return false;
        }
        return true;
      },
      onDismissed: (way) => _mark(context, done: way == DismissDirection.startToEnd),
      child: line,
    );
  }
}

/// Always there: is everything sent, and if not, what stands in the way.
class SyncLine extends StatelessWidget {
  const SyncLine({super.key});

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), look = Look.of(context), unsent = here.store.unsent, files = here.store.unsentFiles;
    final (icon, words, color) = switch (here.last) {
      _ when here.sending && unsent > 0 => (
        'ui/cloud-arrow-up',
        tr('${Say.number(unsent)}টি লেখা পাঠানো হচ্ছে', 'Sending $unsent'),
        look.soft,
      ),
      SyncResult.signedOut => (
        'ui/lock-key',
        tr(
          'আবার প্রবেশ করুন। ${Say.number(unsent)}টি লেখা ফোনে নিরাপদ আছে।',
          'Sign in again. $unsent entries are safe on the phone.',
        ),
        look.alarm,
      ),
      SyncResult.blocked => (
        'ui/lock-key',
        [
          here.why ??
              tr(
                'নতুন লেখা নেওয়া বন্ধ। মালিককে প্যাকেজ দেখতে বলুন।',
                'New entries are not taken. Ask the owner to look at the package.',
              ),
          tr('ফোনের লেখা নিরাপদ আছে।', 'What is on the phone is safe.'),
        ].join(' '),
        look.alarm,
      ),
      SyncResult.later || null when unsent > 0 => (
        'ui/cloud-slash',
        tr(
          '${Say.number(unsent)}টি লেখা এই ফোনে, নেট এলে নিজে যাবে',
          '$unsent on this phone, sent when there is a network',
        ),
        look.watch,
      ),
      SyncResult.later => (
        'ui/cloud-slash',
        tr('নেট নেই। লেখা চলবে, ফোনে জমা থাকবে।', 'No network. Go on writing, the phone keeps it.'),
        look.soft,
      ),
      _ when files > 0 => (
        'ui/cloud-arrow-up',
        tr('${Say.number(files)}টি ছবি বা কথা পাঠানো বাকি', '$files photos or notes still to be sent'),
        look.soft,
      ),
      _ when here.last == null => ('ui/arrows-clockwise', tr('নতুন তথ্য আনা হচ্ছে', 'Getting the newest'), look.soft),
      _ => ('ui/cloud-check', tr('সব লেখা পাঠানো হয়েছে', 'Everything is sent'), look.soft),
    };
    return Semantics(
      liveRegion: true,
      child: InkWell(
        onTap: switch (here.last) {
          // Yesterday's sample farm is gone; there is nothing to sign in to again.
          SyncResult.signedOut when here.sample == 'shown' => () => unawaited(here.leave()),
          SyncResult.signedOut => here.signInAgain,
          _ => () => unawaited(here.sync()),
        },
        child: Container(
          constraints: const BoxConstraints(minHeight: 48),
          padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 8),
          color: look.ground.withValues(alpha: .6),
          child: Row(
            children: [
              Pic(icon, size: 22, color: color),
              const SizedBox(width: 12),
              Expanded(
                child: Text(words, style: Words.small.copyWith(color: color)),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

/// A farm without animals: one step after the other, each a real page (F002).
class FirstSteps extends StatelessWidget {
  const FirstSteps(this.here, {super.key});

  final Here here;

  @override
  Widget build(BuildContext context) {
    if (!here.can('batch.open')) {
      return Empty(
        icon: here.birds ? 'farm/chick' : 'farm/cow',
        title: tr('খামারে এখনও কিছু তোলা হয়নি', 'The farm is still empty'),
        words: tr(
          'মালিক শেড ও পাখি বা গরু যোগ করলে আপনার কাজ এখানে আসবে।',
          'When the owner adds a shed and animals, your work comes here.',
        ),
      );
    }
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Over(tr('চলুন শুরু করি', 'Let us begin')),
        Padding(
          padding: const EdgeInsets.fromLTRB(20, 0, 20, 8),
          child: Text(
            tr(
              'একটি শেড বা একটি গরু দিয়ে শুরু করুন। মাঝপথের ব্যাচও তোলা যায়, আগের হিসাব একবারে লিখে।',
              'Begin with one shed or one cow. A batch that is already running works too, with its totals written once.',
            ),
            style: Words.body.copyWith(color: Look.of(context).soft),
          ),
        ),
        if (here.can('farm.manage'))
          Line(
            icon: 'ui/squares-four',
            title: tr('কী কী পালন করেন', 'What you keep'),
            under: here.kinds.map(Kinds.name).join(', '),
            onTap: () => open(context, const KindsPage()),
          ),
        if (here.birds)
          Line(
            icon: 'farm/chick',
            title: tr('শেডে বাচ্চা তুলুন', 'Put chicks into a shed'),
            onTap: () => open(context, const PlacePage()),
          ),
        if (here.cattle)
          Line(
            icon: 'farm/cow',
            title: tr('প্রথম গরু যোগ করুন', 'Add the first animal'),
            onTap: () => open(context, const AnimalPage()),
            last: true,
          ),
      ],
    );
  }
}
