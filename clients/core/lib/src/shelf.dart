import 'calc.dart';
import 'dealers.dart';
import 'forms.dart';
import 'plan.dart';
import 'staff.dart';
import 'text.dart';
import 'today.dart';

typedef ShelfRow = ({String icon, String title, String? under, String? value});

/// The small books of the farm on their shelves: what there is, a line of each in words, and what can be done with it.
abstract final class Shelf {
  static List<Json> _list(Object? v) => (v as List? ?? const []).cast<Json>();
  static List<Json> of(Json view, String kind) => _list(view['books'] is Map ? (view['books'] as Map)[kind] : null);
  static Json? _named(Json view, String list, Object? id) => _list(view[list]).where((x) => x['id'] == id).firstOrNull;
  static bool _can(Json view, String ability) => ((view['me'] as Json)['can'] as List).contains(ability);

  /// The books on each shelf. One that this person may neither read nor write is not there.
  static const _shelves = {
    'health': ['vaccines', 'medicines', 'sick', 'inquiry', 'advice', 'isolate', 'care'],
    'safety': ['visitor', 'safety', 'power', 'air', 'waste'],
    'store': ['stock', 'recipe', 'ration', 'nutrient', 'order', 'plot', 'silage'],
    'clients': ['visit', 'lift'],
    'staff': ['hand', 'attend', 'ill'],
    'office': ['paper'],
    'money': ['parties', 'contract', 'customer', 'loan', 'machine', 'partner', 'statement', 'own'],
  };

  static String shelf(String s) => switch (s) {
    'health' => tr('স্বাস্থ্য', 'Health'),
    'safety' => tr('জৈব নিরাপত্তা ও ঘরের অবস্থা', 'Biosecurity and the houses'),
    'store' => tr('খাদ্য ও মজুদ', 'Feed and store'),
    'clients' => tr('পরিদর্শন ও তোলা', 'Visits and liftings'),
    'staff' => tr('কর্মী ও হাজিরা', 'Workers'),
    'office' => tr('কাগজপত্র', 'Papers'),
    _ => tr('দেনা-পাওনা ও সম্পদ', 'Debts and assets'),
  };

