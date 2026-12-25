import 'package:farm_core/farm_core.dart';
import 'package:material_ui/material_ui.dart';

import 'face.dart';
import 'here.dart';
import 'look.dart';
import 'parts.dart';
import 'phone.dart';
import 'signs/keypad.dart';

/// What went wrong, in words that say what to do.
String wrong(Object e) => switch (e) {
  ApiError(code: 'network') => tr(
    'নেট পাওয়া যাচ্ছে না। সংযোগ দেখে আবার চেষ্টা করুন।',
    'No network. Check the connection and try again.',
  ),
  ApiError(code: 'pin_wrong', message: null) => tr('PIN মেলেনি। আবার লিখুন।', 'That PIN does not match. Try again.'),
  ApiError(code: 'pin_locked', message: null) => tr(
    'পাঁচবার ভুল হয়েছে। ১৫ মিনিট পর আবার চেষ্টা করুন।',
    'Five wrong tries. Try again in 15 minutes.',
  ),
  ApiError(:final message?) => message,
  _ => tr('কাজটি হয়নি। একটু পরে আবার চেষ্টা করুন।', 'That did not work. Try again in a moment.'),
};

class SignInPage extends StatefulWidget {
  const SignInPage({super.key});

  @override
  State<SignInPage> createState() => _SignInPageState();
}

class _SignInPageState extends State<SignInPage> {
  bool _busy = false;
  String? _wrong;

  Future<void> _do(Future<void> Function() work) async {
    setState(() {
      _busy = true;
      _wrong = null;
    });
    try {
      await work();
    } on Stopped {
      // They know that they stopped.
    } on Object catch (e) {
      _wrong = wrong(e);
    }
    if (mounted) setState(() => _busy = false);
  }

