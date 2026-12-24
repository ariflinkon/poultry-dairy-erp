import 'package:farm_core/farm_core.dart';
import 'package:material_ui/material_ui.dart';

import 'form.dart';
import 'here.dart';
import 'look.dart';
import 'parts.dart';

/// Somebody the farm trades with, picked from a list or added on the spot.
class PartyRow extends StatelessWidget {
  const PartyRow({super.key, required this.kind, required this.chosen, required this.onChanged, this.must = false});

  /// Of the name that is added new.
  final String kind;
  final String? chosen;
  final ValueChanged<String?> onChanged;
  final bool must;

  static String title(String kind) => switch (kind) {
    'hatchery' => tr('হ্যাচারি', 'Hatchery'),
    'buyer' => tr('কে কিনলেন', 'Who bought'),
    'dealer' => tr('ডিলার', 'Dealer'),
    'technician' => tr('টেকনিশিয়ান', 'Technician'),
    'centre' => tr('দুধ সংগ্রহ কেন্দ্র', 'Milk collection centre'),
    'lender' => tr('কে ধার দিলেন', 'Who lent it'),
    _ => tr('কার সঙ্গে', 'With whom'),
  };

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), name = here.find('parties', chosen)?['name'] as String?;
    return Line(
      icon: kind == 'hatchery' ? 'farm/hatch' : 'ui/user-circle',
      title: title(kind),
      value: name ?? (must ? tr('বেছে দিন', 'Choose') : tr('না দিলেও চলে', 'Optional')),
      valueColor: name == null ? (must ? Look.of(context).watch : Look.of(context).soft) : null,
      onTap: () async {
        final id = await showModalBottomSheet<String>(
          context: context,
          isScrollControlled: true,
          constraints: roomAbove(context),
          backgroundColor: Look.of(context).sheet,
          builder: (_) => _PartySheet(here, kind, chosen),
        );
        if (id != null) onChanged(id.isEmpty ? null : id);
      },
    );
  }
}

class _PartySheet extends StatefulWidget {
  const _PartySheet(this.here, this.kind, this.chosen);

  final Here here;
  final String kind;
  final String? chosen;

  @override
  State<_PartySheet> createState() => _PartySheetState();
}

class _PartySheetState extends State<_PartySheet> {
  final _name = TextEditingController(), _phone = TextEditingController();
  late bool _new = _all.isEmpty;

  /// Those of the same kind first.
  List<Json> get _all => [...widget.here.list('parties')]
    ..sort((a, b) {
      final x = a['kind'] == widget.kind ? 0 : 1, y = b['kind'] == widget.kind ? 0 : 1;
      return x != y ? x - y : (a['name'] as String).compareTo(b['name'] as String);
    });

  @override
  Widget build(BuildContext context) => SafeArea(
    child: Padding(
      padding: EdgeInsets.only(bottom: MediaQuery.viewInsetsOf(context).bottom),
      child: SingleChildScrollView(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Over(PartyRow.title(widget.kind)),
            if (!_new) ...[
              PickRow<String>(
                choices: [for (final p in _all) (value: p['id'] as String, words: p['name'] as String, icon: null)],
                chosen: {?widget.chosen},
                onTap: (id) => Navigator.pop(context, id == widget.chosen ? '' : id),
              ),
              if (widget.here.can('buy'))
                Line(
                  icon: 'ui/plus',
                  title: tr('নতুন নাম', 'New name'),
                  last: true,
                  onTap: () => setState(() => _new = true),
                ),
            ] else if (widget.here.can('buy')) ...[
              TextRow(title: tr('নাম', 'Name'), text: _name, onChanged: (_) => setState(() {})),
              TextRow(
                title: tr('ফোন নম্বর', 'Phone number'),
                hint: tr('না দিলেও চলে', 'Optional'),
                text: _phone,
                phone: true,
              ),
              Padding(
                padding: const EdgeInsets.all(16),
                child: Go(
                  tr('যোগ করুন', 'Add'),
                  _name.text.trim().isEmpty
                      ? null
                      : () {
                          final id = Store.newId();
                          widget.here.write('party.save', {
                            'id': id,
                            'kind': widget.kind,
                            'name': _name.text.trim(),
                            if (_phone.text.trim().isNotEmpty) 'phone': _phone.text.trim(),
                          });
                          Navigator.pop(context, id);
                        },
                ),
              ),
            ] else
              Padding(
                padding: const EdgeInsets.all(20),
                child: Text(tr('কোনো নাম নেই। মালিককে যোগ করতে বলুন।', 'No names yet. Ask the owner to add one.')),
              ),
          ],
        ),
      ),
    ),
  );
}