  static ({String icon, String title, String about, String type}) book(String b) => switch (b) {
    'vaccines' => (
      icon: 'farm/vial',
      title: tr('টিকা', 'Vaccines'),
      about: tr('কবে কী দিতে হবে, কী দেওয়া হয়েছে', 'What is due and what was given'),
      type: 'vaccine.save',
    ),
    'medicines' => (
      icon: 'farm/syringe',
      title: tr('ওষুধ', 'Medicines'),
      about: tr('চিকিৎসা ও বিক্রি বন্ধের দিন', 'Treatments and the days without sale'),
      type: 'treatment.save',
    ),
    'sick' => (
      icon: 'ui/stethoscope',
      title: tr('অসুস্থতা', 'Illness'),
      about: tr('লক্ষণ লিখে ডাক্তারকে পাঠান', 'Write what you see and send it to the vet'),
      type: 'sick.save',
    ),
    'inquiry' => (
      icon: 'ui/magnifying-glass',
      title: tr('মৃত্যুর তদন্ত', 'Why they died'),
      about: tr('নমুনা ও ল্যাবের ফল', 'Samples and results'),
      type: 'inquiry.save',
    ),
    'advice' => (
      icon: 'ui/note-pencil',
      title: tr('ডাক্তারের পরামর্শ', 'Advice of the vet'),
      about: tr('কী করতে বলেছেন', 'What to do'),
      type: 'advice.save',
    ),
    'isolate' => (
      icon: 'ui/lock-key',
      title: tr('আলাদা রাখা', 'Kept apart'),
      about: tr('নতুন বা অসুস্থ পশুর দিন গণনা', 'Days for the new and the sick'),
      type: 'isolate.save',
    ),
    'care' => (
      icon: 'farm/cow',
      title: tr('কৃমিনাশক ও খুর', 'Worms and hooves'),
      about: tr('দল বেঁধে একবারে', 'A group at once'),
      type: 'herd.care',
    ),
    'visitor' => (
      icon: 'ui/users-three',
      title: tr('প্রবেশের খাতা', 'Visitors'),
      about: tr('মানুষ, গাড়ি, বাইরের জিনিস', 'People, vehicles, things from outside'),
      type: 'visitor.save',
    ),
    'safety' => (
      icon: 'ui/list-checks',
      title: tr('নিরাপত্তার তালিকা', 'Safety list'),
      about: tr('সপ্তাহে একবার, নম্বরসহ', 'Once a week, with a mark'),
      type: 'safety.save',
    ),
    'power' => (
      icon: 'ui/lightning',
      title: tr('বিদ্যুৎ ও জেনারেটর', 'Power and generator'),
      about: tr('কতক্ষণ ছিল না, ডিজেল কত', 'How long it was gone, and the diesel'),
      type: 'power.save',
    ),
    'air' => (
      icon: 'ui/wind',
      title: tr('ঘরের বাতাস', 'Air of the houses'),
      about: tr('তাপমাত্রা, আর্দ্রতা, অ্যামোনিয়া', 'Temperature, humidity, ammonia'),
      type: 'air.save',
    ),
    'waste' => (
      icon: 'ui/recycle',
      title: tr('গোবর, লিটার ও মৃতদেহ', 'Dung, litter, the dead'),
      about: tr('কোথায় গেল', 'Where it went'),
      type: 'waste.save',
    ),
    'stock' => (
      icon: 'farm/feed-sack',
      title: tr('মজুদ', 'Store'),
      about: tr('খাদ্য, ওষুধ, টিকা ও মেয়াদ', 'Feed, medicine, vaccines and their dates'),
      type: 'item.save',
    ),
    'recipe' => (
      icon: 'ui/scales',
      title: tr('খাদ্য মেশানো', 'Mixing feed'),
      about: tr('রেসিপি ও কেজির আসল খরচ', 'Recipes and the real cost of a kilogram'),
      type: 'recipe.save',
    ),
    'ration' => (
      icon: 'farm/hay',
      title: tr('গরুর খাদ্যতালিকা', 'Rations'),
      about: tr('ওজন ও দুধ ধরে কার কতটুকু', 'By weight and milk'),
      type: 'ration.save',
    ),
    'nutrient' => (
      icon: 'ui/chart-line-up',
      title: tr('পুষ্টিমান', 'Nutrients'),
      about: tr('কম খরচে মিশ্রণ বের করতে লাগে', 'Needed to find the cheapest mix'),
      type: 'nutrient.save',
    ),
    'order' => (
      icon: 'ui/truck',
      title: tr('অর্ডার', 'Orders'),
      about: tr('পাঠান, এলে মিলিয়ে নিন', 'Send it, and compare when it comes'),
      type: 'order.save',
    ),
    'plot' => (
      icon: 'farm/grass',
      title: tr('ঘাসের জমি', 'Fields of grass'),
      about: tr('কাটার দিন ও ফলন', 'Days of cutting and yield'),
      type: 'plot.save',
    ),
    'silage' => (
      icon: 'farm/silage',
      title: tr('সাইলেজ', 'Silage'),
      about: tr('খোলার দিন', 'When to open it'),
      type: 'silage.save',
    ),
    'parties' => (
      icon: 'ui/handshake',
      title: tr('দেনা-পাওনা', 'Debts'),
      about: tr('ডিলার, ক্রেতা, কোম্পানি', 'Dealers, buyers, companies'),
      type: 'party.save',
    ),
    'contract' => (
      icon: 'ui/handshake',
      title: tr('কোম্পানির চুক্তি', 'Contracts'),
      about: tr('পালন ফি, বোনাস, কোম্পানির হিসাব মেলানো', 'Fee, bonus, and comparing the account'),
      type: 'contract.save',
    ),
    'visit' => (
      icon: 'ui/note-pencil',
      title: tr('পরিদর্শন', 'Visits'),
      about: tr('কোন খামারে কবে, কী দেখা ও বলা হলো', 'Which farm, when, what was seen and said'),
      type: 'visit.save',
    ),
    'lift' => (
      icon: 'ui/truck',
      title: tr('তোলার পরিকল্পনা', 'Liftings'),
      about: tr('কোন খামার থেকে কোন দিন কত', 'From which farm, on which day, how many'),
      type: 'lift.save',
    ),
    'hand' => (
      icon: 'ui/users-three',
      title: tr('কর্মী ও বেতন', 'Workers and wages'),
      about: tr('বেতন, অগ্রিম, বোনাস ও কত বাকি', 'Wage, advance, bonus and what is open'),
      type: 'hand.save',
    ),
    'attend' => (
      icon: 'ui/calendar-check',
      title: tr('হাজিরা', 'Attendance'),
      about: tr('দিনে একবার, সবার একসঙ্গে', 'Once a day, everybody at once'),
      type: 'attend.save',
    ),
    'ill' => (
      icon: 'ui/thermometer-simple',
      title: tr('কর্মীর অসুস্থতা', 'Illness of workers'),
      about: tr('জ্বর হলে কাকে জানাবেন', 'Whom to tell about a fever'),
      type: 'ill.save',
    ),
    'paper' => (
      icon: 'ui/file-text',
      title: tr('খামারের কাগজ', 'Papers of the farm'),
      about: tr('নিবন্ধন, লাইসেন্স ও মেয়াদের দিন', 'Registration, licences and when they end'),
      type: 'paper.save',
    ),
    'customer' => (
      icon: 'farm/milk-can',
      title: tr('রোজকার দুধের বাড়ি', 'Houses with daily milk'),
      about: tr('একবারে সব বাড়ির দুধ, মাস শেষে বিল', 'All houses at once, a bill each month'),
      type: 'customer.save',
    ),
    'loan' => (
      icon: 'ui/bank',
      title: tr('ঋণ ও কিস্তি', 'Loans'),
      about: tr('ব্যাংক, NGO, ব্যক্তি', 'Banks, NGOs, people'),
      type: 'loan.save',
    ),
    'machine' => (
      icon: 'farm/fan',
      title: tr('যন্ত্র ও ঘর', 'Machines and buildings'),
      about: tr('দাম ও মাসিক ক্ষয়', 'Price and monthly wear'),
      type: 'machine.save',
    ),
    'partner' => (
      icon: 'ui/users-three',
      title: tr('অংশীদার', 'Partners'),
      about: tr('মূলধন, লাভের ভাগ, তোলা', 'Capital, share, taken out'),
      type: 'partner.save',
    ),
    'statement' => (
      icon: 'ui/receipt',
      title: tr('ডিলারের হিসাব মেলানো', 'Compare with the dealer'),
      about: tr('লাইন ধরে অমিল', 'Differences line by line'),
      type: 'statement.save',
    ),
    _ => (
      icon: 'ui/house-line',
      title: tr('পরিবারের শ্রম ও নিজের খাওয়া', 'Family work and own use'),
      about: tr('লাভ দুইভাবে দেখতে', 'To see the profit both ways'),
      type: 'own.save',
    ),
  };

