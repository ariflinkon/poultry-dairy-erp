import 'birds.dart';
import 'calc.dart';
import 'dealers.dart';
import 'herd.dart';
import 'kinds.dart';
import 'plan.dart';
import 'said.dart';
import 'staff.dart';
import 'text.dart';
import 'today.dart';

/// One question of a form. The phone and the web draw the same questions, each in its own way.
class Ask {
  const Ask(
    this.key,
    this.title,
    this.kind, {
    this.must = false,
    this.unit = '',
    this.places = 0,
    this.icon,
    this.hint,
    this.choices = const [],
    this.of,
    this.lines = const [],
    this.when,
    this.least = 0,
  });

  /// The field of the entry. 'about' becomes batch_id or animal_id, 'pay' becomes paid_p, account and party_id.
  final String key, title;

  /// text, long, number, qty (in the unit of the thing named by [of]), pick, many, yes, checks, day (up to today),
  /// ahead (from today), any (both), party, unit, batch, animal, about, animals, item, pay, lines, choose (one of a longer list).
  final String kind;
  final bool must;
  final String unit;
  final int places, least;
  final String? icon, hint;
  final List<({String value, String words, String? icon})> choices;

  /// Of a party its kind, of a thing its kind in the store, of a quantity the field with the thing, of a payment the amount.
  final String? of;
  final List<Ask> lines;

  /// Asked only when another answer is one of these; with an empty list, when it is given at all.
  final (String, List<Object?>)? when;

  bool asked(Json answers) => switch (when) {
    null => true,
    (final k, []) => answers[k] != null,
    (final k, final wanted) => wanted.contains(answers[k]),
  };

  Json toJson() => {
    'key': key, 'title': title, 'kind': kind, 'must': must, 'unit': unit, 'places': places, 'icon': icon, 'hint': hint,
    'choices': [
      for (final c in choices) {'value': c.value, 'words': c.words, 'icon': c.icon},
    ],
    'of': of, 'lines': [for (final l in lines) l.toJson()], 'least': least, //
  };
}

class EntryForm {
  const EntryForm(
    this.type,
    this.can,
    this.icon,
    this.title,
    this.asks, {
    this.words,
    this.id = true,
    this.dated = true,
  });

  final String type, can, icon, title;

  /// What to know before writing.
  final String? words;
  final List<Ask> asks;

  /// The line gets an id of its own, so that it can be changed later.
  final bool id, dated;

  Json toJson() => {
    'type': type, 'can': can, 'icon': icon, 'title': title, 'words': words, 'dated': dated,
    'asks': [for (final a in asks) a.toJson()], //
  };
}

/// Every form of health, the store, the small books and money.
abstract final class Forms {
  static ({String value, String words, String? icon}) _c(String value, String words, [String? icon]) =>
      (value: value, words: words, icon: icon);

  static String get _optional => tr('না লিখলেও চলে', 'Optional');
  static String get taka => tr('টাকা', 'taka');
  static String get _kg => tr('কেজি', 'kg');
  static String get _litre => tr('লিটার', 'litres');
  static String get _days => tr('দিন', 'days');

  static Ask _note([int lines = 1]) =>
      Ask('note', tr('মনে রাখার কথা', 'Note'), lines > 1 ? 'long' : 'text', hint: _optional);
  static Ask _money(String key, String title, {bool must = false, String? hint}) =>
      Ask(key, title, 'number', unit: taka, places: 2, icon: 'ui/coins', must: must, hint: hint, least: must ? 1 : 0);
  static Ask _source(String key, String title) =>
      Ask(key, title, 'text', must: true, hint: tr('যেমন: ডাক্তারের নাম, লেবেল', 'Such as the vet, the label'));

  /// The approved list of the super admin, when there is one. A line that is chosen fills in the answers below it.
  static List<Ask> _known(Json view, String of, String title) => [
    if (((view['known'] as Map?)?[of] as List? ?? const []).isNotEmpty)
      Ask(
        'known',
        title,
        'known',
        of: of,
        hint: tr(
          'বেছে নিলে নিচের ঘরগুলো সূত্রসহ ভরে যাবে',
          'Choose one and the fields below fill in, with their source',
        ),
      ),
  ];

  static List<Json> known(Json view, String of) => ((view['known'] as Map?)?[of] as List? ?? const []).cast<Json>();

  /// What a line of the list writes into the form. What the list does not say becomes empty, because unknown is not zero.
  static Json fill(Json view, String type, String id) {
    final medicine = type == 'treatment.save',
        line = known(view, medicine ? 'medicine' : 'nutrient').where((k) => k['id'] == id).firstOrNull;
    if (line == null) return {'known': null};
    final values = line['values'] as Map;
    return {
      'known': id,
      if (medicine) ...{
        'medicine': [line['name'], line['maker']].nonNulls.join(', '),
        for (final k in const ['antibiotic', 'meat_days', 'milk_days', 'egg_days']) k: values[k],
        'period_source': ['meat_days', 'milk_days', 'egg_days'].any((k) => values[k] != null) ? line['source'] : null,
      } else ...{
        for (final n in nutrients) 'values.$n': values[n],
        'most_x10': values['most_x10'],
        'source': line['source'],
      },
    };
  }

  static Ask get _account => Ask(
    'account',
    tr('কোন হাতে', 'Which purse'),
    'pick',
    choices: [for (final p in MoneyWords.purses) _c(p, MoneyWords.purse(p))], //
  );

  static const safety = ['footbath', 'shoes', 'rats', 'wild_birds', 'fence', 'dead_out', 'water_clean', 'visitors'];

  static String check(String c) => switch (c) {
    'footbath' => tr('ফুটবাথে তাজা জীবাণুনাশক আছে', 'The footbath is fresh'),
    'shoes' => tr('শেডের জন্য আলাদা জুতা', 'Shoes of its own for each shed'),
    'rats' => tr('ইঁদুর বা ইঁদুরের গর্ত নেই', 'No rats and no holes of rats'),
    'wild_birds' => tr('বুনো পাখি ঢুকতে পারে না', 'Wild birds cannot get in'),
    'fence' => tr('বেড়া, জাল ও দরজা ঠিক', 'Fence, net and door are whole'),
    'dead_out' => tr('মৃত পাখি বা পশু সরানো', 'The dead are taken away'),
    'water_clean' => tr('পানির ট্যাংক ও পাত্র পরিষ্কার', 'Water tank and drinkers are clean'),
    _ => tr('বাইরের লোকের নাম খাতায় লেখা', 'Visitors are in the book'),
  };

  /// What can be seen, for the vet. No name of any disease.
  static const _birdSigns = ['heat', 'weak', 'legs', 'belly', 'droppings', 'breathing', 'injury'];
  static const _herdSigns = [
    'eats_less', 'milk_less', 'hot', 'lying', 'limps', 'dung', 'bloat', 'cough', 'nose', 'mouth', 'skin', 'udder', //
  ];

  static String sign(String s) => switch (s) {
    'eats_less' => tr('কম খায়, জাবর কাটে না', 'Eats less, no cud'),
    'milk_less' => tr('দুধ হঠাৎ কম', 'Suddenly less milk'),
    'hot' => tr('গা গরম', 'Hot to the touch'),
    'lying' => tr('শুয়ে থাকে, উঠতে চায় না', 'Lies down and does not get up'),
    'limps' => tr('খুঁড়িয়ে হাঁটে', 'Limps'),
    'dung' => tr('পাতলা বা রক্ত পায়খানা', 'Loose or bloody dung'),
    'bloat' => tr('পেট ফোলা', 'Swollen belly'),
    'cough' => tr('কাশি, শ্বাসকষ্ট', 'Cough, trouble breathing'),
    'nose' => tr('নাক বা চোখ দিয়ে পানি', 'Nose or eyes run'),
    'mouth' => tr('মুখে ঘা বা লালা', 'Sores in the mouth, drooling'),
    'skin' => tr('চামড়ায় গুটি বা ঘা', 'Lumps or sores on the skin'),
    'udder' => tr('ওলান ফোলা বা শক্ত', 'Udder swollen or hard'),
    _ => Birds.sign(s),
  };

  static String signIcon(String s) => switch (s) {
    'eats_less' => 'farm/hay',
    'milk_less' => 'farm/milk-can',
    'hot' => 'ui/thermometer-simple',
    'lying' || 'limps' => 'farm/cow',
    'dung' => 'farm/dung',
    'bloat' => 'farm/belly',
    'cough' => 'ui/wind',
    'nose' => 'ui/drop',
    'mouth' || 'skin' => 'ui/first-aid-kit',
    'udder' => 'farm/drinker',
    _ => Birds.signIcon(s),
  };

  static const nutrients = ['energy', 'protein', 'fibre', 'calcium', 'phosphorus', 'lysine', 'methionine', 'dry'];

  static String nutrient(String n) => switch (n) {
    'energy' => tr('শক্তি (কিলোক্যালরি/কেজি)', 'Energy (kcal/kg)'),
    'protein' => tr('আমিষ', 'Protein'),
    'fibre' => tr('আঁশ', 'Fibre'),
    'calcium' => tr('ক্যালসিয়াম', 'Calcium'),
    'phosphorus' => tr('ফসফরাস', 'Phosphorus'),
    'lysine' => tr('লাইসিন', 'Lysine'),
    'methionine' => tr('মিথিওনিন', 'Methionine'),
    _ => tr('শুকনা অংশ', 'Dry matter'),
  };

