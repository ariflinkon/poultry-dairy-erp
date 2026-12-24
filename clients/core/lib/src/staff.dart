import 'calc.dart';
import 'plan.dart';
import 'text.dart';
import 'today.dart';

/// Attendance and wages (F136): what somebody earned in a month, what they had of it, and what is still to be paid.
abstract final class Staff {
  static List<Json> _list(Object? v) => (v as List? ?? const []).cast<Json>();
  static List<Json> _book(Json view, String kind) => _list(view['books'] is Map ? (view['books'] as Map)[kind] : null);

  /// Those who work here now, who came first standing first.
  static List<Json> hands(Json view) => [
    for (final h in _book(view, 'hand'))
      if (h['open'] == true) h,
  ]..sort((a, b) => '${a['from']} ${a['name']}'.compareTo('${b['from']} ${b['name']}'));

  static Json? hand(Json view, Object? id) => _book(view, 'hand').where((h) => h['id'] == id).firstOrNull;

  /// What was marked on a day: 2 a whole day, 1 half of it, 0 away.
  static Map<String, int> marks(Json view, String on) =>
      ((_book(view, 'attend').where((r) => r['on'] == on).firstOrNull?['marks'] as Map?) ?? const {})
          .cast<String, int>();

  /// This month and the two before it, the newest first.
  static List<String> months(Json view) {
    final out = [(view['today'] as String).substring(0, 7)];
    while (out.length < 3) {
      out.add(Calc.addDays('${out.last}-01', -1).substring(0, 7));
    }
    return out;
  }

  /// One month of one worker. [earnedP] is null for those who may not see what somebody is paid.
  static ({int presentX2, int absentX2, int? earnedP, int paidP, int leftP}) of(Json view, Json hand, String m) {
    final first = '$m-01',
        next = Calc.addDays(first, 32),
        end = Calc.addDays('${next.substring(0, 7)}-01', -1),
        monthDays = Calc.ageDays(placedOn: first, on: end) + 1;
    String later(String a, String b) => a.compareTo(b) > 0 ? a : b;
    String sooner(String a, String b) => a.compareTo(b) < 0 ? a : b;
    final from = later(first, hand['from'] as String),
        to = sooner(sooner(end, view['today'] as String), hand['ended_on'] as String? ?? end);
    var present = 0, absent = 0;
    for (final r in _book(view, 'attend')) {
      final on = r['on'] as String, mark = (r['marks'] as Map)[hand['id']] as int?;
      if (mark == null || on.compareTo(from) < 0 || on.compareTo(to) > 0) continue;
      present += mark;
      absent += 2 - mark;
    }
    final rate = hand['rate_p'] as int?;
    final earned = rate == null
        ? null
        : Calc.wage(
            pay: hand['pay'] as String,
            rateP: rate,
            monthDays: monthDays,
            countedDays: from.compareTo(to) > 0 ? 0 : Calc.ageDays(placedOn: from, on: to) + 1,
            absentX2: absent,
            presentX2: present,
          );
    final paid = [
      for (final p in _list(hand['paid']))
        if (p['what'] == 'wage' && p['month'] == m) p['amount_p'] as int,
    ].fold(0, (a, b) => a + b);
    return (
      presentX2: present,
      absentX2: absent,
      earnedP: earned,
      paidP: paid,
      leftP: earned != null && earned > paid ? earned - paid : 0,
    );
  }

  /// Half days are why days are counted twice.
  static String days(int x2) => x2.isEven
      ? Say.days(x2 ~/ 2)
      : tr('${x2 == 1 ? '' : '${Say.number(x2 ~/ 2)} দিন ও '}আধা দিন', '${x2 == 1 ? '' : '${x2 ~/ 2} and '}a half day');

  /// The months since this worker stands in the book. What was paid before that, nobody wrote.
  static Iterable<String> _written(Json view, Json hand) =>
      months(view).where((m) => m.compareTo((hand['on'] as String).substring(0, 7)) >= 0);

