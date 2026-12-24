import 'dart:math';

import 'package:farm_core/farm_core.dart';
import 'package:flutter/services.dart';
import 'package:material_ui/material_ui.dart';

import 'around.dart';
import 'books.dart';
import 'cattle.dart';
import 'chicks.dart';
import 'form.dart';
import 'here.dart';
import 'laying.dart';
import 'look.dart';
import 'notes.dart';
import 'pages/batch_page.dart';
import 'pages/farm_page.dart';
import 'parts.dart';
import 'plans.dart';
import 'sale.dart';
import 'signs/farm_map.dart';
import 'today_tab.dart';
import 'work.dart';

bool heldNow(Here here, {String? batch, String? animal}) => const [
  'meat',
  'milk',
  'egg',
].any((p) => Holds.on(here.list('holds'), product: p, date: here.today, batchId: batch, animalId: animal).isNotEmpty);

/// The houses in the arrangement of the farmer, or two beside each other until somebody arranges them.
List<MapHouse> housesOf(Here here) {
  final units = here.list('units'), animals = here.list('animals'), batches = here.list('batches');
  var y = 40.0, column = 0;
  Rect free(bool barn, double height) {
    if (barn) {
      if (column == 1) y += 290;
      column = 0;
      final r = Rect.fromLTWH(40, y, 920, height);
      y += height + 50;
      return r;
    }
    final r = Rect.fromLTWH(column == 0 ? 40 : 520, y, 440, 240);
    column == 0 ? column = 1 : (column = 0, y += 290);
    return r;
  }

  // What was arranged keeps its place, and the rest goes below it.
  for (final u in units) {
    if (u['place'] case {'y': final int top, 'h': final int height}) y = max(y, top + height + 50);
  }
  return [
    for (final u in units)
      () {
        final batch = batches.where((b) => b['unit_id'] == u['id']).firstOrNull;
        final barn = u['type'] != 'shed', stalls = animals.where((a) => a['unit_id'] == u['id']).toList();
        final day = batch == null ? null : dayOf(batch, here.today), place = u['place'];
        return MapHouse(
          id: u['id'] as String,
          name: u['name'] as String,
          barn: barn,
          place: place is Map
              ? Rect.fromLTWH(
                  (place['x'] as int).toDouble(),
                  (place['y'] as int).toDouble(),
                  (place['w'] as int).toDouble(),
                  (place['h'] as int).toDouble(),
                )
              : free(barn, stalls.length > 8 ? 380 : 270),
          ageDays: (batch?['figures'] as Map?)?['age_days'] as int?,
          deadToday: day?['written'] == true ? day!['dead'] as int? ?? 0 : null,
          alarm: batch?['crowded'] == true,
          held: batch != null && heldNow(here, batch: batch['id'] as String),
          state: barn
              ? (stalls.isEmpty ? tr('কোনো পশু নেই', 'No animals') : null)
              : (batch == null ? StateWords.shed(u['state'] as String) : null),
          stalls: [
            for (final a in stalls)
              (
                name: TaskWords.animalName(a),
                icon: animalIcon(a),
                watch: false,
                held: heldNow(here, animal: a['id'] as String),
              ),
          ],
        );
      }(),
  ];
}

double yardRatio(List<MapHouse> houses) => max(.6, (houses.map((h) => h.place.bottom).fold(0.0, max) + 70) / 1000);