  static String word(String key, String value) => switch ('$key:$value') {
    'paper:registration' => tr('খামার নিবন্ধন', 'Registration of the farm'),
    'paper:licence' => tr('ট্রেড লাইসেন্স', 'Trade licence'),
    'paper:permit' => tr('অনুমতি বা ছাড়পত্র', 'Permit'),
    'paper:insurance' => tr('বিমা', 'Insurance'),
    'paper:test' => tr('পরীক্ষার সনদ', 'Certificate of a test'),
    'visitor:person' => tr('মানুষ', 'A person'),
    'visitor:vehicle' => tr('গাড়ি', 'A vehicle'),
    'visitor:trays' => tr('ডিমের ট্রে', 'Egg trays'),
    'isolate:new' => tr('নতুন এসেছে', 'New here'),
    'isolate:sick' => tr('অসুস্থ', 'Sick'),
    'isolate:suspect' => tr('রোগের সন্দেহ', 'A disease is suspected'),
    'waste:dung' || 'sale:dung' => tr('গোবর', 'Dung'),
    'waste:litter' || 'sale:litter' => tr('লিটার', 'Litter'),
    'waste:dead' => tr('মৃত পাখি বা পশু', 'Dead birds or animals'),
    'sale:bags' => tr('খালি বস্তা', 'Empty bags'),
    'sale:grass' => tr('ঘাস বা খড়', 'Grass or straw'),
    'way:buried' => tr('পুঁতে ফেলা', 'Buried'),
    'way:burnt' => tr('পোড়ানো', 'Burnt'),
    'way:compost' => tr('সার বানানো', 'Compost'),
    'way:biogas' => tr('বায়োগ্যাস', 'Biogas'),
    'way:field' => tr('জমিতে দেওয়া', 'On the field'),
    'way:sold' => tr('বিক্রি', 'Sold'),
    'way:given' => tr('কাউকে দেওয়া', 'Given away'),
    'why:wet' => tr('ভিজে নষ্ট', 'Wet and spoiled'),
    'why:rats' => tr('ইঁদুর', 'Rats'),
    'why:torn' => tr('ছেঁড়া বস্তা', 'Torn bags'),
    'why:expired' => tr('মেয়াদ শেষ', 'Out of date'),
    'why:wrong' => tr('আগের লেখায় ভুল', 'Written wrong before'),
    'why:unknown' => tr('জানা নেই', 'Not known'),
    'own:labour' => tr('পরিবারের শ্রম', 'Work of the family'),
    'own:eggs' => tr('ডিম খাওয়া', 'Eggs eaten'),
    'own:milk' => tr('দুধ খাওয়া', 'Milk drunk'),
    'own:birds' => tr('মুরগি খাওয়া', 'Birds eaten'),
    'care:worms' => tr('কৃমিনাশক', 'Against worms'),
    'care:hooves' => tr('খুর কাটা', 'Hooves trimmed'),
    'machine:machine' => tr('যন্ত্র', 'Machine'),
    'machine:building' => tr('শেড বা ঘর', 'Shed or building'),
    'machine:vehicle' => tr('গাড়ি', 'Vehicle'),
    'item:feed' => tr('খাদ্য', 'Feed'),
    'item:medicine' => tr('ওষুধ', 'Medicine'),
    'item:vaccine' => tr('টিকা', 'Vaccine'),
    'item:semen' => tr('বীজ', 'Semen'),
    'party:dealer' => tr('ডিলার', 'Dealer'),
    'party:hatchery' => tr('হ্যাচারি', 'Hatchery'),
    'party:buyer' => tr('ক্রেতা', 'Buyer'),
    'party:lender' => tr('ঋণদাতা', 'Lender'),
    'party:company' => tr('কোম্পানি', 'Company'),
    'party:technician' => tr('টেকনিশিয়ান', 'Technician'),
    'party:vet' => tr('ডাক্তার', 'Vet'),
    'party:centre' => tr('দুধ সংগ্রহ কেন্দ্র', 'Milk centre'),
    'ration:milking' => tr('দুধের গাভী', 'Cows in milk'),
    'ration:dry' => tr('দুধ শুকনো গাভী', 'Dry cows'),
    'ration:heifer' => tr('বকনা', 'Heifers'),
    'ration:calf' => tr('বাছুর', 'Calves'),
    'ration:fattening' => tr('মোটাতাজা', 'Fattening'),
    'ration:bull' => tr('ষাঁড়', 'Bulls'),
    _ => tr('অন্যান্য', 'Other'),
  };

  static List<({String value, String words, String? icon})> _words(String key, List<String> values) => [
    for (final v in values) _c(v, word(key, v)),
  ];

  static const _items = ['feed', 'medicine', 'vaccine', 'semen', 'other'];

  /// The unit in which something of the store is written.
  static ({String unit, int places}) measure(Json? item) => switch (item?['kind']) {
    'feed' => (unit: _kg, places: 3),
    'vaccine' => (unit: tr('ডোজ', 'doses'), places: 0),
    'semen' => (unit: tr('স্ট্র', 'straws'), places: 0),
    'medicine' => (unit: tr('মিলি, গ্রাম বা পিস', 'ml, g or pieces'), places: 0),
    _ => (unit: tr('পিস', 'pieces'), places: 0),
  };

  static String amount(Json? item, int qty) {
    if (item?['kind'] == 'feed') return Units.kg(qty);
    return '${Say.number(qty)} ${measure(item).unit}';
  }