  /// Pays for the oldest month that still has something open; otherwise for this one.
  static Json wage(Json view, Json hand) {
    final m = _written(view, hand).lastWhere((m) => of(view, hand, m).leftP > 0, orElse: () => months(view).first);
    return {'id': hand['id'], 'what': 'wage', ...amounts(view, hand, m)};
  }

  static Json amounts(Json view, Json hand, String m) {
    final left = of(view, hand, m).leftP, advance = hand['advance_p'] as int? ?? 0;
    return {
      'month': m,
      if (left > 0) 'amount_p': left,
      if (left > 0 && advance > 0) 'less_p': advance < left ? advance : left,
    };
  }

  /// Batches for which a bonus can be given, those that ended lately too.
  static List<Json> batches(Json view) => [..._list(view['batches']), ..._list(view['past'])];

  /// What to know while the form of a payment is filled in.
  static Iterable<String> notes(Json view, Json a) sync* {
    final h = hand(view, a['id']);
    if (h == null) return;
    final advance = h['advance_p'] as int? ?? 0, amount = a['amount_p'] as int?, less = a['less_p'] as int? ?? 0;
    String taka(int p) => Say.taka(p, short: true);
    if (a['what'] == 'wage' && a['month'] is String) {
      final w = of(view, h, a['month'] as String);
      yield tr(
        '${Say.month(a['month'] as String)}: কাজ ${days(w.presentX2)}, অনুপস্থিত ${days(w.absentX2)}। হিসাবে হয় ${taka(w.earnedP ?? 0)}, দেওয়া হয়েছে ${taka(w.paidP)}, বাকি ${taka(w.leftP)}।',
        '${Say.month(a['month'] as String)}: came ${days(w.presentX2)}, away ${days(w.absentX2)}. That makes ${taka(w.earnedP ?? 0)}; paid ${taka(w.paidP)}, open ${taka(w.leftP)}.',
      );
    }
    if (a['what'] == 'bonus' && (h['bonus_p'] as int? ?? 0) > 0) {
      final b = batches(view).where((b) => b['id'] == a['batch_id']).firstOrNull;
      final sold = (b?['figures'] as Map?)?['sold'] as int? ?? 0, each = h['bonus_p'] as int;
      if (b != null) {
        yield tr(
          'বিক্রি ${Say.number(sold)}টি × ${Say.taka(each)} = ${taka(sold * each)}',
          '${Say.number(sold)} sold × ${Say.taka(each)} = ${taka(sold * each)}',
        );
      }
    }
    if (advance > 0) yield tr('অগ্রিম নেওয়া আছে ${taka(advance)}।', 'Advance still open: ${taka(advance)}.');
    if (a['what'] != 'advance' && amount != null && less > 0 && less <= amount) {
      yield tr('হাতে দেবেন ${taka(amount - less)}।', 'You hand over ${taka(amount - less)}.');
    }
  }

  /// The line of a worker in the book.
  static ({List<String> under, String? value}) line(Json view, Json h) {
    final m = months(view).first, w = of(view, h, m), rate = h['rate_p'] as int?, advance = h['advance_p'] as int? ?? 0;
    final left = _written(view, h).fold(0, (a, m) => a + of(view, h, m).leftP);
    return (
      under: [
        ?h['work'] as String?,
        if (rate != null)
          h['pay'] == 'day'
              ? tr('দিনে ${Say.taka(rate, short: true)}', '${Say.taka(rate, short: true)} a day')
              : tr('মাসে ${Say.taka(rate, short: true)}', '${Say.taka(rate, short: true)} a month'),
        if (w.presentX2 > 0) tr('এ মাসে কাজ ${days(w.presentX2)}', 'came ${days(w.presentX2)} this month'),
        if (w.absentX2 > 0) tr('অনুপস্থিত ${days(w.absentX2)}', 'away ${days(w.absentX2)}'),
        if (advance > 0) tr('অগ্রিম ${Say.taka(advance, short: true)}', 'advance ${Say.taka(advance, short: true)}'),
      ],
      value: rate == null ? null : tr('বাকি ${Say.taka(left, short: true)}', '${Say.taka(left, short: true)} open'),
    );
  }

