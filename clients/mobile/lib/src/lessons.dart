import 'package:farm_core/farm_core.dart';
import 'package:material_ui/material_ui.dart';

import 'cattle_forms.dart' show Small, Steps;
import 'here.dart';
import 'parts.dart';

/// What is taught about the work of this page (F141). Nothing stands here as long as nothing is published.
class Taught extends StatelessWidget {
  const Taught(this.about, {super.key});

  /// The type of the entry that is written on the page.
  final String about;

  @override
  Widget build(BuildContext context) => Column(
    crossAxisAlignment: CrossAxisAlignment.stretch,
    children: [for (final l in Lessons.of(Here.of(context).farm, Lessons.about(about))) lessonLine(context, l)],
  );
}

Widget lessonLine(BuildContext context, Json lesson, {bool last = false}) => Line(
  icon: 'ui/graduation-cap',
  title: lesson['title'] as String,
  last: last,
  onTap: () => open(context, LessonPage(lesson)),
);

class LessonPage extends StatelessWidget {
  const LessonPage(this.lesson, {super.key});

  final Json lesson;

  @override
  Widget build(BuildContext context) {
    final steps = Lessons.steps(lesson), here = Here.of(context);
    return Sheet(
      title: lesson['title'] as String,
      under: Lessons.topic(lesson['topic'] as String).title,
      icon: 'ui/graduation-cap',
      dairy: here.cattle && !here.birds,
      children: [
        const SizedBox(height: 10),
        Steps(steps),
        Line(
          icon: 'ui/speaker-high',
          title: tr('পড়ে শোনাও', 'Read it to me'),
          last: true,
          // The lessons are written in Bangla, whatever the language of the app.
          onTap: () => here.phone.speak([lesson['title'], ...steps].join('\n'), bangla: true),
        ),
        const SizedBox(height: 16),
      ],
    );
  }
}

/// All lessons by topic.
class LearnPage extends StatelessWidget {
  const LearnPage({super.key});

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context);
    return Sheet(
      title: tr('শেখা', 'Learn'),
      under: tr('এক মিনিট করে, কাজ ধরে ধরে', 'A minute each, by the work'),
      icon: 'ui/graduation-cap',
      dairy: here.cattle && !here.birds,
      children: [
        for (final g in Lessons.groups(here.farm)) ...[
          Over(Lessons.topic(g.topic).title),
          for (final l in g.lessons) lessonLine(context, l, last: l == g.lessons.last),
        ],
        Small(
          tr(
            'এগুলো সাধারণ নিয়ম। পশুপাখি অসুস্থ হলে ডাক্তারকে দেখান।',
            'These are general rules. When an animal is sick, call the vet.',
          ),
        ),
        const SizedBox(height: 16),
      ],
    );
  }
}