  static final _types = <String, EntryForm Function(Json view)>{
    'visitor.save': (_) =>
        EntryForm('visitor.save', 'daily', 'ui/users-three', tr('কে বা কী ঢুকল', 'Who or what came in'), [
          Ask(
            'what',
            tr('কী এসেছে?', 'What came?'),
            'pick',
            must: true,
            choices: _words('visitor', ['person', 'vehicle', 'trays']),
          ),
          Ask('who', tr('নাম বা গাড়ির নম্বর', 'Name, or number of the vehicle'), 'text', must: true),
          Ask('other_farm', tr('আগে অন্য খামারে গিয়েছিল?', 'Was it at another farm before?'), 'yes'),
          Ask('cleaned', tr('জীবাণুনাশক দেওয়া হয়েছে?', 'Was it disinfected?'), 'yes'),
          Ask('why', tr('কেন এসেছে', 'What for'), 'text', hint: _optional),
          Ask('unit_id', tr('কোন শেডে', 'Which shed'), 'unit'),
        ]),
    'safety.save': (_) => EntryForm(
      'safety.save',
      'daily',
      'ui/list-checks',
      tr('সপ্তাহের নিরাপত্তা তালিকা', 'Safety list of the week'),
      [
        Ask(
          'checks',
          tr('ঘুরে দেখে লিখুন', 'Walk round and write'),
          'checks',
          must: true,
          choices: [for (final c in safety) _c(c, check(c))],
        ),
        Ask(
          'unit_id',
          tr('কোন শেড', 'Which shed'),
          'unit',
          hint: tr('খালি রাখলে পুরো খামার', 'Empty means the whole farm'),
        ),
        _note(),
      ],
      words: tr(
        'যা দেখেননি তা খালি রাখুন। খালি ঘর নম্বরে ধরা হয় না।',
        'Leave out what you did not look at. It does not count.',
      ),
    ),
    'isolate.save': (_) => EntryForm('isolate.save', 'look', 'ui/lock-key', tr('আলাদা রাখা', 'Keep apart'), [
      Ask('why', tr('কেন?', 'Why?'), 'pick', must: true, choices: _words('isolate', ['new', 'sick', 'suspect'])),
      Ask('about', tr('কাকে', 'Whom'), 'about', must: true),
      Ask(
        'until',
        tr('কত তারিখ পর্যন্ত', 'Until which day'),
        'ahead',
        hint: tr('ডাক্তার যত দিন বলেন', 'As long as the vet says'),
      ),
      Ask(
        'told',
        tr('কাকে জানানো হয়েছে', 'Who was told'),
        'text',
        hint: tr('সন্দেহ হলে উপজেলা প্রাণিসম্পদ অফিসে জানান', 'When in doubt tell the livestock office'),
      ),
      _note(),
    ]),
    'power.save': (_) => EntryForm('power.save', 'daily', 'ui/lightning', tr('বিদ্যুৎ ছিল না', 'Power cut'), [
      Ask(
        'minutes',
        tr('কতক্ষণ ছিল না', 'For how long'),
        'number',
        must: true,
        unit: tr('মিনিট', 'minutes'),
        least: 1,
        icon: 'ui/clock-counter-clockwise',
      ),
      Ask(
        'generator_min',
        tr('জেনারেটর চলেছে', 'The generator ran'),
        'number',
        unit: tr('মিনিট', 'minutes'),
        icon: 'ui/lightning',
      ),
      Ask('diesel_ml', tr('ডিজেল লেগেছে', 'Diesel used'), 'number', unit: _litre, places: 3, icon: 'ui/drop'),
      Ask('unit_id', tr('কোন শেডে', 'Which shed'), 'unit'),
      _note(),
    ]),
    'air.save': (_) => EntryForm('air.save', 'daily', 'ui/wind', tr('শেডের বাতাস', 'Air of the shed'), [
      Ask('unit_id', tr('কোন শেড', 'Which shed'), 'unit', must: true),
      Ask('temp_c10', tr('তাপমাত্রা', 'Temperature'), 'number', unit: '°C', places: 1, icon: 'ui/thermometer-simple'),
      Ask('humid', tr('আর্দ্রতা', 'Humidity'), 'number', unit: '%', icon: 'ui/drop'),
      Ask(
        'ammonia_x10',
        tr('অ্যামোনিয়া', 'Ammonia'),
        'number',
        unit: 'ppm',
        places: 1,
        icon: 'ui/wind',
        hint: tr('মাপার যন্ত্র থাকলে', 'When you have a meter'),
      ),
    ]),
    'waste.save': (_) => EntryForm(
      'waste.save',
      'daily',
      'ui/recycle',
      tr('গোবর, লিটার ও মৃতদেহ', 'Dung, litter and the dead'),
      [
        Ask('what', tr('কী?', 'What?'), 'pick', must: true, choices: _words('waste', ['dung', 'litter', 'dead'])),
        Ask(
          'way',
          tr('কী করা হলো?', 'What was done with it?'),
          'pick',
          must: true,
          choices: _words('way', ['buried', 'burnt', 'compost', 'biogas', 'field', 'sold', 'given']),
        ),
        Ask(
          'g',
          tr('ওজন', 'Weight'),
          'number',
          unit: _kg,
          places: 3,
          icon: 'farm/weigh',
          when: ('what', ['dung', 'litter']),
        ),
        Ask('count', tr('কতটি', 'How many'), 'number', unit: tr('টি', ''), icon: 'farm/heap', when: ('what', ['dead'])),
        Ask('unit_id', tr('কোন শেডের', 'From which shed'), 'unit'),
        _note(),
      ],
      words: tr('বিক্রি করলে টাকাটা "অন্য বিক্রি"-তে লিখুন।', 'Money for it is written under other sales.'),
    ),
    'sick.save': (view) => EntryForm(
      'sick.save',
      'daily',
      'ui/stethoscope',
      tr('অসুস্থ মনে হচ্ছে', 'Something looks ill'),
      [
        Ask('about', tr('কার', 'Who'), 'about', must: true),
        Ask(
          'signs',
          tr('কী দেখছেন?', 'What do you see?'),
          'many',
          must: true,
          choices: [
            for (final s in [
              if (_keeps(view, Kinds.birds)) ..._birdSigns,
              if (_keeps(view, Kinds.cattle)) ..._herdSigns,
            ])
              _c(s, sign(s), signIcon(s)),
          ],
        ),
        Ask('since', tr('কবে থেকে', 'Since when'), 'day'),
        Ask('count', tr('কতটির', 'How many'), 'number', unit: tr('টি', ''), icon: 'farm/heap'),
        _note(3),
      ],
      words: tr(
        'অ্যাপ রোগের নাম বা ওষুধ বলে না। এই লেখা ডাক্তারকে পাঠাতে পারবেন।',
        'The app names no disease and no medicine. You can send this to your vet.',
      ),
    ),
    'inquiry.save': (_) => EntryForm('inquiry.save', 'look', 'farm/vial', tr('মৃত্যুর তদন্ত', 'Why it died'), [
      Ask('about', tr('কার', 'Who'), 'about', must: true),
      Ask('seen', tr('কী দেখা গেছে', 'What was seen'), 'long', must: true),
      Ask('count', tr('কতটি', 'How many'), 'number', unit: tr('টি', ''), icon: 'farm/heap'),
      Ask('sample', tr('কী নমুনা', 'Which sample'), 'text', hint: _optional),
      Ask('lab', tr('কোন ল্যাবে', 'Which laboratory'), 'text', hint: _optional),
      Ask('sent_on', tr('পাঠানোর দিন', 'Sent on'), 'day'),
      Ask('result', tr('ল্যাবের ফল', 'What the laboratory found'), 'long', hint: tr('এলে লিখুন', 'When it comes')),
      Ask('result_on', tr('ফল আসার দিন', 'Result came on'), 'day', when: ('result', [])),
    ]),
    'advice.save': (_) =>
        EntryForm('advice.save', 'treat', 'ui/stethoscope', tr('ডাক্তারের পরামর্শ', 'Advice of the vet'), [
          Ask('text', tr('কী করতে হবে', 'What to do'), 'long', must: true),
          Ask('by', tr('কে বলেছেন', 'Who said it'), 'text', hint: _optional),
          Ask('about', tr('কার জন্য', 'For whom'), 'about'),
          Ask('until', tr('কত তারিখ পর্যন্ত', 'Until which day'), 'ahead'),
        ]),
    'treatment.save': (view) => EntryForm(
      'treatment.save',
      'treat',
      'farm/syringe',
      tr('ওষুধ দেওয়া', 'Medicine given'),
      [
        Ask('about', tr('কাকে', 'To whom'), 'about', must: true),
        ..._known(view, 'medicine', tr('অনুমোদিত তালিকা থেকে', 'From the approved list')),
        Ask('medicine', tr('ওষুধের নাম', 'Name of the medicine'), 'text', must: true),
        Ask('reason', tr('কেন', 'Why'), 'text', hint: _optional),
        Ask('dose', tr('মাত্রা, যেভাবে ডাক্তার লিখেছেন', 'Dose, as the vet wrote it'), 'text', hint: _optional),
        Ask('advised_by', tr('কার পরামর্শে', 'Advised by'), 'text', hint: _optional),
        Ask('antibiotic', tr('অ্যান্টিবায়োটিক?', 'Is it an antibiotic?'), 'yes'),
        Ask('starts_on', tr('শুরুর দিন', 'First day'), 'any', must: true),
        Ask('last_dose_on', tr('শেষ ডোজের দিন', 'Day of the last dose'), 'any', must: true),
        Ask('meat_days', tr('মাংস বিক্রি বন্ধ', 'No meat for'), 'number', unit: _days, icon: 'ui/lock-key'),
        Ask('milk_days', tr('দুধ বিক্রি বন্ধ', 'No milk for'), 'number', unit: _days, icon: 'ui/lock-key'),
        Ask('egg_days', tr('ডিম বিক্রি বন্ধ', 'No eggs for'), 'number', unit: _days, icon: 'ui/lock-key'),
        Ask(
          'period_source',
          tr('এই দিনগুলো কোথায় লেখা', 'Where these days are written'),
          'text',
          hint: tr('ওষুধের লেবেল বা ডাক্তারের নাম', 'The label, or the name of the vet'),
        ),
        Ask('item_id', tr('নিজের মজুদ থেকে', 'From your own store'), 'item', of: 'medicine'),
        Ask(
          'used',
          tr('কতটুকু লেগেছে', 'How much was used'),
          'qty',
          of: 'item_id',
          must: true,
          least: 1,
          when: ('item_id', []),
        ),
      ],
      dated: false,
      words: tr(
        'শেষ ডোজের পর কত দিন বিক্রি বন্ধ, তা লেবেলে থাকে। জানা না থাকলে খালি রাখুন: তখন জানা পর্যন্ত বিক্রি বন্ধ থাকবে।',
        'The label says for how many days nothing is sold. Leave it empty if you do not know: then sale is held until you do.',
      ),
    ),
    'treatment.use': (_) =>
        EntryForm('treatment.use', 'treat', 'farm/syringe', tr('আরেক ডোজ মজুদ থেকে', 'One more dose from the store'), [
          Ask('item_id', tr('কোন ওষুধ', 'Which medicine'), 'item', of: 'medicine', must: true),
          Ask('used', tr('কতটুকু', 'How much'), 'qty', of: 'item_id', must: true, least: 1),
        ], id: false),
    'vaccine.save': (_) =>
        EntryForm('vaccine.save', 'vaccine.plan', 'farm/vial', tr('টিকার দিন বসানো', 'Plan a vaccine'), [
          Ask('about', tr('কাকে', 'For whom'), 'about', must: true),
          Ask('name', tr('টিকার নাম', 'Name of the vaccine'), 'text', must: true),
          Ask('due_on', tr('কোন দিন', 'On which day'), 'ahead', must: true),
          Ask('way', tr('কীভাবে দিতে হবে', 'How it is given'), 'text', hint: _optional),
          _source('source', tr('কে এই দিন ঠিক করেছেন', 'Who set this day')),
          Ask(
            'repeat_days',
            tr('কত দিন পর পর আবার', 'Again after'),
            'number',
            unit: _days,
            icon: 'ui/arrows-clockwise',
            hint: tr('একবারের হলে খালি', 'Empty when it is once'),
          ),
        ], dated: false),
    'vaccine.give': (_) => EntryForm('vaccine.give', 'daily', 'farm/vial', tr('টিকা দেওয়া হয়েছে', 'Vaccine given'), [
      Ask('count', tr('কতটিকে', 'To how many'), 'number', unit: tr('টি', ''), icon: 'farm/chick'),
      Ask('item_id', tr('নিজের মজুদ থেকে', 'From your own store'), 'item', of: 'vaccine'),
      Ask('vials', tr('কয়টি ভায়াল', 'Vials'), 'number', unit: tr('টি', ''), icon: 'farm/vial'),
      Ask('cost_p', tr('খরচ', 'Cost'), 'number', unit: taka, places: 2, icon: 'ui/coins', when: ('item_id', [null])),
      Ask('lot_no', tr('ভায়ালের ব্যাচ নম্বর', 'Lot number on the vial'), 'text', hint: _optional),
      Ask('expires_on', tr('ভায়ালের মেয়াদ', 'The vial is good until'), 'any'),
      Ask('cold', tr('সারা পথ ঠান্ডায় ছিল?', 'Was it cold all the way?'), 'yes'),
      Ask('given_by', tr('কে দিলেন', 'Who gave it'), 'text', hint: _optional),
    ], id: false),
    'vaccine.skip': (_) => EntryForm(
      'vaccine.skip',
      'vaccine.plan',
      'ui/x',
      tr('এই টিকা দেওয়া হবে না', 'This one is left out'),
      [Ask('reason', tr('কেন', 'Why'), 'text', must: true, least: 3)],
      id: false,
    ),
    'herd.care': (view) => EntryForm('herd.care', 'look', 'farm/cow', tr('কৃমিনাশক ও খুর কাটা', 'Worms and hooves'), [
      Ask('what', tr('কী?', 'What?'), 'pick', must: true, choices: _words('care', ['worms', 'hooves', 'other'])),
      Ask('animals', tr('কোন কোন পশু', 'Which animals'), 'animals', must: true),
      Ask('medicine', tr('ওষুধের নাম', 'Name of the medicine'), 'text', must: true, when: ('what', ['worms'])),
      Ask(
        'dose',
        tr('মাত্রা, যেভাবে ডাক্তার বলেছেন', 'Dose, as the vet said'),
        'text',
        hint: _optional,
        when: ('what', ['worms']),
      ),
      Ask('advised_by', tr('কার পরামর্শে', 'Advised by'), 'text', hint: _optional, when: ('what', ['worms'])),
      Ask(
        'meat_days',
        tr('মাংস বিক্রি বন্ধ', 'No meat for'),
        'number',
        unit: _days,
        icon: 'ui/lock-key',
        when: ('what', ['worms']),
      ),
      Ask(
        'milk_days',
        tr('দুধ বিক্রি বন্ধ', 'No milk for'),
        'number',
        unit: _days,
        icon: 'ui/lock-key',
        when: ('what', ['worms']),
      ),
      Ask(
        'period_source',
        tr('এই দিনগুলো কোথায় লেখা', 'Where these days are written'),
        'text',
        hint: tr('ওষুধের লেবেল বা ডাক্তারের নাম', 'The label, or the name of the vet'),
        when: ('what', ['worms']),
      ),
      _note(),
    ], id: false),
    'item.save': (_) => EntryForm('item.save', 'buy', 'farm/feed-sack', tr('মজুদের জিনিস', 'A thing in the store'), [
      Ask('kind', tr('কী?', 'What is it?'), 'pick', must: true, choices: _words('item', _items)),
      Ask('name', tr('নাম', 'Name'), 'text', must: true),
      Ask('maker', tr('কোম্পানি', 'Maker'), 'text', hint: _optional),
      Ask(
        'pack',
        tr('এক বস্তায়', 'One bag holds'),
        'number',
        unit: _kg,
        places: 3,
        icon: 'farm/weigh',
        when: ('kind', ['feed']),
      ),
      Ask(
        'pack',
        tr('এক ভায়ালে', 'One vial holds'),
        'number',
        unit: tr('ডোজ', 'doses'),
        icon: 'farm/vial',
        when: ('kind', ['vaccine']),
      ),
      Ask('low_qty', tr('এর নিচে নামলে জানাবে', 'Tell me below'), 'qty', of: 'kind', icon: 'ui/bell'),
      Ask('cold', tr('ঠান্ডায় রাখতে হয়?', 'Must it be kept cold?'), 'yes', when: ('kind', ['medicine', 'vaccine'])),
    ], dated: false),
    'stock.buy': (_) => EntryForm('stock.buy', 'buy', 'ui/truck', tr('কেনা', 'Bought'), [
      Ask('item_id', tr('কী কিনলেন', 'What you bought'), 'item', must: true),
      Ask('qty', tr('কতটুকু', 'How much'), 'qty', of: 'item_id', must: true, least: 1),
      _money('cost_p', tr('মোট দাম', 'Price of all'), must: true),
      Ask('pay', '', 'pay', of: 'cost_p'),
      _money(
        'cash_p',
        tr('নগদে কিনলে মোট কত হতো', 'What all of it costs in cash'),
        hint: tr('বাকিতে কেনার আসল দাম বের হবে', 'Shows what buying on credit really costs'),
      ),
      Ask(
        'credit_days',
        tr('কত দিনে শোধ', 'To be paid within'),
        'number',
        unit: _days,
        icon: 'ui/calendar-blank',
        when: ('cash_p', []),
      ),
      Ask('expires_on', tr('মেয়াদ', 'Good until'), 'ahead'),
      Ask('lot_no', tr('ব্যাচ নম্বর', 'Lot number'), 'text', hint: _optional),
    ], id: false),
    'stock.count': (_) => EntryForm('stock.count', 'buy', 'ui/scales', tr('মজুদ গুনে দেখা', 'Count the store'), [
      Ask('item_id', tr('কোন জিনিস', 'Which thing'), 'item', must: true),
      Ask('counted', tr('সত্যি কত আছে', 'What is really there'), 'qty', of: 'item_id', must: true),
      Ask(
        'why',
        tr('না মিললে কেন?', 'If it differs, why?'),
        'pick',
        choices: _words('why', ['wet', 'rats', 'torn', 'expired', 'wrong', 'unknown']),
      ),
      _note(),
    ], id: false),
    'recipe.save': (_) => EntryForm('recipe.save', 'buy', 'ui/list-checks', tr('মিশ্রণের রেসিপি', 'Recipe of a mix'), [
      Ask('name', tr('নাম', 'Name'), 'text', must: true),
      Ask('item_id', tr('কোন খাদ্য তৈরি হয়', 'Which feed it makes'), 'item', of: 'feed', must: true),
      Ask('lines', tr('উপকরণ', 'Ingredients'), 'lines', must: true, lines: _mixLines),
    ], dated: false),
    'feed.mix': (_) => EntryForm('feed.mix', 'buy', 'farm/feed-sack', tr('খাদ্য মেশানো', 'Mix feed'), [
      Ask('item_id', tr('কোন খাদ্য তৈরি হলো', 'Which feed was made'), 'item', of: 'feed', must: true),
      Ask('lines', tr('কী কী গেল', 'What went in'), 'lines', must: true, lines: _mixLines),
      Ask(
        'made_g',
        tr('তৈরি হয়েছে', 'What came out'),
        'number',
        must: true,
        least: 1,
        unit: _kg,
        places: 3,
        icon: 'farm/weigh',
      ),
      _money('extra_p', tr('মেশানোর মজুরি', 'Paid for the mixing')),
      _account,
    ], id: false),
    'nutrient.save': (view) => EntryForm(
      'nutrient.save',
      'buy',
      'ui/chart-line-up',
      tr('উপকরণের পুষ্টিমান', 'What an ingredient holds'),
      [
        Ask('item_id', tr('কোন উপকরণ', 'Which ingredient'), 'item', of: 'feed', must: true),
        ..._known(view, 'nutrient', tr('অনুমোদিত তালিকা থেকে', 'From the approved list')),
        for (final n in nutrients)
          Ask(
            'values.$n',
            nutrient(n),
            'number',
            unit: n == 'energy' ? '' : '%',
            places: n == 'energy' ? 0 : 2,
            icon: 'farm/vial',
          ),
        Ask(
          'most_x10',
          tr('মিশ্রণে সর্বোচ্চ কত ভাগ', 'At most of the mix'),
          'number',
          unit: '%',
          places: 1,
          icon: 'ui/warning',
          hint: _optional,
        ),
        _source('source', tr('কোথায় লেখা', 'Where it is written')),
      ],
      dated: false,
      words: tr(
        'অ্যাপ নিজে থেকে কোনো মান জানে না। প্যাকেট, ল্যাব বা বিশেষজ্ঞের দেওয়া মান লিখুন।',
        'The app knows no values by itself. Write those of the bag, a laboratory or an expert.',
      ),
    ),
    'ration.save': (_) => EntryForm('ration.save', 'buy', 'farm/hay', tr('গরুর খাদ্যতালিকা', 'Ration'), [
      Ask('name', tr('নাম', 'Name'), 'text', must: true),
      Ask(
        'for',
        tr('কাদের জন্য?', 'For whom?'),
        'pick',
        must: true,
        choices: _words('ration', ['milking', 'dry', 'heifer', 'calf', 'fattening', 'bull']),
      ),
      Ask(
        'lines',
        tr('কী কী খাবে', 'What they eat'),
        'lines',
        must: true,
        lines: [
          Ask('name', tr('খাদ্যের নাম', 'Name of the feed'), 'text', must: true),
          Ask('item_id', tr('মজুদের কোনটি', 'Which one in the store'), 'item', of: 'feed'),
          Ask(
            'per_100kg_g',
            tr('প্রতি ১০০ কেজি ওজনে', 'For each 100 kg of weight'),
            'number',
            unit: _kg,
            places: 3,
            icon: 'farm/weigh',
          ),
          Ask(
            'per_litre_g',
            tr('প্রতি লিটার দুধে', 'For each litre of milk'),
            'number',
            unit: _kg,
            places: 3,
            icon: 'farm/milk-can',
          ),
          Ask(
            'fixed_g',
            tr('সবাইকে সমান', 'The same for each'),
            'number',
            unit: _kg,
            places: 3,
            icon: 'farm/feed-sack',
          ),
          Ask(
            'pregnant_g',
            tr('গাভিন হলে বাড়তি', 'More when pregnant'),
            'number',
            unit: _kg,
            places: 3,
            icon: 'farm/calf',
          ),
        ],
      ),
      Ask('morning', tr('সকালে কত ভাগ', 'Part in the morning'), 'number', unit: '%', icon: 'ui/sun'),
      _source('source', tr('কে ঠিক করে দিয়েছেন', 'Who set it')),
    ], dated: false),
    'plot.save': (_) => EntryForm('plot.save', 'buy', 'farm/grass', tr('ঘাসের জমি', 'Field of grass'), [
      Ask('name', tr('জমির নাম', 'Name of the field'), 'text', must: true),
      Ask('crop', tr('কী ঘাস', 'Which grass'), 'text', must: true),
      Ask('area_x100', tr('কত শতক', 'Size'), 'number', unit: tr('শতক', 'decimals'), places: 2, icon: 'ui/map-trifold'),
      Ask('item_id', tr('কাটলে মজুদের কোনটিতে যাবে', 'Into which thing of the store'), 'item', of: 'feed'),
      Ask('cut_days', tr('কত দিন পর পর কাটা', 'Cut every'), 'number', unit: _days, icon: 'ui/arrows-clockwise'),
      Ask('until', tr('পরের কাটার দিন', 'Next cut'), 'ahead'),
    ], dated: false),
    'plot.cut': (_) => EntryForm('plot.cut', 'daily', 'farm/grass', tr('ঘাস কাটা', 'Grass cut'), [
      Ask(
        'g',
        tr('কত ঘাস হলো', 'How much it gave'),
        'number',
        must: true,
        least: 1,
        unit: _kg,
        places: 3,
        icon: 'farm/weigh',
      ),
    ], id: false),
    'silage.save': (_) => EntryForm('silage.save', 'buy', 'farm/silage', tr('সাইলেজ', 'Silage'), [
      Ask('name', tr('নাম', 'Name'), 'text', must: true),
      Ask('g', tr('কত কেজি', 'How much'), 'number', must: true, least: 1, unit: _kg, places: 3, icon: 'farm/weigh'),
      Ask('until', tr('খোলার দিন', 'Open it on'), 'any', must: true),
      Ask('opened_on', tr('খোলা হয়েছে', 'Opened on'), 'day'),
      Ask('item_id', tr('মজুদের কোনটি', 'Which thing of the store'), 'item', of: 'feed'),
    ]),
    'order.save': (_) => EntryForm('order.save', 'buy', 'ui/truck', tr('অর্ডার', 'Order'), [
      Ask('party_id', tr('কার কাছে', 'From whom'), 'party', of: 'dealer'),
      Ask(
        'lines',
        tr('কী কী লাগবে', 'What you need'),
        'lines',
        must: true,
        lines: [
          Ask('item_id', tr('মজুদের জিনিস', 'Thing of the store'), 'item', must: true),
          Ask('qty', tr('কত চাই', 'How much'), 'qty', of: 'item_id', must: true, least: 1),
          Ask('got', tr('কত এসেছে', 'How much came'), 'qty', of: 'item_id', hint: tr('এলে লিখুন', 'When it comes')),
        ],
      ),
      Ask('until', tr('কবে আসার কথা', 'To come on'), 'ahead'),
      _note(),
    ]),
    'loan.save': (_) => EntryForm('loan.save', 'see.money', 'ui/bank', tr('ঋণ নেওয়া', 'A loan'), [
      Ask('party_id', tr('কে ধার দিলেন', 'Who lent it'), 'party', of: 'lender', must: true),
      _money('amount_p', tr('কত টাকা', 'How much'), must: true),
      Ask(
        'before',
        tr('অ্যাপ শুরুর আগের ঋণ?', 'From before the app?'),
        'yes',
        hint: tr('হ্যাঁ হলে হাতের টাকা বাড়বে না', 'Then no money comes in now'),
      ),
      Ask('account', _account.title, 'pick', choices: _account.choices, when: ('before', [null, false])),
      Ask(
        'dues',
        tr('কিস্তি', 'Instalments'),
        'lines',
        lines: [
          Ask('on', tr('কোন দিন', 'Which day'), 'any', must: true),
          _money('p', tr('কত টাকা', 'How much'), must: true),
        ],
      ),
      _note(),
    ]),
    'loan.pay': (_) => EntryForm('loan.pay', 'see.money', 'ui/bank', tr('কিস্তি দেওয়া', 'Pay an instalment'), [
      _money('amount_p', tr('মোট দিলেন', 'Paid altogether'), must: true),
      _money('interest_p', tr('এর মধ্যে সুদ', 'Interest in it')),
      _account,
    ], id: false),
    'machine.save': (_) => EntryForm(
      'machine.save',
      'see.money',
      'farm/fan',
      tr('যন্ত্র বা শেড', 'Machine or shed'),
      [
        Ask(
          'what',
          tr('কী?', 'What is it?'),
          'pick',
          must: true,
          choices: _words('machine', ['machine', 'building', 'vehicle', 'other']),
        ),
        Ask('name', tr('নাম', 'Name'), 'text', must: true),
        _money('price_p', tr('দাম', 'Price'), must: true),
        Ask(
          'months',
          tr('কত মাস টিকবে', 'It lasts for'),
          'number',
          must: true,
          least: 1,
          unit: tr('মাস', 'months'),
          icon: 'ui/calendar-blank',
        ),
        _money('end_p', tr('শেষে কত দামে বেচা যাবে', 'What it brings at the end')),
        Ask('before', tr('অ্যাপ শুরুর আগে কেনা?', 'Bought before the app?'), 'yes'),
        Ask('pay', '', 'pay', of: 'price_p', when: ('before', [null, false])),
        Ask('unit_id', tr('কোথায় আছে', 'Where it stands'), 'unit'),
      ],
      words: tr(
        'দামটি এক দিনের খরচ হবে না, মাসে মাসে ভাগ হয়ে খরচে আসবে।',
        'Its price is no cost of one day. It is spread over the months.',
      ),
    ),
    'partner.save': (_) => EntryForm('partner.save', 'farm.manage', 'ui/handshake', tr('অংশীদার', 'Partner'), [
      Ask('name', tr('নাম', 'Name'), 'text', must: true),
      Ask(
        'share_x100',
        tr('লাভের ভাগ', 'Share of the profit'),
        'number',
        must: true,
        unit: '%',
        places: 2,
        icon: 'ui/chart-line-up',
      ),
    ], dated: false),
    'partner.move': (_) =>
        EntryForm('partner.move', 'farm.manage', 'ui/handshake', tr('অংশীদারের টাকা', 'Money of the partner'), [
          Ask(
            'way',
            tr('কোন দিকে?', 'Which way?'),
            'pick',
            must: true,
            choices: [_c('in', tr('মূলধন দিলেন', 'Put in')), _c('out', tr('তুললেন', 'Took out'))],
          ),
          _money('amount_p', tr('কত টাকা', 'How much'), must: true),
          _account,
        ], id: false),
    'purse.count': (_) =>
        EntryForm('purse.count', 'see.money', 'ui/coins', tr('দিন শেষে টাকা মেলানো', 'Count at the end of the day'), [
          Ask('account', _account.title, 'pick', must: true, choices: _account.choices),
          _money('counted_p', tr('সত্যি কত আছে', 'What is really there'), must: true),
          _note(),
        ], id: false),
    'other.sell': (_) => EntryForm('other.sell', 'sell', 'ui/hand-coins', tr('অন্য বিক্রি', 'Other sale'), [
      Ask(
        'what',
        tr('কী বেচলেন?', 'What did you sell?'),
        'pick',
        must: true,
        choices: _words('sale', ['dung', 'litter', 'bags', 'grass', 'other']),
      ),
      _money('amount_p', tr('কত টাকা', 'For how much'), must: true),
      Ask('pay', '', 'pay', of: 'amount_p'),
      Ask('batch_id', tr('কোন ব্যাচের', 'Of which batch'), 'batch'),
      _note(),
    ], id: false),
    'debt.pay': (_) => EntryForm('debt.pay', 'expense', 'ui/coins', tr('বাকির টাকা', 'Money of a debt'), [
      Ask('party_id', tr('কার সঙ্গে', 'With whom'), 'party', must: true),
      Ask(
        'way',
        tr('কোন দিকে?', 'Which way?'),
        'pick',
        must: true,
        choices: [_c('receive', tr('টাকা পেলাম', 'Got money')), _c('give', tr('টাকা দিলাম', 'Gave money'))],
      ),
      _money('amount_p', tr('কত টাকা', 'How much'), must: true),
      _account,
    ], id: false),
    'debt.open': (_) => EntryForm(
      'debt.open',
      'see.money',
      'ui/coins',
      tr('আগের বাকি', 'A debt from before'),
      [
        Ask('party_id', tr('কার সঙ্গে', 'With whom'), 'party', must: true),
        Ask(
          'way',
          tr('কোন দিকে?', 'Which way?'),
          'pick',
          must: true,
          choices: [_c('owes_us', tr('আমরা পাব', 'They owe us')), _c('we_owe', tr('আমরা দেব', 'We owe them'))],
        ),
        _money('amount_p', tr('কত টাকা', 'How much'), must: true),
        _note(),
      ],
      id: false,
      words: tr(
        'অ্যাপ শুরুর আগের বাকি এখানে লিখুন। হাতের টাকা বদলাবে না।',
        'Debts from before you began with the app. No purse changes.',
      ),
    ),
    'debt.offset': (_) => EntryForm(
      'debt.offset',
      'expense',
      'ui/arrows-clockwise',
      tr('পাওনা দিয়ে দেনা কাটা', 'Set one debt against the other'),
      [
        Ask('party_id', tr('কার সঙ্গে', 'With whom'), 'party', must: true),
        _money('amount_p', tr('কত টাকা', 'How much'), must: true),
      ],
      id: false,
      words: tr(
        'ডিলার মুরগি নিলে তার দাম দিয়ে খাদ্যের বাকি শোধ হয়। হাতে টাকা আসে না।',
        'When the dealer takes birds, their price pays for the feed. No money changes hands.',
      ),
    ),
    'customer.save': (_) =>
        EntryForm('customer.save', 'sell', 'farm/milk-can', tr('রোজকার দুধের বাড়ি', 'House with daily milk'), [
          Ask('party_id', tr('কার বাড়ি', 'Whose house'), 'party', of: 'buyer', must: true),
          Ask('am_ml', tr('সকালে', 'In the morning'), 'number', must: true, unit: _litre, places: 3, icon: 'ui/sun'),
          Ask(
            'pm_ml',
            tr('বিকালে', 'In the evening'),
            'number',
            must: true,
            unit: _litre,
            places: 3,
            icon: 'ui/moon-stars',
          ),
          _money('price_p', tr('লিটারের দাম', 'Price of a litre'), must: true),
        ], dated: false),
    'own.save': (_) => EntryForm(
      'own.save',
      'expense',
      'ui/house-line',
      tr('পরিবারের শ্রম ও নিজের খাওয়া', 'Family work and own use'),
      [
        Ask(
          'what',
          tr('কী?', 'What?'),
          'pick',
          must: true,
          choices: _words('own', ['labour', 'eggs', 'milk', 'birds', 'other']),
        ),
        _money('amount_p', tr('দাম কত ধরবেন', 'What it is worth'), must: true),
        Ask('batch_id', tr('কোন ব্যাচের', 'Of which batch'), 'batch'),
        _note(),
      ],
      words: tr(
        'এতে হাতের টাকা কমে না। লাভ দুইভাবে দেখাবে: এটা ধরে আর না ধরে।',
        'No money moves. The profit is shown both with and without it.',
      ),
    ),
    'contract.save': (view) => EntryForm(
      'contract.save',
      'see.money',
      'ui/handshake',
      tr('কোম্পানির সঙ্গে চুক্তি', 'Contract with a company'),
      [
        Ask('batch_id', tr('কোন ব্যাচ', 'Which batch'), 'batch', must: true),
        Ask('party_id', tr('কোন কোম্পানি', 'Which company'), 'party', of: 'company', must: true),
        _money('fee_p', tr('প্রতি কেজিতে পালন ফি', 'Fee for each kilogram'), must: true),
        Ask(
          'steps',
          tr('বোনাস ও কাটার নিয়ম', 'Rules for a bonus or a cut'),
          'lines',
          hint: tr('চুক্তির কাগজে যেমন আছে', 'As the paper of the contract says'),
          lines: [
            Ask(
              'what',
              tr('কী দেখে?', 'By what?'),
              'pick',
              must: true,
              choices: [_c('fcr', 'FCR'), _c('death', tr('মৃত্যুর হার', 'Deaths'))],
            ),
            Ask(
              'way',
              tr('কখন?', 'When?'),
              'pick',
              must: true,
              choices: [
                _c('under', tr('এর নিচে হলে বোনাস', 'Under this: a bonus')),
                _c('over', tr('এর বেশি হলে কাটা', 'Over this: a cut')),
              ],
            ),
            Ask('at_fcr', 'FCR', 'number', places: 2, must: true, least: 1, when: const ('what', ['fcr'])),
            Ask(
              'at_death',
              tr('মৃত্যু', 'Deaths'),
              'number',
              unit: '%',
              places: 1,
              must: true,
              least: 1,
              when: const ('what', ['death']),
            ),
            _money('p', tr('কেজিতে কত', 'For each kilogram'), must: true),
          ],
        ),
        _note(),
      ],
      words: tr(
        'কোম্পানির বাচ্চা ও খাদ্য আপনার খরচ নয়। বাচ্চা তোলার সময় দাম খালি রাখুন, আর কোম্পানির খাদ্য এই চুক্তির ভেতর থেকে লিখুন।',
        'Chicks and feed of the company are no cost of yours. Leave the price of the chicks empty, and write the feed of the company here in the contract.',
      ),
      dated: false,
    ),
    'contract.give': (_) => EntryForm(
      'contract.give',
      'buy',
      'farm/feed-sack',
      tr('কোম্পানির দেওয়া জিনিস', 'Things from the company'),
      [
        Ask(
          'way',
          tr('কোন দিকে?', 'Which way?'),
          'pick',
          must: true,
          choices: [_c('in', tr('কোম্পানি দিল', 'The company brought it')), _c('back', tr('ফেরত গেল', 'It went back'))],
        ),
        Ask('kind', tr('কী?', 'What?'), 'pick', must: true, choices: _words('item', ['feed', 'medicine'])),
        Ask('name', tr('নাম', 'Name'), 'text', must: true, hint: tr('যেমন: স্টার্টার', 'Such as starter')),
        Ask('qty', tr('কত', 'How much'), 'qty', of: 'kind', must: true, least: 1, icon: 'farm/weigh'),
      ],
      id: false,
    ),
    'contract.settle': (_) => EntryForm(
      'contract.settle',
      'see.money',
      'ui/receipt',
      tr('কোম্পানির হিসাব', 'Account of the company'),
      [
        Ask('birds', tr('কত মুরগি নিয়েছে', 'Birds taken'), 'number', unit: tr('টি', ''), icon: 'farm/chick'),
        Ask(
          'weight_g',
          tr('মোট ওজন', 'Weight'),
          'number',
          must: true,
          least: 1,
          unit: _kg,
          places: 3,
          icon: 'farm/weigh',
        ),
        Ask(
          'feed_g',
          tr('কত খাদ্য দিয়েছে বলছে', 'Feed it says it gave'),
          'number',
          unit: _kg,
          places: 3,
          icon: 'farm/feed-sack',
        ),
        _money('fee_p', tr('পালন ফি', 'Fee'), must: true),
        _money('bonus_p', tr('বোনাস', 'Bonus')),
        _money('cut_p', tr('কাটা হয়েছে', 'Cut off')),
        _money('paid_p', tr('এখন কত পেলেন', 'Paid now'), hint: tr('খালি রাখলে পুরোটা', 'Empty means all of it')),
        _account,
        _note(),
      ],
      id: false,
      words: tr(
        'কোম্পানির কাগজে যা আছে তাই লিখুন। আপনার খাতার হিসাব পাশাপাশি দেখানো হবে।',
        'Write what the paper of the company says. Your own figures are shown beside it.',
      ),
    ),
    'visit.save': (view) =>
        EntryForm('visit.save', 'visit', 'ui/note-pencil', tr('খামার পরিদর্শন', 'Visit to a farm'), [
          _client(view),
          Ask('avg_g', tr('গড় ওজন', 'Average weight'), 'number', unit: tr('গ্রাম', 'g'), icon: 'farm/weigh'),
          Ask('dead', tr('আজ মৃত দেখলেন', 'Dead today'), 'number', unit: tr('টি', ''), icon: 'ui/warning'),
          Ask('seen', tr('কী দেখলেন', 'What you saw'), 'long'),
          Ask(
            'advice',
            tr('খামারিকে কী বললেন', 'What you told the farmer'),
            'long',
            hint: tr('খামারি এটি নিজের অ্যাপে দেখবেন', 'The farmer reads this in their app'),
          ),
          Ask('until', tr('আবার কবে যাবেন', 'Next visit'), 'ahead'),
        ]),
    'lift.save': (view) =>
        EntryForm('lift.save', 'lift', 'ui/truck', tr('মুরগি তোলার পরিকল্পনা', 'Plan to lift birds'), [
          _client(view),
          Ask('until', tr('কোন দিন', 'Which day'), 'any', must: true),
          Ask('birds', tr('কতটি', 'How many'), 'number', must: true, least: 1, unit: tr('টি', ''), icon: 'farm/chick'),
          Ask('g', tr('আনুমানিক ওজন', 'Weight, about'), 'number', unit: _kg, places: 3, icon: 'farm/weigh'),
          Ask('vehicle', tr('গাড়ি', 'Vehicle'), 'text', hint: _optional),
          Ask('buyer', tr('ক্রেতা', 'Buyer'), 'text', hint: tr('খামারি এটি দেখবেন না', 'The farmer does not see this')),
          _note(),
        ], dated: false),
    'statement.save': (_) =>
        EntryForm('statement.save', 'see.debts', 'ui/receipt', tr('ডিলারের হিসাব মেলানো', 'Compare with the dealer'), [
          Ask('party_id', tr('কোন ডিলার', 'Which dealer'), 'party', of: 'dealer', must: true),
          Ask(
            'lines',
            tr('ডিলারের খাতার লাইন', 'Lines of the dealer’s book'),
            'lines',
            must: true,
            lines: [
              Ask('on', tr('তারিখ', 'Day'), 'day', must: true),
              Ask(
                'side',
                tr('কী?', 'What?'),
                'pick',
                must: true,
                choices: [
                  _c('took', tr('মাল নিলাম', 'We took goods')),
                  _c('paid', tr('টাকা বা মুরগি দিলাম', 'We paid, or gave birds')),
                ],
              ),
              _money('p', tr('কত টাকা', 'How much'), must: true),
            ],
          ),
        ]),
    'hand.save': (_) => EntryForm('hand.save', 'people', 'ui/user-check', tr('কর্মী যোগ', 'Somebody who works here'), [
      Ask('name', tr('নাম', 'Name'), 'text', must: true),
      Ask('work', tr('কী কাজ', 'What they do'), 'text', hint: _optional),
      Ask('phone', tr('ফোন নম্বর', 'Phone number'), 'text', hint: _optional),
      Ask(
        'pay',
        tr('বেতন কীভাবে', 'Paid by'),
        'pick',
        must: true,
        choices: [_c('month', tr('মাসে', 'the month')), _c('day', tr('দিনে', 'the day'))],
      ),
      _money('rate_p', tr('কত টাকা', 'How much'), must: true),
      Ask('from', tr('কবে থেকে কাজ করেন', 'Works here since'), 'day', must: true),
      _money(
        'bonus_p',
        tr('বিক্রি হওয়া প্রতি পাখিতে বোনাস', 'Bonus for each bird sold'),
        hint: tr('ব্যাচ শেষে হিসাব দেখাবে', 'Worked out when a batch ends'),
      ),
      _note(),
    ], dated: false),
    'attend.save': (view) => EntryForm(
      'attend.save',
      'accept',
      'ui/calendar-check',
      tr('হাজিরা', 'Who came'),
      [
        if (Staff.hands(view).isNotEmpty) Ask('all', tr('সবাই এসেছেন?', 'Did everybody come?'), 'yes', must: true),
        for (final h in Staff.hands(view))
          Ask(
            'marks.${h['id']}',
            '${h['name']}',
            'pick',
            must: true,
            choices: [
              _c('2', tr('এসেছেন', 'Came')),
              _c('1', tr('আধা দিন', 'Half a day')),
              _c('0', tr('আসেননি', 'Did not come')),
            ],
            when: ('all', const [false]),
          ),
      ],
      words: Staff.hands(view).isEmpty
          ? tr('আগে কর্মীর নাম ও বেতন যোগ করুন।', 'First add who works here and what they are paid.')
          : null,
    ),
    'wage.pay': (view) => EntryForm('wage.pay', 'see.money', 'ui/hand-coins', tr('কর্মীকে টাকা', 'Pay somebody'), [
      Ask(
        'what',
        tr('কীসের টাকা', 'What for'),
        'pick',
        must: true,
        choices: [
          for (final w in const ['wage', 'advance', 'bonus']) _c(w, Staff.word(w)),
        ],
      ),
      Ask(
        'month',
        tr('কোন মাসের', 'For which month'),
        'pick',
        must: true,
        choices: [for (final m in Staff.months(view)) _c(m, Say.month(m))],
        when: ('what', const ['wage']),
      ),
      Ask(
        'batch_id',
        tr('কোন ব্যাচের', 'For which batch'),
        'choose',
        icon: 'farm/chick',
        choices: [for (final b in Staff.batches(view)) _c(b['id'] as String, '${b['name']}')],
        when: ('what', const ['bonus']),
      ),
      _money('amount_p', tr('মোট কত', 'How much in all'), must: true),
      Ask(
        'less_p',
        tr('এর মধ্যে অগ্রিম থেকে কাটা', 'Of this, taken off the advance'),
        'number',
        unit: taka,
        places: 2,
        icon: 'ui/coins',
        when: ('what', const ['wage', 'bonus']),
      ),
      _account,
      _note(),
    ], id: false),
    'ill.save': (view) {
      final set = (view['farm'] as Json)['settings'] as Map? ?? const {};
      final call = [set['ill_name'], set['ill_phone']].nonNulls.where((x) => x != '').join(', ');
      return EntryForm(
        'ill.save',
        'daily',
        'ui/thermometer-simple',
        tr('কর্মী অসুস্থ', 'Somebody who works here is ill'),
        [
          Ask('who', tr('কে', 'Who'), 'text', must: true),
          Ask('fever', tr('জ্বর আছে?', 'A fever?'), 'yes', must: true),
          Ask(
            'near',
            tr('কয়েক দিনের মধ্যে অসুস্থ বা মৃত পাখি বা পশু ধরেছেন?', 'Touched ill or dead birds or animals lately?'),
            'yes',
          ),
          Ask('told', tr('কাকে জানানো হয়েছে', 'Who was told'), 'text', hint: _optional),
          _note(),
        ],
        words: [
          if (call != '') tr('জ্বর হলে আগে জানান: $call।', 'With a fever, first tell: $call.'),
          tr(
            'ডাক্তারের কাছে গেলে বলুন যে খামারে পাখি বা পশু ধরেন। এই লেখা শুধু মালিক, ম্যানেজার ও যিনি লিখছেন তিনি দেখেন।',
            'Tell the doctor that you handle birds or animals. Only the owner, the manager and who writes this can read it.',
          ),
        ].join(' '),
      );
    },
    'farm.save': (_) => EntryForm(
      'farm.save',
      'farm.manage',
      'ui/phone',
      tr('অসুস্থ হলে কাকে জানাবে', 'Whom to tell when ill'),
      [
        Ask('settings.ill_name', tr('নাম', 'Name'), 'text', must: true),
        Ask('settings.ill_phone', tr('ফোন নম্বর', 'Phone number'), 'text', must: true),
      ],
      id: false,
      dated: false,
    ),
    'paper.save': (_) =>
        EntryForm('paper.save', 'farm.manage', 'ui/file-text', tr('খামারের কাগজ', 'Paper of the farm'), [
          Ask(
            'what',
            tr('কোন কাগজ', 'Which paper'),
            'pick',
            must: true,
            choices: _words('paper', ['registration', 'licence', 'permit', 'insurance', 'test', 'other']),
          ),
          Ask('name', tr('কাগজের নাম', 'Name of the paper'), 'text', must: true),
          Ask('number', tr('নম্বর', 'Number'), 'text', hint: _optional),
          Ask('office', tr('কোন অফিসের', 'Which office'), 'text', hint: _optional),
          Ask('given_on', tr('কবে পেয়েছেন', 'Given on'), 'day'),
          Ask(
            'until',
            tr('মেয়াদ কবে শেষ', 'Good until'),
            'any',
            hint: tr('৩০ দিন আগে মনে করাবে', 'You are told 30 days before'),
          ),
          _note(),
        ], dated: false),
    'party.save': (_) => EntryForm('party.save', 'buy', 'ui/handshake', tr('লেনদেনের নাম', 'Trade partner'), [
      Ask(
        'kind',
        tr('কে?', 'Who?'),
        'pick',
        must: true,
        choices: _words('party', [
          'dealer',
          'hatchery',
          'buyer',
          'lender',
          'company',
          'technician',
          'vet',
          'centre',
          'other',
        ]),
      ),
      Ask('name', tr('নাম', 'Name'), 'text', must: true),
      Ask('phone', tr('ফোন নম্বর', 'Phone number'), 'text', hint: _optional),
      _money('credit_limit_p', tr('কত টাকার বেশি বাকি নয়', 'No more credit than')),
    ], dated: false),
    'month.lock': (view) => EntryForm(
      'month.lock',
      'month.lock',
      'ui/lock-key',
      tr('মাস লক', 'Close the month'),
      [Ask('until', tr('কোন দিন পর্যন্ত', 'Up to which day'), 'day', must: true)],
      id: false,
      dated: false,
      words: tr(
        'লকের পর ওই দিন পর্যন্ত কোনো হিসাব লেখা বা বদলানো যাবে না। মালিক কারণ লিখে খুলতে পারেন।',
        'After it nothing up to that day can be written or changed. The owner can open it again with a reason.',
      ),
    ),
    'month.open': (_) => EntryForm(
      'month.open',
      'farm.manage',
      'ui/lock-key-open',
      tr('লক খোলা', 'Open the books again'),
      [Ask('reason', tr('কেন', 'Why'), 'text', must: true, least: 5)],
      id: false,
      dated: false,
    ),
  };