  /// What was paid to somebody, the newest first.
  static List<ShelfPaid> paid(Json view, Json h) => [
    for (final p in _list(h['paid']).reversed)
      (
        title: word('${p['what']}'),
        under: [
          Say.date(p['on'] as String),
          if (p['month'] is String) Say.month(p['month'] as String),
          ?batches(view).where((b) => b['id'] == p['batch_id']).firstOrNull?['name'] as String?,
          if ((p['less_p'] as int? ?? 0) > 0)
            tr(
              'অগ্রিম থেকে কাটা ${Say.taka(p['less_p'] as int, short: true)}',
              '${Say.taka(p['less_p'] as int, short: true)} off the advance',
            ),
        ].join(', '),
        value: Say.taka(p['amount_p'] as int, short: true),
      ),
  ];

  static String word(String what) => switch (what) {
    'wage' => tr('বেতন', 'Wage'),
    'advance' => tr('অগ্রিম', 'Advance'),
    _ => tr('ব্যাচ বোনাস', 'Bonus for a batch'),
  };
}

typedef ShelfPaid = ({String title, String under, String value});

/// Who is answerable for what is still to be done (F135): the sheds of a worker, and tasks that were given to somebody.
abstract final class Duty {
  static List<Json> _rows(Object? v) => (v as List? ?? const []).cast<Json>();

  static Object? _unit(Json s, Object? about) {
    Json? find(String list) => _rows(s[list]).where((x) => x['id'] == about).firstOrNull;
    return find('batches')?['unit_id'] ?? find('animals')?['unit_id'] ?? find('units')?['id'];
  }

  /// Those with something open first, and among them who left most from earlier days.
  static List<({String name, String under, int open, int late})> of(Json s) {
    final today = s['today'] as String, tasks = Today.tasks(s);
    final given = {for (final t in _rows(s['tasks'])) 'own:${t['id']}': t['for_id']};
    final out = [
      for (final p in _rows(s['people']))
        () {
          final units = (p['unit_ids'] as List? ?? const []);
          // What was given to somebody is theirs, wherever it is done.
          bool his(Json t) => given[t['task']] != null
              ? given[t['task']] == p['id']
              : p['role'] == 'worker' && units.contains(_unit(s, t['about']));
          final mine = tasks.where(his).toList();
          final late = mine.where((t) => (t['due_on'] as String).compareTo(today) < 0).toList();
          return (
            name: '${p['name']}',
            work: units.isNotEmpty || mine.isNotEmpty,
            under: late.isNotEmpty
                ? tr('করা হয়নি: ${_titles(s, late)}', 'Not done: ${_titles(s, late)}')
                : mine.isNotEmpty
                ? _titles(s, mine)
                : [
                    for (final u in _rows(s['units']))
                      if (units.contains(u['id'])) '${u['name']}',
                  ].join(', '),
            open: mine.length,
            late: late.length,
          );
        }(),
    ];
    return [
      for (final d in out..sort((a, b) => a.late != b.late ? b.late - a.late : b.open - a.open))
        if (d.work) (name: d.name, under: d.under, open: d.open, late: d.late),
    ];
  }

  static String _titles(Json s, List<Json> tasks) => [
    for (final t in tasks.take(3)) TaskWords.of(s, t).title,
    if (tasks.length > 3) tr('আরও ${Say.number(tasks.length - 3)}টি', '${tasks.length - 3} more'),
  ].join(', ');

  static String value(int open, int late) => late > 0
      ? tr('${Say.number(late)}টি পড়ে আছে', '$late left')
      : open > 0
      ? tr('${Say.number(open)}টি বাকি', '$open open')
      : tr('সব হয়েছে', 'All done');
}