  /// The figures of the air of a house, whoever read them.
  static List<String> air(Map r) => [
    if (r['temp_c10'] != null) '${Say.fixed(r['temp_c10'] as int, 1)}°C',
    if (r['humid'] != null) tr('আর্দ্রতা ${Say.number(r['humid'] as int)}%', 'humidity ${r['humid']}%'),
    if (r['ammonia_x10'] != null)
      tr(
        'অ্যামোনিয়া ${Say.fixed(r['ammonia_x10'] as int, 1)} ppm',
        'ammonia ${Say.fixed(r['ammonia_x10'] as int, 1)} ppm',
      ),
  ];

  /// A device that sends the air of a house by itself (F092).
  static ShelfRow sensor(Json r, {required String where, required String today}) => (
    icon: 'ui/thermometer-simple',
    title: '${r['name']}',
    under: [
      where,
      if (r['at'] == null)
        tr('এখনও কিছু পাঠায়নি', 'has sent nothing yet')
      else if (r['wrong'] == 'silent')
        tr('৩ ঘণ্টার বেশি খবর নেই', 'no word for more than 3 hours')
      else
        ...air(r['last'] as Map),
    ].join(', '),
    value: r['at'] == null ? null : _moment(r['at'] as int, today),
  );

  static String _moment(int at, String today) {
    final day = Calc.dhakaDate(utcSeconds: at), minute = (at ~/ 60 + 360) % 1440;
    final clock = Say.clock('${'${minute ~/ 60}'.padLeft(2, '0')}:${'${minute % 60}'.padLeft(2, '0')}');
    return day == today ? clock : '${Say.date(day)}, $clock';
  }

  /// What the one who sets up the device needs, to be sent on.
  static String sensorSetup({required String url, required String key}) => tr(
    'যন্ত্রটি এই ঠিকানায় POST করবে:\n$url\n\nHeader:\nAuthorization: Bearer $key\nContent-Type: application/json\n\nতথ্য, যেটি মাপে শুধু সেটি:\n{"temp_c": 30.5, "humidity": 65, "ammonia_ppm": 12}\n\n৫ থেকে ১৫ মিনিট পর পর পাঠালেই হবে।',
    'The device sends a POST to this address:\n$url\n\nHeader:\nAuthorization: Bearer $key\nContent-Type: application/json\n\nWhat it measures, and only that:\n{"temp_c": 30.5, "humidity": 65, "ammonia_ppm": 12}\n\nOnce in 5 to 15 minutes is enough.',
  );

  /// A desk keeps no animals: of the shelves there are its visits and its own money.
  static bool _reads(Json view, String b) => Clients.desk(view)
      ? switch (b) {
          'visit' => true,
          'lift' => _can(view, 'lift'),
          'parties' || 'statement' => _can(view, 'see.debts'),
          'loan' || 'machine' => _can(view, 'see.money'),
          'partner' => _can(view, 'farm.manage'),
          _ => false,
        }
      : _keeps(view, b);

  static bool _keeps(Json view, String b) => switch (b) {
    'visit' || 'lift' => false,
    'hand' || 'attend' => _can(view, 'accept') || _can(view, 'see.money'),
    'ill' => _can(view, 'daily') || _can(view, 'accept'),
    'paper' => _can(view, 'farm.manage'),
    'contract' => (_can(view, 'see.money') || _can(view, 'buy')) && _keepsBirds(view),
    'vaccines' => view['vaccinations'] != null,
    'medicines' => _can(view, 'see.health'),
    'care' || 'ration' => _list(view['animals']).isNotEmpty && (b == 'ration' || _can(view, 'look')),
    'sick' || 'inquiry' || 'advice' => _can(view, 'see.health') || _can(view, 'look'),
    'stock' || 'order' || 'recipe' || 'nutrient' => _can(view, 'buy'),
    'parties' || 'statement' => _can(view, 'see.debts'),
    'customer' => _can(view, 'sell') && _keepsCattle(view),
    'loan' || 'machine' || 'own' => _can(view, 'see.money'),
    'partner' => _can(view, 'farm.manage'),
    'plot' || 'silage' => _keepsCattle(view),
    _ => true,
  };

  static bool _keepsBirds(Json view) => ((view['farm'] as Json)['kinds'] as List? ?? const []).any(
    const {'broiler', 'sonali', 'layer', 'cock', 'duck', 'quail', 'turkey', 'pigeon'}.contains,
  );

  static bool _keepsCattle(Json view) => ((view['farm'] as Json)['kinds'] as List? ?? const []).any(
    const {'dairy', 'fattening', 'buffalo', 'goat', 'sheep'}.contains,
  );