  /// A farm that lets this dealer look, with the batch it is about.
  static Ask _client(Json view) => Ask(
    'client',
    tr('কোন খামার', 'Which farm'),
    'choose',
    icon: 'farm/shed',
    must: true,
    choices: [
      for (final c in Clients.sorted(view))
        if (Clients.batches(c) case final b when b.isNotEmpty)
          for (final x in b) _c('${c['id']}#${x['name']}', '${c['name']}, ${x['name']}')
        else
          _c('${c['id']}#', '${c['name']}'),
    ],
  );

  static List<Ask> get _mixLines => [
    Ask('item_id', tr('উপকরণ', 'Ingredient'), 'item', of: 'feed', must: true),
    Ask('g', tr('কত কেজি', 'How much'), 'number', must: true, least: 1, unit: _kg, places: 3, icon: 'farm/weigh'),
  ];

  static bool _keeps(Json view, List<String> kinds) =>
      ((view['farm'] as Json)['kinds'] as List? ?? const []).any(kinds.contains);

  static Iterable<String> get types => _types.keys;
  static EntryForm of(Json view, String type) => _fitting(view, _types[type]!(view));

  /// A farm without cattle is not asked about milk, one without birds not about eggs, and there a shed is a barn.
  static EntryForm _fitting(Json view, EntryForm f) {
    final kinds = ((view['farm'] as Json)['kinds'] as List? ?? const []).cast<String>();
    final cattle = kinds.any(Kinds.cattle.contains), birds = kinds.isEmpty || !kinds.every(Kinds.cattle.contains);
    if (cattle && birds) return f;
    final not = cattle ? const {'batch_id', 'egg_days', 'eggs', 'birds', 'trays'} : const {'milk_days', 'milk'};
    String said(String words) =>
        cattle ? words.replaceAll('শেড', 'গোয়াল').replaceAll('Shed', 'Barn').replaceAll('shed', 'barn') : words;
    return EntryForm(
      f.type,
      f.can,
      f.icon,
      said(f.title),
      [
        for (final a in f.asks)
          if (!not.contains(a.key))
            Ask(
              a.key,
              said(a.title),
              a.kind,
              must: a.must,
              unit: a.unit,
              places: a.places,
              icon: a.icon,
              hint: a.hint,
              choices: [
                for (final c in a.choices)
                  if (!not.contains(c.value)) (value: c.value, words: said(c.words), icon: c.icon),
              ],
              of: a.of,
              lines: a.lines,
              when: a.when,
              least: a.least,
            ),
      ],
      words: f.words,
      id: f.id,
      dated: f.dated,
    );
  }

