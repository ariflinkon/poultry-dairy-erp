import 'package:farm_core/farm_core.dart';
import 'package:material_ui/material_ui.dart';
import 'package:qr/qr.dart';

import 'form.dart';
import 'here.dart';
import 'history.dart';
import 'look.dart';
import 'parts.dart';
import 'sign_in.dart';

class PeopleAndPhonesPage extends StatelessWidget {
  const PeopleAndPhonesPage({super.key});

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), people = here.list('people');
    return Sheet(
      title: tr('কর্মী ও ফোন', 'People and phones'),
      icon: 'ui/users-three',
      foot: Go(tr('কর্মী যোগ করুন', 'Add a person'), () => open(context, const PersonPage()), icon: 'ui/plus'),
      children: [
        for (final p in people)
          Line(
            icon: 'ui/user-circle',
            title: p['name'] as String,
            under: [
              StateWords.role(p['role'] as String),
              if (p['role'] == 'worker') _sheds(here, p),
              if (p['role'] != 'owner' && p['pin'] != true) tr('PIN দেওয়া হয়নি', 'no PIN yet'),
            ].join(', '),
            onTap: p['role'] == 'owner' ? null : () => open(context, PersonPage(person: p)),
          ),
        if (people.length == 1)
          Padding(
            padding: const EdgeInsets.all(20),
            child: Text(
              tr(
                'কর্মী যোগ করলে তিনি নিজের PIN দিয়ে ঢুকবেন, শুধু নিজের শেড দেখবেন, টাকার হিসাব দেখবেন না।',
                'A worker enters with a PIN of their own, sees only their sheds, and does not see the money.',
              ),
              style: Words.body.copyWith(color: Look.of(context).soft),
            ),
          ),
        Line(
          icon: 'ui/qr-code',
          title: tr('নতুন ফোন যুক্ত করুন', 'Link a new phone'),
          under: tr('কর্মীর ফোনে QR স্ক্যান করে', 'With a QR code on the phone of the worker'),
          onTap: () => open(context, const LinkPage()),
        ),
        Line(
          icon: 'ui/device-mobile',
          title: tr('যুক্ত সব ফোন', 'All linked phones'),
          under: tr('ফোন হারালে এখান থেকে বাদ দিন', 'Take a lost phone off here'),
          onTap: () => open(context, const PhonesPage()),
          last: true,
        ),
        const SizedBox(height: 16),
      ],
    );
  }

  static String _sheds(Here here, Json p) {
    final names = [for (final id in (p['unit_ids'] as List? ?? const [])) ?here.find('units', id)?['name'] as String?];
    return names.isEmpty ? tr('কোনো শেড দেওয়া হয়নি', 'no shed given') : names.join(' ও ');
  }
}

class PersonPage extends StatefulWidget {
  const PersonPage({super.key, this.person});

  final Json? person;

  @override
  State<PersonPage> createState() => _PersonPageState();
}

class _PersonPageState extends State<PersonPage> {
  late final _name = TextEditingController(text: widget.person?['name'] as String?),
      _phone = TextEditingController(text: widget.person?['phone'] as String?);
  late String _role = widget.person?['role'] as String? ?? 'worker';
  late final Set<String> _units = {...(widget.person?['unit_ids'] as List? ?? const []).cast<String>()};
  late final Set<String> _extra = {...(widget.person?['extra'] as List? ?? const []).cast<String>()};

  String _roleUnder(String role) => switch (role) {
    'worker' => tr(
      'নিজের শেডের দৈনিক হিসাব লেখেন। টাকা দেখেন না।',
      'Writes the day of their own sheds. Does not see money.',
    ),
    'manager' => tr(
      'ব্যাচ, খাদ্য, খরচ ও বিক্রি লেখেন। লাভ দেখেন শুধু অনুমতি দিলে।',
      'Writes batches, feed, costs and sales. Sees profit only when you allow it.',
    ),
    'vet' => tr('চিকিৎসা ও টিকা লেখেন। টাকা দেখেন না।', 'Writes treatments and vaccines. Does not see money.'),
    _ => tr('খরচ, বাকি ও রিপোর্ট দেখেন ও লেখেন।', 'Sees and writes costs, debts and reports.'),
  };

