import 'package:farm_core/farm_core.dart';
import 'package:material_ui/material_ui.dart';

import 'cattle.dart';
import 'cattle_forms.dart';
import 'form.dart';
import 'here.dart';
import 'look.dart';
import 'notes.dart';
import 'parts.dart';
import 'sign_in.dart' show wrong;
import 'work.dart';

/// Animals fattened together (F060, F062): the days that are left, who gains, and who does not any more.
class LotsOfCattlePage extends StatelessWidget {
  const LotsOfCattlePage({super.key});

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), look = Look.of(context), lots = Herd.lots(here.farm);
    return Sheet(
      title: tr('মোটাতাজার ব্যাচ', 'Fattening'),
      icon: 'farm/bull',
      dairy: true,
      foot: here.can('batch.open')
          ? Go(tr('নতুন ব্যাচ', 'New batch'), () => open(context, const TargetPage()), icon: 'ui/plus')
          : null,
      children: [
        if (lots.isEmpty)
          Empty(
            icon: 'farm/bull',
            title: tr('এখনও কোনো ব্যাচ নেই', 'No batch yet'),
            words: tr(
              'কোরবানি বা অন্য দিন ধরে গরু বেছে লক্ষ্য ওজন ঠিক করুন। তারপর ওজন লিখলেই দেখা যাবে, সময়মতো পৌঁছাবে কি না।',
              'Choose the animals, a day such as Eid, and the weight. Each weighing then says whether they get there in time.',
            ),
          ),
        for (final lot in lots) ...[
          Over(
            lot['lot'] as String,
            action: here.can('batch.open')
                ? IconButton(
                    constraints: const BoxConstraints(minWidth: 48, minHeight: 48),
                    onPressed: () => open(context, TargetPage(lot: lot)),
                    icon: Pic('ui/pencil-simple-line', label: tr('বদলান', 'Change')),
                  )
                : null,
          ),
          Padding(
            padding: const EdgeInsets.fromLTRB(20, 0, 20, 4),
            child: Text(
              [
                tr('${Say.number((lot['animals'] as List).length)}টি', '${(lot['animals'] as List).length}'),
                if (lot['target_on'] is String) Say.date(lot['target_on'] as String),
                if (lot['days_left'] is int)
                  (lot['days_left'] as int) >= 0
                      ? tr('বাকি ${Say.days(lot['days_left'] as int)}', '${Say.days(lot['days_left'] as int)} left')
                      : tr('দিন পার হয়েছে', 'the day has passed'),
                if (lot['target_g'] is int)
                  tr('লক্ষ্য ${Units.kg(lot['target_g'] as int)}', 'target ${Units.kg(lot['target_g'] as int)}'),
              ].join(', '),
              style: Words.body.copyWith(color: look.soft),
            ),
          ),
          for (final a in (lot['animals'] as List).cast<Json>())
            Line(
              icon: 'farm/bull',
              title: a['name'] as String,
              under: a['last_g'] == null
                  ? tr('ওজন লেখা নেই', 'not weighed yet')
                  : [
                      if (a['gain_g'] != null)
                        (a['stalled'] == true
                            ? tr(
                                'আর বাড়ছে না, দিনে ${Say.number(a['gain_g'] as int)} গ্রাম',
                                'not growing, ${Say.number(a['gain_g'] as int)} g a day',
                              )
                            : tr(
                                'দিনে ${Say.number(a['gain_g'] as int)} গ্রাম',
                                '${Say.number(a['gain_g'] as int)} g a day',
                              )),
                      if (a['expect_g'] != null && a['target_g'] != null)
                        (a['expect_g'] as int) >= (a['target_g'] as int)
                            ? tr('সময়মতো পৌঁছাবে', 'gets there in time')
                            : tr(
                                'এভাবে চললে ${Units.kg(a['expect_g'] as int)} হবে',
                                'reaches ${Units.kg(a['expect_g'] as int)} like this',
                              ),
                      if (a['kg_cost_p'] != null)
                        tr(
                          'কেজিতে খরচ ${Say.taka(a['kg_cost_p'] as int)}',
                          '${Say.taka(a['kg_cost_p'] as int)} for each kg',
                        ),
                    ].join(', '),
              value: a['last_g'] == null ? null : '${a['guess'] == true ? '≈ ' : ''}${Units.kg(a['last_g'] as int)}',
              valueColor: a['stalled'] == true ? look.watch : null,
              onTap: () => open(context, AnimalView(a['id'] as String)),
            ),
        ],
        Small(
          tr(
            'এভাবে চললে কত হবে, তা শেষ দুই ওজনের গড় বৃদ্ধি ধরে হিসাব। নিশ্চয়তা নয়।',
            'What they reach is worked out from the gain between the last two weighings. It is no certainty.',
          ),
        ),
      ],
    );
  }
}