  static List<({String shelf, List<String> books})> shelves(Json view) => [
    for (final MapEntry(:key, :value) in _shelves.entries)
      if (value.where((b) => _reads(view, b)).toList() case final books when books.isNotEmpty)
        (shelf: key, books: books),
  ];

  static String? _about(Json view, Json r) =>
      TaskWords.about(view, {'about': r['batch_id'] ?? r['animal_id'] ?? r['unit_id']}) ??
      _named(view, 'parties', r['party_id'])?['name'] as String?;

  static String _join(Iterable<String?> parts) => parts.nonNulls.where((p) => p.isNotEmpty).join(', ');

  /// One line of a book. What it holds was written by people; nothing here is worked out that they did not write.
  static ShelfRow line(Json view, Json r) {
    final kind = r['kind'] as String,
        today = view['today'] as String,
        on = Say.when(r['on'] as String, today),
        where = _about(view, r);
    final icon = book(kind).icon, until = r['until'] as String?;
    String taka(String k) => Say.taka(r[k] as int? ?? 0, short: true);
    ShelfRow row(String title, Iterable<String?> under, [String? value]) =>
        (icon: icon, title: title, under: _join(under), value: value);
    String? open() => r['open'] == true ? null : tr('শেষ', 'Over');
    return switch (kind) {
      'visitor' => row('${r['who']}', [
        Forms.word('visitor', '${r['what']}'),
        where,
        r['why'] as String?,
        if (r['other_farm'] == true) tr('অন্য খামার থেকে', 'came from another farm'),
        if (r['cleaned'] == false) tr('জীবাণুনাশক দেওয়া হয়নি', 'not disinfected'),
      ], on),
      'safety' => row(
        tr(
          '${Say.number(r['of'] as int)}টির মধ্যে ${Say.number(r['good'] as int)}টি ঠিক',
          '${r['good']} of ${r['of']} in order',
        ),
        [
          for (final e in (r['checks'] as Map).entries)
            if (e.value != true) tr('ঠিক নেই: ${Forms.check('${e.key}')}', 'Not so: ${Forms.check('${e.key}')}'),
        ],
        on,
      ),
      'isolate' => row(where ?? '', [
        Forms.word('isolate', '${r['why']}'),
        tr('${Say.date(r['on'] as String)} থেকে', 'since ${Say.date(r['on'] as String)}'),
        if (until != null) tr('${Say.date(until)} পর্যন্ত', 'until ${Say.date(until)}'),
        if (r['told'] != null) tr('জানানো হয়েছে: ${r['told']}', 'told: ${r['told']}'),
      ], open() ?? Say.days(Calc.ageDays(placedOn: r['on'] as String, on: today))),
      'power' => row(
        tr('${_hours(r['minutes'] as int)} বিদ্যুৎ ছিল না', 'No power for ${_hours(r['minutes'] as int)}'),
        [
          where,
          if (r['generator_min'] != null)
            tr('জেনারেটর ${_hours(r['generator_min'] as int)}', 'generator ${_hours(r['generator_min'] as int)}'),
          if (r['diesel_ml'] != null)
            tr('ডিজেল ${Units.litre(r['diesel_ml'] as int)}', 'diesel ${Units.litre(r['diesel_ml'] as int)}'),
        ],
        on,
      ),
      'air' => row(where ?? '', [
        ...air(r),
        if (r['temp_low'] is int && r['temp_low'] != r['temp_high'])
          tr(
            'সারা দিনে ${Say.fixed(r['temp_low'] as int, 1)} থেকে ${Say.fixed(r['temp_high'] as int, 1)}°C',
            '${Say.fixed(r['temp_low'] as int, 1)} to ${Say.fixed(r['temp_high'] as int, 1)}°C that day',
          ),
        r['sensor'] as String?,
      ], on),
      'waste' => row('${Forms.word('waste', '${r['what']}')}, ${Forms.word('way', '${r['way']}')}', [
        where,
        if (r['g'] != null) Units.kg(r['g'] as int),
        if (r['count'] != null) tr('${Say.number(r['count'] as int)}টি', '${r['count']}'),
      ], on),
      'sick' => row(where ?? '', [for (final s in r['signs'] as List) Forms.sign('$s')], open() ?? on),
      'inquiry' => row(where ?? '', [
        '${r['seen']}',
        if (r['result'] != null)
          tr('ফল: ${r['result']}', 'result: ${r['result']}')
        else if (r['sent_on'] != null)
          tr(
            'নমুনা পাঠানো ${Say.date(r['sent_on'] as String)}, ফল আসেনি',
            'sample sent ${Say.date(r['sent_on'] as String)}, no result yet',
          ),
      ], open() ?? on),
      'advice' => row('${r['text']}', [r['by'] as String?, where], open() ?? on),
      'plot' => row('${r['name']}', [
        r['crop'] as String?,
        if (r['area_x100'] != null)
          tr('${Units.plain(r['area_x100'] as int, 2)} শতক', '${Units.plain(r['area_x100'] as int, 2)} decimals'),
        if (_list(r['cuts']).lastOrNull case final Json last)
          tr('শেষ কাটায় ${Units.kg(last['g'] as int)}', 'last cut ${Units.kg(last['g'] as int)}'),
      ], until == null ? null : Say.when(until, today)),
      'silage' => row('${r['name']}', [
        Units.kg(r['g'] as int),
        if (r['opened_on'] != null)
          tr('${Say.date(r['opened_on'] as String)} খোলা হয়েছে', 'opened ${Say.date(r['opened_on'] as String)}'),
      ], r['opened_on'] != null || until == null ? null : Say.when(until, today)),
      'ration' => row('${r['name']}', [
        Forms.word('ration', '${r['for']}'),
        for (final l in _list(r['lines'])) l['name'] as String,
      ]),
      'recipe' => row('${r['name']}', [
        for (final l in _list(r['lines']))
          '${_named(view, 'items', l['item_id'])?['name'] ?? ''} ${Units.kg(l['g'] as int)}',
      ]),
      'nutrient' => row('${_named(view, 'items', r['item_id'])?['name'] ?? ''}', [
        for (final n in Forms.nutrients)
          if ((r['values'] as Map)[n] case final int v)
            n == 'energy' ? Say.number(v) : '${Forms.nutrient(n)} ${Units.plain(v, 2)}%',
      ]),
      'order' => row(where ?? tr('অর্ডার', 'Order'), [
        for (final l in _list(r['lines']))
          '${l['name']} ${Forms.amount(_named(view, 'items', l['item_id']), l['qty'] as int)}',
        if (_short(r) > 0) tr('${Say.number(_short(r))}টি কম এসেছে', '${_short(r)} came short'),
      ], open() ?? (until == null ? on : Say.when(until, today))),
      'statement' => row(where ?? '', [
        tr('${Say.number(_list(r['lines']).length)}টি লাইন', '${_list(r['lines']).length} lines'),
      ], on),
      'customer' => row(where ?? '', [
        if (r['am_ml'] != 0) tr('সকালে ${Units.litre(r['am_ml'] as int)}', 'morning ${Units.litre(r['am_ml'] as int)}'),
        if (r['pm_ml'] != 0)
          tr('বিকালে ${Units.litre(r['pm_ml'] as int)}', 'evening ${Units.litre(r['pm_ml'] as int)}'),
      ], open() ?? taka('price_p')),
      'contract' => row(
        where ?? '',
        [
          _named(view, 'parties', r['party_id'])?['name'] as String?,
          if (r['fee_p'] is int) tr('কেজিতে ${taka('fee_p')}', '${taka('fee_p')} a kg'),
          for (final s in _list(r['steps'])) Contracts.step(s),
          if (Contracts.feed(r) > 0)
            tr('কোম্পানির খাদ্য ${Units.kg(Contracts.feed(r))}', 'feed of the company ${Units.kg(Contracts.feed(r))}'),
          if (r['open'] == true && Contracts.ours(view, r) != null) tr('পাওনা আনুমানিক', 'an estimate until now'),
        ],
        switch (r['settled'] ?? Contracts.ours(view, r)) {
          final Map m => Say.taka(m['amount_p'] as int, short: true),
          _ => null,
        },
      ),
      'visit' => row(_client(view, r), [
        r['flock'] as String?,
        if (r['avg_g'] is int) tr('ওজন ${Units.kg(r['avg_g'] as int)}', 'weight ${Units.kg(r['avg_g'] as int)}'),
        if (r['dead'] is int) tr('মৃত ${Say.number(r['dead'] as int)}', '${r['dead']} dead'),
        r['seen'] as String?,
        if (r['advice'] != null) tr('বলা হয়েছে: ${r['advice']}', 'told: ${r['advice']}'),
        if (until != null && r['open'] == true)
          tr('আবার যাবেন ${Say.when(until, today)}', 'next visit ${Say.when(until, today)}'),
      ], on),
      'lift' => row(_client(view, r), [
        r['flock'] as String?,
        tr('${Say.number(r['birds'] as int)}টি', '${Say.number(r['birds'] as int)} birds'),
        if (r['g'] is int) Units.kg(r['g'] as int),
        r['vehicle'] as String?,
        r['buyer'] as String?,
      ], open() ?? (until == null ? on : Say.when(until, today))),
      'hand' => () {
        final h = Staff.line(view, r);
        return row('${r['name']}', h.under, open() ?? h.value);
      }(),
      'attend' => () {
        final marks = (r['marks'] as Map).cast<String, int>();
        String? name(String id) => Staff.hand(view, id)?['name'] as String?;
        return row(
          tr(
            '${Say.number(marks.values.where((m) => m > 0).length)} জন এসেছেন',
            '${marks.values.where((m) => m > 0).length} came',
          ),
          [
            for (final e in marks.entries)
              if (e.value == 0)
                tr('আসেননি: ${name(e.key) ?? ''}', 'away: ${name(e.key) ?? ''}')
              else if (e.value == 1)
                tr('আধা দিন: ${name(e.key) ?? ''}', 'half a day: ${name(e.key) ?? ''}'),
          ],
          on,
        );
      }(),
      'ill' => row('${r['who']}', [
        r['fever'] == true ? tr('জ্বর আছে', 'has a fever') : tr('জ্বর নেই', 'no fever'),
        if (r['near'] == true) tr('অসুস্থ বা মৃত পাখি বা পশু ধরেছেন', 'touched ill or dead birds or animals'),
        if (r['told'] != null) tr('জানানো হয়েছে: ${r['told']}', 'told: ${r['told']}'),
      ], open() ?? on),
      'paper' => row(
        '${r['name']}',
        [
          if (r['what'] != 'other') Forms.word('paper', '${r['what']}'),
          if (r['number'] != null) tr('নম্বর ${r['number']}', 'number ${r['number']}'),
          r['office'] as String?,
          if (until != null) tr('মেয়াদ ${Say.date(until)}', 'good until ${Say.date(until)}'),
        ],
        open() ??
            switch (until == null ? null : Calc.ageDays(placedOn: today, on: until)) {
              null => null,
              final int n when n < 0 => tr('মেয়াদ শেষ', 'Ended'),
              final int n => tr('আর ${Say.days(n)}', '${Say.days(n)} left'),
            },
      ),
      'own' => row(Forms.word('own', '${r['what']}'), [on, where, r['note'] as String?], taka('amount_p')),
      'loan' => row(
        where ?? '',
        [
          tr('মোট ${taka('amount_p')}', 'of ${taka('amount_p')}'),
          if ((r['interest_p'] as int? ?? 0) > 0)
            tr('সুদ দিয়েছেন ${taka('interest_p')}', 'interest paid ${taka('interest_p')}'),
          if (_due(r) case (final day, final p))
            tr(
              'পরের কিস্তি ${Say.date(day)}, ${Say.taka(p, short: true)}',
              'next ${Say.date(day)}, ${Say.taka(p, short: true)}',
            ),
        ],
        open() ??
            tr(
              'বাকি ${Say.taka((r['amount_p'] as int) - (r['paid_p'] as int), short: true)}',
              '${Say.taka((r['amount_p'] as int) - (r['paid_p'] as int), short: true)} open',
            ),
      ),
      'machine' => row('${r['name']}', [
        Forms.word('machine', '${r['what']}'),
        where,
        tr(
          'মাসে ক্ষয় ${Say.taka(Calc.ratio([(r['price_p'] as int) - (r['end_p'] as int? ?? 0)], [r['months'] as int]), short: true)}',
          'wears ${Say.taka(Calc.ratio([(r['price_p'] as int) - (r['end_p'] as int? ?? 0)], [r['months'] as int]), short: true)} a month',
        ),
      ], taka('price_p')),
      'partner' => row('${r['name']}', [
        tr('দিয়েছেন ${taka('in_p')}', 'put in ${taka('in_p')}'),
        tr('তুলেছেন ${taka('out_p')}', 'took out ${taka('out_p')}'),
      ], '${Units.plain(r['share_x100'] as int, 2)}%'),
      _ => row('${r['name'] ?? ''}', [where], on),
    };
  }

