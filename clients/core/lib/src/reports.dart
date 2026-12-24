import 'calc.dart';
import 'text.dart';
import 'today.dart' show Json;

/// The reports that the server draws as PDF or Excel (F130), and the papers for an office (F131).
abstract final class Reports {
  static const _needs = {
    'production': ['accept', 'see.money'],
    'feed': ['accept', 'see.money'],
    'health': ['see.health'],
    'money': ['see.money'],
    'official': ['farm.manage'],
    'all': ['farm.manage'],
  };

  /// Those that this person may have, as the server sees it too.
  static List<String> list(Json view) {
    final can = (view['me'] as Json)['can'] as List;
    return [
      for (final MapEntry(key: what, value: any) in _needs.entries)
        if (any.any(can.contains)) what,
    ];
  }

  static ({String icon, String title, String about}) words(String what) => switch (what) {
    'production' => (
      icon: 'ui/chart-line-up',
      title: tr('উৎপাদন', 'Production'),
      about: tr(
        'দিনে দিনে মৃত্যু, ডিম, দুধ ও খাদ্য, আর প্রতিটি ব্যাচ',
        'Deaths, eggs, milk and feed by day, and each batch',
      ),
    ),
    'feed' => (
      icon: 'farm/feed-sack',
      title: tr('খাদ্য', 'Feed'),
      about: tr('কে কত খেয়েছে, কত কেনা হয়েছে, কত আছে', 'What was eaten, bought and is left'),
    ),
    'health' => (
      icon: 'ui/stethoscope',
      title: tr('স্বাস্থ্য', 'Health'),
      about: tr('মৃত্যু, ওষুধ, বিক্রি বন্ধের দিন ও টিকা', 'Deaths, medicines, days without sale and vaccines'),
    ),
    'money' => (
      icon: 'ui/wallet',
      title: tr('টাকা', 'Money'),
      about: tr('আয়, খরচ, ব্যাচের ফল, পাওনা ও দেনা', 'Income, costs, the result of batches and debts'),
    ),
    'all' => (
      icon: 'ui/stack',
      title: tr('সব রিপোর্ট একসঙ্গে', 'All reports together'),
      about: tr('উৎপাদন, খাদ্য, স্বাস্থ্য ও টাকা এক ফাইলে', 'Production, feed, health and money in one file'),
    ),
    _ => (
      icon: 'ui/file-text',
      title: tr('অফিসের জন্য কাগজ', 'Record for the office'),
      about: tr(
        'খামারের পরিচয়, নিবন্ধন, টিকা ও ওষুধের খাতা, বিক্রি বন্ধের দিন',
        'The farm, its registration, the book of vaccines and medicines, days without sale',
      ),
    ),
  };

  /// Spans that are asked for most, the last month first.
  static List<({String words, String from, String to})> spans(String today) {
    final first = '${today.substring(0, 7)}-01', last = Calc.addDays(first, -1);
    return [
      (words: tr('গত মাস', 'Last month'), from: '${last.substring(0, 7)}-01', to: last),
      (words: tr('এই মাস', 'This month'), from: first, to: today),
      (words: tr('শেষ ৭ দিন', 'Last 7 days'), from: Calc.addDays(today, -6), to: today),
      (words: tr('এই বছর', 'This year'), from: '${today.substring(0, 4)}-01-01', to: today),
    ];
  }

  /// The latest day on which a report was wanted, and the week or month before it. Monday is day 1.
  static (String due, String from, String to) due(String every, int day, String today) {
    if (every == 'week') {
      // The first of January 2024 was a Monday.
      final due = Calc.addDays(today, -((Calc.ageDays(placedOn: '2024-01-01', on: today) + 7 - (day - 1) % 7) % 7));
      return (due, Calc.addDays(due, -7), Calc.addDays(due, -1));
    }
    final here = '${today.substring(0, 7)}-${'$day'.padLeft(2, '0')}';
    final before = Calc.addDays('${today.substring(0, 7)}-01', -1).substring(0, 7);
    final due = here.compareTo(today) <= 0 ? here : '$before-${'$day'.padLeft(2, '0')}';
    final to = Calc.addDays('${due.substring(0, 7)}-01', -1);
    return (due, '${to.substring(0, 7)}-01', to);
  }

  static List<String> get weekdays => [
    tr('সোমবার', 'Monday'),
    tr('মঙ্গলবার', 'Tuesday'),
    tr('বুধবার', 'Wednesday'),
    tr('বৃহস্পতিবার', 'Thursday'),
    tr('শুক্রবার', 'Friday'),
    tr('শনিবার', 'Saturday'),
    tr('রবিবার', 'Sunday'),
  ];

  /// When the farm wants to be reminded of its report, in words.
  static String when(Object? set) => switch (set) {
    {'every': 'week', 'day': final int d} => tr('প্রতি ${weekdays[(d - 1) % 7]}', 'Every ${weekdays[(d - 1) % 7]}'),
    {'every': 'month', 'day': final int d} => tr('প্রতি মাসের ${Say.digits('$d')} তারিখে', 'On day $d of every month'),
    _ => tr('মনে করাবে না', 'No reminder'),
  };
}
