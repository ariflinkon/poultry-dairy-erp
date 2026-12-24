// The pictures of docs/design/app: the real screens on the pretend farm of fake.dart.
// Make them again after a change you have looked at: flutter test --update-goldens test/screens_test.dart
import 'dart:io';

import 'package:farm_app/src/around.dart';
import 'package:farm_app/src/books.dart';
import 'package:farm_app/src/dealers.dart';
import 'package:farm_app/src/debts.dart';
import 'package:farm_app/src/entry_page.dart';
import 'package:farm_app/src/reports.dart';
import 'package:farm_app/src/stock.dart';
import 'package:farm_app/src/vet_links.dart';
import 'package:farm_app/src/chicks.dart';
import 'package:farm_app/src/cattle.dart';
import 'package:farm_app/src/cattle_forms.dart';
import 'package:farm_app/src/fatten.dart';
import 'package:farm_app/src/herd_rules.dart';
import 'package:farm_app/src/milk.dart';
import 'package:farm_app/src/asking.dart';
import 'package:farm_app/src/papers.dart';
import 'package:farm_app/src/take.dart';
import 'package:farm_app/src/farm_tab.dart';
import 'package:farm_app/src/hear.dart';
import 'package:farm_app/src/here.dart';
import 'package:farm_app/src/laying.dart';
import 'package:farm_app/src/more_tab.dart';
import 'package:farm_app/src/owner.dart';
import 'package:farm_app/src/parts.dart';
import 'package:farm_app/src/people.dart';
import 'package:farm_app/src/plans.dart';
import 'package:farm_app/src/sale.dart';
import 'package:farm_app/src/work.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';

import 'fake.dart';

const _night = {'today', 'farm', 'money', 'batch', 'animal', 'keep', 'card', 'eggs', 'brood', 'health', 'debts', 'profit'}, _birds = {
  'flock', 'sell', 'keep', 'card', 'past', 'compare', 'close', 'brood', 'signs', 'deaths', 'collect', 'eggs', 'eggs-out', 'light', 'plan', 'hatches', 'hatch', //
}, _barn = {'today', 'day', 'weigh', 'milk', 'place'};

const _herd = {
  'herd-today', 'cow', 'cow-new', 'herd', 'turn', 'group', 'group-feed', 'heat', 'serve', 'check', 'calve', 'dry', 'calf', 'tape', 'score', 'udder', 'leave', 'where', 'milk-sell', //
  'milk-test', 'earners', 'lots', 'sale-card', 'tag', 'herd-rules',
};

const _books = {
  'health', 'vaccines', 'vaccine', 'medicines', 'treat', 'sick', 'signal', 'store', 'stock', 'thing', 'buy', 'mix', 'ration', 'debts', 'party', 'statement', 'round', 'profit', 'ahead', 'balance', 'owner', 'whatif', 'calendar', 'antibiotics', 'around', 'vet-links', 'loan', 'hand', 'wage', 'attend', 'reports', 'ask', 'others', //
};

const _company = {'contract', 'grant', 'sell-company'}, _desk = {'desk', 'client', 'visit'};

/// The page takes the batch itself.
class _Weigh extends StatelessWidget {
  const _Weigh();

  @override
  Widget build(BuildContext context) => WeighPage(Here.of(context).find('batches', batchId)!);
}

