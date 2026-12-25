import 'birds.dart';
import 'calc.dart';
import 'eggs.dart';
import 'forms.dart';
import 'herd.dart';
import 'kinds.dart';
import 'plan.dart';
import 'staff.dart';
import 'text.dart';
import 'today.dart';

/// What somebody wrote, said again in words: for the history, for what waits, and for what was not taken.
abstract final class EntryWords {
  static ({String icon, String title, String? under}) of(Json view, String type, Json d) {
    String? named(String list, Object? id) =>
        (view[list] as List? ?? const []).cast<Json>().where((x) => x['id'] == id).firstOrNull?['name'] as String?;
    int n(String k) => d[k] as int? ?? 0;
    final u = Units((view['farm'] as Map)['settings']);
    final where = TaskWords.about(view, {'about': d['batch_id'] ?? d['animal_id'] ?? d['unit_id']});
    String join(Iterable<String?> parts) => parts.nonNulls.where((p) => p.isNotEmpty).join(', ');
    String? money(String k) => d[k] is int ? Say.taka(n(k), short: true) : null;

    return switch (type) {
      'batch.daily' => (
        icon: 'ui/note-pencil',
        title: tr('দৈনিক হিসাব', 'Daily entry'),
        under: join([
          where,
          tr('মরেছে ${Say.number(n('dead'))}', '${Say.number(n('dead'))} died'),
          if (n('culled') > 0) tr('বাতিল ${Say.number(n('culled'))}', '${Say.number(n('culled'))} culled'),
          for (final f in (d['feed'] as List? ?? const []).cast<Map>()) u.feed(f['g'] as int),
          if (d['water_ml'] != null) Units.litre(n('water_ml')),
          if (d['temp_c10'] != null) '${Say.fixed(n('temp_c10'), 1)}°',
        ]),
      ),
      'batch.weigh' => (
        icon: 'farm/weigh',
        title: tr('ওজন নেওয়া', 'Weighing'),
        under: join([
          where,
          if (d['weights'] is List)
            tr('${Say.number((d['weights'] as List).length)}টি মুরগি', '${(d['weights'] as List).length} birds'),
        ]),
      ),
      'batch.signs' => (
        icon: 'farm/chick',
        title: tr('মৃত্যুর লক্ষণ', 'Signs on the dead'),
        under: join([
          where,
          for (final e in (d['signs'] as Map? ?? const {}).entries)
            if (e.value != 0) '${Birds.sign('${e.key}')} ${Say.number(e.value as int)}',
        ]),
      ),
      'batch.brood' => (
        icon: 'farm/brooder',
        title: tr('ব্রুডার দেখা', 'Brooder'),
        under: join([where, Birds.brood('${d['sign']}'), if (d['temp_c10'] != null) '${Say.fixed(n('temp_c10'), 1)}°']),
      ),
      'batch.set' => (icon: 'ui/calendar-check', title: tr('ব্যাচের পরিকল্পনা', 'Plan of the batch'), under: where),
      'plan.save' => (
        icon: 'ui/calendar-check',
        title: tr('ব্যাচ পরিকল্পনা', 'Batch planned'),
        under: join([
          d['title'] as String?,
          Kinds.name('${d['kind']}'),
          tr('${Say.number(n('birds'))}টি', '${Say.number(n('birds'))} birds'),
          if (d['place_on'] is String) Say.date(d['place_on'] as String),
        ]),
      ),
      'plan.end' => (icon: 'ui/calendar-check', title: tr('পরিকল্পনা শেষ', 'Plan ended'), under: null),
      'hatch.save' => (
        icon: 'farm/hatch',
        title: tr('ডিম বসানো', 'Eggs set'),
        under: join([Hatching.name('${d['species']}'), tr('${Say.number(n('eggs'))}টি', Say.number(n('eggs')))]),
      ),
      'hatch.check' => (
        icon: 'farm/candle-egg',
        title: tr('ডিম পরীক্ষা', 'Eggs looked through'),
        under: tr(
          'অনুর্বর ${Say.number(n('clear'))}, নষ্ট ${Say.number(n('dead'))}',
          '${Say.number(n('clear'))} not fertile, ${Say.number(n('dead'))} dead',
        ),
      ),
      'hatch.out' => (
        icon: 'farm/hatch',
        title: tr('বাচ্চা ফুটেছে', 'Hatched'),
        under: tr('${Say.number(n('hatched'))}টি', Say.number(n('hatched'))),
      ),
      'batch.place' => (
        icon: 'farm/chick',
        title: tr('বাচ্চা তোলা', 'New chicks'),
        under: join([
          named('units', d['unit_id']),
          d['name'] as String?,
          tr('${Say.number(n('bought'))}টি', Say.number(n('bought'))),
        ]),
      ),
      'batch.sell' => (
        icon: 'ui/hand-coins',
        title: tr('মুরগি বিক্রি', 'Birds sold'),
        under: join([
          where,
          tr('${Say.number(n('birds'))}টি', '${Say.number(n('birds'))} birds'),
          Units.kg(n('weight_g')),
          money('price_p'),
        ]),
      ),
      'batch.move' => (
        icon: 'ui/truck',
        title: tr('মুরগি সরানো', 'Birds moved'),
        under: join([where, tr('${Say.number(n('birds'))}টি', Say.number(n('birds')))]),
      ),
      'batch.close' => (icon: 'ui/lock-key', title: tr('ব্যাচ বন্ধ', 'Batch closed'), under: where),
      'eggs.collect' => (
        icon: 'farm/egg',
        title: tr('ডিম তোলা', 'Eggs collected'),
        under: join([where, u.egg(n('good') + n('cracked') + n('small') + n('dirty'))]),
      ),
      'eggs.out' => (
        icon: 'farm/egg-tray',
        title: switch (d['way']) {
          'home' => tr('ডিম নিজে খাওয়া', 'Eggs used at home'),
          'broken' => tr('ডিম ভেঙেছে', 'Eggs broken'),
          _ => tr('ডিম বিক্রি', 'Eggs sold'),
        },
        under: join([where, u.egg(n('pieces')), Eggs.grade('${d['grade']}')]),
      ),
      'milk.record' => (
        icon: 'farm/milk-can',
        title: d['session'] == 'pm' ? tr('বিকালের দুধ', 'Evening milk') : tr('সকালের দুধ', 'Morning milk'),
        under: join([
          if (d['cows'] is List)
            tr('${Say.number((d['cows'] as List).length)}টি গাভী', '${(d['cows'] as List).length} cows'),
          Units.litre((d['cows'] as List? ?? const []).fold(n('total_ml'), (a, c) => a + ((c as Map)['ml'] as int))),
        ]),
      ),
      'milk.use' => (icon: 'farm/milk-can', title: tr('দুধের ব্যবহার', 'Milk used'), under: Units.litre(n('ml'))),
      'milk.sell' => (
        icon: 'ui/hand-coins',
        title: tr('দুধ বিক্রি', 'Milk sold'),
        under: join([Units.litre(n('ml')), money('price_p')]),
      ),
      'milk.order' => (icon: 'ui/list-checks', title: tr('দোহানোর ক্রম বদল', 'Order of milking changed'), under: null),
      'expense.add' => (
        icon: 'ui/hand-coins',
        title: tr('খরচ', 'Expense'),
        under: join([MoneyWords.expense('${d['kind']}'), money('amount_p'), where, d['note'] as String?]),
      ),
      'purse.move' => (
        icon: 'ui/wallet',
        title: d['from'] == 'owner'
            ? tr('টাকা জমা', 'Money put in')
            : (d['to'] == 'owner' ? tr('মালিক তুলেছেন', 'Taken out by the owner') : tr('টাকা সরানো', 'Money moved')),
        under: join([
          money('amount_p'),
          if (d['from'] != 'owner') MoneyWords.purse('${d['from']}'),
          if (d['to'] != 'owner') MoneyWords.purse('${d['to']}'),
          d['note'] as String?,
        ]),
      ),
      'stock.buy' => (
        icon: 'farm/feed-sack',
        title: tr('কেনা', 'Bought'),
        under: join([named('items', d['item_id']), if (n('qty') > 0) Units.kg(n('qty')), money('cost_p')]),
      ),
      'debt.open' => (
        icon: 'ui/coins',
        title: d['way'] == 'owes_us' ? tr('আগের পাওনা', 'Owed to us before') : tr('আগের দেনা', 'Owed by us before'),
        under: join([named('parties', d['party_id']), money('amount_p')]),
      ),
      'bring.save' => (
        icon: 'ui/file-text',
        title: tr('ফাইল থেকে আনা', 'Brought from a file'),
        under: d['file'] as String?,
      ),
      'debt.pay' => (
        icon: 'ui/coins',
        title: tr('বাকির টাকা', 'Debt paid'),
        under: join([named('parties', d['party_id']), money('amount_p')]),
      ),
      'animal.save' => (
        icon: 'farm/ear-tag',
        title: tr('পশুর তথ্য', 'Animal'),
        under: '${d['name'] ?? d['tag'] ?? ''}',
      ),
      'cow.heat' => (icon: 'farm/cow', title: tr('গরম দেখা', 'Heat seen'), under: where),
      'cow.serve' => (
        icon: 'farm/semen-straw',
        title: tr('বীজ দেওয়া', 'Service'),
        under: join([where, d['sire'] as String?, money('cost_p')]),
      ),
      'cow.check' => (
        icon: 'ui/stethoscope',
        title: tr('গর্ভ পরীক্ষা', 'Pregnancy test'),
        under: join([
          where,
          HerdWords.event({'kind': 'check', 'result': d['result']}).under,
        ]),
      ),
      'cow.lost' => (icon: 'ui/warning', title: tr('গর্ভপাত', 'Lost the calf'), under: d['note'] as String?),
      'cow.calve' => (
        icon: 'farm/calf',
        title: tr('প্রসব', 'Calving'),
        under: join([
          where,
          tr(
            '${Say.number((d['young'] as List? ?? const []).length)}টি বাচ্চা',
            '${(d['young'] as List? ?? const []).length} born',
          ),
        ]),
      ),
      'cow.placenta' => (icon: 'farm/calf', title: tr('ফুল পড়েছে', 'Afterbirth is out'), under: null),
      'cow.dry' => (icon: 'farm/milk-can', title: tr('দুধ শুকানো', 'Dried off'), under: where),
      'cow.udder' => (icon: 'farm/drinker', title: tr('ওলান পরীক্ষা', 'Udder test'), under: where),
      'calf.care' => (icon: 'farm/calf', title: tr('বাছুরের যত্ন', 'Care of the calf'), under: where),
      'calf.wean' => (icon: 'farm/calf', title: tr('দুধ ছাড়ানো', 'Weaned'), under: where),
      'animal.weigh' => (
        icon: 'farm/weigh',
        title: tr('পশুর ওজন', 'Animal weighed'),
        under: join([
          where,
          if (d['weight_g'] is int) Units.kg(n('weight_g')),
          if (d['girth_cm'] is int) tr('বুকের বেড় ${Say.number(n('girth_cm'))} সেমি', 'girth ${n('girth_cm')} cm'),
        ]),
      ),
      'animal.score' => (
        icon: 'farm/cow',
        title: tr('শরীরের অবস্থা', 'Body condition'),
        under: join([where, HerdWords.scoreSays(n('score_x100'))]),
      ),
      'animal.group' => (
        icon: 'farm/cow',
        title: tr('দল বদল', 'Group changed'),
        under: join([
          tr(
            '${Say.number((d['animals'] as List? ?? const []).length)}টি পশু',
            '${(d['animals'] as List? ?? const []).length} animals',
          ),
          if (d['group'] is String) HerdWords.group(d['group'] as String),
        ]),
      ),
      'animal.target' => (
        icon: 'farm/bull',
        title: tr('মোটাতাজার লক্ষ্য', 'Fattening target'),
        under: join([d['lot'] as String?, if (d['target_g'] is int) Units.kg(n('target_g'))]),
      ),
      'animal.sell' => (
        icon: 'ui/hand-coins',
        title: tr('পশু বিক্রি', 'Animal sold'),
        under: join([where, money('price_p')]),
      ),
      'animal.gone' => (
        icon: 'ui/warning',
        title: d['way'] == 'stolen' ? tr('পশু চুরি', 'Animal stolen') : tr('পশু মারা গেছে', 'Animal died'),
        under: join([where, d['reason'] as String?]),
      ),
      'herd.feed' => (
        icon: 'farm/feed-sack',
        title: tr('গোয়ালের খাদ্য', 'Feed of the herd'),
        under: join([
          if (d['group'] is String) HerdWords.group(d['group'] as String),
          tr(
            '${Say.number((d['animals'] as List? ?? const []).length)}টি পশু',
            '${(d['animals'] as List? ?? const []).length} animals',
          ),
          for (final f in (d['feed'] as List? ?? const []).cast<Map>()) Units.kg(f['g'] as int),
        ]),
      ),
      'milk.test' => (
        icon: 'farm/vial',
        title: tr('দুধের মান', 'Milk quality'),
        under: join([
          d['source'] == 'centre'
              ? tr('সংগ্রহ কেন্দ্রের রসিদ', 'Receipt of the centre')
              : tr('নিজের পরীক্ষা', 'Own test'),
          if (d['fat_x100'] is int) tr('ফ্যাট ${Say.fixed(n('fat_x100'), 2)}%', 'fat ${Say.fixed(n('fat_x100'), 2)}%'),
        ]),
      ),
      'share.add' => (icon: 'ui/share-network', title: tr('লিংক বানানো', 'Link made'), under: where),
      'share.end' => (icon: 'ui/share-network', title: tr('লিংক বন্ধ', 'Link ended'), under: null),
      'vet.link' || 'vet.end' => (
        icon: 'ui/stethoscope',
        title: type == 'vet.link'
            ? tr('ডাক্তারকে লিঙ্ক দেওয়া', 'Link given to a vet')
            : tr('ডাক্তারের লিঙ্ক বন্ধ', 'Link of a vet ended'),
        under: d['name'] as String?,
      ),
      'grant.save' || 'grant.end' || 'grant.take' => (
        icon: 'ui/eye',
        title: switch (type) {
          'grant.save' => tr('ডিলার বা কোম্পানিকে দেখতে দেওয়া', 'A dealer or a company may look'),
          'grant.end' => tr('খামার দেখা বন্ধ', 'May no longer look'),
          _ => tr('নতুন খামার যোগ হয়েছে', 'A farm was added'),
        },
        under: named('parties', d['party_id']),
      ),
      'support.open' || 'support.end' || 'support.look' => (
        icon: 'ui/question',
        title: switch (type) {
          'support.open' => tr('সাপোর্টকে ২৪ ঘণ্টা দেখতে দেওয়া', 'Support may look for 24 hours'),
          'support.end' => tr('সাপোর্টের দেখা বন্ধ', 'Support may no longer look'),
          _ => tr('সাপোর্ট খামারটি দেখেছে', 'Support looked at the farm'),
        },
        under: null,
      ),
      'account.leave' || 'account.stay' => (
        icon: 'ui/trash',
        title: type == 'account.leave'
            ? tr('অ্যাকাউন্ট ও সব তথ্য মুছতে বলা', 'Asked to delete the account and all data')
            : tr('মোছা বাতিল, সব থাকবে', 'Deleting called off, everything stays'),
        under: null,
      ),
      'message.send' => (
        icon: 'ui/share-network',
        title: tr('বাকি মনে করানো', 'Reminder of a debt'),
        under: join([
          '${d['channel']}' == 'sms' ? 'SMS' : 'WhatsApp',
          switch (d['state']) {
            'sent' => tr('পাঠানো হয়েছে', 'sent'),
            'test' => tr('পরীক্ষা, যায়নি', 'a test, nothing went out'),
            _ => tr('যায়নি', 'did not go out'),
          },
        ]),
      ),
      'sensor.add' || 'sensor.end' => (
        icon: 'ui/thermometer-simple',
        title: type == 'sensor.add'
            ? tr('তাপমাত্রার যন্ত্র যোগ', 'Device added')
            : tr('তাপমাত্রার যন্ত্র বন্ধ', 'Device ended'),
        under: d['name'] as String?,
      ),
      'treatment.save' => (
        icon: 'farm/syringe',
        title: tr('চিকিৎসা', 'Treatment'),
        under: join([where, d['medicine'] as String?]),
      ),
      'unit.save' => (icon: 'farm/shed', title: tr('শেড বা গোয়াল', 'Shed or barn'), under: d['name'] as String?),
      'unit.state' => (
        icon: 'farm/shed',
        title: tr('শেডের অবস্থা', 'State of a shed'),
        under: join([named('units', d['id']), StateWords.shed('${d['state']}')]),
      ),
      'item.save' => (icon: 'farm/feed-sack', title: tr('মজুদের জিনিস', 'Thing in store'), under: d['name'] as String?),
      'party.save' => (icon: 'ui/handshake', title: tr('লেনদেনের নাম', 'Trade partner'), under: d['name'] as String?),
      'farm.save' => (
        icon: 'ui/gear-six',
        title: tr('খামারের সেটিং', 'Settings of the farm'),
        under: d['name'] as String?,
      ),
      'task.save' => (icon: 'ui/calendar-check', title: tr('নিজের কাজ', 'Own task'), under: d['title'] as String?),
      'task.mark' => (
        icon: 'ui/check-circle',
        title: d['state'] == 'done' ? tr('কাজ হয়েছে', 'Task done') : tr('কাজ পরে রাখা', 'Task put off'),
        under: d['due_on'] is String ? Say.date(d['due_on'] as String) : null,
      ),
      'task.end' => (icon: 'ui/calendar-check', title: tr('কাজ বাদ', 'Task ended'), under: null),
      'file.add' => (
        icon: d['kind'] == 'voice' ? 'ui/microphone' : 'ui/camera',
        title: d['kind'] == 'voice' ? tr('কথার নোট', 'Spoken note') : tr('ছবি', 'Photo'),
        under: where,
      ),
      'file.remove' => (icon: 'ui/trash', title: tr('ছবি বা কথা সরানো', 'Photo or note taken away'), under: null),
      'person.save' => (icon: 'ui/users-three', title: tr('কর্মীর তথ্য', 'Person'), under: d['name'] as String?),
      'person.stop' => (icon: 'ui/users-three', title: tr('কর্মীর প্রবেশ বন্ধ', 'Access ended'), under: null),
      'person.pin' => (icon: 'ui/lock-key', title: tr('নতুন PIN', 'New PIN'), under: null),
      'phone.remove' => (icon: 'ui/device-mobile', title: tr('ফোন বাদ', 'Phone removed'), under: null),
      'review.decide' => (icon: 'ui/check', title: tr('সিদ্ধান্ত', 'Decision'), under: null),
      'entry.correct' => (
        icon: 'ui/pencil-simple-line',
        title: tr('ভুল ঠিক করা', 'Correction'),
        under: d['reason'] as String?,
      ),
      'record.end' => (icon: 'ui/check-circle', title: tr('শেষ করা', 'Closed'), under: d['note'] as String?),
      'vaccine.start' => (icon: 'farm/vial', title: tr('টিকার সূচি বসানো', 'Vaccine plan put on'), under: where),
      'milk.round' => (
        icon: 'farm/milk-can',
        title: tr('বাড়ি বাড়ি দুধ', 'Milk round'),
        under: tr(
          '${Say.number((d['lines'] as List? ?? const []).length)}টি বাড়ি',
          '${(d['lines'] as List? ?? const []).length} houses',
        ),
      ),
      'wage.pay' => (
        icon: 'ui/hand-coins',
        title: Staff.word('${d['what']}'),
        under: join([Staff.hand(view, d['id'])?['name'] as String?, money('amount_p'), d['note'] as String?]),
      ),
      // The rest are the forms of the small books, which know their own name.
      _ when Forms.types.contains(type) => () {
        final form = Forms.of(view, type);
        return (
          icon: form.icon,
          title: form.title,
          under: join([
            where,
            named('parties', d['party_id']),
            named('items', d['item_id']),
            for (final k in const ['name', 'who', 'medicine', 'text', 'reason', 'seen']) d[k] as String?,
            money('amount_p'),
            money('counted_p'),
            if (d['until'] is String) Say.date(d['until'] as String),
          ]),
        );
      }(),
      _ => (icon: 'ui/note-pencil', title: tr('লেখা', 'Entry'), under: where),
    };
  }
}