class FarmTab extends StatelessWidget {
  const FarmTab({super.key});

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), houses = housesOf(here), manage = here.can('farm.manage');
    final sheds = houses.where((h) => !h.barn).length, barns = houses.length - sheds;
    final batches = here.list('batches'), animals = here.list('animals');
    final homeless = animals.where((a) => here.find('units', a['unit_id']) == null).toList();
    if (!here.can('see.production')) {
      return Sheet(
        title: (here.farm['farm'] as Json)['name'] as String,
        icon: 'ui/house-line',
        children: [
          Empty(
            icon: 'ui/lock-key',
            title: tr('দেখার অনুমতি নেই', 'Not for you to see'),
            words: tr('খামারের তথ্য দেখতে মালিককে বলুন।', 'Ask the owner if you need to see the farm.'),
          ),
        ],
      );
    }
    return FarmPage(
      name: (here.farm['farm'] as Json)['name'] as String,
      under: [
        if (sheds > 0) tr('${Say.number(sheds)}টি শেড', '$sheds ${sheds == 1 ? 'shed' : 'sheds'}'),
        if (barns > 0) tr('${Say.number(barns)}টি গোয়াল', '$barns ${barns == 1 ? 'barn' : 'barns'}'),
        if (animals.isNotEmpty) tr('${Say.number(animals.length)}টি পশু', '${animals.length} animals'),
      ].join(', '),
      houses: houses,
      ratio: yardRatio(houses),
      onOpen: (h) => open(context, UnitView(h.id)),
      notes: [
        if (houses.isEmpty && animals.isEmpty) FirstSteps(here),
        for (final b in batches)
          Line(
            icon: Kinds.icon(b['kind'] as String),
            title: b['name'] as String,
            under: [
              here.find('units', b['unit_id'])?['name'] as String? ?? '',
              tr(
                '${Say.number((b['figures'] as Json)['age_days'] as int)} দিন বয়স',
                '${Say.days((b['figures'] as Json)['age_days'] as int)} old',
              ),
            ].where((x) => x.isNotEmpty).join(', '),
            value: birds((b['figures'] as Json)['left'] as int),
            onTap: () => open(context, BatchScreen(b['id'] as String)),
          ),
        if (here.birds && here.farm['plans'] is List)
          Line(
            icon: 'ui/calendar-check',
            title: tr('ব্যাচ পরিকল্পনা', 'Batch plans'),
            under: here.list('plans').isEmpty
                ? tr('ঈদ বা রমজান ধরে কবে বাচ্চা তুলবেন', 'When to put chicks in for Eid or Ramadan')
                : tr(
                    'পরেরটি ${Say.date(here.list('plans').first['place_on'] as String)}',
                    'The next on ${Say.date(here.list('plans').first['place_on'] as String)}',
                  ),
            onTap: () => open(context, const PlansPage()),
          ),
        if (here.list('past').isNotEmpty)
          Line(
            icon: 'ui/chart-line-up',
            title: tr('আগের ব্যাচ', 'Earlier batches'),
            under: tr('রিপোর্ট কার্ড ও তুলনা', 'Report cards and comparing'),
            value: Say.number(here.list('past').length),
            onTap: () => open(context, const PastPage()),
          ),
        if (here.birds && here.farm['hatches'] is List)
          Line(
            icon: 'farm/hatch',
            title: tr('হ্যাচারি', 'Hatchery'),
            under: tr('ডিম বসানো থেকে বাচ্চা ফোটা', 'From setting eggs to the chicks'),
            onTap: () => open(context, const HatchesPage()),
          ),
        if (animals.isNotEmpty)
          Line(
            icon: 'farm/cow',
            title: tr('সব পশু', 'All animals'),
            under: homeless.isEmpty
                ? null
                : tr('${Say.number(homeless.length)}টির গোয়াল ঠিক করা নেই', '${homeless.length} without a barn'),
            value: birds(animals.length),
            onTap: () => open(context, const AnimalsPage()),
          ),
        for (final s in Shelf.shelves(here.farm))
          if (s.shelf == 'health' || s.shelf == 'staff' || (s.shelf != 'money' && here.has(s.shelf)))
            Line(
              icon: shelfIcon(s.shelf),
              title: Shelf.shelf(s.shelf),
              under: s.books.take(4).map((b) => Shelf.book(b).title).join(', '),
              onTap: () => open(context, ShelfPage(s.shelf)),
            ),
        Line(
          icon: 'ui/cloud-sun',
          title: tr('এলাকার খবর', 'Around the farm'),
          under: tr('আবহাওয়া, বাজারদর, সতর্কতা, ডাক্তার ও সেবা', 'Weather, prices, warnings, vets and services'),
          onTap: () => open(context, const AroundPage()),
        ),
        if (manage)
          Line(
            icon: 'ui/plus',
            title: !here.cattle
                ? tr('শেড যোগ করুন', 'Add a shed')
                : (here.birds
                      ? tr('শেড বা গোয়াল যোগ করুন', 'Add a shed or barn')
                      : tr('গোয়াল যোগ করুন', 'Add a barn')),
            onTap: () => open(context, const UnitPage()),
          ),
        if (manage && houses.length > 1 && here.has('map'))
          Line(
            icon: 'ui/map-trifold',
            title: tr('নকশা সাজান', 'Arrange the farm'),
            under: tr('টেনে জায়গামতো বসান', 'Pull each to where it stands'),
            onTap: () => open(context, const ArrangePage()),
          ),
        const SizedBox(height: 12),
      ],
    );
  }
}

