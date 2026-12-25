import 'package:farm_core/farm_core.dart';
import 'package:material_ui/material_ui.dart';

import 'cattle.dart';
import 'cattle_forms.dart';
import 'form.dart';
import 'here.dart';
import 'look.dart';
import 'parts.dart';
import 'pay.dart';
import 'work.dart';

String _way(String way) => switch (way) {
  'sold' => tr('বিক্রি', 'Sold'),
  'calf' => tr('বাছুর খেল', 'For the calves'),
  'home' => tr('বাড়ি', 'At home'),
  'wasted' => tr('নষ্ট', 'Wasted'),
  _ => tr('ওষুধের জন্য ফেলা', 'Thrown away, medicine'),
};

/// Where the milk went (F042). What does not add up is said.
class WherePage extends StatefulWidget {
  const WherePage({super.key});

  @override
  State<WherePage> createState() => _WherePageState();
}

class _WherePageState extends State<WherePage> {
  int _back = 7;

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), look = Look.of(context), w = Herd.where(here.farm, back: _back);
    final milked = w['milked'] as int, open_ = w['unexplained'] as int, tank = w['tank'] as int? ?? 0;
    const ways = ['sold', 'calf', 'home', 'wasted', 'held'];
    final colours = [look.blue, Look.yolk, look.milk, look.soft, look.alarm];
    return Sheet(
      title: tr('দুধের হিসাব', 'Milk'),
      icon: 'farm/milk-can',
      dairy: true,
      top: Padding(
        padding: const EdgeInsets.fromLTRB(20, 14, 20, 0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Text(
              _back == 1
                  ? tr('আজ দোহানো', 'Milked today')
                  : tr('${Say.number(_back)} দিনে দোহানো', 'Milked in $_back days'),
              style: Words.body.copyWith(color: look.onField),
            ),
            const SizedBox(height: 6),
            Text(Units.litre(milked), style: Words.main.copyWith(color: look.onField)),
            const SizedBox(height: 12),
            if (milked > 0)
              ExcludeSemantics(
                child: ClipRRect(
                  borderRadius: BorderRadius.circular(6),
                  child: SizedBox(
                    height: 18,
                    child: Row(
                      crossAxisAlignment: CrossAxisAlignment.stretch,
                      children: [
                        for (final (i, k) in ways.indexed)
                          if ((w[k] as int) > 0)
                            Expanded(
                              flex: w[k] as int,
                              child: ColoredBox(color: colours[i]),
                            ),
                        if (open_ > 0)
                          Expanded(
                            flex: open_,
                            child: Container(
                              decoration: BoxDecoration(
                                color: look.sheet,
                                border: Border.all(color: look.watch, width: 2),
                              ),
                            ),
                          ),
                      ],
                    ),
                  ),
                ),
              ),
          ],
        ),
      ),
      foot: here.can('sell')
          ? Go(
              tr('দুধ বিক্রি লিখুন', 'Write milk that you sold'),
              () => open(context, const SellMilkPage()),
              icon: 'ui/hand-coins',
            )
          : null,
      children: [
        PickRow<int>(
          choices: [
            (value: 1, words: tr('আজ', 'Today'), icon: null),
            (value: 7, words: tr('৭ দিন', '7 days'), icon: null),
            (value: 30, words: tr('৩০ দিন', '30 days'), icon: null),
          ],
          chosen: {_back},
          onTap: (b) => setState(() => _back = b),
        ),
        for (final k in ways)
          if ((w[k] as int) > 0 || k == 'sold')
            Line(
              icon: switch (k) {
                'sold' => 'ui/hand-coins',
                'calf' => 'farm/calf',
                'home' => 'ui/house-line',
                'wasted' => 'ui/trash',
                _ => 'farm/vial',
              },
              title: _way(k),
              value: Units.litre(w[k] as int),
            ),
        Line(
          icon: open_ == 0 ? 'ui/check' : 'ui/question',
          title: open_ == 0
              ? tr('সব দুধের হিসাব মিলেছে', 'All the milk is explained')
              : (open_ > 0
                    ? tr('কোথায় গেল লেখা নেই', 'Not written where it went')
                    : tr('দোহানোর চেয়ে বেশি লেখা', 'More went out than was milked')),
          under: open_ == 0
              ? null
              : (tank > 0 && open_ > 0
                    ? tr(
                        'ক্যানে থাকলে পরে বিক্রি লিখলে মিলবে। এখন ক্যানে থাকার কথা ${Units.litre(tank)}',
                        'If it is in the can, the sale explains it later. The can should hold ${Units.litre(tank)}',
                      )
                    : tr('বাদ পড়া লেখা খুঁজে দেখুন', 'Look for an entry that was forgotten')),
          value: open_ == 0 ? null : Units.litre(open_.abs()),
          valueColor: open_ == 0 ? null : look.watch,
        ),
        if (here.can('daily'))
          Line(
            icon: 'ui/note-pencil',
            title: tr('বাছুর, বাড়ি বা নষ্ট লিখুন', 'Write milk for calves, home, or wasted'),
            onTap: () => useMilk(context),
          ),
        Over(tr('আরও', 'More')),
        if (here.can('see.money'))
          Line(
            icon: 'ui/scales',
            title: tr('কোন গাভী কত দেয়', 'What each cow earns'),
            under: tr('দুধের আয় থেকে খাদ্য ও চিকিৎসা বাদ', 'Milk, less feed and treatment'),
            onTap: () => open(context, const EarnersPage()),
          ),
        Line(
          icon: 'farm/vial',
          title: tr('দুধের মান', 'Quality of the milk'),
          under: tr('ফ্যাট, SNF, ঘনত্ব, কেন্দ্রের রসিদ', 'Fat, SNF, density, receipt of the centre'),
          last: true,
          onTap: () => open(context, const MilkTestsPage()),
        ),
        const SizedBox(height: 16),
      ],
    );
  }
}

