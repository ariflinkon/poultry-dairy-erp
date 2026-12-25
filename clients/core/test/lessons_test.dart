import 'package:farm_core/farm_core.dart';
import 'package:test/test.dart';

void main() {
  final farm = <String, dynamic>{
    'lessons': [
      {'id': 1, 'topic': 'milk', 'title': 'দুধ', 'words': ' এক \n\nদুই'},
      {'id': 2, 'topic': 'daily', 'title': 'রোজ', 'words': 'এক'},
      {'id': 3, 'topic': 'later', 'title': 'নতুন', 'words': 'এক'},
    ],
  };

  test('F141 a lesson stands beside the work that it is about', () {
    expect([for (final l in Lessons.of(farm, Lessons.about('cow.dry'))) l['id']], [1]);
    expect(Lessons.of(farm, Lessons.about('month.lock')), isEmpty);
    expect(Lessons.of(farm, Lessons.about('batch.sell')), isEmpty);
    expect(Lessons.steps(Lessons.of(farm, 'milk').single), ['এক', 'দুই']);
  });

  test('F141 the page holds every lesson, also of a topic that this version does not know', () {
    expect([for (final g in Lessons.groups(farm)) g.topic], ['daily', 'milk', 'later']);
    expect(Lessons.groups(const {}), isEmpty);
  });

  test('F141 every topic but the app itself is taught beside some form', () {
    const forms = [
      'batch.daily',
      'batch.brood',
      'batch.weigh',
      'eggs.collect',
      'milk.record',
      'cow.heat',
      'cow.calve',
      'calf.care',
      'stock.buy',
      'treatment.save',
      'vaccine.give',
      'sick.save',
      'waste.save',
      'visitor.save',
      'ill.save',
      'batch.sell',
      'expense.add', //
    ];
    expect({for (final f in forms) Lessons.about(f)}, Lessons.topics.toSet().difference({'app'}));
  });
}