/// Pull a house to its place; pull its corner to make it larger. It settles on a fine grid.
class ArrangePage extends StatefulWidget {
  const ArrangePage({super.key});

  @override
  State<ArrangePage> createState() => _ArrangePageState();
}

class _ArrangePageState extends State<ArrangePage> {
  late final List<MapHouse> _first = housesOf(Here.read(context));
  late final Map<String, Rect> _place = {for (final h in _first) h.id: h.place};

  static double _grid(double v) => (v / 20).round() * 20;

  Rect _inside(Rect r) {
    final w = _grid(r.width.clamp(220, 960)), h = _grid(r.height.clamp(160, 900));
    return Rect.fromLTWH(_grid(r.left.clamp(20, 980 - w)), _grid(r.top.clamp(20, 6000)), w, h);
  }

  @override
  Widget build(BuildContext context) {
    final here = Here.read(context), look = Look.of(context);
    final ratio = max(1.2, (_place.values.map((r) => r.bottom).fold(0.0, max) + 300) / 1000);
    return Scaffold(
      body: Column(
        children: [
          Field(
            dairy: false,
            child: Padding(
              padding: const EdgeInsets.only(bottom: 14),
              child: PageHead(
                title: tr('নকশা সাজান', 'Arrange the farm'),
                under: tr('টেনে সরান, কোনা টেনে বড় বা ছোট করুন', 'Pull it, or its corner to change the size'),
                icon: 'farm/shed',
                onBack: () => Navigator.pop(context),
              ),
            ),
          ),
          Expanded(
            child: LayoutBuilder(
              builder: (context, box) {
                final u = box.maxWidth / 1000;
                return SingleChildScrollView(
                  child: SizedBox(
                    height: box.maxWidth * ratio,
                    child: Stack(
                      children: [
                        Positioned.fill(child: CustomPaint(painter: YardPainter(look, const []))),
                        for (final h in _first)
                          Positioned.fromRect(
                            rect: Rect.fromLTWH(
                              _place[h.id]!.left * u,
                              _place[h.id]!.top * u,
                              _place[h.id]!.width * u,
                              _place[h.id]!.height * u,
                            ),
                            child: Stack(
                              fit: StackFit.expand,
                              children: [
                                GestureDetector(
                                  onPanUpdate: (e) => setState(() => _place[h.id] = _place[h.id]!.shift(e.delta / u)),
                                  onPanEnd: (_) => _settle(h.id),
                                  child: Container(
                                    decoration: BoxDecoration(
                                      borderRadius: BorderRadius.circular(6),
                                      gradient: LinearGradient(
                                        colors: h.barn ? look.milkField : look.yolkField,
                                        begin: Alignment.topCenter,
                                        end: Alignment.bottomCenter,
                                      ),
                                      boxShadow: const [
                                        BoxShadow(color: Color(0x33402c05), blurRadius: 7, offset: Offset(4, 6)),
                                      ],
                                    ),
                                    padding: const EdgeInsets.all(12),
                                    child: Text(
                                      h.name,
                                      maxLines: 2,
                                      overflow: TextOverflow.ellipsis,
                                      style: Words.strong.copyWith(color: look.onField),
                                    ),
                                  ),
                                ),
                                Align(
                                  alignment: Alignment.bottomRight,
                                  child: GestureDetector(
                                    onPanUpdate: (e) => setState(() {
                                      final r = _place[h.id]!;
                                      _place[h.id] = Rect.fromLTWH(
                                        r.left,
                                        r.top,
                                        max(120, r.width + e.delta.dx / u),
                                        max(100, r.height + e.delta.dy / u),
                                      );
                                    }),
                                    onPanEnd: (_) => _settle(h.id),
                                    child: Container(
                                      width: 48,
                                      height: 48,
                                      color: Colors.transparent,
                                      alignment: Alignment.bottomRight,
                                      padding: const EdgeInsets.all(6),
                                      child: Container(
                                        width: 18,
                                        height: 18,
                                        decoration: BoxDecoration(
                                          border: Border(
                                            right: BorderSide(color: look.onField, width: 3),
                                            bottom: BorderSide(color: look.onField, width: 3),
                                          ),
                                        ),
                                      ),
                                    ),
                                  ),
                                ),
                              ],
                            ),
                          ),
                      ],
                    ),
                  ),
                );
              },
            ),
          ),
          SafeArea(
            top: false,
            child: Padding(
              padding: const EdgeInsets.fromLTRB(16, 10, 16, 10),
              child: Go(tr('এভাবে রাখুন', 'Keep it like this'), () {
                for (final u in here.list('units')) {
                  final r = _place[u['id']];
                  final place = r == null
                      ? null
                      : {'x': r.left.round(), 'y': r.top.round(), 'w': r.width.round(), 'h': r.height.round()};
                  final old = u['place'];
                  if (place == null || (old is Map && place.entries.every((e) => old[e.key] == e.value))) continue;
                  here.write('unit.save', {'id': u['id'], 'name': u['name'], 'type': u['type'], 'place': place});
                }
                finish(context);
              }),
            ),
          ),
        ],
      ),
    );
  }