void useMilk(BuildContext context) {
  final here = Here.read(context);
  showModalBottomSheet<void>(
    context: context,
    isScrollControlled: true,
    constraints: roomAbove(context),
    backgroundColor: Look.of(context).sheet,
    builder: (sheet) => SafeArea(
      child: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Over(tr('দুধ কোথায় গেল?', 'Where did the milk go?')),
          for (final (way, icon) in const [('calf', 'farm/calf'), ('home', 'ui/house-line'), ('wasted', 'ui/trash')])
            Line(
              icon: icon,
              title: _way(way),
              last: way == 'wasted',
              onTap: () async {
                Navigator.pop(sheet);
                final v = await askNumber(context, title: _way(way), unit: tr('লিটার', 'litres'), places: 3);
                if (v?.value case final int ml when ml > 0) {
                  here.write('milk.use', {'way': way, 'ml': ml});
                  if (context.mounted) tell(context, tr('লেখা হয়েছে', 'Written'));
                }
              },
            ),
        ],
      ),
    ),
  );
}

/// Milk that was sold, with a price that may follow the fat (F043).
class SellMilkPage extends StatefulWidget {
  const SellMilkPage({super.key});

  @override
  State<SellMilkPage> createState() => _SellMilkPageState();
}

class _SellMilkPageState extends State<SellMilkPage> {
  late String _day = Here.read(context).today;
  late int? _price = int.tryParse(Here.read(context).store.choice('milk_price') ?? '');
  int? _ml, _fat;
  final _pay = Pay();

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), rule = here.setting('milk_price'), tank = here.farm['tank_ml'] as int?;
    final by = rule is Map && rule['base_p'] is int && rule['fat_x100'] is int && rule['step_p'] is int && _fat != null
        ? Calc.fatPrice(
            baseP: rule['base_p'] as int,
            baseFatX100: rule['fat_x100'] as int,
            stepP: rule['step_p'] as int,
            fatX100: _fat!,
          )
        : null;
    final price = by ?? _price, amount = _ml == null || price == null ? null : Calc.amount(qty: _ml!, priceP: price);
    return Sheet(
      about: 'milk.sell',
      title: tr('দুধ বিক্রি', 'Milk sold'),
      icon: 'ui/hand-coins',
      dairy: true,
      top: amount == null ? null : OnField(over: tr('মোট দাম', 'In all'), words: Say.taka(amount)),
      foot: Go(
        tr('সেভ করুন', 'Save'),
        amount == null || _ml == 0 || price! < 0 || !_pay.ok(amount)
            ? null
            : () {
                if (by == null) here.store.choose('milk_price', '$price');
                here.write('milk.sell', {'ml': _ml, 'price_p': price, ..._pay.data(amount)}, day: _day);
                finish(context);
              },
      ),
      children: [
        NumberRow(
          title: tr('কত লিটার', 'How many litres'),
          under: tank == null || tank <= 0
              ? null
              : tr('ক্যানে থাকার কথা ${Units.litre(tank)}', 'The can should hold ${Units.litre(tank)}'),
          icon: 'farm/milk-can',
          unit: tr('লিটার', 'litres'),
          places: 3,
          must: true,
          value: _ml,
          onChanged: (v) => setState(() => _ml = v),
        ),
        if (rule is Map)
          NumberRow(
            title: tr('ফ্যাট', 'Fat'),
            under: tr('দিলে দাম নিজে হিসাব হবে', 'With it the price works itself out'),
            icon: 'farm/vial',
            unit: '%',
            places: 2,
            value: _fat,
            onChanged: (v) => setState(() => _fat = v),
          ),
        if (by != null)
          Line(
            icon: 'ui/coins',
            title: tr('ফ্যাট ধরে এক লিটারের দাম', 'Price of a litre by its fat'),
            value: Say.taka(by),
          )
        else
          NumberRow(
            title: tr('এক লিটারের দাম', 'Price of one litre'),
            icon: 'ui/coins',
            unit: tr('টাকা', 'taka'),
            places: 2,
            must: true,
            value: _price,
            onChanged: (v) => setState(() => _price = v),
          ),
        if ((amount ?? 0) > 0) PayPart(_pay, amount: amount!, kind: 'buyer', onChanged: () => setState(() {})),
        DayRow(
          title: tr('কোন দিন', 'Which day'),
          day: _day,
          today: here.today,
          onChanged: (d) => setState(() => _day = d),
        ),
        const SizedBox(height: 16),
      ],
    );
  }
}

