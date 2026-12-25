import 'text.dart';
import 'today.dart' show Json;

/// Lessons of one minute (F141). The super admin publishes them after an animal scientist has read them; here is only where each one belongs.
abstract final class Lessons {
  /// In the order of the page. The same names stand in `Lists::TOPICS` of the server.
  static const topics = [
    'daily',
    'brooding',
    'weigh',
    'eggs',
    'milk',
    'heat',
    'calving',
    'calf',
    'feed',
    'medicine',
    'vaccine',
    'sick',
    'dead',
    'clean',
    'worker',
    'sell',
    'money',
    'app',
  ];

  static ({String icon, String title}) topic(String topic) => switch (topic) {
    'daily' => (icon: 'ui/list-checks', title: tr('প্রতিদিনের কাজ', 'Every day')),
    'brooding' => (icon: 'farm/brooder', title: tr('বাচ্চা মুরগি', 'Chicks')),
    'weigh' => (icon: 'farm/weigh', title: tr('ওজন', 'Weighing')),
    'eggs' => (icon: 'farm/egg', title: tr('ডিম', 'Eggs')),
    'milk' => (icon: 'farm/milk-can', title: tr('দুধ', 'Milk')),
    'heat' => (icon: 'farm/semen-straw', title: tr('গরম হওয়া ও বীজ', 'Heat and service')),
    'calving' => (icon: 'farm/cow', title: tr('প্রসব', 'Calving')),
    'calf' => (icon: 'farm/calf', title: tr('বাছুর', 'Calves')),
    'feed' => (icon: 'farm/feed-sack', title: tr('খাদ্য ও মজুদ', 'Feed and store')),
    'medicine' => (icon: 'farm/syringe', title: tr('ওষুধ', 'Medicine')),
    'vaccine' => (icon: 'farm/vial', title: tr('টিকা', 'Vaccines')),
    'sick' => (icon: 'ui/stethoscope', title: tr('অসুস্থ পশুপাখি', 'Sick animals')),
    'dead' => (icon: 'farm/heap', title: tr('মরা পশুপাখি', 'Dead animals')),
    'clean' => (icon: 'ui/lock-key', title: tr('রোগ ঠেকানো', 'Keeping disease out')),
    'worker' => (icon: 'ui/users-three', title: tr('কর্মীর সুরক্ষা', 'Safety of workers')),
    'sell' => (icon: 'ui/hand-coins', title: tr('বিক্রি', 'Selling')),
    'money' => (icon: 'ui/wallet', title: tr('টাকা', 'Money')),
    'app' => (icon: 'ui/question', title: tr('অ্যাপ নিয়ে প্রশ্ন', 'Questions about the app')),
    _ => (icon: 'ui/graduation-cap', title: tr('আরও', 'More')),
  };

  /// The topic of what is being written, or null when nothing is taught about it.
  static String? about(String type) => switch (type) {
    'batch.daily' => 'daily',
    'batch.brood' || 'batch.place' => 'brooding',
    'batch.weigh' || 'animal.weigh' => 'weigh',
    'eggs.collect' => 'eggs',
    'milk.record' || 'milk.test' || 'cow.udder' || 'cow.dry' => 'milk',
    'cow.heat' || 'cow.serve' || 'cow.check' => 'heat',
    'cow.calve' => 'calving',
    'calf.care' => 'calf',
    'stock.buy' ||
    'stock.count' ||
    'item.save' ||
    'feed.mix' ||
    'recipe.save' ||
    'ration.save' ||
    'silage.save' => 'feed',
    'treatment.save' || 'treatment.use' || 'advice.save' || 'herd.care' => 'medicine',
    'vaccine.save' || 'vaccine.give' => 'vaccine',
    'sick.save' || 'isolate.save' => 'sick',
    'batch.signs' || 'inquiry.save' || 'waste.save' => 'dead',
    'visitor.save' || 'safety.save' => 'clean',
    'ill.save' => 'worker',
    'batch.sell' || 'eggs.out' || 'milk.sell' || 'animal.sell' || 'animal.gone' || 'other.sell' => 'sell',
    'expense.add' || 'purse.move' || 'purse.count' || 'debt.pay' => 'money',
    _ => null,
  };

  static List<Json> _all(Json view) => ((view['lessons'] as List?) ?? const []).cast<Json>();

  static List<Json> of(Json view, String? topic) => [
    for (final l in _all(view))
      if (topic != null && l['topic'] == topic) l,
  ];

  /// All of them by topic, for the page. Topics without a lesson are left out.
  static List<({String topic, List<Json> lessons})> groups(Json view) {
    final known = [
      ...topics,
      ...{for (final l in _all(view)) l['topic'] as String}.difference(topics.toSet()),
    ];
    return [
      for (final t in known)
        if (of(view, t) case final some when some.isNotEmpty) (topic: t, lessons: some),
    ];
  }

  static List<String> steps(Json lesson) => [
    for (final l in (lesson['words'] as String).split('\n'))
      if (l.trim().isNotEmpty) l.trim(),
  ];
}
