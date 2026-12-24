import 'package:farm_core/farm_core.dart';
import 'package:material_ui/material_ui.dart';

import 'cattle_forms.dart';
import 'form.dart';
import 'here.dart';
import 'parts.dart';

/// The days and prices by which the herd is kept. For cows the usual ones stand there; for the others nothing stands
/// there until somebody who knows has said it.
class HerdRulesPage extends StatelessWidget {
  const HerdRulesPage({super.key});

  static String _species(String s) => s == 'cow' ? tr('গরু', 'Cattle') : Kinds.name(s);

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), set = settingsOf(here), days = tr('দিন', 'days');
    final species = [
      if (here.kinds.any(const {'dairy', 'fattening'}.contains)) 'cow',
      for (final s in const ['buffalo', 'goat', 'sheep'])
        if (here.kinds.contains(s)) s,
    ];
    void keep(String k, Object? v) => here.write('farm.save', {
      'settings': {k: v},
    });
    void rule(String s, String k, int? v) {
      if (s == 'cow') return v == null ? null : keep(k, v);
      final all = set['species'] is Map ? set['species'] as Map : const {},
          mine = all[s] is Map ? all[s] as Map : const {};
      keep('species', {
        ...all,
        s: {...mine, k: v},
      });
    }

    // What the server takes. A slip of the finger does not leave the phone.
    void within(int? v, int least, int most, ValueChanged<int?> go) => v == null || (v >= least && v <= most)
        ? go(v)
        : tell(
            context,
            tr('${Say.number(least)} থেকে ${Say.number(most)}-এর মধ্যে লিখুন', 'Write a number from $least to $most'),
          );

    final price = set['milk_price'] is Map ? set['milk_price'] as Map : const {};
    void milk(String k, int? v) => keep('milk_price', {
      'base_p': price['base_p'] ?? 0, 'fat_x100': price['fat_x100'] ?? 400, 'step_p': price['step_p'] ?? 0, //
      k: v ?? 0,
    });
    return Sheet(
      title: tr('গোয়ালের নিয়ম', 'Rules of the herd'),
      icon: 'farm/cow',
      dairy: true,
      children: [
        for (final s in species) ...[
          Over(_species(s)),
          if (s != 'cow')
            Small(
              tr(
                'এই প্রাণীর দিনগুলো জাত ধরে আলাদা। ডাক্তারকে জিজ্ঞেস করে লিখুন; না লিখলে তারিখ দেখানো হবে না।',
                'These days differ by breed. Ask your vet and write them; without them no dates are shown.',
              ),
            ),
          () {
            final r = Herd.rules(set, s),
                lines = [
                  (
                    'cycle_days',
                    tr('কত দিন পর পর গরম হয়', 'Days between heats'),
                    r.cycle,
                    s == 'cow' ? (1, 60) : (1, 400),
                  ),
                  (
                    'gestation_days',
                    tr('গর্ভকাল', 'Length of the pregnancy'),
                    r.gestation,
                    s == 'cow' ? (100, 400) : (1, 400),
                  ),
                  (
                    'dry_days',
                    tr('প্রসবের কত দিন আগে দুধ শুকাবেন', 'Dry off before calving'),
                    r.dry,
                    s == 'cow' ? (0, 120) : (1, 400),
                  ),
                  (
                    'check_days',
                    tr('বীজের কত দিন পর গর্ভ পরীক্ষা', 'Pregnancy test after a service'),
                    r.check,
                    s == 'cow' ? (18, 120) : (1, 400),
                  ),
                  (
                    'wait_days',
                    tr('প্রসবের কত দিন পর আবার বীজ', 'Rest after a calving'),
                    r.wait == 0 ? null : r.wait,
                    s == 'cow' ? (20, 150) : (1, 400),
                  ),
                ];
            return Column(
              children: [
                for (final (k, words, now, (least, most)) in lines)
                  NumberRow(
                    title: words,
                    icon: 'ui/calendar-blank',
                    unit: days,
                    value: now,
                    onChanged: (v) => within(v, least, most, (v) => rule(s, k, v)),
                  ),
              ],
            );
          }(),
        ],
        Over(tr('দল ও বাছুর', 'Groups and calves')),
        NumberRow(
          title: tr('দিনে কত লিটার হলে "বেশি দুধ"', 'Litres a day that count as high milk'),
          icon: 'farm/milk-can',
          unit: tr('লিটার', 'litres'),
          places: 3,
          value: set['high_ml'] as int?,
          onChanged: (v) => within(v, 500, 60000, (v) => keep('high_ml', v)),
        ),
        NumberRow(
          title: tr('কত দিনে দুধ ছাড়াবেন', 'Wean at'),
          under: tr('ডাক্তারের পরামর্শে লিখুন', 'As your vet advises'),
          icon: 'farm/calf',
          unit: days,
          value: set['wean_days'] as int?,
          onChanged: (v) => within(v, 20, 365, (v) => keep('wean_days', v)),
        ),
        Over(tr('টাকা', 'Money')),
        NumberRow(
          title: tr('গাভী এক দিন খালি থাকলে ক্ষতি', 'Loss of one empty day'),
          under: tr('না লিখলে গড় খাদ্য খরচ ধরা হয়', 'Without it, the average feed of a cow in milk'),
          icon: 'ui/coins',
          unit: tr('টাকা', 'taka'),
          places: 2,
          value: set['open_day_p'] as int?,
          onChanged: (v) => keep('open_day_p', v),
        ),
        NumberRow(
          title: tr('দুধের মূল দাম, লিটারে', 'Base price of a litre'),
          under: tr('ফ্যাট ধরে দাম হলে লিখুন', 'When the price follows the fat'),
          icon: 'farm/milk-can',
          unit: tr('টাকা', 'taka'),
          places: 2,
          value: price['base_p'] as int?,
          onChanged: (v) => v == null ? keep('milk_price', null) : milk('base_p', v),
        ),
        if (price.isNotEmpty) ...[
          NumberRow(
            title: tr('মূল দাম কত ফ্যাটে', 'Fat of the base price'),
            icon: 'farm/vial',
            unit: '%',
            places: 2,
            value: price['fat_x100'] as int?,
            onChanged: (v) => milk('fat_x100', v),
          ),
          NumberRow(
            title: tr('প্রতি ০.১ ফ্যাটে দাম বাড়ে-কমে', 'Change for every 0.1 of fat'),
            icon: 'ui/coins',
            unit: tr('টাকা', 'taka'),
            places: 2,
            value: price['step_p'] as int?,
            onChanged: (v) => milk('step_p', v),
          ),
        ],
        Over(tr('ডাক্তার', 'Vet')),
        const VetLine(last: true, change: true),
        Small(
          tr(
            'গরুর গরম ২১ দিন, গর্ভকাল ২৮৩ দিন ও শুকানো ৬০ দিন প্রচলিত হিসাব। আপনার জাত বা ডাক্তার অন্য বললে বদলান।',
            'For cattle 21 days between heats, 283 days of pregnancy and 60 dry days are the usual figures. Change them if your breed or vet says otherwise.',
          ),
        ),
        const SizedBox(height: 16),
      ],
    );
  }
}