abstract final class MoneyWords {
  static const expenses = [
    'medicine', 'litter', 'labour', 'transport', 'power', 'rent', 'repair', 'fuel', 'vet', 'other', //
  ];

  static String expense(String kind) => switch (kind) {
    'medicine' => tr('ওষুধ', 'Medicine'),
    'litter' => tr('লিটার', 'Litter'),
    'labour' => tr('মজুরি', 'Wages'),
    'transport' => tr('পরিবহন', 'Transport'),
    'power' => tr('বিদ্যুৎ', 'Electricity'),
    'rent' => tr('ভাড়া', 'Rent'),
    'repair' => tr('মেরামত', 'Repair'),
    'fuel' => tr('জ্বালানি', 'Fuel'),
    'vet' => tr('ডাক্তার', 'Vet'),
    'chick' => tr('বাচ্চা', 'Chicks'),
    'feed' => tr('খাদ্য', 'Feed'),
    'before' => tr('অ্যাপ শুরুর আগের', 'Before the app'),
    'moved' => tr('স্থানান্তর', 'Moved'),
    _ => tr('অন্যান্য', 'Other'),
  };

  /// A line of the accounts: what money came from or went to.
  static String line(String grade) => switch (grade) {
    'birds' => tr('মুরগি', 'Birds'),
    'eggs' => tr('ডিম', 'Eggs'),
    'milk' => tr('দুধ', 'Milk'),
    'animal' => tr('পশু', 'Animals'),
    'interest' => tr('সুদ', 'Interest'),
    'contract' => tr('চুক্তির পালন ফি', 'Contract fee'),
    'lost' => tr('নষ্ট ও ঘাটতি', 'Lost from the store'),
    'count' => tr('গোনার অমিল', 'Difference when counted'),
    'dung' => tr('গোবর', 'Dung'),
    'bags' => tr('খালি বস্তা', 'Empty bags'),
    'grass' => tr('ঘাস', 'Grass'),
    'bought' => tr('পশু কেনা', 'Animals bought'),
    'service' => tr('প্রজনন', 'Breeding'),
    'medicine' => tr('ওষুধ ও টিকা', 'Medicine and vaccines'),
    'machine' => tr('যন্ত্র ও ঘর', 'Machines and buildings'),
    'result' => tr('এ পর্যন্ত লাভ', 'Result until now'),
    'put_in' => tr('মূলধন', 'Capital'),
    'advance' => tr('কর্মীর কাছে অগ্রিম', 'Advances to workers'),
    'receivable' => tr('ক্রেতার কাছে বাকি', 'Buyers owe'),
    'payable' => tr('ডিলার ও অন্যের পাওনা', 'Owed to dealers and others'),
    'loan' => tr('ঋণ', 'Loans'),
    'store' => tr('মজুদ', 'Store'),
    'machines' => tr('যন্ত্র ও ঘর (বর্তমান মূল্য)', 'Machines and buildings, worth now'),
    'asset' => tr('যন্ত্র ও ঘর কেনা', 'Machines and buildings bought'),
    'income' => tr('আয়', 'Income'),
    'batch' => tr('ব্যাচের খরচ', 'Costs of batches'),
    'shared' => tr('যৌথ খরচ', 'Shared costs'),
    'owner' => tr('মালিকের দেওয়া-নেওয়া', 'Owner in and out'),
    'opening' => tr('শুরুর হিসাব', 'Opening'),
    'price_difference' => tr('দামের পার্থক্য', 'Difference of prices'),
    'mixing' => tr('মিশ্রণ', 'Mixing'),
    'buying' => tr('কেনা', 'Buying'),
    'cash' || 'bkash' || 'nagad' || 'bank' => purse(grade),
    _ => expense(grade),
  };

