import 'eggs.dart';
import 'herd.dart';
import 'said.dart';
import 'text.dart';
import 'today.dart';

/// A task said in the words of the farmer.
abstract final class TaskWords {
  static Json? _named(Json s, String list, Object? id) =>
      (s[list] as List? ?? const []).cast<Json>().where((x) => x['id'] == id).firstOrNull;

  /// Where or whom it is about: the shed of a batch, a cow, a thing in store.
  static String? about(Json s, Json task) {
    final id = task['about'];
    if (id == null) return null;
    final batch = _named(s, 'batches', id);
    if (batch != null) return '${_named(s, 'units', batch['unit_id'])?['name'] ?? batch['name']}';
    final animal = Herd.find(s, id);
    if (animal != null) return animalName(animal);
    return (_named(s, 'units', id) ?? _named(s, 'items', id))?['name'] as String?;
  }

  static String animalName(Json a) => switch ((a['name'], a['tag'])) {
    (final String name, _) => name,
    (_, final String tag) => tr('ট্যাগ ${Say.digits(tag)}', 'Tag $tag'),
    _ =>
      a['born_on'] == null
          ? StateWords.animal('${a['state']}')
          : tr('${Say.date('${a['born_on']}')}-এর বাছুর', 'Calf of ${Say.date('${a['born_on']}')}'),
  };

  static String _calving(int n) => switch (n) {
    > 0 => tr('প্রসবের আর ${Say.days(n)}', '${Say.days(n)} to calving'),
    0 => tr('আজ প্রসবের সম্ভাব্য দিন', 'she is due today'),
    _ => tr('সম্ভাব্য দিন ${Say.days(-n)} আগে গেছে, ডাক্তারকে জানান', '${Say.days(-n)} over, tell the vet'),
  };