  static bool may(Json view, String type) => ((view['me'] as Json)['can'] as List).contains(_types[type]!(view).can);

  /// The answers a form begins with: what is known already, or the record that is changed.
  static Json start(Json view, String type, Json given) {
    final today = view['today'] as String;
    final base = switch (type) {
      'treatment.save' => {'starts_on': today, 'last_dose_on': today},
      'loan.save' ||
      'loan.pay' ||
      'partner.move' ||
      'debt.pay' ||
      'feed.mix' ||
      'purse.count' ||
      'contract.settle' ||
      'wage.pay' => {'account': 'cash'},
      'attend.save' when Staff.marks(view, today).isNotEmpty => {'marks': Staff.marks(view, today)},
      'ill.save' => {'who': ?(view['me'] as Json)['name']},
      'contract.give' => {'way': 'in', 'kind': 'feed'},
      _ => <String, dynamic>{},
    };
    final out = <String, dynamic>{...base, ...given};
    if (out.remove('values') case final Map values) {
      for (final MapEntry(:key, :value) in values.entries) {
        out['values.$key'] = value;
      }
    }
    if (out.remove('marks') case final Map marks) {
      for (final MapEntry(:key, :value) in marks.entries) {
        out['marks.$key'] = '$value';
      }
      out['all'] = false;
    }
    if (type == 'contract.save') {
      out['steps'] = [
        for (final s in (out['steps'] as List? ?? const []).cast<Json>())
          {...s, 'at_${s['what']}': ?s['at']}..remove('at'),
      ];
    }
    if (out['grant_id'] != null) out['client'] = '${out.remove('grant_id')}#${out.remove('flock') ?? ''}';
    if (type == 'statement.save') {
      out['lines'] = [
        for (final l in (out['lines'] as List? ?? const []).cast<Json>())
          l['side'] != null ? l : {...l, 'side': (l['p'] as int) < 0 ? 'paid' : 'took', 'p': (l['p'] as int).abs()},
      ];
    }
    return out;
  }