  void _settle(String id) {
    HapticFeedback.selectionClick();
    setState(() => _place[id] = _inside(_place[id]!));
  }
}

/// One house: the batch in it, the animals in it, or what an empty shed needs next.
class UnitView extends StatelessWidget {
  const UnitView(this.id, {super.key});

  final String id;

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), unit = here.find('units', id);
    if (unit == null) return const Gone();
    final batches = here.list('batches').where((b) => b['unit_id'] == id).toList();
    if (batches.length == 1) return BatchScreen(batches.single['id'] as String);
    final animals = here.list('animals').where((a) => a['unit_id'] == id).toList(), barn = unit['type'] != 'shed';
    final state = unit['state'] as String, since = unit['state_since'] as String?;
    final next = switch (state) {
      'empty' || 'ready' => (go: 'cleaning', words: tr('পরিষ্কার শুরু হয়েছে', 'Cleaning has begun')),
      'cleaning' => (go: 'disinfecting', words: tr('ধোয়া শেষ, জীবাণুনাশ শুরু', 'Washed, and now it is disinfected')),
      'disinfecting' => (
        go: 'resting',
        words: tr('জীবাণুনাশ শেষ, খালি রাখা শুরু', 'Disinfected, and now it rests empty'),
      ),
      'resting' => (go: 'ready', words: tr('বিরতি শেষ, শেড তৈরি', 'Rested, the shed is ready')),
      _ => null,
    };
    return Sheet(
      title: unit['name'] as String,
      under: barn
          ? tr('${Say.number(animals.length)}টি পশু', '${animals.length} animals')
          : [
              StateWords.shed(state),
              if (since != null && state != 'empty') tr('${Say.date(since)} থেকে', 'since ${Say.date(since)}'),
              if (unit['rest_until'] case final String until)
                tr('${Say.date(until)} পর্যন্ত', 'until ${Say.date(until)}'),
            ].join(', '),
      icon: barn ? 'farm/barn' : 'farm/shed',
      dairy: barn,
      foot: !barn && batches.isEmpty && here.can('batch.open')
          ? Go(tr('বাচ্চা তুলুন', 'Put chicks in'), () => open(context, PlacePage(unit: id)), icon: 'farm/chick')
          : (barn && here.can('batch.open')
                ? Go(tr('পশু যোগ করুন', 'Add an animal'), () => open(context, AnimalPage(unit: id)), icon: 'ui/plus')
                : null),
      children: [
        for (final b in batches)
          Line(
            icon: Kinds.icon(b['kind'] as String),
            title: b['name'] as String,
            value: birds((b['figures'] as Json)['left'] as int),
            onTap: () => open(context, BatchScreen(b['id'] as String)),
          ),
        if (!barn && batches.isEmpty && next != null && here.can('daily'))
          Line(
            icon: 'ui/check-circle',
            title: next.words,
            onTap: () async {
              int? days;
              if (next.go == 'resting') {
                final v = await askNumber(
                  context,
                  title: tr('কত দিন খালি রাখবেন?', 'How many days does it rest?'),
                  under: tr(
                    'শেষ হলে আজকের কাজে জানাবে। ডাক্তার যত দিন বলেন তত দিন লিখুন।',
                    'It tells you when they are over. Write as many days as your vet says.',
                  ),
                  unit: tr('দিন', 'days'),
                );
                if (v == null) return;
                days = v.value;
              }
              here.write('unit.state', {
                'id': id,
                'state': next.go,
                if (days != null && days > 0 && days <= 120) 'rest_days': days,
              });
            },
          ),
        for (final a in animals) AnimalLine(a),
        if (barn && animals.isEmpty)
          Empty(
            icon: 'farm/cow',
            title: tr('এই গোয়াল খালি', 'This barn is empty'),
            words: tr(
              'পশু যোগ করুন, অথবা পশুর পাতা থেকে গোয়াল বদলান।',
              'Add an animal, or change the barn on the page of an animal.',
            ),
          ),
        if (here.can('farm.manage'))
          Line(
            icon: 'ui/pencil-simple-line',
            title: tr('মাপ ও ধারণক্ষমতা', 'Size and how many it holds'),
            under: unit['capacity'] == null
                ? tr('লেখা নেই', 'Not written')
                : tr('${Say.number(unit['capacity'] as int)}টি ধরে', 'Holds ${Say.number(unit['capacity'] as int)}'),
            onTap: () => open(context, UnitPage(unit: unit)),
          ),
        Notes(field: 'unit_id', id: id, dairy: barn),
        const SizedBox(height: 16),
      ],
    );
  }
}