  @override
  Widget build(BuildContext context) {
    final look = Look.of(context), here = Here.of(context), on = look.onField;
    return Scaffold(
      body: DecoratedBox(
        decoration: BoxDecoration(gradient: look.field(dairy: false)),
        child: SafeArea(
          child: LayoutBuilder(
            builder: (context, box) => SingleChildScrollView(
              child: ConstrainedBox(
                constraints: BoxConstraints(minHeight: box.maxHeight),
                child: IntrinsicHeight(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.stretch,
                    children: [
                      Align(
                        alignment: Alignment.centerRight,
                        child: TextButton(
                          onPressed: () => here.choose('locale', Say.inBangla ? 'en' : 'bn'),
                          style: TextButton.styleFrom(minimumSize: const Size(64, 48)),
                          child: Text(Say.inBangla ? 'English' : 'বাংলা', style: Words.strong.copyWith(color: on)),
                        ),
                      ),
                      const Spacer(),
                      Padding(
                        padding: const EdgeInsets.symmetric(horizontal: 24),
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            const FaceMark(after: 20),
                            Wrap(
                              crossAxisAlignment: WrapCrossAlignment.end,
                              spacing: 6,
                              children: [
                                for (final (icon, size) in const [
                                  ('farm/broiler', 92.0),
                                  ('farm/cow', 116.0),
                                  ('farm/chick', 48.0),
                                ])
                                  Pic(
                                    icon,
                                    size: size,
                                    color: on,
                                    tint: look.fieldTint.withValues(alpha: look.dark ? .4 : .8),
                                  ),
                              ],
                            ),
                            const SizedBox(height: 20),
                            Text(
                              faceName(here.face) ?? tr('খামারের খাতা', 'The book of your farm'),
                              style: Words.main.copyWith(color: on),
                            ),
                            const SizedBox(height: 8),
                            Text(
                              tr(
                                'মুরগি, গরু, ডিম, দুধ আর টাকার হিসাব। নেট না থাকলেও চলে।',
                                'Birds, cattle, eggs, milk and money. It works without a network too.',
                              ),
                              style: Words.body.copyWith(color: on),
                            ),
                          ],
                        ),
                      ),
                      const Spacer(flex: 2),
                      Container(
                        color: look.sheet,
                        padding: const EdgeInsets.fromLTRB(16, 18, 16, 16),
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.stretch,
                          children: [
                            if (_wrong != null) ...[
                              Semantics(
                                liveRegion: true,
                                child: Text(_wrong!, style: Words.body.copyWith(color: look.alarm)),
                              ),
                              const SizedBox(height: 12),
                            ],
                            Go(
                              _busy
                                  ? tr('একটু অপেক্ষা করুন', 'One moment')
                                  : tr('মালিকের প্রবেশ', 'Sign in as the owner'),
                              _busy ? null : () => _do(here.signIn),
                            ),
                            const SizedBox(height: 10),
                            Quiet(
                              tr('কর্মীর ফোন যুক্ত করুন', 'Link a phone for workers'),
                              _busy
                                  ? null
                                  : () => open(
                                      context,
                                      ScanPage(
                                        words: tr(
                                          'মালিকের ফোনে "আরও", তারপর "কর্মী ও ফোন" খুলে QR দেখাতে বলুন।',
                                          'Ask the owner to open "More", then "People and phones", and show the QR code.',
                                        ),
                                        onFound: (code) => _do(() => here.link(code, tr('খামারের ফোন', 'Farm phone'))),
                                      ),
                                    ),
                              icon: 'ui/qr-code',
                            ),
                            const SizedBox(height: 10),
                            Quiet(
                              tr('আগে নমুনা খামার ঘুরে দেখুন', 'Look around in a sample farm first'),
                              _busy ? null : () => _do(here.look),
                              icon: 'ui/eye',
                            ),
                          ],
                        ),
                      ),
                    ],
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
    );
  }
}

class ScanPage extends StatelessWidget {
  const ScanPage({super.key, required this.words, required this.onFound});

  final String words;
  final ValueChanged<String> onFound;

  @override
  Widget build(BuildContext context) => Scaffold(
    body: Column(
      children: [
        Field(
          dairy: false,
          child: Column(
            children: [
              PageHead(
                title: tr('QR স্ক্যান', 'Scan the QR code'),
                icon: 'ui/qr-code',
                onBack: () => Navigator.pop(context),
              ),
              Padding(
                padding: const EdgeInsets.fromLTRB(20, 12, 20, 18),
                child: Text(words, style: Words.body.copyWith(color: Look.of(context).onField)),
              ),
            ],
          ),
        ),
        Expanded(
          child: Here.read(context).phone.scanner((text) {
            Navigator.pop(context);
            onFound(text);
          }),
        ),
      ],
    ),
  );
}

/// A phone that several workers share: a name, and six digits.
class PeoplePage extends StatefulWidget {
  const PeoplePage({super.key});

  @override
  State<PeoplePage> createState() => _PeoplePageState();
}

class _PeoplePageState extends State<PeoplePage> {
  Person? _who;
  String _pin = '';
  String? _wrong;
  bool _busy = false;

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addPostFrameCallback((_) => Here.read(context).refreshPeople());
  }

  Future<void> _enter() async {
    if (_pin.length != 6 || _busy) return;
    setState(() => _busy = true);
    try {
      await Here.read(context).pin(_who!, _pin);
    } on Object catch (e) {
      if (mounted) {
        setState(() {
          _wrong = wrong(e);
          _pin = '';
          _busy = false;
        });
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), look = Look.of(context), who = _who;
    if (who == null) {
      return Sheet(
        title: tr('কে লিখবেন?', 'Who is writing?'),
        icon: 'ui/users-three',
        children: [
          for (final (i, p) in here.people.indexed)
            Line(
              icon: 'ui/user-circle',
              title: p.name,
              onTap: () => setState(() => _who = p),
              last: i == here.people.length - 1,
            ),
          if (here.people.isEmpty)
            Empty(
              icon: 'ui/user-circle',
              title: tr('কারও PIN দেওয়া নেই', 'Nobody has a PIN yet'),
              words: tr(
                'মালিক "কর্মী ও ফোন" থেকে কর্মী যোগ করে PIN দিলে নাম এখানে আসবে।',
                'When the owner adds a worker and gives a PIN under "People and phones", the name comes here.',
              ),
              go: tr('আবার দেখুন', 'Look again'),
              onGo: here.refreshPeople,
            ),
        ],
      );
    }
    return Scaffold(
      body: Column(
        children: [
          Field(
            dairy: false,
            child: PageHead(
              title: who.name,
              under: tr('৬ সংখ্যার PIN লিখুন', 'Write your PIN of 6 digits'),
              icon: 'ui/lock-key',
              onBack: () => setState(() {
                _who = null;
                _pin = '';
                _wrong = null;
              }),
            ),
          ),
          Container(height: 14, decoration: BoxDecoration(gradient: look.field(dairy: false))),
          Expanded(
            child: Center(
              child: SingleChildScrollView(
                child: Column(
                  children: [
                    Semantics(
                      label: tr('${Say.number(_pin.length)}টি সংখ্যা লেখা হয়েছে', '${_pin.length} digits written'),
                      child: Row(
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          for (var i = 0; i < 6; i++)
                            Container(
                              width: 22,
                              height: 22,
                              margin: const EdgeInsets.all(8),
                              decoration: BoxDecoration(
                                shape: BoxShape.circle,
                                color: i < _pin.length ? look.ink : null,
                                border: Border.all(color: look.ink, width: 2),
                              ),
                            ),
                        ],
                      ),
                    ),
                    if (_wrong != null)
                      Padding(
                        padding: const EdgeInsets.fromLTRB(24, 10, 24, 0),
                        child: Semantics(
                          liveRegion: true,
                          child: Text(
                            _wrong!,
                            textAlign: TextAlign.center,
                            style: Words.body.copyWith(color: look.alarm),
                          ),
                        ),
                      ),
                  ],
                ),
              ),
            ),
          ),
          SafeArea(
            top: false,
            child: Keypad(
              value: null,
              onChanged: (_) {},
              plain: true,
              onDigit: (d) {
                if (_pin.length < 6 && !_busy) setState(() => _pin = '$_pin$d');
              },
              onBack: () => setState(() => _pin = _pin.isEmpty ? '' : _pin.substring(0, _pin.length - 1)),
              onNext: _enter,
              nextWords: _busy ? tr('একটু অপেক্ষা করুন', 'One moment') : tr('প্রবেশ', 'Enter'),
            ),
          ),
        ],
      ),
    );
  }
}
