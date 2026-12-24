import 'package:farm_core/farm_core.dart';
import 'package:material_ui/material_ui.dart';

import 'form.dart';
import 'here.dart';
import 'look.dart';
import 'papers.dart';
import 'parts.dart';
import 'sign_in.dart';

/// Something that only the server knows: waiting, wrong with a way to try again, or there.
/// An answer of the server that is drawn as it comes, and asked for again when the path changes.
FromServer<Json> fetched(String path, Widget Function(BuildContext context, Json got) build) => FromServer<Json>(
  key: ValueKey(path),
  load: (api) => api.get(path),
  build: (context, got, _) => build(context, got),
);

class FromServer<T> extends StatefulWidget {
  const FromServer({super.key, required this.load, required this.build});

  final Future<T> Function(Api api) load;
  final Widget Function(BuildContext context, T got, Future<void> Function() again) build;

  @override
  State<FromServer<T>> createState() => _FromServerState<T>();
}

class _FromServerState<T> extends State<FromServer<T>> {
  T? _got;
  Object? _wrong;

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    try {
      final got = await widget.load(Here.read(context).api);
      if (mounted) {
        setState(() {
          _got = got;
          _wrong = null;
        });
      }
    } on Object catch (e) {
      if (mounted) setState(() => _wrong = e);
    }
  }

  @override
  Widget build(BuildContext context) {
    final look = Look.of(context), got = _got;
    if (_wrong != null) {
      return Empty(
        icon: 'ui/cloud-slash',
        title: tr('এখন দেখা যাচ্ছে না', 'Not to be seen now'),
        words: wrong(_wrong!),
        go: tr('আবার চেষ্টা করুন', 'Try again'),
        onGo: () {
          setState(() => _wrong = null);
          _load();
        },
      );
    }
    if (got != null) return widget.build(context, got, _load);
    // The shape of a list, so that nothing jumps when it comes.
    return Semantics(
      label: tr('আনা হচ্ছে', 'Loading'),
      child: Column(
        children: [
          for (var i = 0; i < 5; i++)
            Padding(
              padding: const EdgeInsets.fromLTRB(20, 14, 20, 14),
              child: Row(
                children: [
                  Container(
                    width: 32,
                    height: 32,
                    decoration: BoxDecoration(color: look.line, borderRadius: BorderRadius.circular(8)),
                  ),
                  const SizedBox(width: 14),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Container(width: 150, height: 14, color: look.line),
                        const SizedBox(height: 8),
                        Container(width: 220, height: 11, color: look.line.withValues(alpha: .6)),
                      ],
                    ),
                  ),
                ],
              ),
            ),
        ],
      ),
    );
  }
}

/// Who wrote or changed what, and when (F137). Nothing here can be deleted; a mistake is corrected by a new line.
class HistoryPage extends StatefulWidget {
  const HistoryPage({super.key, this.type, this.about});

  /// Only one type of entry, or only what names this animal.
  final String? type, about;

  @override
  State<HistoryPage> createState() => _HistoryPageState();
}

class _HistoryPageState extends State<HistoryPage> {
  final _rows = <Json>[];
  bool _more = false, _busy = false;

  Future<bool> _load(Api api) async {
    _rows.clear();
    await _next(api);
    return true;
  }

  Future<void> _next(Api api) async {
    final query = [
      if (widget.type != null) 'type=${widget.type}',
      if (widget.about != null) 'about=${widget.about}',
      if (_rows.isNotEmpty) 'before=${_rows.last['id']}',
    ].join('&');
    final got = await api.get('history?$query');
    _rows.addAll((got['rows'] as List).cast<Json>());
    _more = got['more'] as bool;
  }

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context),
        waiting = here.store
            .entries(EntryStatus.waiting)
            .where(
              (e) =>
                  (widget.type == null || e.type == widget.type) &&
                  (widget.about == null || '${e.data}'.contains(widget.about!)),
            )
            .toList();
    return Sheet(
      title: widget.type == null ? tr('কাজের ইতিহাস', 'History') : tr('খরচের খাতা', 'Book of expenses'),
      under: tr('কিছুই মোছা যায় না, ভুল হলে ঠিক করা যায়', 'Nothing is deleted, a mistake can be put right'),
      icon: widget.type == null ? 'ui/clock-counter-clockwise' : 'ui/receipt',
      children: [
        for (final e in waiting.reversed)
          () {
            final said = EntryWords.of(here.farm, e.type, e.data);
            return Line(
              icon: said.icon,
              title: said.title,
              under: [?said.under, tr('পাঠানোর অপেক্ষায়', 'waiting to be sent')].join('\n'),
            );
          }(),
        FromServer<bool>(
          load: _load,
          build: (context, _, again) => _rows.isEmpty && waiting.isEmpty
              ? Empty(
                  icon: 'ui/note-pencil',
                  title: tr('এখনও কিছু লেখা হয়নি', 'Nothing written yet'),
                  words: tr(
                    'যা লেখা হবে, কে কখন লিখলেন সহ এখানে থাকবে।',
                    'Everything that is written stands here, with who and when.',
                  ),
                )
              : Column(
                  crossAxisAlignment: CrossAxisAlignment.stretch,
                  children: [
                    for (final (i, r) in _rows.indexed) ...[
                      if (i == 0 || r['work_date'] != _rows[i - 1]['work_date'])
                        Over(Say.when(r['work_date'] as String, here.today)),
                      _Row(r, () => open(context, _OnePage(r, again))),
                    ],
                    if (_more)
                      Padding(
                        padding: const EdgeInsets.all(16),
                        child: Quiet(
                          _busy ? tr('আনা হচ্ছে', 'Loading') : tr('আরও আগের', 'Older'),
                          _busy
                              ? null
                              : () async {
                                  setState(() => _busy = true);
                                  try {
                                    await _next(here.api);
                                  } on ApiError catch (e) {
                                    if (context.mounted) tell(context, wrong(e));
                                  }
                                  if (mounted) setState(() => _busy = false);
                                },
                        ),
                      ),
                  ],
                ),
        ),
        const SizedBox(height: 16),
      ],
    );
  }
}

