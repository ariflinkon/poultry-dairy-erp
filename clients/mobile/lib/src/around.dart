import 'package:farm_core/farm_core.dart';
import 'package:material_ui/material_ui.dart';
import 'package:url_launcher/url_launcher.dart';

import 'cattle_forms.dart';
import 'form.dart';
import 'here.dart';
import 'look.dart';
import 'parts.dart';
import 'places.dart';

/// The district of the farm: its weather, prices, warnings and services (F082, F088, F090, F107, F108).
class AroundPage extends StatelessWidget {
  const AroundPage({super.key});

  @override
  Widget build(BuildContext context) {
    final here = Here.of(context), farm = here.farm['farm'] as Json, look = Look.of(context);
    final around = here.farm['around'] is Map ? here.farm['around'] as Map : const {},
        district = farm['district'] as String?;
    List<Json> list(String k) => (around[k] as List? ?? const []).cast<Json>();
    final weather = around['weather'] as Map?, manage = here.can('farm.manage');
    int? mark(String k) => here.setting(k) as int?;
    void keep(String k, Object? v) => here.write('farm.save', {
      'settings': {k: v},
    });
    return Sheet(
      title: tr('এলাকার খবর', 'Around the farm'),
      icon: 'ui/map-trifold',
      children: [
        Line(
          icon: 'ui/map-trifold',
          title: tr('জেলা ও উপজেলা', 'District and upazila'),
          under: tr(
            'শুধু জেলা ধরে খবর আসে, খামারের ঠিকানা কোথাও যায় না',
            'News comes by district. The address of the farm goes nowhere.',
          ),
          value: district == null
              ? tr('বেছে দিন', 'Choose')
              : [farm['upazila'], district].nonNulls.map((x) => Places.name('$x')).join(', '),
          valueColor: district == null ? look.watch : null,
          onTap: manage ? () => open(context, const DistrictPage()) : null,
        ),
        for (final a in list('alerts'))
          Line(
            icon: 'ui/warning',
            title: '${a['title']}',
            under: [
              a['words'],
              tr(
                'সূত্র: ${a['source']}, ${Say.date(a['on'] as String)}',
                'Source: ${a['source']}, ${Say.date(a['on'] as String)}',
              ),
            ].nonNulls.join('\n'),
          ),
        if (weather != null) ...[
          Over(tr('আবহাওয়া', 'Weather')),
          for (final d in (weather['days'] as List).cast<Json>())
            Line(
              icon: 'ui/cloud-sun',
              title: Say.when(d['on'] as String, here.today),
              value: '${Say.fixed(d['low_c10'] as int, 1)}–${Say.fixed(d['high_c10'] as int, 1)}°C',
            ),
          Small('${weather['source']}'),
        ],
        if (manage && district != null) ...[
          NumberRow(
            title: tr('এর বেশি গরম হলে আগের দিন জানাবে', 'Tell me the day before when it gets hotter than'),
            under: tr('আপনার ঘর ও পালন ধরে ঠিক করুন', 'Choose it for your houses and what you keep'),
            icon: 'ui/sun',
            unit: '°C',
            places: 1,
            value: mark('hot_c10'),
            onChanged: (v) => _within(context, v, 200, 500, () => keep('hot_c10', v)),
          ),
          NumberRow(
            title: tr('এর নিচে ঠান্ডা হলে জানাবে', 'Tell me when it gets colder than'),
            icon: 'ui/thermometer-simple',
            unit: '°C',
            places: 1,
            value: mark('cold_c10'),
            onChanged: (v) => _within(context, v, 0, 300, () => keep('cold_c10', v)),
          ),
        ],
        if (list('market').isNotEmpty) ...[
          Over(tr('বাজারদর', 'Market prices')),
          for (final p in list('market'))
            Line(
              icon: 'ui/storefront',
              title: AroundWords.what(p['what'] as String),
              under: [
                AroundWords.each(p['what'] as String), '${p['source']}', Say.when(p['on'] as String, here.today), //
                if (AroundWords.old(p, here.today)) tr('পুরোনো', 'old'),
              ].join(', '),
              value: AroundWords.price(p),
              valueColor: AroundWords.old(p, here.today) ? look.soft : null,
            ),
        ],
        if (list('farmers').isNotEmpty) ...[
          Over(tr('এলাকার খামারিরা যে দর পেয়েছেন', 'What farms here really got')),
          for (final p in list('farmers'))
            Line(
              icon: 'ui/users-three',
              title: AroundWords.what(p['what'] as String),
              under: tr(
                '${Say.number(p['farms'] as int)}টি খামার, শেষ ৭ দিন, নাম ছাড়া',
                '${p['farms']} farms, last 7 days, without names',
              ),
              value: AroundWords.price(p),
            ),
        ],
        if (manage && district != null)
          PickRow<bool>(
            title: tr(
              'আপনার বিক্রির দর নাম ছাড়া যোগ করবেন? তাহলে অন্য খামারিরা কত পেয়েছেন তা-ও দেখবেন। অন্তত ৫টি খামার হলে তবেই দেখায়।',
              'Add your own sale prices without a name? Then you see what others got too. Nothing is shown below 5 farms.',
            ),
            choices: [
              (value: true, words: tr('হ্যাঁ', 'Yes'), icon: null),
              (value: false, words: tr('না', 'No'), icon: null),
            ],
            chosen: {here.setting('share_prices') == true},
            onTap: (v) => keep('share_prices', v),
          ),
        if (list('services').isNotEmpty) ...[
          Over(tr('কাছের সেবা', 'Services nearby')),
          for (final x in list('services'))
            Line(
              icon: 'ui/phone',
              title: '${x['name']}',
              under: [x['what'], if (x['upazila'] != null) Places.name('${x['upazila']}')].nonNulls.join(', '),
              value: x['phone'] == null ? null : Say.digits('${x['phone']}'),
              onTap: x['phone'] == null ? null : () => launchUrl(Uri(scheme: 'tel', path: '${x['phone']}')),
            ),
        ],
        if (district != null &&
            weather == null &&
            list('market').isEmpty &&
            list('services').isEmpty &&
            list('alerts').isEmpty)
          Small(tr('আপনার জেলার নতুন কোনো খবর এখন নেই।', 'There is no news for your district now.')),
        const SizedBox(height: 16),
      ],
    );
  }