void main() {
  setUpAll(() async {
    final font = FontLoader('AnekBangla')..addFont(Future.value(ByteData.sublistView(File('fonts/AnekBangla.ttf').readAsBytesSync())));
    await font.load();
  });

  Future<void> shot(WidgetTester tester, String name) async {
    await tester.runAsync(() => Future<void>.delayed(const Duration(milliseconds: 60)));
    await settle(tester);
    await expectLater(find.byType(MaterialApp), matchesGoldenFile('../../../docs/design/app/$name.png'));
  }

  const sizes = {'': Size(360, 640), '-tall': Size(412, 915)};
  final pages = <String, Widget Function()?>{
    'today': null,
    'farm': null,
    'money': null,
    'more': null,
    'day': () => const DayPage(batchId),
    'milk': () => const MilkPage(session: 'am'),
    'batch': () => const BatchScreen(batchId),
    'costs': () => const CostsPage(batchId),
    'animal': () => AnimalView(cowId(0)),
    'place': () => const PlacePage(),
    'hear': () => const HearPage(),
    'expense': () => const ExpensePage(),
    'people': () => const PeopleAndPhonesPage(),
    'purse': () => const PursePage(),
    'units': () => const UnitsPage(),
    'arrange': () => const ArrangePage(),
    'weigh': () => const _Weigh(),
    'flock': () => const BatchScreen(batchId),
    'sell': () => const SellPage(batchId),
    'keep': () => const KeepPage(batchId),
    'card': () => CardPage(oldId(2)),
    'past': () => const PastPage(),
    'compare': () => const ComparePage(),
    'close': () => const ClosePage(batchId),
    'brood': () => const BroodPage(batchId),
    'signs': () => const SignsPage(batchId, '2027-01-29'),
    'deaths': () => const DeathsPage(batch: batchId),
    'collect': () => const CollectPage(layers),
    'eggs': () => const LayingPage(layers),
    'eggs-out': () => const EggOutPage(layers),
    'light': () => const LightPage(layers),
    'plan': () => const PlanPage(),
    'hatches': () => const HatchesPage(),
    'hatch': () => const HatchView(hatch),
    'herd-today': null,
    'cow': () => AnimalView(cowId(0)),
    'cow-new': () => AnimalView(cowId(3)),
    'herd': () => const AnimalsPage(),
    'turn': () => const BarnTurnPage(),
    'group': () => const GroupPage('high'),
    'group-feed': () => const GroupFeedPage('high'),
    'heat': () => HeatPage(cowId(1)),
    'serve': () => ServePage(cowId(1)),
    'check': () => CheckPage(cowId(1)),
    'calve': () => CalvePage(cowId(3)),
    'dry': () => DryPage(cowId(0)),
    'calf': () => const CalfPage(calfId),
    'tape': () => const AnimalWeighPage(bullId),
    'score': () => ScorePage(cowId(0)),
    'udder': () => UdderPage(cowId(0)),
    'leave': () => const LeavePage(bullId),
    'where': () => const WherePage(),
    'milk-sell': () => const SellMilkPage(),
    'milk-test': () => const MilkTestsPage(),
    'earners': () => const EarnersPage(),
    'lots': () => const LotsOfCattlePage(),
    'sale-card': () => const SaleCardPage(bullId),
    'tag': () => TagPage(cowId(0)),
    'herd-rules': () => const HerdRulesPage(),
    'health': () => const ShelfPage('health'),
    'vaccines': () => const VaccinesPage(),
    'vaccine': () => const VaccinePage(vaccineId),
    'medicines': () => const MedicinesPage(),
    'treat': () => const EntryPage('treatment.save', given: {}),
    'sick': () => const RecordPage('sick', sickId),
    'signal': () => const SignalPage({'task': 'signal:$batchId', 'kind': 'signal', 'about': batchId, 'due_on': '2027-02-01', 'what': ['feed', 'water'], 'change': {'feed': -220, 'water': -180}}),
    'store': () => const ShelfPage('store'),
    'stock': () => const StockPage(),
    'thing': () => const ThingPage(feed),
    'buy': () => const EntryPage('stock.buy', given: {'item_id': maizeId, 'qty': 1000000, 'cost_p': 5400000, 'cash_p': 5000000, 'credit_days': 60}),
    'mix': () => const CheapestPage(),
    'ration': () => RecordPage('ration', oldId(9)),
    'debts': () => const PartiesPage(),
    'party': () => PartyPage(party(0)),
    'statement': () => const RecordPage('statement', statementId),
    'loan': () => const RecordPage('loan', loanId),
    'round': () => const MilkRoundPage(),
    'profit': () => const ProfitPage(),
    'ahead': () => const AheadPage(),
    'balance': () => const BalancePage(),
    'owner': () => const OwnerPage(),
    'whatif': () => const WhatIfPage(),
    'hand': () => const RecordPage('hand', handId),
    'wage': () => const EntryPage('wage.pay', given: {'id': handId, 'what': 'wage', 'month': '2027-01', 'amount_p': 1200000, 'less_p': 200000}, under: 'রহিম মিয়া'),
    'attend': () => const EntryPage('attend.save', given: {'marks': {handId: 1, milkerId: 2}}),
    'reports': () => const TakeReport(),
    'ask': () => const AskPage(),
    'others': () => const OthersPage(),
    'calendar': () => const CalendarPage(),
    'antibiotics': () => const AntibioticsPage(),
    'around': () => const AroundPage(),
    'vet-links': () => const VetLinksPage(),
    'contract': () => const RecordPage('contract', contractId),
    'grant': () => const GrantPage(id: grantId),
    'sell-company': () => const SellPage(batchId),
    'desk': null,
    'client': () => const ClientPage(grantId),
    'visit': () => const EntryPage('visit.save', given: {'grant_id': grantId, 'flock': 'ব্যাচ ৩'}),
  };
  for (final MapEntry(key: name, value: page) in pages.entries) {
    for (final MapEntry(key: tail, value: size) in sizes.entries) {
      for (final (mark, choices) in [
        ('', {'theme': 'light'}),
        if (tail == '-tall' && _night.contains(name)) ('-night', {'theme': 'dark'}),
        if (tail == '' && _barn.contains(name)) ('-barn', {'barn': true}),
        if (tail == '-tall' && _night.contains(name)) ('-en', {'theme': 'light', 'locale': 'en'}),
      ]) {
        testWidgets('$name$tail$mark', (tester) async {
          await openApp(tester, FakePhone()..says = 'উত্তরের শেডে পাঁচটা মরেছে, খাদ্য চার বস্তা', _company.contains(name) ? contractFarm() : _desk.contains(name) ? deskFarm() : _books.contains(name) ? bookFarm() : _birds.contains(name) ? birdFarm() : _herd.contains(name) ? cattleFarm() : busyFarm(), size: size, choices: choices);
          if (page != null) {
            open(tester.element(find.byType(Scaffold).first), page());
          } else if (name != 'today' && name != 'herd-today') {
            final en = mark == '-en';
            await tester.tap(find.text(switch (name) { 'farm' => en ? 'Farm' : 'খামার', 'desk' => 'খামারিরা', 'money' => en ? 'Money' : 'টাকা', _ => en ? 'More' : 'আরও' }).last);
          }
          await settle(tester);
          await shot(tester, '$name$tail$mark');
        });
      }
    }
  }
}