  Future<void> _pin(Json p) async {
    final here = Here.read(context);
    final typed = await askNumber(
      context,
      title: tr('${p['name']}-এর নতুন PIN', 'New PIN of ${p['name']}'),
      under: tr('ঠিক ৬ সংখ্যা, শূন্য দিয়ে শুরু নয়', 'Exactly 6 digits, not starting with zero'),
      unit: '',
    );
    if (typed?.value == null || !mounted) return;
    final pin = '${typed!.value}';
    if (pin.length != 6) return tell(context, tr('PIN ঠিক ৬ সংখ্যার হতে হবে', 'A PIN has exactly 6 digits'));
    if (RegExp(r'^(\d)\1{5}$').hasMatch(pin) || pin == '123456' || pin == '654321') {
      return tell(context, tr('এই PIN সহজে ধরা যায়। অন্যটি দিন।', 'This PIN is easy to guess. Choose another.'));
    }
    try {
      await here.api.post('people/${p['id']}/pin', {'pin': pin});
      if (mounted) tell(context, tr('নতুন PIN চালু হয়েছে', 'The new PIN works now'));
      await here.sync();
    } on ApiError catch (e) {
      if (mounted) tell(context, wrong(e));
    }
  }

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), old = widget.person, sheds = here.list('units');
    final now = old == null ? null : here.find('people', old['id']) ?? old;
    return Sheet(
      title: old == null ? tr('কর্মী যোগ', 'Add a person') : old['name'] as String,
      icon: 'ui/user-circle',
      foot: Go(
        tr('সেভ করুন', 'Save'),
        _name.text.trim().isEmpty
            ? null
            : () {
                here.write('person.save', {
                  'id': ?old?['id'],
                  'name': _name.text.trim(),
                  if (_phone.text.trim().isNotEmpty) 'phone': Say.digits(_phone.text.trim(), bangla: false),
                  'role': _role,
                  if (_role == 'worker') 'unit_ids': _units.toList(),
                  if (_role == 'manager') 'extra': _extra.toList(),
                });
                Navigator.pop(context);
                tell(
                  context,
                  old == null
                      ? tr('যোগ হয়েছে। এবার নামে চাপ দিয়ে PIN দিন।', 'Added. Now tap the name and give a PIN.')
                      : tr('সেভ হয়েছে', 'Saved'),
                );
              },
      ),
      children: [
        TextRow(title: tr('নাম', 'Name'), text: _name, onChanged: (_) => setState(() {})),
        TextRow(
          title: tr('ফোন নম্বর', 'Phone number'),
          hint: tr('না দিলেও চলে', 'Optional'),
          text: _phone,
          phone: true,
        ),
        PickRow<String>(
          title: tr('কী কাজ করেন?', 'What do they do?'),
          choices: [
            for (final r in const ['worker', 'manager', 'vet', 'accountant'])
              (value: r, words: StateWords.role(r), icon: null),
          ],
          chosen: {_role},
          onTap: (r) => setState(() => _role = r),
        ),
        Padding(
          padding: const EdgeInsets.fromLTRB(20, 4, 20, 4),
          child: Text(_roleUnder(_role), style: Words.small.copyWith(color: Look.of(context).soft)),
        ),
        if (_role == 'worker')
          PickRow<String>(
            title: tr('কোন কোন শেড দেখবেন?', 'Which sheds?'),
            choices: [
              for (final u in sheds)
                (
                  value: u['id'] as String,
                  words: u['name'] as String,
                  icon: u['type'] == 'shed' ? 'farm/shed' : 'farm/barn',
                ),
            ],
            chosen: _units,
            many: true,
            onTap: (u) => setState(() => _units.contains(u) ? _units.remove(u) : _units.add(u)),
          ),
        if (_role == 'manager')
          PickRow<String>(
            title: tr('আর কী দেখতে পারবেন?', 'What else may they see?'),
            choices: [
              (value: 'see.money', words: tr('খরচ ও লাভ', 'Costs and profit'), icon: null),
              (value: 'see.debts', words: tr('দেনা-পাওনা', 'Debts'), icon: null),
            ],
            chosen: _extra,
            many: true,
            onTap: (x) => setState(() => _extra.contains(x) ? _extra.remove(x) : _extra.add(x)),
          ),
        const SizedBox(height: 10),
        if (now != null) ...[
          Line(
            icon: 'ui/lock-key',
            title: now['pin'] == true ? tr('PIN বদলান', 'Change the PIN') : tr('PIN দিন', 'Give a PIN'),
            onTap: () => _pin(now),
          ),
          Line(
            icon: 'ui/sign-out',
            title: tr('কাজ ছেড়ে গেছেন', 'They left'),
            under: tr(
              'সঙ্গে সঙ্গে আর ঢুকতে পারবেন না, পুরোনো লেখা থাকবে',
              'They cannot enter from now on, and what they wrote stays',
            ),
            last: true,
            onTap: () async {
              final yes = await sure(
                context,
                title: tr('${now['name']}-এর প্রবেশ বন্ধ করবেন?', 'End the access of ${now['name']}?'),
                words: tr('ফোনে থাকা খামারের তথ্যও মুছে যাবে।', 'The copy of the farm on their phone is deleted too.'),
                yes: tr('বন্ধ করুন', 'End it'),
                alarm: true,
              );
              if (!yes || !context.mounted) return;
              here.write('person.stop', {'id': now['id']});
              Navigator.pop(context);
            },
          ),
        ],
        const SizedBox(height: 16),
      ],
    );
  }
}