  static const purses = ['cash', 'bkash', 'nagad', 'bank'];

  static String purse(String name) => switch (name) {
    'cash' => tr('হাতে নগদ', 'Cash in hand'),
    'bkash' => tr('বিকাশ', 'bKash'),
    'nagad' => tr('নগদ মোবাইল', 'Nagad mobile'),
    'opening' => tr('অ্যাপ শুরুর আগের', 'From before the app'),
    _ => tr('ব্যাংক', 'Bank'),
  };
}

abstract final class StateWords {
  static String shed(String state) => switch (state) {
    'running' => tr('মুরগি আছে', 'In use'),
    'cleaning' => tr('পরিষ্কার চলছে', 'Being cleaned'),
    'disinfecting' => tr('জীবাণুনাশ চলছে', 'Being disinfected'),
    'resting' => tr('বিরতি চলছে', 'Resting'),
    'ready' => tr('তৈরি', 'Ready'),
    _ => tr('খালি', 'Empty'),
  };

  static String animal(String state) => switch (state) {
    'calf' => tr('বাছুর', 'Calf'),
    'heifer' => tr('বকনা', 'Heifer'),
    'served' => tr('বীজ দেওয়া', 'Served'),
    'pregnant' => tr('গাভিন', 'Pregnant'),
    'milking' => tr('দুধে', 'In milk'),
    'dry' => tr('দুধ শুকনো', 'Dry'),
    'bull' => tr('ষাঁড়', 'Bull'),
    'sold' => tr('বিক্রি', 'Sold'),
    'dead' => tr('মৃত', 'Dead'),
    'stolen' => tr('চুরি', 'Stolen'),
    'open' => tr('খালি', 'Open'),
    _ => tr('গাভিন নয়', 'Not pregnant'),
  };