class BatchScreen extends StatelessWidget {
  const BatchScreen(this.id, {super.key});

  final String id;

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), batch = here.find('batches', id);
    if (batch == null) return const Gone();
    final f = batch['figures'] as Json, today = dayOf(batch, here.today), missing = Today.missing(batch, here.today);
    final standards = here.farm['standards'],
        standard = standards is Map ? standards['${batch['standard_id']}'] as Map? : null;
    final holds = Holds.on(here.list('holds'), product: 'meat', date: here.today, batchId: id);
    final until = [
      for (final h in holds)
        Calc.withdrawal(lastDose: h['last_dose_on'] as String, days: h['meat_days'] as int?).heldThrough,
    ];
    final last = holds.isEmpty || until.contains(null) ? null : (until.cast<String>()..sort()).last;
    final left = f['left'] as int, age = f['age_days'] as int, kind = batch['kind'] as String;
    final earlier = Birds.before(here.farm, batch);
    final laying = const {'layer', 'duck', 'quail'}.contains(kind) || Eggs.lays(batch);
    final close = here.can('batch.close') || here.can('ask.batch.close');
    return BatchPage(
      batch: BatchView(
        name: batch['name'] as String,
        shed: here.find('units', batch['unit_id'])?['name'] as String? ?? '',
        icon: Kinds.icon(batch['kind'] as String),
        ageDays: f['age_days'] as int,
        left: f['left'] as int,
        dead: f['dead'] as int,
        noLossP: f['no_loss_price_p'] as int?,
        days: flockDays(batch),
        standard: [
          for (final d in (standard?['days'] as List? ?? const []).cast<Map>())
            if (d['weight_g'] != null && (d['day'] as int) <= (f['age_days'] as int) + 3)
              (day: d['day'] as int, grams: d['weight_g'] as int),
        ],
        earlier: [
          for (final w in ((earlier?['figures'] as Map?)?['weights'] as List? ?? const []).cast<List>())
            (day: w[0] as int, grams: w[1] as int),
        ],
        earlierName: earlier?['name'] as String?,
        feedToday: (today?['feed_g'] as int? ?? 0) == 0 ? null : here.units.feed(today!['feed_g'] as int),
        waterToday: today?['water_ml'] == null ? null : Units.litre(today!['water_ml'] as int),
        held: holds.isNotEmpty,
        heldThrough: last == null ? null : Say.date(last),
      ),
      onBack: () => Navigator.maybePop(context),
      onWrite: here.can('daily') ? () => writeDay(context, batch) : null,
      onWeigh: here.can('weigh') ? () => open(context, WeighPage(batch)) : null,
      onCosts: f['costs_p'] is Map ? () => open(context, CostsPage(id)) : null,
      onSell: left > 0 && here.can('sell') ? () => open(context, SellPage(id)) : null,
      above: [
        if (left == 0 && close)
          Line(
            icon: 'ui/check-circle',
            title: tr('ব্যাচ বন্ধ করুন', 'Close the batch'),
            under: tr('শেড খালি। রিপোর্ট কার্ড দেখে শেষ করুন।', 'The shed is empty. Look at the card and finish.'),
            onTap: () => open(context, ClosePage(id)),
          ),
        if (batch['crowded'] == true)
          Line(
            icon: 'ui/warning',
            title: tr('শেডে জায়গার চেয়ে বেশি পাখি', 'More birds than the shed holds'),
            under: tr('ধারণক্ষমতা ঠিক আছে কি না দেখুন', 'See whether its size is written right'),
            onTap: here.can('farm.manage')
                ? () => open(context, UnitPage(unit: here.find('units', batch['unit_id'])))
                : null,
          ),
        if (here.can('daily') && (today?['dead'] as int? ?? 0) > 0 && today?['signs'] == null)
          Line(
            icon: 'farm/heap',
            title: tr(
              'আজ মরেছে ${birds(today!['dead'] as int)}, কী দেখেছেন?',
              '${birds(today['dead'] as int)} died today. What did you see?',
            ),
            under: tr('লক্ষণ বেছে রাখলে ধরনটি ধরা পড়ে', 'Signs show the pattern later'),
            onTap: () => open(context, SignsPage(id, here.today)),
          ),
        if (missing.isNotEmpty)
          Line(
            icon: 'ui/calendar-blank',
            title: tr('${Say.number(missing.length)} দিনের হিসাব লেখা নেই', '${Say.days(missing.length)} not written'),
            under: tr('তাই নিচের হিসাব আনুমানিক', 'So the figures below are estimates'),
            onTap: here.can('daily') ? () => writeDay(context, batch, day: missing.first) : null,
          ),
      ],
      rest: [
        if (left > 0 && !laying && (here.can('batch.open') || batch['plan']?['sell_on'] != null))
          DayRow(
            title: tr('কবে বিক্রি করবেন', 'When you want to sell'),
            day: (batch['plan'] as Map?)?['sell_on'] as String?,
            today: here.today,
            first: here.today,
            ahead: true,
            under: tr(
              'ডিলার বা কোম্পানি দেখতে পারেন, যদি অনুমতি দেন',
              'A dealer or a company sees it, if you allow it',
            ),
            onChanged: (d) => here.can('batch.open')
                ? here.write('batch.set', {
                    'batch_id': id,
                    'plan': {'sell_on': d},
                  })
                : null,
          ),
        if (left > 0 && !laying && f['no_loss_price_p'] != null && batch['company_id'] == null)
          Line(
            icon: 'ui/scales',
            title: tr('আজ বেচব, না রাখব', 'Sell today, or keep them'),
            under: tr('আগামী ৭ দিনের লাভ-ক্ষতি', 'What the next 7 days bring'),
            onTap: () => open(context, KeepPage(id)),
          ),
        if (laying)
          Line(
            icon: 'farm/egg',
            title: tr('ডিম', 'Eggs'),
            under: tr('তোলা, মজুদ, হার, আলো', 'Collecting, store, rate, light'),
            value: (today?['eggs'] as int? ?? 0) == 0 ? null : here.units.egg(today!['eggs'] as int),
            onTap: () => open(context, LayingPage(id)),
          ),
        if (age <= BroodPage.days && here.can('daily'))
          Line(
            icon: 'farm/brooder',
            title: tr('ব্রুডিং', 'Brooding'),
            under: tr('বাচ্চারা কেমন আছে, তাপমাত্রা', 'How the chicks lie, and the warmth'),
            onTap: () => open(context, BroodPage(id)),
          ),
        if ((f['dead'] as int? ?? 0) > 0)
          Line(
            icon: 'farm/heap',
            title: tr('কেন মরছে', 'Why they die'),
            under: tr('দিন ও লক্ষণ ধরে', 'By day and by sign'),
            onTap: () => open(context, DeathsPage(batch: id)),
          ),
        ...healthLines(context, id),
        FigureLines(batch),
        DayTable(batch),
        Notes(field: 'batch_id', id: id),
        const SizedBox(height: 12),
      ],
    );
  }
}