  /// What the server takes, so that a slip of the finger does not leave the phone.
  static const _within = {
    'temp_c10': (-100, 600), 'humid': (0, 100), 'ammonia_x10': (0, 2000), 'minutes': (1, 1440), //
    'generator_min': (0, 1440), 'diesel_ml': (0, 1000000), 'meat_days': (0, 400), 'milk_days': (0, 400),
    'egg_days': (0, 400), 'repeat_days': (7, 1100), 'cut_days': (7, 400), 'credit_days': (1, 1000),
    'months': (1, 600), 'morning': (0, 100), 'share_x100': (0, 10000), 'most_x10': (0, 1000), 'vials': (1, 10000),
    'per_100kg_g': (0, 20000), 'per_litre_g': (0, 5000), 'fixed_g': (0, 100000), 'pregnant_g': (0, 20000),
  };

  static bool _empty(Object? v) =>
      v == null || (v is String && v.trim().isEmpty) || (v is List && v.isEmpty) || (v is Map && v.isEmpty);

  /// The first question that still needs an answer, or null when the entry can be written.
  static String? lacks(Json view, String type, Json a) {
    final form = of(view, type);
    if (_lacks(form.asks, a) case final String title) return title;
    if (const {'treatment.save', 'herd.care'}.contains(type)) {
      final days = ['meat_days', 'milk_days', 'egg_days'].any((k) => a[k] != null);
      if (days && _empty(a['period_source'])) return form.asks.firstWhere((q) => q.key == 'period_source').title;
      if (type == 'treatment.save' && (a['last_dose_on'] as String).compareTo(a['starts_on'] as String) < 0) {
        return form.asks.firstWhere((q) => q.key == 'last_dose_on').title;
      }
    }
    if (type == 'attend.save' && form.asks.isEmpty) return tr('কর্মীর নাম', 'Who works here');
    if (type == 'wage.pay' && a['what'] != 'advance' && a['less_p'] is int) {
      final less = a['less_p'] as int, open = Staff.hand(view, a['id'])?['advance_p'] as int? ?? 0;
      if (less > open) return tr('এত অগ্রিম নেওয়া নেই', 'The advance is smaller than that');
      if (less > (a['amount_p'] as int)) return tr('কাটা টাকা মোটের চেয়ে বেশি', 'More is taken off than there is');
    }
    if (type == 'air.save' && ['temp_c10', 'humid', 'ammonia_x10'].every((k) => a[k] == null)) {
      return form.asks[1].title;
    }
    if (type == 'nutrient.save' && nutrients.every((n) => a['values.$n'] == null)) return form.asks[1].title;
    if (type == 'vaccine.give' && a['item_id'] != null && a['count'] == null && a['vials'] == null) {
      return form.asks.first.title;
    }
    if (type == 'feed.mix') {
      final all = [for (final l in (a['lines'] as List).cast<Json>()) l['g'] as int].fold(0, (x, y) => x + y);
      if ((a['made_g'] as int) > all) {
        return tr('উপকরণের চেয়ে বেশি তৈরি হতে পারে না', 'No more can come out than went in');
      }
    }
    return null;
  }