/// Own tests beside the receipts of the centre (F043).
class MilkTestsPage extends StatelessWidget {
  const MilkTestsPage({super.key});

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), look = Look.of(context), days = Herd.tests(here.farm);
    String of(Json? t) => t == null
        ? tr('লেখা নেই', 'not written')
        : [
            if (t['fat_x100'] != null)
              tr('ফ্যাট ${Say.fixed(t['fat_x100'] as int, 2)}', 'fat ${Say.fixed(t['fat_x100'] as int, 2)}'),
            if (t['snf_x100'] != null) 'SNF ${Say.fixed(t['snf_x100'] as int, 2)}',
            if (t['density_x10'] != null)
              tr('ঘনত্ব ${Say.fixed(t['density_x10'] as int, 1)}', 'density ${Say.fixed(t['density_x10'] as int, 1)}'),
            if (t['temp_c10'] != null) '${Say.fixed(t['temp_c10'] as int, 1)}°',
            if (t['ml'] != null) Units.litre(t['ml'] as int),
          ].join(', ');
    return Sheet(
      title: tr('দুধের মান', 'Quality of the milk'),
      icon: 'farm/vial',
      dairy: true,
      foot: here.can('daily')
          ? Go(
              tr('পরীক্ষা বা রসিদ লিখুন', 'Write a test or receipt'),
              () => open(context, const MilkTestPage()),
              icon: 'ui/plus',
            )
          : null,
      children: [
        if (days.isEmpty)
          Empty(
            icon: 'farm/vial',
            title: tr('এখনও কোনো পরীক্ষা লেখা নেই', 'No test yet'),
            words: tr(
              'নিজের যন্ত্রের ফল আর সংগ্রহ কেন্দ্রের রসিদ দুটোই লিখুন। মাপে গরমিল থাকলে এখানে ধরা পড়বে।',
              'Write both your own result and the receipt of the centre. A difference shows up here.',
            ),
          ),
        for (final d in days) ...[
          Over(Say.when(d['on'] as String, here.today)),
          Line(icon: 'farm/milk-can', title: tr('নিজের পরীক্ষা', 'Own test'), under: of(d['own'] as Json?)),
          Line(
            icon: 'ui/receipt',
            title: tr('কেন্দ্রের রসিদ', 'Receipt of the centre'),
            under: of(d['centre'] as Json?),
            last: d['fat_gap_x100'] == null,
          ),
          if (d['fat_gap_x100'] case final int gap)
            Line(
              icon: gap < 0 ? 'ui/trend-down' : (gap == 0 ? 'ui/check' : 'ui/trend-up'),
              title: gap == 0
                  ? tr('ফ্যাট মিলেছে', 'The fat agrees')
                  : (gap < 0
                        ? tr('কেন্দ্র ফ্যাট কম ধরেছে', 'The centre wrote less fat')
                        : tr('কেন্দ্র ফ্যাট বেশি ধরেছে', 'The centre wrote more fat')),
              value: gap == 0 ? null : Say.fixed(gap.abs(), 2),
              valueColor: gap < 0 ? look.watch : null,
            ),
          if ((d['centre'] as Json?)?['ml'] case final int there when d['sold_ml'] is int && there != d['sold_ml'])
            Line(
              icon: 'ui/question',
              title: tr('রসিদের দুধ আর লেখা বিক্রি আলাদা', 'The receipt and the sale differ'),
              value: Units.litre((there - (d['sold_ml'] as int)).abs()),
              valueColor: look.watch,
            ),
        ],
        const SizedBox(height: 16),
      ],
    );
  }
}