String _clock(int seconds) {
  // Dhaka, whatever the phone is set to.
  final t = DateTime.fromMillisecondsSinceEpoch((seconds + 6 * 3600) * 1000, isUtc: true).toIso8601String();
  return Say.clock(t.substring(11, 16));
}

String? _stateWords(String status) => switch (status) {
  'reversed' => tr('বাতিল করা হয়েছে', 'taken back'),
  'review' => tr('সিদ্ধান্তের অপেক্ষায়', 'waiting for a decision'),
  'refused' => tr('নেওয়া হয়নি', 'not taken'),
  _ => null,
};

class _Row extends StatelessWidget {
  const _Row(this.row, this.onTap);

  final Json row;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), data = row['data'];
    final said = EntryWords.of(here.farm, row['type'] as String, data is Map ? data.cast<String, dynamic>() : const {});
    return Line(
      icon: said.icon,
      title: said.title,
      under: [
        ?said.under,
        [?row['who'] as String?, _clock(row['at'] as int), ?_stateWords(row['status'] as String)].join(', '),
      ].join('\n'),
      onTap: onTap,
    );
  }
}

class _OnePage extends StatelessWidget {
  const _OnePage(this.row, this.changed);

  final Json row;
  final Future<void> Function() changed;

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), data = row['data'];
    final said = EntryWords.of(here.farm, row['type'] as String, data is Map ? data.cast<String, dynamic>() : const {});
    final day = row['work_date'] as String;
    return Sheet(
      title: said.title,
      under: Say.when(day, here.today),
      icon: said.icon,
      foot: row['may_undo'] == true
          ? Quiet(
              tr('এটি ভুল, বাতিল করুন', 'This is wrong, take it back'),
              () => _takeBack(context),
              icon: 'ui/pencil-simple-line',
              color: Look.of(context).alarm,
            )
          : null,
      children: [
        if (said.under != null) Line(icon: 'ui/info', title: said.under!),
        Line(icon: 'ui/user-circle', title: tr('লিখেছেন', 'Written by'), value: row['who'] as String? ?? '–'),
        Line(icon: 'ui/cloud-check', title: tr('পৌঁছেছে', 'Arrived'), value: _clock(row['at'] as int)),
        if (row['written_at'] != null && (row['at'] as int) - (row['written_at'] as int) > 600)
          Line(
            icon: 'ui/device-mobile',
            title: tr('ফোনে লেখা হয়েছিল', 'Written on the phone'),
            value: _clock(row['written_at'] as int),
          ),
        if (const {'batch.sell', 'eggs.out', 'milk.sell', 'other.sell', 'animal.sell'}.contains(row['type']) &&
            row['status'] == 'done' &&
            here.can('sell'))
          Line(
            icon: 'ui/file-pdf',
            title: tr('রসিদ পাঠান (PDF)', 'Send the receipt (PDF)'),
            onTap: () => sharePaper(context, 'sale/${row['id']}', 'receipt.pdf'),
          ),
        if (_stateWords(row['status'] as String) case final String words)
          Line(icon: 'ui/warning-diamond', title: words, last: true),
      ],
    );
  }

  Future<void> _takeBack(BuildContext context) async {
    final here = Here.read(context), why = TextEditingController();
    final yes = await showModalBottomSheet<bool>(
      context: context,
      isScrollControlled: true,
      constraints: roomAbove(context),
      backgroundColor: Look.of(context).sheet,
      builder: (sheet) => StatefulBuilder(
        builder: (_, change) => SafeArea(
          child: SingleChildScrollView(
            padding: EdgeInsets.only(bottom: MediaQuery.viewInsetsOf(sheet).bottom + 12),
            child: Column(
              mainAxisSize: MainAxisSize.min,
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                Over(tr('কেন বাতিল করছেন?', 'Why do you take it back?')),
                Padding(
                  padding: const EdgeInsets.symmetric(horizontal: 20),
                  child: Text(
                    tr(
                      'হিসাব থেকে বাদ যাবে, তবে ইতিহাসে থাকবে। পরে ঠিকটা নতুন করে লিখুন।',
                      'It leaves the figures but stays in the history. Write the right one after that.',
                    ),
                    style: Words.body.copyWith(color: Look.of(sheet).soft),
                  ),
                ),
                TextRow(
                  title: tr('কারণ', 'Reason'),
                  hint: tr('যেমন: ভুল শেড', 'Such as: wrong shed'),
                  text: why,
                  onChanged: (_) => change(() {}),
                ),
                Padding(
                  padding: const EdgeInsets.all(16),
                  child: Go(
                    tr('বাতিল করুন', 'Take it back'),
                    why.text.trim().length < 3 ? null : () => Navigator.pop(sheet, true),
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
    if (yes != true || !context.mounted) return;
    here.write('entry.correct', {'operation_id': row['id'], 'reason': why.text.trim()});
    tell(context, tr('বাতিল করা হচ্ছে', 'It is taken back'));
    Navigator.pop(context);
    await here.sync();
    await changed();
  }
}