  static String role(String role) => switch (role) {
    'owner' => tr('মালিক', 'Owner'),
    'manager' => tr('ম্যানেজার', 'Manager'),
    'worker' => tr('কর্মী', 'Worker'),
    'vet' => tr('ডাক্তার', 'Vet'),
    'field' => tr('মাঠকর্মী', 'Field staff'),
    _ => tr('হিসাবরক্ষক', 'Accountant'),
  };
}

/// Prices of the market and the weather, as they are said.
abstract final class AroundWords {
  static String what(String w) => switch (w) {
    'eggs' => tr('ডিম', 'Eggs'),
    'milk' => tr('দুধ', 'Milk'),
    'beef' => tr('গরু, জীবন্ত', 'Cattle, live'),
    _ => Kinds.name(w),
  };

  static String each(String w) => switch (w) {
    'eggs' => tr('প্রতিটি', 'each'),
    'milk' => tr('লিটার', 'a litre'),
    _ => tr('কেজি', 'a kg'),
  };

  static String price(Map p) => p['low_p'] == p['high_p']
      ? Say.taka(p['low_p'] as int, short: true)
      : '${Say.taka(p['low_p'] as int, short: true)}–${Say.taka(p['high_p'] as int, short: true)}';

  /// A price of more than three days ago says that it is old (F107).
  static bool old(Map p, String today) => Calc.ageDays(placedOn: p['on'] as String, on: today) > 3;
}

/// How many more birds or animals fit into the size of the package. The server decides; this says it before the form is sent.
abstract final class Room {
  static String? lacks(Json view, String what, int more) {
    final room = (view['room'] as Map?)?[what] as int?;
    if (room == null || more <= room) return null;
    return switch (what) {
      'birds' => tr(
        'এই খামারের সীমায় আর ${Say.number(room)} পাখির জায়গা আছে।',
        'There is room for ${Say.number(room)} more birds on this farm.',
      ),
      'cattle' => tr(
        'এই খামারের সীমায় আর ${Say.number(room)} পশুর জায়গা আছে।',
        'There is room for ${Say.number(room)} more animals on this farm.',
      ),
      _ => tr('চলতি ব্যাচ বন্ধ করে নতুনটি তুলুন।', 'Close the running batch and then place the next.'),
    };
  }
}