/// The last two weeks of a shed, a line a day. A day that nobody wrote says so, and is not zero.
class DayTable extends StatelessWidget {
  const DayTable(this.batch, {super.key});

  final Json batch;

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context),
        look = Look.of(context),
        from = batch['counted_from'] as String? ?? batch['placed_on'] as String;
    Widget cell(String text, {bool head = false, Color? color, int flex = 3, TextAlign align = TextAlign.right}) =>
        Expanded(
          flex: flex,
          child: Text(
            text,
            textAlign: align,
            style: (head ? Words.small : Words.body).copyWith(color: color ?? (head ? look.soft : look.ink)),
          ),
        );
    final days = [
      for (var i = 0; i < 14; i++)
        if (Calc.addDays(here.today, -i).compareTo(from) >= 0) Calc.addDays(here.today, -i),
    ];
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Over(tr('দিন ধরে', 'Day by day')),
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: 20),
          child: Row(
            children: [
              cell(tr('তারিখ', 'Date'), head: true, flex: 5, align: TextAlign.left),
              cell(tr('মরেছে', 'Died'), head: true),
              cell(tr('খাদ্য', 'Feed'), head: true, flex: 4),
              cell(tr('পানি', 'Water'), head: true, flex: 4),
            ],
          ),
        ),
        for (final on in days)
          () {
            final d = dayOf(batch, on), written = d?['written'] == true;
            return InkWell(
              onTap: here.can('daily') ? () => writeDay(context, batch, day: on) : null,
              child: Container(
                margin: const EdgeInsets.symmetric(horizontal: 20),
                constraints: const BoxConstraints(minHeight: 48),
                decoration: BoxDecoration(
                  border: Border(bottom: BorderSide(color: look.line)),
                ),
                child: Row(
                  children: [
                    cell(Say.when(on, here.today), flex: 5, align: TextAlign.left),
                    if (!written)
                      cell(tr('লেখা হয়নি', 'not written'), flex: 11, color: look.watch)
                    else ...[
                      cell(Say.number((d!['dead'] as int? ?? 0) + (d['culled'] as int? ?? 0))),
                      cell(here.units.feed(d['feed_g'] as int? ?? 0), flex: 4),
                      cell(d['water_ml'] == null ? '–' : Units.litre(d['water_ml'] as int), flex: 4),
                    ],
                  ],
                ),
              ),
            );
          }(),
      ],
    );
  }
}