  /// What somebody should know before saving: a forbidden medicine (F064), or what buying on credit costs (F096).
  static List<({bool stop, String words})> notes(Json view, String type, Json a) => [
    if (type == 'wage.pay')
      for (final words in Staff.notes(view, a)) (stop: false, words: words),
    if (type == 'treatment.save')
      if (Herd.banned('${a['medicine'] ?? ''} ${a['reason'] ?? ''}') case final String words)
        (stop: true, words: words),
    if (type == 'stock.buy' && a['cash_p'] is int && a['cost_p'] is int)
      () {
        final days = a['credit_days'] as int? ?? 0,
            r = Calc.creditCost(cashP: a['cash_p'] as int, creditP: a['cost_p'] as int, days: days);
        if (r.extraP <= 0) {
          return (stop: false, words: tr('বাকিতে কিনে বাড়তি দাম পড়ছে না।', 'Credit costs nothing more here.'));
        }
        final year = r.yearPercent;
        return (
          stop: false,
          words: [
            tr(
              'বাকিতে ${Say.taka(r.extraP, short: true)} বেশি পড়ছে (${Units.plain(r.percentX10!, 1)}%)।',
              'Credit costs ${Say.taka(r.extraP, short: true)} more (${Units.plain(r.percentX10!, 1)}%).',
            ),
            if (year != null) tr('বছরের সুদ ধরলে ${Say.number(year)}%।', 'As a yearly interest that is $year%.'),
          ].join(' '),
        );
      }(),
  ];