  static String _client(Json view, Json r) =>
      Clients.find(view, r['grant_id'])?['name'] as String? ?? tr('এখন দেখার অনুমতি নেই', 'No longer open to you');

  static String _hours(int min) => min < 60
      ? tr('${Say.number(min)} মিনিট', '$min minutes')
      : tr(
          '${Say.number(min ~/ 60)} ঘণ্টা${min % 60 == 0 ? '' : ' ${Say.number(min % 60)} মিনিট'}',
          '${min ~/ 60} h${min % 60 == 0 ? '' : ' ${min % 60} min'}',
        );

  static int _short(Json order) =>
      _list(order['lines']).where((l) => l['got'] != null && (l['got'] as int) < (l['qty'] as int)).length;

  /// The first instalment that is not paid in full, and what is missing of it.
  static (String, int)? _due(Json loan) {
    var paid = (loan['paid_p'] as int) + (loan['interest_p'] as int);
    for (final d in [..._list(loan['dues'])]..sort((a, b) => (a['on'] as String).compareTo(b['on'] as String))) {
      paid -= d['p'] as int;
      if (paid < 0) return (d['on'] as String, -paid < (d['p'] as int) ? -paid : d['p'] as int);
    }
    return null;
  }

  /// What can be done next with a line: another form, with what it is about.
  static List<({String icon, String words, String type, Json given})> next(Json view, Json r) => [
    for (final (icon, words, type, given) in switch (r['kind']) {
      'loan' when r['open'] == true => [
        ('ui/coins', tr('কিস্তি দিন', 'Pay an instalment'), 'loan.pay', {'id': r['id']}),
      ],
      'contract' when r['open'] == true => () {
        // When the birds are gone, the settlement is what comes next.
        final things = (
              'farm/feed-sack',
              tr('কোম্পানির খাদ্য এলো বা গেল', 'Feed of the company'),
              'contract.give',
              {'id': r['id']},
            ),
            settle = (
              'ui/receipt',
              tr('কোম্পানির হিসাব মেলান', 'Settle with the company'),
              'contract.settle',
              _settleWith(view, r),
            );
        final left = (_named(view, 'batches', r['batch_id'])?['figures'] as Map?)?['left'];
        return left == 0 ? [settle, things] : [things, settle];
      }(),
      'hand' when r['open'] == true => [
        ('ui/hand-coins', tr('বেতন দিন', 'Pay the wage'), 'wage.pay', Staff.wage(view, r)),
        ('ui/coins', tr('অগ্রিম দিন', 'Give an advance'), 'wage.pay', {'id': r['id'], 'what': 'advance'}),
        if (Staff.batches(view).isNotEmpty)
          ('ui/coins', tr('ব্যাচ বোনাস দিন', 'Give a bonus'), 'wage.pay', {'id': r['id'], 'what': 'bonus'}),
      ],
      'partner' => [
        ('ui/coins', tr('টাকা দিলেন বা তুললেন', 'Put in or took out'), 'partner.move', {'id': r['id']}),
      ],
      'plot' => [
        ('farm/grass', tr('ঘাস কাটা হয়েছে', 'It was cut'), 'plot.cut', {'id': r['id']}),
      ],
      'recipe' => [
        (
          'farm/feed-sack',
          tr('এই রেসিপিতে মেশান', 'Mix this'),
          'feed.mix',
          {
            'item_id': r['item_id'], 'lines': r['lines'],
            'made_g': [for (final l in _list(r['lines'])) l['g'] as int].fold<int>(0, (a, b) => a + b), //
          },
        ),
      ],
      'sick' when r['open'] == true => [
        (
          'farm/syringe',
          tr('ওষুধ দেওয়া হলে লিখুন', 'Write the medicine'),
          'treatment.save',
          {
            'about': r['batch_id'] ?? r['animal_id'],
            'reason': [for (final s in r['signs'] as List) Forms.sign('$s')].join(', '), //
          },
        ),
        (
          'ui/lock-key',
          tr('আলাদা রাখুন', 'Keep apart'),
          'isolate.save',
          {'about': r['batch_id'] ?? r['animal_id'], 'why': 'sick'},
        ),
      ],
      _ => const <(String, String, String, Json)>[],
    })
      if (Forms.may(view, type)) (icon: icon, words: words, type: type, given: given),
  ];