class CostsPage extends StatelessWidget {
  const CostsPage(this.id, {super.key});

  final String id;

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), look = Look.of(context), batch = here.find('batches', id);
    if (batch == null || (batch['figures'] as Json)['costs_p'] is! Map) return const Gone();
    final f = batch['figures'] as Json, sum = f['cost_p'] as int, income = f['income_p'] as int? ?? 0;
    final parts = (f['costs_p'] as Map).entries.where((e) => e.value != 0).toList()
      ..sort((a, b) => (b.value as int).compareTo(a.value as int));
    return Sheet(
      title: tr('কোথায় কত খরচ', 'Where the money went'),
      under: batch['name'] as String,
      icon: 'ui/coins',
      top: Padding(
        padding: const EdgeInsets.fromLTRB(20, 14, 20, 0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(tr('এ পর্যন্ত মোট খরচ', 'All costs until now'), style: Words.body.copyWith(color: look.onField)),
            FittedBox(
              child: Text(Say.taka(sum, short: true), style: Words.main.copyWith(color: look.onField)),
            ),
          ],
        ),
      ),
      foot: here.can('expense')
          ? Go(tr('খরচ লিখুন', 'Write an expense'), () => open(context, ExpensePage(batch: id)), icon: 'ui/plus')
          : null,
      children: [
        if (parts.isEmpty)
          Empty(
            icon: 'ui/coins',
            title: tr('এখনও খরচ লেখা হয়নি', 'No costs yet'),
            words: tr(
              'খাদ্যের দাম দৈনিক হিসাব থেকে নিজে আসে, বাকিটা লিখতে হয়।',
              'Feed comes by itself from the daily entry. Write the rest.',
            ),
          ),
        for (final e in parts)
          Padding(
            padding: const EdgeInsets.fromLTRB(20, 14, 20, 0),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                Row(
                  children: [
                    Expanded(
                      child: Text(MoneyWords.expense('${e.key}'), style: Words.strong.copyWith(color: look.ink)),
                    ),
                    Text(Say.taka(e.value as int, short: true), style: Words.strong.copyWith(color: look.ink)),
                  ],
                ),
                const SizedBox(height: 6),
                Container(
                  height: 8,
                  decoration: BoxDecoration(color: look.line, borderRadius: BorderRadius.circular(4)),
                  alignment: Alignment.centerLeft,
                  child: FractionallySizedBox(
                    widthFactor: ((e.value as int) / max(1, sum)).clamp(.01, 1),
                    child: DecoratedBox(
                      decoration: BoxDecoration(gradient: Look.yolkButton, borderRadius: BorderRadius.circular(4)),
                      child: const SizedBox.expand(),
                    ),
                  ),
                ),
              ],
            ),
          ),
        const SizedBox(height: 14),
        if (income > 0)
          Line(
            icon: 'ui/wallet',
            title: tr('বিক্রি থেকে এসেছে', 'Came in from sales'),
            value: Say.taka(income, short: true),
          ),
        if (f['cost_per_kg_p'] != null)
          Line(
            icon: 'farm/weigh',
            title: tr('প্রতি কেজি ওজনে খরচ', 'Cost of one kg'),
            value: Say.taka(f['cost_per_kg_p'] as int),
            last: true,
          ),
      ],
    );
  }
}

