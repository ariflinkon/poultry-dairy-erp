import 'package:farm_core/farm_core.dart';
import 'package:material_ui/material_ui.dart';

import 'cattle_forms.dart';
import 'entry_page.dart';
import 'form.dart';
import 'here.dart';
import 'look.dart';
import 'parts.dart';
import 'work.dart';

/// Everything in the store: feed, medicine, vaccines, with what spoils first (F065, F084).
class StockPage extends StatelessWidget {
  const StockPage({super.key});

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), items = here.list('items'), look = Look.of(context);
    void add() => open(context, const EntryPage('item.save'));
    return Sheet(
      title: tr('মজুদ', 'Store'),
      icon: 'farm/feed-sack',
      foot: items.isEmpty
          ? null
          : Go(
              tr('কেনা লিখুন', 'Write a purchase'),
              () => open(context, const EntryPage('stock.buy')),
              icon: 'ui/truck',
            ),
      children: [
        for (final kind in const ['feed', 'medicine', 'vaccine', 'semen', 'other'])
          if (items.where((i) => i['kind'] == kind).toList() case final list when list.isNotEmpty) ...[
            Over(Forms.word('item', kind)),
            for (final i in list)
              () {
                final stock = i['in_store'] as int, low = i['low_qty'] as int?, spoils = i['expires_on'] as String?;
                final left = kind == 'feed' ? Calc.daysLeft(stock: stock, perDay: i['use_per_day'] as int? ?? 0) : null;
                return Line(
                  icon: itemIcon(kind),
                  title: i['name'] as String,
                  under: [
                    if (left != null) tr('আর ${Say.number(left)} দিন চলবে', 'lasts ${Say.days(left)}'),
                    if (spoils != null && stock > 0) tr('মেয়াদ ${Say.date(spoils)}', 'good until ${Say.date(spoils)}'),
                    if (i['cold'] == true) tr('ঠান্ডায় রাখুন', 'keep it cold'),
                  ].join(', '),
                  value: kind == 'feed' ? here.units.feed(stock, pack: i['pack'] as int?) : Forms.amount(i, stock),
                  valueColor: stock < 0 ? look.alarm : (low != null && stock < low ? look.watch : null),
                  onTap: () => open(context, ThingPage(i['id'] as String)),
                );
              }(),
          ],
        if (items.isEmpty)
          Empty(
            icon: 'farm/feed-sack',
            title: tr('মজুদে কিছু লেখা নেই', 'Nothing is in the store yet'),
            words: tr(
              'প্রথমে জিনিসটির নাম দিন, তারপর কেনা লিখুন।',
              'Give the thing a name first, then write what you bought.',
            ),
            go: tr('প্রথম জিনিস', 'The first thing'),
            onGo: add,
          )
        else
          Line(icon: 'ui/plus', title: tr('নতুন নাম যোগ করুন', 'Add a new name'), onTap: add),
        const SizedBox(height: 16),
      ],
    );
  }
}

class ThingPage extends StatefulWidget {
  const ThingPage(this.id, {super.key});

  final String id;

  @override
  State<ThingPage> createState() => _ThingPageState();
}