  static ({String icon, String title, String? under}) of(Json s, Json task, {String? today}) {
    final n = task['n'] as int?, where = about(s, task);
    String joined(String a, String? b) => b == null ? a : '$b: $a';
    return switch (task['kind']) {
      'daily' => (icon: 'ui/note-pencil', title: joined(tr('আজকের হিসাব লিখুন', 'write today'), where), under: null),
      'missing' => (
        icon: 'ui/calendar-blank',
        title: joined(
          n == 1
              ? tr('${Say.date(task['due_on'])}-এর হিসাব লেখা নেই', '${Say.date(task['due_on'])} is not written')
              : tr('${Say.number(n!)} দিনের হিসাব লেখা নেই', '${Say.days(n)} not written'),
          where,
        ),
        under: n == 1 ? null : tr('${Say.date(task['due_on'])} থেকে', 'since ${Say.date(task['due_on'])}'),
      ),
      'weigh' => (icon: 'farm/weigh', title: joined(tr('ওজন নেওয়ার দিন', 'time to weigh'), where), under: null),
      'widen' => (
        icon: 'farm/brooder',
        title: joined(tr('ব্রুডারের জায়গা বাড়ান', 'widen the brooder'), where),
        under: null,
      ),
      'light' => (
        icon: 'farm/light',
        title: joined(tr('আজ থেকে আলো ${Eggs.hours(n ?? 0)}', '${Eggs.hours(n ?? 0)} of light from today'), where),
        under: tr('আপনার আলোর সূচি থেকে', 'from your light plan'),
      ),
      'rest' => (
        icon: 'farm/shed',
        title: joined(tr('খালি রাখার দিন শেষ, শেড তৈরি কি না দেখুন', 'it has rested, see if it is ready'), where),
        under: null,
      ),
      'book' => (
        icon: 'farm/chick',
        title: tr('বাচ্চা বুকিং দিন: ${Say.number(n!)}টি', 'Order the chicks: ${Say.number(n)}'),
        under: tr('তোলার দিন ${Say.date('${task['on']}')}', 'to come on ${Say.date('${task['on']}')}'),
      ),
      'place' => (
        icon: 'farm/chick',
        title: joined(
          tr('পরিকল্পনার বাচ্চা তোলার দিন: ${Say.number(n!)}টি', 'day of the planned chicks: ${Say.number(n)}'),
          where,
        ),
        under: null,
      ),
      'candle' => (
        icon: 'farm/candle-egg',
        title: tr('ডিম আলোয় ধরে দেখুন: ${Say.number(n!)}টি', 'Look through the eggs: ${Say.number(n)}'),
        under: task['title'] as String?,
      ),
      'hatch' => (
        icon: 'farm/hatch',
        title: tr('আজ বাচ্চা ফোটার দিন: ${Say.number(n!)}টি ডিম', 'Day of hatching: ${Say.number(n)} eggs'),
        under: task['title'] as String?,
      ),
      'milk' => (
        icon: 'farm/milk-can',
        title: task['task'] == 'milk:am'
            ? tr('সকালের দুধ লিখুন', 'Write the morning milk')
            : tr('বিকালের দুধ লিখুন', 'Write the evening milk'),
        under: tr('${Say.number(n!)}টি গাভী দুধে', n == 1 ? '1 cow in milk' : '${Say.number(n)} cows in milk'),
      ),
      'heat' => (
        icon: 'farm/cow',
        title: joined(tr('গরম হয় কি না দেখুন', 'watch for heat'), where),
        under: tr('সম্ভাব্য দিন ${Say.date('${task['on']}')}', 'expected on ${Say.date('${task['on']}')}'),
      ),
      'return' => (
        icon: 'farm/semen-straw',
        title: joined(tr('বীজের পর ফিরে গরম হলো কি?', 'did she come back into heat?'), where),
        under: tr('সকাল-বিকাল দেখুন', 'look in the morning and evening'),
      ),
      'pregnancy' => (
        icon: 'ui/stethoscope',
        title: joined(tr('গর্ভ পরীক্ষার সময়', 'time for the pregnancy test'), where),
        under: tr('বীজের পর ${Say.days(n!)}', '${Say.days(n)} after the service'),
      ),
      'dry' => (
        icon: 'farm/milk-can',
        title: joined(tr('দুধ শুকানোর সময়', 'time to dry her off'), where),
        under: _calving(n!),
      ),
      'calve' => (
        icon: 'farm/calf',
        title: joined(tr('প্রসবের প্রস্তুতি নিন', 'make ready for calving'), where),
        under: _calving(n!),
      ),
      'placenta' => (
        icon: 'ui/warning',
        title: joined(tr('ফুল পড়েছে কি?', 'is the afterbirth out?'), where),
        under: tr('২৪ ঘণ্টায় না পড়লে ডাক্তার ডাকুন', 'call the vet if it is not out after 24 hours'),
      ),
      'calf' => (
        icon: 'farm/calf',
        title: joined(
          [
            if ((task['what'] as List).contains('colostrum')) tr('শালদুধ', 'first milk'),
            if ((task['what'] as List).contains('navel')) tr('নাভির যত্ন', 'care of the navel'),
          ].join(tr(' ও ', ' and ')),
          where,
        ),
        under: tr('নতুন বাছুর, দেওয়া হলে লিখুন', 'newborn, write it when it is done'),
      ),
      'wean' => (
        icon: 'farm/calf',
        title: joined(tr('দুধ ছাড়ানোর বয়স হয়েছে', 'old enough to wean'), where),
        under: tr('বয়স ${Say.days(n!)}', '${Say.days(n)} old'),
      ),
      'milk_drop' => (
        icon: 'ui/trend-down',
        title: joined(tr('দুধ ${Say.number(n!)}% কমেছে', 'milk is down by ${Say.number(n)}%'), where),
        under: tr('গাভীটিকে দেখুন: খাওয়া, পানি, ওলান, জ্বর', 'look at her: feed, water, udder, fever'),
      ),
      'feed_low' => (
        icon: 'farm/feed-sack',
        title: n == 0
            ? tr('$where শেষ', '$where has run out')
            : tr('$where আর ${Say.number(n!)} দিন চলবে', '$where lasts ${Say.days(n)}'),
        under: tr('গত ৭ দিনের খরচ ধরে', 'at the use of the last 7 days'),
      ),
      'hold_ends' => (
        icon: 'farm/vial',
        title: joined(
          tr(
            '${[
              for (final p in task['what'] as List) const {'meat': 'মাংস', 'milk': 'দুধ', 'egg': 'ডিম'}[p],
            ].join(' ও ')} আজ থেকে বেচা যাবে',
            '${(task['what'] as List).join(' and ')} may be sold from today',
          ),
          where,
        ),
        under: tr('ওষুধের মেয়াদ শেষ', 'The withdrawal period is over'),
      ),
      _ => (icon: 'ui/check-circle', title: '${task['title']}', under: where),
    };
  }
}