class TargetPage extends StatefulWidget {
  const TargetPage({super.key, this.lot});

  final Json? lot;

  @override
  State<TargetPage> createState() => _TargetPageState();
}

class _TargetPageState extends State<TargetPage> {
  late final _name = TextEditingController(text: widget.lot?['lot'] as String?);
  late final _in = {for (final a in (widget.lot?['animals'] as List? ?? const []).cast<Json>()) a['id'] as String};
  late final _before = {..._in};
  late int? _g = widget.lot?['target_g'] as int?;
  late String? _on = widget.lot?['target_on'] as String?;

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context);
    final animals = here
        .list('animals')
        .where((a) => a['state'] != 'milking' && (a['lot'] == null || _before.contains(a['id'])))
        .toList();
    return Sheet(
      title: widget.lot == null ? tr('নতুন মোটাতাজার ব্যাচ', 'New fattening batch') : widget.lot!['lot'] as String,
      icon: 'farm/bull',
      dairy: true,
      foot: Go(
        tr('সেভ করুন', 'Save'),
        said(_name) == null || _in.isEmpty
            ? null
            : () {
                here.write('animal.target', {
                  'animals': _in.toList(),
                  'lot': said(_name),
                  'target_g': _g,
                  'target_on': _on,
                });
                final out = _before.difference(_in).toList();
                if (out.isNotEmpty) here.write('animal.target', {'animals': out, 'lot': null});
                finish(context);
              },
      ),
      children: [
        TextRow(
          title: tr('ব্যাচের নাম', 'Name of the batch'),
          hint: tr('যেমন: কোরবানি ২০২৭', 'Such as: Eid 2027'),
          text: _name,
          onChanged: (_) => setState(() {}),
        ),
        DayRow(
          title: tr('কোন দিন বেচবেন', 'Day of the sale'),
          day: _on,
          today: here.today,
          ahead: true,
          onChanged: (d) => setState(() => _on = d),
        ),
        NumberRow(
          title: tr('প্রতিটির লক্ষ্য ওজন', 'Target weight of each'),
          icon: 'farm/weigh',
          unit: tr('কেজি', 'kg'),
          places: 3,
          value: _g,
          onChanged: (v) => setState(() => _g = v),
        ),
        if (animals.isEmpty)
          Line(
            icon: 'ui/plus',
            title: tr('আগে গরু যোগ করুন', 'Add the animals first'),
            onTap: () => open(context, const AnimalPage()),
          )
        else
          PickRow<String>(
            many: true,
            title: tr('কোন কোন গরু?', 'Which animals?'),
            choices: [
              for (final a in animals) (value: a['id'] as String, words: TaskWords.animalName(a), icon: animalIcon(a)),
            ],
            chosen: _in,
            onTap: (id) => setState(() => _in.contains(id) ? _in.remove(id) : _in.add(id)),
          ),
        const SizedBox(height: 16),
      ],
    );
  }
}

/// A card for buyers (F063): a link that opens without an account and ends on the day that is written on it.
class SaleCardPage extends StatefulWidget {
  const SaleCardPage(this.id, {super.key});

  final String id;

  @override
  State<SaleCardPage> createState() => _SaleCardPageState();
}