  /// What is still missing in one line of a list, such as an item with its amount.
  static String? lacking(List<Ask> asks, Json line) => _lacks(asks, line);

  static String? _lacks(List<Ask> asks, Json a) {
    for (final q in asks) {
      if (!q.asked(a)) continue;
      final v = a[q.key];
      if (q.kind == 'pay') {
        final amount = a[q.of] as int? ?? 0, pay = v is Map ? v : const {}, way = pay['way'] ?? 'all';
        if (way != 'all' && pay['party'] == null) return tr('কার কাছে বাকি', 'Who the debt is with');
        if (way == 'part' && (pay['paid'] == null || (pay['paid'] as int) > amount)) {
          return tr('কত টাকা দেওয়া হলো', 'How much was paid');
        }
        continue;
      }
      if (_empty(v)) {
        if (q.must) return q.title;
        continue;
      }
      if (v is int && v < q.least) return q.title;
      if (_within[q.key] case (final least, final most) when v is int && (v < least || v > most)) {
        String say(int n) => q.places == 0 ? Say.number(n) : Units.plain(n, q.places);
        return tr('${q.title}: ${say(least)} থেকে ${say(most)}', '${q.title}: ${say(least)} to ${say(most)}');
      }
      if (v is String && v.trim().length < q.least) return q.title;
      if (q.kind == 'lines') {
        for (final l in (v as List).cast<Json>()) {
          if (_lacks(q.lines, l) case final String title) return '${q.title}: $title';
        }
      }
    }
    return null;
  }

  /// The answers as an entry. What was not asked or not answered is left out.
  static Json data(Json view, String type, Json a, {String? id}) {
    final form = of(view, type), out = _data(view, form.asks, a);
    // An id that came with the answers says which line this is about.
    final mine = a['id'] ?? (form.id ? id : null);
    if (mine != null) out['id'] = mine;
    for (final k in const ['treatment_id', 'open']) {
      if (a[k] != null) out[k] = a[k];
    }
    if (type == 'attend.save') {
      final marks = out['marks'] as Map? ?? const {};
      out['marks'] = {
        for (final h in Staff.hands(view)) h['id']: out['all'] == true ? 2 : int.parse('${marks[h['id']]}'),
      };
      out.remove('all');
    }
    if (type == 'statement.save') {
      out['lines'] = [
        for (final l in (out['lines'] as List).cast<Json>())
          {'on': l['on'], 'p': l['side'] == 'paid' ? -(l['p'] as int) : l['p'], 'what': ?l['what']},
      ];
    }
    if (type == 'contract.save') {
      out['steps'] = [
        for (final s in (out['steps'] as List? ?? const []).cast<Json>())
          {'what': s['what'], 'way': s['way'], 'at': s['at_${s['what']}'], 'p': s['p']},
      ];
    }
    if (out.remove('client') case final String client) {
      final [grant, ...flock] = client.split('#');
      out['grant_id'] = grant;
      if (flock.join('#') case final String name when name.isNotEmpty) out['flock'] = name;
    }
    if (type == 'order.save') {
      out['lines'] = [
        for (final l in (out['lines'] as List).cast<Json>()) {...l, 'name': _item(view, l['item_id'])?['name'] ?? '-'},
      ];
    }
    if (type == 'feed.mix' || type == 'recipe.save') out['lines'] = _merged((out['lines'] as List).cast<Json>());
    if (type == 'month.open' && a['until'] != null) out['until'] = a['until'];
    return out;
  }

  /// The same ingredient written twice is one line with the sum.
  static List<Json> _merged(List<Json> lines) {
    final sums = <String, int>{};
    for (final l in lines) {
      sums[l['item_id'] as String] = (sums[l['item_id']] ?? 0) + (l['g'] as int);
    }
    return [
      for (final e in sums.entries) {'item_id': e.key, 'g': e.value},
    ];
  }

  static Json _data(Json view, List<Ask> asks, Json a) {
    final out = <String, dynamic>{};
    for (final q in asks) {
      if (!q.asked(a)) continue;
      final v = a[q.key];
      switch (q.kind) {
        case 'pay':
          final amount = a[q.of] as int? ?? 0, pay = v is Map ? v : const {}, way = pay['way'] ?? 'all';
          if (way != 'all') out['paid_p'] = way == 'none' ? 0 : pay['paid'];
          if (amount > 0) out['account'] = pay['account'] ?? 'cash';
          if (pay['party'] != null) out['party_id'] = pay['party'];
        case 'known' || _ when q.kind == 'known' || _empty(v):
          break;
        case 'about':
          out[TaskWords.isBatch(view, v) ? 'batch_id' : 'animal_id'] = v;
        case 'lines':
          out[q.key] = [for (final l in (v as List).cast<Json>()) _data(view, q.lines, l)];
        case _ when q.key.contains('.'):
          final [head, tail] = q.key.split('.');
          (out[head] ??= <String, dynamic>{})[tail] = v;
        default:
          out[q.key] = v is String ? v.trim() : v;
      }
    }
    return out;
  }

  static Json? _item(Json view, Object? id) =>
      (view['items'] as List? ?? const []).cast<Json>().where((i) => i['id'] == id).firstOrNull;
}