class MilkTestPage extends StatefulWidget {
  const MilkTestPage({super.key});

  @override
  State<MilkTestPage> createState() => _MilkTestPageState();
}

class _MilkTestPageState extends State<MilkTestPage> {
  late String _day = Here.read(context).today;
  String _source = 'own';
  String? _party;
  final _v = <String, int?>{};

  /// The numbers that the server takes, so that a slip of the finger is seen at once.
  static const _limits = {
    'fat_x100': (50, 1500),
    'snf_x100': (100, 2000),
    'density_x10': (50, 500),
    'temp_c10': (-50, 600),
  };

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context);
    bool wrong(String k) => _v[k] != null && _limits[k] != null && (_v[k]! < _limits[k]!.$1 || _v[k]! > _limits[k]!.$2);
    final any = _v.values.any((v) => v != null) && !_limits.keys.any(wrong);
    NumberRow row(String k, String title, String unit, int places, String icon) => NumberRow(
      title: title,
      under: wrong(k) ? tr('সংখ্যাটি মিলছে না, আবার দেখুন', 'This number cannot be right') : null,
      icon: icon,
      unit: unit,
      places: places,
      value: _v[k],
      onChanged: (v) => setState(() => _v[k] = v),
    );
    return Sheet(
      about: 'milk.test',
      title: tr('দুধের পরীক্ষা', 'Milk test'),
      icon: 'farm/vial',
      dairy: true,
      foot: Go(
        tr('সেভ করুন', 'Save'),
        !any
            ? null
            : () {
                here.write('milk.test', {
                  'source': _source,
                  if (_source == 'centre') 'party_id': ?_party,
                  for (final e in _v.entries) e.key: ?e.value,
                }, day: _day);
                finish(context);
              },
      ),
      children: [
        PickRow<String>(
          choices: [
            (value: 'own', words: tr('নিজের পরীক্ষা', 'Own test'), icon: 'farm/milk-can'),
            (value: 'centre', words: tr('কেন্দ্রের রসিদ', 'Receipt of the centre'), icon: 'ui/receipt'),
          ],
          chosen: {_source},
          onTap: (s) => setState(() => _source = s),
        ),
        if (_source == 'centre') PartyRow(kind: 'centre', chosen: _party, onChanged: (p) => setState(() => _party = p)),
        row('fat_x100', tr('ফ্যাট', 'Fat'), '%', 2, 'farm/vial'),
        row('snf_x100', 'SNF', '%', 2, 'farm/vial'),
        row('density_x10', tr('ঘনত্ব (ল্যাক্টোমিটার)', 'Density (lactometer)'), '', 1, 'ui/scales'),
        row('temp_c10', tr('তাপমাত্রা', 'Temperature'), '°C', 1, 'ui/thermometer-simple'),
        row('ml', tr('কত দুধ', 'How much milk'), tr('লিটার', 'litres'), 3, 'farm/milk-can'),
        DayRow(
          title: tr('কোন দিন', 'Which day'),
          day: _day,
          today: here.today,
          onChanged: (d) => setState(() => _day = d),
        ),
        const SizedBox(height: 16),
      ],
    );
  }
}