typedef Reminder = ({String key, String day, String time, String title});

/// Reminders for the next days, made on the phone, so that they come without a network too.
abstract final class Reminders {
  static List<Reminder> plan(Json view, {int days = 7, int most = 60}) {
    final first = view['today'] as String, list = <Reminder>[];
    for (var i = 0; i < days; i++) {
      final day = DateTime.parse('${first}T00:00:00Z').add(Duration(days: i)).toIso8601String().substring(0, 10);
      final then = {...view, 'today': day};
      for (final t in Today.tasks(then)) {
        // What is late already stands in the list; it does not ring every morning.
        if (t['due_on'] != day || t['kind'] == 'missing' || t['kind'] == 'feed_low') continue;
        list.add((
          key: '${t['task']}@$day',
          day: day,
          time: t['time'] as String? ?? '09:00',
          title: TaskWords.of(then, t).title,
        ));
      }
    }
    list.sort((a, b) => '${a.day}${a.time}${a.key}'.compareTo('${b.day}${b.time}${b.key}'));
    return list.take(most).toList();
  }
}

/// The message of the evening (F017), to share with the owner.
String eveningWords(Json view) {
  final d = view['day'] as Map? ?? const {}, u = Units((view['farm'] as Map)['settings']);
  int n(String k) => d[k] as int? ?? 0;
  final left = Today.tasks(view), tomorrow = Reminders.plan(view, days: 2).where((r) => r.day != view['today']);
  return [
    '${(view['farm'] as Map)['name']}, ${Say.date(view['today'] as String)}',
    if (n('dead') + n('culled') > 0)
      tr(
        'মরেছে ${Say.number(n('dead'))}টি${n('culled') > 0 ? ', বাতিল ${Say.number(n('culled'))}টি' : ''}',
        'Died ${Say.number(n('dead'))}${n('culled') > 0 ? ', culled ${Say.number(n('culled'))}' : ''}',
      ),
    if (n('feed_g') > 0) tr('খাদ্য ${u.feed(n('feed_g'))}', 'Feed ${u.feed(n('feed_g'))}'),
    if (n('eggs') > 0) tr('ডিম ${u.egg(n('eggs'))}', 'Eggs ${u.egg(n('eggs'))}'),
    if (n('milk_ml') > 0) tr('দুধ ${Units.litre(n('milk_ml'))}', 'Milk ${Units.litre(n('milk_ml'))}'),
    if (n('cost_p') > 0) tr('খরচ ${Say.taka(n('cost_p'), short: true)}', 'Costs ${Say.taka(n('cost_p'), short: true)}'),
    if (n('income_p') > 0)
      tr('বিক্রি ${Say.taka(n('income_p'), short: true)}', 'Sales ${Say.taka(n('income_p'), short: true)}'),
    if (left.isNotEmpty) ...[tr('আজ বাকি:', 'Still open:'), for (final t in left) '• ${TaskWords.of(view, t).title}'],
    if (tomorrow.isNotEmpty) ...[tr('কাল:', 'Tomorrow:'), for (final r in tomorrow) '• ${r.title}'],
  ].join('\n');
}