class LinkPage extends StatelessWidget {
  const LinkPage({super.key});

  @override
  Widget build(BuildContext context) => Sheet(
    title: tr('ফোন যুক্ত করুন', 'Link a phone'),
    icon: 'ui/qr-code',
    children: [
      Padding(
        padding: const EdgeInsets.fromLTRB(20, 20, 20, 0),
        child: Text(
          tr(
            'কর্মীর ফোনে অ্যাপ খুলে "কর্মীর ফোন যুক্ত করুন" চাপুন, তারপর এই QR স্ক্যান করুন। ১০ মিনিট পর্যন্ত একবার কাজ করবে।',
            'Open the app on the phone of the worker, tap "Link a phone for workers" and scan this. It works once, for 10 minutes.',
          ),
          style: Words.body.copyWith(color: Look.of(context).ink),
        ),
      ),
      FromServer<String>(
        load: (api) async => (await api.post('people/link-code'))['code'] as String,
        build: (context, code, again) => Padding(
          padding: const EdgeInsets.all(28),
          child: Column(
            children: [
              // Dark on white, also at night, or a camera cannot read it.
              Container(
                color: Colors.white,
                padding: const EdgeInsets.all(18),
                child: Semantics(
                  label: tr('যুক্ত করার QR', 'QR code for linking'),
                  child: AspectRatio(
                    aspectRatio: 1,
                    child: CustomPaint(painter: _QrPainter(QrImage(QrCode(payload: QrPayload.fromString(code))))),
                  ),
                ),
              ),
              const SizedBox(height: 20),
              Quiet(tr('নতুন QR', 'New code'), again, icon: 'ui/arrows-clockwise'),
            ],
          ),
        ),
      ),
    ],
  );
}

class _QrPainter extends CustomPainter {
  const _QrPainter(this.image);

  final QrImage image;

  @override
  void paint(Canvas canvas, Size size) {
    final n = image.moduleCount, one = size.width / n, ink = Paint()..color = Colors.black;
    for (var row = 0; row < n; row++) {
      for (var col = 0; col < n; col++) {
        if (image.isDark(row, col)) canvas.drawRect(Rect.fromLTWH(col * one, row * one, one + .4, one + .4), ink);
      }
    }
  }

  @override
  bool shouldRepaint(_QrPainter old) => old.image != image;
}

class PhonesPage extends StatelessWidget {
  const PhonesPage({super.key});

  @override
  Widget build(BuildContext context) => Sheet(
    title: tr('যুক্ত সব ফোন', 'All linked phones'),
    under: tr('বাদ দিলে সেই ফোনের তথ্য মুছে যায়', 'The copy on a phone goes when you take it off'),
    icon: 'ui/device-mobile',
    children: [
      FromServer<List<Json>>(
        load: (api) async => ((await api.get('phones'))['phones'] as List).cast<Json>(),
        build: (context, phones, again) => phones.isEmpty
            ? Empty(
                icon: 'ui/device-mobile',
                title: tr('কোনো ফোন যুক্ত নেই', 'No phone is linked'),
                words: tr(
                  'QR দিয়ে কর্মীর ফোন যুক্ত করলে এখানে আসবে।',
                  'Phones that you link with a QR code come here.',
                ),
              )
            : Column(
                children: [
                  for (final (i, p) in phones.indexed)
                    Line(
                      icon: 'ui/device-mobile',
                      title: p['name'] as String? ?? tr('ফোন', 'Phone'),
                      under: [
                        ...(p['people'] as List).whereType<String>(),
                        if (p['used_at'] != null)
                          tr(
                            'শেষ দেখা ${Say.when(Calc.dhakaDate(utcSeconds: p['used_at'] as int), Here.of(context).today)}',
                            'last seen ${Say.when(Calc.dhakaDate(utcSeconds: p['used_at'] as int), Here.of(context).today)}',
                          ),
                      ].join(', '),
                      last: i == phones.length - 1,
                      onTap: () async {
                        final yes = await sure(
                          context,
                          title: tr('এই ফোন বাদ দেবেন?', 'Take this phone off?'),
                          words: tr(
                            'ফোনটি পরের বার নেটে এলে খামারের সব তথ্য মুছে যাবে। এখনও না পাঠানো লেখাও হারাবে।',
                            'The next time it has a network, everything of the farm on it is deleted, also what was not sent yet.',
                          ),
                          yes: tr('বাদ দিন', 'Take it off'),
                          alarm: true,
                        );
                        if (!yes || !context.mounted) return;
                        try {
                          await Here.read(context).api.post('phones/remove', {'device': p['device']});
                          await again();
                        } on ApiError catch (e) {
                          if (context.mounted) tell(context, wrong(e));
                        }
                      },
                    ),
                ],
              ),
      ),
    ],
  );
}