/// Vaccines and medicines of one batch or animal.
List<Widget> healthLines(BuildContext context, String id, {bool animal = false}) {
  final here = Here.of(context), today = here.today;
  final next =
      here.list('vaccinations').where((v) => v[animal ? 'animal_id' : 'batch_id'] == id && v['state'] == 'due').toList()
        ..sort((a, b) => (a['due_on'] as String).compareTo(b['due_on'] as String));
  final given = here.list('holds').where((h) => h['batch_id'] == id || h['animal_id'] == id).length;
  return [
    if (!animal && here.farm['vaccinations'] is List)
      Line(
        icon: 'farm/vial',
        title: tr('টিকা', 'Vaccines'),
        under: next.isEmpty
            ? tr('সামনে কোনো টিকা বসানো নেই', 'None is planned')
            : '${Shelf.vaccine(here.farm, next.first).title}, ${Say.when(next.first['due_on'] as String, today)}',
        onTap: () => open(context, VaccinesPage(batch: id)),
      ),
    if (here.farm['holds'] is List)
      Line(
        icon: 'farm/syringe',
        title: tr('ওষুধ', 'Medicines'),
        under: tr('লিখলে নিরাপদ দিন পর্যন্ত বিক্রি আটকাবে', 'Writing it holds the sale until it is safe'),
        value: given == 0 ? null : Say.number(given),
        onTap: () => open(context, MedicinesPage(about: id)),
      ),
  ];
}