class _ThingPageState extends State<ThingPage> {
  int _days = 30;

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), i = here.find('items', widget.id);
    if (i == null) return const Gone();
    final stock = i['in_store'] as int,
        daily = i['use_per_day'] as int? ?? 0,
        pack = i['pack'] as int?,
        price = i['price_p'] as int?;
    final feed = i['kind'] == 'feed', need = Calc.needed(perDay: daily, days: _days, inStore: stock, pack: pack);
    return Sheet(
      title: i['name'] as String,
      under: [Forms.word('item', '${i['kind']}'), i['maker'] as String?].nonNulls.join(', '),
      icon: itemIcon('${i['kind']}'),
      foot: here.can('buy')
          ? Go(
              tr('কেনা লিখুন', 'Write a purchase'),
              () => open(context, EntryPage('stock.buy', given: {'item_id': widget.id})),
              icon: 'ui/truck',
            )
          : null,
      children: [
        Line(
          icon: 'ui/scales',
          title: tr('মজুদে আছে', 'In store'),
          value: feed ? here.units.feed(stock, pack: pack) : Forms.amount(i, stock),
        ),
        if (price != null && feed)
          Line(icon: 'ui/coins', title: tr('শেষ কেনা দর, কেজি', 'Last price of a kilogram'), value: Say.taka(price)),
        if (i['expires_on'] case final String on)
          Line(icon: 'ui/calendar-blank', title: tr('মেয়াদ', 'Good until'), value: Say.date(on)),
        if (feed && daily > 0) ...[
          Over(tr('কত লাগবে', 'How much is needed')),
          PickRow<int>(
            choices: [
              for (final d in const [7, 15, 30]) (value: d, words: Say.days(d), icon: null),
            ],
            chosen: {_days},
            onTap: (d) => setState(() => _days = d),
          ),
          Line(
            icon: 'farm/feed-sack',
            title: tr('কিনতে হবে', 'To buy'),
            under: tr(
              'গত ৭ দিনের খরচ ধরে, দিনে ${Units.kg(daily)}',
              'At the use of the last 7 days, ${Units.kg(daily)} a day',
            ),
            value: need.packs != null ? '${Say.number(need.packs!)} ${Units.feedName('bag')}' : Units.kg(need.buy),
          ),
          if (price != null && need.buy > 0)
            Line(
              icon: 'ui/coins',
              title: tr('আনুমানিক টাকা', 'About this much money'),
              value: Say.taka(Calc.amount(qty: need.buy, priceP: price), short: true),
            ),
        ],
        if (here.can('buy')) ...[
          Line(
            icon: 'ui/scales',
            title: tr('গুনে মিলিয়ে নিন', 'Count it'),
            under: tr('কমে থাকলে ভেজা, ইঁদুর বা চুরি ধরা পড়ে', 'Shows what got wet, was eaten by rats or is gone'),
            onTap: () => open(context, EntryPage('stock.count', given: {'item_id': widget.id})),
          ),
          Line(
            icon: 'ui/truck',
            title: tr('অর্ডার লিখুন', 'Write an order'),
            onTap: () => open(
              context,
              EntryPage(
                'order.save',
                given: {
                  'lines': [
                    if (need.buy > 0)
                      {'item_id': widget.id, 'qty': need.packs != null && pack != null ? need.packs! * pack : need.buy},
                  ],
                },
              ),
            ),
          ),
          Line(
            icon: 'ui/pencil-simple-line',
            title: tr('নাম ও সীমা বদলান', 'Change the name or the mark'),
            onTap: () => open(
              context,
              EntryPage(
                'item.save',
                given: {
                  for (final k in const ['id', 'kind', 'name', 'maker', 'pack', 'low_qty', 'cold'])
                    if (i[k] != null) k: i[k],
                },
              ),
            ),
          ),
        ],
        const SizedBox(height: 16),
      ],
    );
  }
}

/// The milk of one round to all houses (F103). The usual amount stands there; only what is different is touched.
class MilkRoundPage extends StatefulWidget {
  const MilkRoundPage({super.key});

  @override
  State<MilkRoundPage> createState() => _MilkRoundPageState();
}

class _MilkRoundPageState extends State<MilkRoundPage> {
  late String _session = Here.read(context).store.now % 86400 < 6 * 3600 ? 'am' : 'pm';
  late String _day = Here.read(context).today;
  final _other = <String, int>{};

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), houses = Shelf.of(here.farm, 'customer').where((r) => r['open'] == true).toList();
    int ml(Json h) => _other[h['id']] ?? h['${_session}_ml'] as int;
    final sum = houses.fold(0, (a, h) => a + ml(h));
    final held = here
        .list('animals')
        .any(
          (a) => Holds.on(here.list('holds'), product: 'milk', date: _day, animalId: a['id'] as String).isNotEmpty,
        );
    return Sheet(
      title: tr('বাড়ি বাড়ি দুধ', 'Milk round'),
      under: tr('মোট ${Units.litre(sum)}', '${Units.litre(sum)} in all'),
      icon: 'farm/milk-can',
      dairy: true,
      foot: Go(
        tr('সেভ করুন', 'Save'),
        sum == 0
            ? null
            : () {
                here.write('milk.round', {
                  'session': _session,
                  'lines': [
                    for (final h in houses) {'party_id': h['party_id'], 'ml': ml(h), 'price_p': h['price_p']},
                  ],
                }, day: _day);
                finish(context);
              },
      ),
      children: [
        PickRow<String>(
          choices: [
            (value: 'am', words: tr('সকাল', 'Morning'), icon: 'ui/sun'),
            (value: 'pm', words: tr('বিকাল', 'Evening'), icon: 'ui/moon-stars'),
          ],
          chosen: {_session},
          onTap: (s) => setState(() {
            _session = s;
            _other.clear();
          }),
        ),
        if (held)
          Small(
            tr(
              'কোনো গাভীর ওষুধের মেয়াদ চলছে। তার দুধ যেন এই পাত্রে না থাকে।',
              'A cow is under a medicine. Her milk must not be in this can.',
            ),
          ),
        for (final h in houses)
          NumberRow(
            title: '${here.find('parties', h['party_id'])?['name'] ?? ''}',
            under: _other.containsKey(h['id'])
                ? tr(
                    'রোজ ${Units.litre(h['${_session}_ml'] as int)}',
                    'usually ${Units.litre(h['${_session}_ml'] as int)}',
                  )
                : null,
            icon: 'ui/house-line',
            unit: tr('লিটার', 'litres'),
            places: 3,
            value: ml(h),
            onChanged: (v) => setState(() => _other[h['id'] as String] = v ?? 0),
          ),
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