class _SaleCardPageState extends State<SaleCardPage> {
  final _place = TextEditingController(), _phone = TextEditingController(), _note = TextEditingController();
  final _photos = <String>[];
  late final Json? _grown = switch (Here.read(context)) {
    final here =>
      here.find('animals', widget.id) == null ? null : Herd.growth(here.farm, here.find('animals', widget.id)!),
  };
  late int? _g = _grown?['last_g'] as int?;
  int? _price;
  int _days = 15;
  bool _busy = false;

  @override
  void initState() {
    super.initState();
    final here = Here.read(context);
    _place.text = here.store.choice('sale_place') ?? '';
    _phone.text = here.store.choice('sale_phone') ?? '';
    _photos.addAll([
      for (final p in Portraits.of(here, widget.id).values)
        if (p.sent) p.id,
    ]);
  }

  Future<void> _send(Here here) async {
    setState(() => _busy = true);
    try {
      final answer = await here.api.post('shares', {
        'id': Store.newId(), 'animal_id': widget.id, 'days': _days, 'photos': _photos, //
        'price_p': ?_price,
        if (_g != null) ...{'weight_g': _g, 'guess': _g == _grown?['last_g'] && _grown?['guess'] == true},
        'place': ?said(_place), 'phone': ?said(_phone), 'note': ?said(_note),
      });
      here.store
        ..choose('sale_place', _place.text.trim())
        ..choose('sale_phone', _phone.text.trim());
      await here.sync();
      await here.phone.shareText(answer['url'] as String);
      if (mounted) Navigator.pop(context);
    } on ApiError catch (e) {
      if (mounted) tell(context, e.message ?? wrong(e));
    }
    if (mounted) setState(() => _busy = false);
  }