/// How something was paid: all of it, a part, or nothing yet. What is open stands with a name.
class Pay {
  String way = 'all', account = 'cash';
  int? paid;
  String? party;

  int paidOf(int amount) => switch (way) {
    'all' => amount,
    'none' => 0,
    _ => paid ?? 0,
  };

  bool ok(int amount) => way == 'all' || (party != null && (way == 'none' || (paid != null && paid! <= amount)));

  Map<String, dynamic> data(int amount) => {
    if (amount > 0 && way != 'all') 'paid_p': paidOf(amount),
    'account': account,
    'party_id': ?party,
  };
}

class PayPart extends StatelessWidget {
  const PayPart(this.pay, {super.key, required this.amount, required this.kind, required this.onChanged});

  final Pay pay;
  final int amount;
  final String kind;
  final VoidCallback onChanged;

  @override
  Widget build(BuildContext context) {
    final get = kind == 'buyer', left = amount - pay.paidOf(amount);
    void set(VoidCallback change) {
      change();
      onChanged();
    }

    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        PickRow<String>(
          title: get ? tr('টাকা পেয়েছেন?', 'Did you get the money?') : tr('টাকা দিয়েছেন?', 'Did you pay?'),
          choices: [
            (value: 'all', words: tr('সব', 'All of it'), icon: 'ui/check-circle'),
            (value: 'part', words: tr('কিছু', 'A part'), icon: 'ui/coins'),
            (value: 'none', words: tr('পুরো বাকি', 'Nothing yet'), icon: 'ui/clock-counter-clockwise'),
          ],
          chosen: {pay.way},
          onTap: (w) => set(() => pay.way = w),
        ),
        if (pay.way == 'part')
          NumberRow(
            title: get ? tr('পেয়েছেন', 'Got') : tr('দিয়েছেন', 'Paid'),
            under: pay.paid == null || left < 0
                ? null
                : tr('বাকি ${Say.taka(left, short: true)}', '${Say.taka(left, short: true)} open'),
            icon: 'ui/coins',
            unit: tr('টাকা', 'taka'),
            places: 2,
            must: true,
            value: pay.paid,
            onChanged: (v) => set(() => pay.paid = v),
          ),
        PartyRow(kind: kind, chosen: pay.party, must: pay.way != 'all', onChanged: (p) => set(() => pay.party = p)),
        if (pay.way != 'none')
          PickRow<String>(
            title: get ? tr('কোথায় রাখলেন?', 'Where did it go?') : tr('কোথা থেকে দিলেন?', 'Paid from'),
            choices: [for (final a in MoneyWords.purses) (value: a, words: MoneyWords.purse(a), icon: null)],
            chosen: {pay.account},
            onTap: (a) => set(() => pay.account = a),
          ),
      ],
    );
  }
}

/// The lock of a medicine on a page that sells. An owner may pass it with a written reason.
class HoldPart extends StatelessWidget {
  const HoldPart({
    super.key,
    required this.holds,
    required this.product,
    required this.reason,
    required this.onChanged,
  });

  final List<Json> holds;
  final String product;
  final TextEditingController reason;
  final VoidCallback onChanged;

  static bool ok(Here here, List<Json> holds, TextEditingController reason) =>
      holds.isEmpty || (here.can('hold.override') && reason.text.trim().length >= 5);

  @override
  Widget build(BuildContext context) {
    if (holds.isEmpty) return const SizedBox.shrink();
    final here = Here.of(context);
    final until = [
      for (final h in holds)
        Calc.withdrawal(lastDose: h['last_dose_on'] as String, days: h['${product}_days'] as int?).heldThrough,
    ];
    final last = until.contains(null) ? null : (until.cast<String>()..sort()).last;
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Line(
          held: true,
          icon: 'farm/vial',
          title: last == null
              ? tr('বিক্রি বন্ধ: ওষুধের পর কত দিন, জানা নেই', 'Sale held: the period of the medicine is not known')
              : tr('${Say.date(last)} পর্যন্ত বিক্রি বন্ধ', 'Sale held through ${Say.date(last)}'),
          under: here.can('hold.override')
              ? tr(
                  'পার হতে চাইলে কারণ লিখুন। কারণটি ইতিহাসে থাকবে।',
                  'To pass it, write why. The reason stays in the history.',
                )
              : tr(
                  'ওষুধের মেয়াদ চলছে। শুধু মালিক কারণ লিখে পার হতে পারেন।',
                  'A withdrawal period. Only the owner may pass it, with a reason.',
                ),
        ),
        if (here.can('hold.override'))
          TextRow(title: tr('কারণ', 'Reason'), text: reason, onChanged: (_) => onChanged()),
      ],
    );
  }
}