  /// What we know already is filled in; the farmer puts the figures of the company in its place.
  static Json _settleWith(Json view, Json r) {
    final ours = Contracts.ours(view, r);
    return {
      'id': r['id'],
      if (ours != null)
        for (final k in const ['birds', 'weight_g', 'fee_p', 'bonus_p', 'cut_p'])
          if ((ours[k] as int) > 0) k: ours[k],
      if (ours != null && (ours['feed_g'] as int) > 0) 'feed_g': ours['feed_g'],
    };
  }

  /// The form of this line filled with what stands there. A loan and a machine moved money, so they are corrected and not rewritten.
  static Json? again(Json view, Json r) {
    final type = '${r['kind']}.save';
    if (const {'loan', 'machine'}.contains(r['kind']) ||
        (r['kind'] == 'contract' && r['open'] != true) ||
        !Forms.may(view, type)) {
      return null;
    }
    return {
      for (final e in r.entries)
        if (!{
          'kind',
          'on',
          if (r['kind'] != 'contract') 'batch_id',
          'animal_id',
          'good',
          'of',
          'cuts',
          'in_p',
          'out_p',
          'open',
          'ended_on',
          'end_note',
          'gave',
          'settled',
          'ours',
          'advance_p',
          'paid',
          if (r['kind'] == 'attend') 'id',
        }.contains(e.key))
          e.key: e.value,
      if (r['kind'] != 'contract') 'about': ?(r['batch_id'] ?? r['animal_id']),
    };
  }