  Future<void> _end(Here here, String share) async {
    final yes = await sure(
      context,
      title: tr('কার্ড বন্ধ করবেন?', 'Close the card?'),
      words: tr('যাদের লিংক দিয়েছেন, তারা আর দেখতে পাবে না।', 'Nobody who has the link can see it any more.'),
      yes: tr('বন্ধ করুন', 'Close it'),
    );
    if (!yes) return;
    try {
      await here.api.post('shares/end', {'id': share});
      await here.sync();
      if (mounted) tell(context, tr('কার্ড বন্ধ হয়েছে', 'The card is closed'));
    } on ApiError catch (e) {
      if (mounted) tell(context, wrong(e));
    }
  }

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), look = Look.of(context), a = here.find('animals', widget.id);
    if (a == null) return const Gone();
    final held = Holds.on(here.list('holds'), product: 'meat', date: here.today, animalId: widget.id).isNotEmpty;
    final open_ = here.list('shares').where((s) => s['about_id'] == widget.id).firstOrNull;
    final photos = [
      for (final f in here.list('files'))
        if (f['animal_id'] == widget.id && f['kind'] == 'photo') f['id'] as String,
    ];
    return Sheet(
      title: tr('বিক্রির কার্ড', 'Card for sale'),
      under: TaskWords.animalName(a),
      icon: 'ui/share-network',
      dairy: true,
      foot: Go(
        _busy
            ? tr('বানানো হচ্ছে', 'Making it')
            : (open_ == null
                  ? tr('লিংক বানিয়ে পাঠান', 'Make the link and send it')
                  : tr('নতুন লিংক বানান', 'Make a new link')),
        _busy || held ? null : () => _send(here),
        icon: 'ui/share-network',
      ),
      children: [
        if (held)
          Line(
            held: true,
            icon: 'farm/vial',
            title: tr('ওষুধের মেয়াদ চলছে', 'A medicine is still working'),
            under: tr('মেয়াদ শেষ হলে কার্ড বানানো যাবে', 'The card can be made when it is over'),
          ),
        if (open_ != null)
          Line(
            icon: 'ui/x',
            title: tr('এখনকার কার্ড বন্ধ করুন', 'Close the card that is open'),
            under: tr(
              '${Say.date(open_['until'] as String)} পর্যন্ত চালু। নতুন লিংক বানালে আগেরটি নিজে বন্ধ হবে।',
              'Open until ${Say.date(open_['until'] as String)}. A new link closes it as well.',
            ),
            onTap: () => _end(here, open_['id'] as String),
          ),
        if (photos.isEmpty)
          Small(
            tr(
              'পশুর পাতায় ছবি তুলে পাঠানো শেষ হলে এখানে বাছা যাবে।',
              'Take photos on the page of the animal; when they are sent you can choose them here.',
            ),
          )
        else
          SizedBox(
            height: 132,
            child: ListView.separated(
              scrollDirection: Axis.horizontal,
              padding: const EdgeInsets.fromLTRB(20, 16, 20, 8),
              itemCount: photos.length,
              separatorBuilder: (_, _) => const SizedBox(width: 10),
              itemBuilder: (_, i) {
                final on = _photos.contains(photos[i]);
                return Semantics(
                  button: true,
                  selected: on,
                  label: tr('ছবি ${Say.number(i + 1)}', 'Photo ${i + 1}'),
                  child: InkWell(
                    onTap: () => setState(
                      () => on ? _photos.remove(photos[i]) : (_photos.length < 4 ? _photos.add(photos[i]) : null),
                    ),
                    child: Container(
                      width: 108,
                      decoration: BoxDecoration(
                        borderRadius: BorderRadius.circular(10),
                        border: Border.all(color: on ? look.ink : look.line, width: on ? 3 : 1.4),
                      ),
                      clipBehavior: Clip.antiAlias,
                      child: Stack(
                        fit: StackFit.expand,
                        children: [
                          FarmPhoto(photos[i], small: true),
                          if (on)
                            Align(
                              alignment: Alignment.topRight,
                              child: Container(
                                color: look.ink,
                                padding: const EdgeInsets.all(3),
                                child: Pic('ui/check', size: 18, color: look.sheet),
                              ),
                            ),
                        ],
                      ),
                    ),
                  ),
                );
              },
            ),
          ),
        NumberRow(
          title: tr('দাম', 'Price'),
          under: tr('না দিলে "দাম আলোচনায়" লেখা থাকবে', 'Without it the card says "to be agreed"'),
          icon: 'ui/coins',
          unit: tr('টাকা', 'taka'),
          places: 2,
          value: _price,
          onChanged: (v) => setState(() => _price = v),
        ),
        NumberRow(
          title: tr('ওজন', 'Weight'),
          under: _g != null && _g == _grown?['last_g'] && _grown?['guess'] == true
              ? tr('ফিতায় মাপা, কার্ডে "আনুমানিক" লেখা থাকবে', 'By tape; the card says that it is a guess')
              : null,
          icon: 'farm/weigh',
          unit: tr('কেজি', 'kg'),
          places: 3,
          value: _g,
          onChanged: (v) => setState(() => _g = v),
        ),
        TextRow(
          title: tr('খামারের ঠিকানা', 'Address of the farm'),
          hint: tr('যতটুকু ক্রেতাকে জানাতে চান', 'As much as a buyer should know'),
          text: _place,
        ),
        TextRow(title: tr('ফোন', 'Phone'), text: _phone, phone: true),
        TextRow(title: tr('আরও কিছু', 'Anything else'), text: _note, lines: 3),
        PickRow<int>(
          title: tr('লিংক কত দিন চলবে?', 'How long should the link work?'),
          choices: [
            for (final d in const [7, 15, 30, 60]) (value: d, words: Say.days(d), icon: null),
          ],
          chosen: {_days},
          onTap: (d) => setState(() => _days = d),
        ),
        Small(
          tr(
            'যার কাছে লিংক আছে সে-ই দেখতে পাবে। খামারের নাম থাকে, আর কোনো তথ্য যায় না। লিংক বানাতে নেট লাগে।',
            'Whoever has the link can see it. The name of the farm is on it and nothing else of the farm. Making the link needs a network.',
          ),
        ),
        const SizedBox(height: 12),
      ],
    );
  }
}
