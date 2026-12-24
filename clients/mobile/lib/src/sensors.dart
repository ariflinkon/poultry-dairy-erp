import 'package:farm_core/farm_core.dart';
import 'package:material_ui/material_ui.dart';

import 'cattle_forms.dart';
import 'form.dart';
import 'here.dart';
import 'look.dart';
import 'parts.dart';
import 'sign_in.dart' show wrong;

/// Devices that send the air of a house by themselves (F092). Without one it is written by hand.
class SensorLines extends StatelessWidget {
  const SensorLines({super.key});

  Future<void> _end(BuildContext context, Json r) async {
    final yes = await sure(
      context,
      title: tr('${r['name']}: যন্ত্রটি বন্ধ করবেন?', 'End ${r['name']}?'),
      words: tr(
        'এর চাবি আর চলবে না। আগের মাপ খাতায় থাকবে।',
        'Its key stops working. What it measured stays in the book.',
      ),
      yes: tr('বন্ধ করুন', 'End it'),
      no: tr('থাক', 'Leave it'),
      alarm: true,
    );
    if (!yes || !context.mounted) return;
    final here = Here.read(context);
    try {
      await here.api.post('shares/end', {'id': r['id']});
      await here.sync();
    } on ApiError catch (e) {
      if (context.mounted) tell(context, wrong(e));
    }
  }

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), look = Look.of(context), manage = here.can('farm.manage');
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        for (final r in here.list('sensors'))
          if (Shelf.sensor(r, where: '${here.find('units', r['unit_id'] as String?)?['name'] ?? ''}', today: here.today)
              case final said)
            Line(
              icon: said.icon,
              title: said.title,
              under: said.under,
              value: said.value,
              valueColor: r['wrong'] == null ? null : look.watch,
              onTap: manage ? () => _end(context, r) : null,
            ),
        if (manage && here.list('units').isNotEmpty)
          Line(
            icon: 'ui/thermometer-simple',
            title: tr('নিজে মাপে এমন যন্ত্র যোগ করুন', 'Add a device that measures by itself'),
            under: tr('তাপমাত্রা, আর্দ্রতা বা অ্যামোনিয়া', 'Temperature, humidity or ammonia'),
            onTap: () => open(context, const SensorPage()),
          ),
      ],
    );
  }
}

/// A new device. Its key is made by the server and told once, so this needs a line.
class SensorPage extends StatefulWidget {
  const SensorPage({super.key});

  @override
  State<SensorPage> createState() => _SensorPageState();
}

class _SensorPageState extends State<SensorPage> {
  final _name = TextEditingController();
  String? _unit;
  int? _low, _high, _ammonia;
  bool _busy = false;

  @override
  void dispose() {
    _name.dispose();
    super.dispose();
  }

  Future<void> _make() async {
    setState(() => _busy = true);
    final here = Here.read(context);
    try {
      final got = await here.api.post('sensors', {
        'id': Store.newId(),
        'name': _name.text.trim(),
        'unit_id': _unit,
        'low_c10': _low,
        'high_c10': _high,
        'ammonia_x10': _ammonia,
      });
      await here.sync();
      await here.phone.shareText(Shelf.sensorSetup(url: got['url'] as String, key: got['key'] as String));
      if (mounted) Navigator.pop(context);
    } on ApiError catch (e) {
      if (mounted) tell(context, wrong(e));
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), units = here.list('units');
    final crossed = _low != null && _high != null && _low! >= _high!;
    if (units.length == 1) _unit = units.single['id'] as String;
    return Sheet(
      title: tr('যন্ত্র যোগ করুন', 'Add a device'),
      icon: 'ui/thermometer-simple',
      foot: Go(
        tr('চাবি বানিয়ে পাঠান', 'Make the key and send it'),
        _busy || _name.text.trim().isEmpty || _unit == null || crossed ? null : _make,
        icon: 'ui/share-network',
      ),
      children: [
        Small(
          tr(
            'চাবিটি একবারই দেখানো হয়। যিনি যন্ত্র বসাবেন তাঁকে পাঠিয়ে দিন।',
            'The key is shown once. Send it to the one who sets up the device.',
          ),
        ),
        TextRow(title: tr('যন্ত্রের নাম', 'Name of the device'), text: _name, onChanged: (_) => setState(() {})),
        PickRow<String>(
          title: tr('কোন ঘরে', 'In which house'),
          choices: [for (final u in units) (value: u['id'] as String, words: '${u['name']}', icon: null)],
          chosen: {?_unit},
          onTap: (u) => setState(() => _unit = u),
        ),
        Small(
          crossed
              ? tr('নিচের সীমা উপরের সীমার কম হবে', 'The lower limit must be below the upper one')
              : tr(
                  'কোন সীমার বাইরে গেলে আজকের কাজে জানাবে, তা আপনি ঠিক করুন। খালি রাখলে শুধু মাপ লেখা হবে।',
                  'Choose the limits outside which it stands in the work of today. Left empty, it only measures.',
                ),
        ),
        NumberRow(
          title: tr('এর নিচে হলে', 'Colder than'),
          icon: 'ui/thermometer-simple',
          unit: '°C',
          places: 1,
          value: _low,
          onChanged: (v) => setState(() => _low = v),
        ),
        NumberRow(
          title: tr('এর বেশি হলে', 'Hotter than'),
          icon: 'ui/sun',
          unit: '°C',
          places: 1,
          value: _high,
          onChanged: (v) => setState(() => _high = v),
        ),
        NumberRow(
          title: tr('অ্যামোনিয়া এর বেশি হলে', 'Ammonia above'),
          icon: 'ui/wind',
          unit: 'ppm',
          places: 1,
          value: _ammonia,
          onChanged: (v) => setState(() => _ammonia = v),
        ),
        const SizedBox(height: 16),
      ],
    );
  }
}