  static bool ends(Json view, Json r) =>
      r['open'] == true &&
      !const {'loan', 'machine', 'partner', 'attend'}.contains(r['kind']) &&
      Forms.may(view, '${r['kind']}.save') &&
      _can(view, 'daily');

  /// What goes to the vet (F080): who, since when, how many, and what was seen. No disease and no medicine is guessed.
  static String forVet(Json view, Json r) {
    final batch = _named(view, 'batches', r['batch_id']),
        f = batch?['figures'] as Map?,
        today = view['today'] as String;
    final days = [
          for (final d in _list(batch?['days']))
            if (d['written'] == true) d,
        ],
        last = days.isEmpty ? null : days.last;
    final cures = _list(view['holds'])
        .where((h) => h['medicine'] != null && (h['batch_id'] ?? h['animal_id']) == (r['batch_id'] ?? r['animal_id']));
    return [
      '${(view['farm'] as Map)['name']}: ${_about(view, r) ?? ''}',
      if (f != null)
        tr(
          'বয়স ${Say.days(f['age_days'] as int)}, আছে ${Say.number(f['left'] as int)}টি, মোট মরেছে ${Say.number(f['dead'] as int)}টি',
          'Age ${Say.days(f['age_days'] as int)}, ${Say.number(f['left'] as int)} birds, ${Say.number(f['dead'] as int)} died so far',
        ),
      '${tr('যা দেখা যাচ্ছে', 'What is seen')}: ${[for (final s in r['signs'] as List? ?? const []) Forms.sign('$s')].join(', ')}${r['seen'] ?? ''}',
      if (r['since'] != null) tr('${Say.date(r['since'] as String)} থেকে', 'Since ${Say.date(r['since'] as String)}'),
      if (r['count'] != null) tr('${Say.number(r['count'] as int)}টির', '${r['count']} of them'),
      if (last != null)
        '${Say.when(last['on'] as String, today)}: ${tr('মরেছে ${Say.number(last['dead'] as int? ?? 0)}, খাদ্য ${Units.kg(last['feed_g'] as int? ?? 0)}', 'died ${last['dead'] ?? 0}, feed ${Units.kg(last['feed_g'] as int? ?? 0)}')}${last['water_ml'] == null ? '' : ', ${tr('পানি', 'water')} ${Units.litre(last['water_ml'] as int)}'}',
      for (final h in cures)
        '${tr('ওষুধ', 'Medicine')}: ${h['medicine']}, ${Say.date(h['starts_on'] as String)}–${Say.date(h['last_dose_on'] as String)}',
      if (r['note'] != null) '${r['note']}',
    ].join('\n');
  }

