import 'package:farm_core/farm_core.dart';
import 'package:material_ui/material_ui.dart';

import 'form.dart';
import 'here.dart';
import 'look.dart';
import 'papers.dart';
import 'parts.dart';

/// The reports of a span of days as PDF or Excel (F130). The papers for an office are taken on the web.
class TakeReport extends StatefulWidget {
  const TakeReport({super.key, this.from, this.to});

  final String? from, to;

  static List<String> kinds(Json farm) => [
    for (final k in Reports.list(farm))
      if (k != 'official') k,
  ];

  @override
  State<TakeReport> createState() => _TakeReportState();
}

class _TakeReportState extends State<TakeReport> {
  late final _spans = Reports.spans(Here.read(context).today);
  late String _from = widget.from ?? _spans.first.from, _to = widget.to ?? _spans.first.to;
  String _as = 'pdf';

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), look = Look.of(context), fine = _from.compareTo(_to) <= 0;
    final now = here.setting('report'), every = now is Map ? now['every'] as String : '';
    void keep(String e, int day) => here.write('farm.save', {
      'settings': {
        'report': e == '' ? null : {'every': e, 'day': day},
      },
    });
    return Sheet(
      title: tr('রিপোর্ট', 'Reports'),
      under: '${Say.date(_from)} – ${Say.date(_to)}',
      icon: 'ui/file-pdf',
      dairy: here.cattle && !here.birds,
      children: [
        PickRow<String>(
          title: tr('কোন দিনগুলোর?', 'For which days?'),
          choices: [for (final s in _spans) (value: s.words, words: s.words, icon: null)],
          chosen: {
            for (final s in _spans)
              if (s.from == _from && s.to == _to) s.words,
          },
          onTap: (w) => setState(() {
            final s = _spans.firstWhere((s) => s.words == w);
            _from = s.from;
            _to = s.to;
          }),
        ),
        DayRow(title: tr('শুরু', 'From'), day: _from, today: here.today, onChanged: (d) => setState(() => _from = d)),
        DayRow(title: tr('শেষ', 'To'), day: _to, today: here.today, onChanged: (d) => setState(() => _to = d)),
        PickRow<String>(
          title: tr('কোন ধরনের ফাইল?', 'Which kind of file?'),
          choices: const [(value: 'pdf', words: 'PDF', icon: null), (value: 'xlsx', words: 'Excel', icon: null)],
          chosen: {_as},
          onTap: (a) => setState(() => _as = a),
        ),
        Over(tr('রিপোর্ট নিন ও পাঠান', 'Take one and send it')),
        if (!fine)
          Padding(
            padding: const EdgeInsets.fromLTRB(20, 0, 20, 8),
            child: Text(
              tr('শেষের দিনটি শুরুর আগে পড়েছে। দিন ঠিক করুন।', 'The last day lies before the first. Change the days.'),
              style: Words.small.copyWith(color: look.soft),
            ),
          )
        else
          for (final k in TakeReport.kinds(here.farm))
            Line(
              icon: Reports.words(k).icon,
              title: Reports.words(k).title,
              under: Reports.words(k).about,
              onTap: () => sharePaper(
                context,
                'report?what=$k&from=$_from&to=$_to&as=$_as',
                '$k-$_from-$_to.$_as',
                mime: _as == 'pdf'
                    ? 'application/pdf'
                    : 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
              ),
            ),
        if (here.can('farm.manage')) ...[
          Over(tr('খামারের সব তথ্য', 'Everything of the farm')),
          Line(
            icon: 'ui/download-simple',
            title: tr('সব তথ্য এক Excel ফাইলে', 'Everything in one Excel file'),
            under: tr(
              'যা যা লেখা হয়েছে সব, মেয়াদ শেষ হলেও। নাম ও ফোন থাকে, নিজের কাছে রাখুন।',
              'All that was written, also after the package ended. It holds names and phones, keep it to yourself.',
            ),
            onTap: () => sharePaper(
              context,
              'all',
              'farm-${here.today}.xlsx',
              mime: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            ),
          ),
          PickRow<String>(
            title: tr('নির্দিষ্ট দিনে মনে করাবে?', 'Remind on a fixed day?'),
            choices: [
              (value: '', words: tr('লাগবে না', 'No'), icon: null),
              (value: 'week', words: tr('প্রতি সপ্তাহে', 'Every week'), icon: null),
              (value: 'month', words: tr('প্রতি মাসে', 'Every month'), icon: null),
            ],
            chosen: {every},
            onTap: (e) => keep(e, 1),
          ),
          if (now is Map)
            PickRow<int>(
              title: Reports.when(now),
              choices: [
                if (every == 'week')
                  for (final (i, d) in Reports.weekdays.indexed) (value: i + 1, words: d, icon: null)
                else
                  for (final d in ({1, 5, 10, 15, 25, now['day'] as int}.toList()..sort()))
                    (value: d, words: Say.digits('$d'), icon: null),
              ],
              chosen: {now['day'] as int},
              onTap: (d) => keep(every, d),
            ),
        ],
        const SizedBox(height: 16),
      ],
    );
  }
}