/// What each cow brought in thirty days (F044), those that do not pay for themselves on top.
class EarnersPage extends StatelessWidget {
  const EarnersPage({super.key});

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), look = Look.of(context), rows = Herd.profits(here.farm);
    final price = here.farm['milk_price_p'] as int?;
    return Sheet(
      title: tr('কোন গাভী কত দেয়', 'What each cow earns'),
      under: tr('গত ৩০ দিন', 'The last 30 days'),
      icon: 'ui/scales',
      dairy: true,
      children: [
        if (rows.isEmpty)
          Empty(
            icon: 'farm/milk-can',
            title: tr('এখনও হিসাব করার মতো লেখা নেই', 'Not enough is written yet'),
            words: tr(
              'গাভী ধরে দুধ আর দলের খাদ্য লিখলে এখানে আসবে।',
              'Write the milk of each cow and the feed of the groups.',
            ),
          ),
        if (rows.isNotEmpty && price == null)
          Line(
            icon: 'ui/info',
            title: tr('দুধের দাম জানা নেই', 'The price of milk is not known'),
            under: tr('একটি বিক্রি লিখলে গড় দাম ধরে হিসাব হবে', 'Write one sale, and the average price is used'),
            onTap: here.can('sell') ? () => open(context, const SellMilkPage()) : null,
          ),
        for (final (i, r) in rows.indexed)
          Line(
            icon: 'farm/cow',
            title: r['name'] as String,
            under: tr(
              '${Units.litre(r['ml'] as int)}, খরচ ${Say.taka((r['feed_p'] as int) + (r['other_p'] as int), short: true)}${(r['profit_p'] as int? ?? 0) < 0 ? ', নিজের খরচ তোলে না' : ''}',
              '${Units.litre(r['ml'] as int)}, costs ${Say.taka((r['feed_p'] as int) + (r['other_p'] as int), short: true)}${(r['profit_p'] as int? ?? 0) < 0 ? ', does not pay for herself' : ''}',
            ),
            value: r['profit_p'] == null ? null : Say.taka(r['profit_p'] as int, short: true),
            valueColor: (r['profit_p'] as int? ?? 0) < 0 ? look.alarm : null,
            last: i == rows.length - 1,
            onTap: () => open(context, AnimalView(r['id'] as String)),
          ),
        if (price != null)
          Small(
            tr(
              'দুধ ধরা হয়েছে ৩০ দিনের গড় দাম ${Say.taka(price)} লিটার দরে। দলের খাদ্য সমান ভাগে। কেনা দাম ও মজুরি এতে নেই, তাই এটি আনুমানিক।',
              'Milk at the average price of 30 days, ${Say.taka(price)} a litre; the feed of a group in equal parts. Her price and wages are not in it, so it is an estimate.',
            ),
          ),
        const SizedBox(height: 16),
      ],
    );
  }
}