  /// An order to send to the dealer (F098).
  static String forDealer(Json view, Json r) => [
    '${(view['farm'] as Map)['name']}, ${tr('অর্ডার', 'order')} ${Say.date(r['on'] as String)}',
    for (final l in _list(r['lines']))
      '• ${l['name']}: ${Forms.amount(_named(view, 'items', l['item_id']), l['qty'] as int)}',
    if (r['until'] != null)
      tr('দরকার ${Say.date(r['until'] as String)}-এর মধ্যে', 'Needed by ${Say.date(r['until'] as String)}'),
    if (r['note'] != null) '${r['note']}',
  ].join('\n');

  /// A polite word about an open debt (F106). The person sends it from their own phone.
  static String reminder(Json view, Json party) => tr(
    'আসসালামু আলাইকুম ${party['name']}। ${(view['farm'] as Map)['name']}-এর হিসাবে আপনার কাছে ${Say.taka(party['owes_us_p'] as int, short: true)} বাকি আছে। সুবিধামতো দিলে উপকার হয়। হিসাবে কিছু না মিললে জানাবেন।',
    'Dear ${party['name']}, by the book of ${(view['farm'] as Map)['name']} ${Say.taka(party['owes_us_p'] as int, short: true)} is still open. Please pay when it suits you, and tell us if your book differs.',
  );

  /// A vaccine as a line: when, for whom, and by whose word.
  static ShelfRow vaccine(Json view, Json v) {
    final today = view['today'] as String, done = v['state'] == 'done', until = v['until_on'] as String?;
    return (
      icon: 'farm/vial',
      title: '${v['name']}',
      under: _join([
        _about(view, v) ?? (v['species'] == null ? null : tr('পুরো পাল', 'The whole herd')),
        v['way'] as String?,
        if (done) ...[
          if (v['count'] != null) tr('${Say.number(v['count'] as int)}টিকে', '${v['count']} given'),
          if (v['lot_no'] != null) tr('ভায়াল ${v['lot_no']}', 'vial ${v['lot_no']}'),
          if (v['cold'] == false) tr('ঠান্ডায় ছিল না', 'was not kept cold'),
          v['given_by'] as String?,
        ],
        if (v['state'] == 'skipped') tr('দেওয়া হয়নি: ${v['reason']}', 'left out: ${v['reason']}'),
        if (v['state'] == 'due') tr('সূত্র: ${v['source']}', 'source: ${v['source']}'),
      ]),
      value: done || v['state'] == 'skipped'
          ? Say.when(v['done_on'] as String, today)
          : (until == null || until == v['due_on']
                ? Say.when(v['due_on'] as String, today)
                : '${Say.date(v['due_on'] as String)} – ${Say.date(until)}'),
    );
  }

  /// Vials for the birds that are there: an opened vial is used up (F075).
  static int? vials(Json view, Json v, Json item) {
    final left = (_named(view, 'batches', v['batch_id'])?['figures'] as Map?)?['left'] as int?,
        pack = item['pack'] as int?;
    return left == null || pack == null ? null : (left + pack - 1) ~/ pack;
  }

  static ShelfRow medicine(Json view, Json h) {
    final ends = [
      for (final (p, words) in [('meat', tr('মাংস', 'meat')), ('milk', tr('দুধ', 'milk')), ('egg', tr('ডিম', 'eggs'))])
        if (Calc.withdrawal(lastDose: h['last_dose_on'] as String, days: h['${p}_days'] as int?).heldThrough
            case final String day)
          if (day.compareTo(view['today'] as String) >= 0)
            tr('$words ${Say.date(day)} পর্যন্ত বন্ধ', 'no $words through ${Say.date(day)}'),
    ];
    final unknown = ['meat', 'milk', 'egg'].every((p) => h['${p}_days'] == null);
    return (
      icon: 'farm/syringe',
      title: '${h['medicine'] ?? tr('ওষুধ', 'Medicine')}',
      under: _join([
        _about(view, h),
        h['reason'] as String?,
        h['dose'] as String?,
        if (h['antibiotic'] == true) tr('অ্যান্টিবায়োটিক', 'antibiotic'),
        if (unknown) tr('কত দিন বিক্রি বন্ধ জানা নেই, ডাক্তারকে জিজ্ঞেস করুন', 'period not known, ask the vet'),
        ...ends,
      ]),
      value: Say.when(h['last_dose_on'] as String, view['today'] as String),
    );
  }
}