  static void _within(BuildContext context, int? v, int least, int most, VoidCallback go) =>
      v == null || (v >= least && v <= most)
      ? go()
      : tell(
          context,
          tr(
            '${Units.plain(least, 1)} থেকে ${Units.plain(most, 1)}-এর মধ্যে লিখুন',
            'Write from ${Units.plain(least, 1)} to ${Units.plain(most, 1)}',
          ),
        );
}

class DistrictPage extends StatefulWidget {
  const DistrictPage({super.key});

  @override
  State<DistrictPage> createState() => _DistrictPageState();
}

class _DistrictPageState extends State<DistrictPage> {
  final _find = TextEditingController();
  String? _district;

  @override
  Widget build(BuildContext context) {
    final here = Here.read(context), text = _find.text.trim().toLowerCase();
    final district = Places.all.where((d) => d['id'] == _district).firstOrNull;
    final shown = [
      if (district == null)
        for (final d in Places.all) (id: d['id'] as String, bn: d['bn'] as String)
      else
        for (final u in (district['upazilas'] as List).cast<List>()) (id: u[0] as String, bn: u[1] as String),
    ].where((x) => text.isEmpty || x.bn.contains(text) || x.id.toLowerCase().contains(text));
    void keep(String? upazila) {
      here.write('farm.save', {'district': _district, 'upazila': upazila});
      Navigator.pop(context);
    }

    return Sheet(
      title: district == null ? tr('কোন জেলা?', 'Which district?') : tr('কোন উপজেলা?', 'Which upazila?'),
      under: district == null ? null : Places.name(_district!),
      icon: 'ui/map-trifold',
      children: [
        TextRow(title: tr('নাম লিখে খুঁজুন', 'Type to find it'), text: _find, onChanged: (_) => setState(() {})),
        if (district != null)
          Line(icon: 'ui/x', title: tr('উপজেলা দেব না', 'Leave the upazila out'), onTap: () => keep(null)),
        for (final x in shown)
          Line(
            icon: 'ui/map-trifold',
            title: Say.inBangla ? x.bn : x.id,
            onTap: () => district == null
                ? setState(() {
                    _district = x.id;
                    _find.clear();
                  })
                : keep(x.id),
          ),
        const SizedBox(height: 16),
      ],
    );
  }
}
