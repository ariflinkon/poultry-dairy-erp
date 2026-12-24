import 'package:farm_core/pure.dart';
import 'package:test/test.dart';

Json _view({Json? contract, List<Json> clients = const []}) => {
  'today': '2027-02-01',
  'farm': {
    'name': 'খামার', 'kinds': clients.isEmpty ? ['broiler'] : ['desk'], //
  },
  'me': {
    'can': ['see.money', 'buy', 'visit', 'lift', 'daily'],
  },
  'batches': [
    {
      'id': 'b',
      'name': 'ব্যাচ ১',
      'figures': {'left': 0, 'sold': 955, 'sold_g': 1814500, 'live_g': 0, 'fcr_x100': 152, 'death_x10': 45},
    },
  ],
  'clients': clients,
  'books': {
    'contract': [?contract],
  },
};

const _contract = <String, dynamic>{
  'id': 'k', 'kind': 'contract', 'on': '2027-01-01', 'open': true, 'batch_id': 'b', 'party_id': 'p', 'fee_p': 1657, //
  'steps': [
    {'what': 'fcr', 'way': 'under', 'at': 155, 'p': 100},
  ],
  'gave': [
    {'kind': 'feed', 'way': 'in', 'qty': 2800000},
    {'kind': 'feed', 'way': 'back', 'qty': 50000},
    {'kind': 'medicine', 'way': 'in', 'qty': 10},
  ],
};

void main() {
  setUp(() => Say.inBangla = true);

  test('F120 test 10: our own account of a contract is that of the server', () {
    expect(Contracts.ours(_view(contract: _contract), _contract), {
      'birds': 955,
      'weight_g': 1814500,
      'feed_g': 2750000,
      'fee_p': 3006627,
      'bonus_p': 181450,
      'cut_p': 0,
      'amount_p': 3188077, //
    });
  });

  test('F121 only what differs is named, and what the company did not say is not zero', () {
    final settled = {
      ..._contract,
      'settled': {
        'birds': null,
        'weight_g': 1800000,
        'feed_g': 2750000,
        'fee_p': 2982600,
        'bonus_p': 180000,
        'cut_p': 20000,
        'amount_p': 3142600,
      },
    };
    final rows = {for (final r in Contracts.compare(_view(contract: settled), settled)) r.name: r};
    expect([rows['মুরগি']!.theirs, rows['মুরগি']!.difference], [null, null]);
    expect(rows['মোট ওজন']!.difference, '১৪.৫ কেজি কম');
    expect(rows['কোম্পানির খাদ্য']!.difference, isNull);
    expect(rows['কাটা']!.difference, contains('বেশি'));
  });

  test('without a right to the fee there is no account', () {
    expect(Contracts.compare(_view(), {..._contract}..remove('fee_p')), isEmpty);
  });

  test('the steps of a contract go to the server and come back into the form', () {
    final view = _view(contract: _contract);
    final start = Forms.start(view, 'contract.save', Map.of(Shelf.again(view, _contract)!));
    expect((start['steps'] as List).single, containsPair('at_fcr', 155));
    expect(Forms.data(view, 'contract.save', start, id: 'k')['steps'], _contract['steps']);
  });

  test('F122 feed for two days goes before birds of tomorrow, and those before the largest debt', () {
    Json c(String id, {int? days, String? sell, int? owes}) => {
      'id': id, 'name': id, 'owes_us_p': owes, 'feed': days == null ? null : {'g': 1, 'days': days}, //
      'batches': [
        {'name': 'x', 'sell_on': sell},
      ],
    };
    final view = _view(
      clients: [
        c('debt', owes: 900),
        c('sells', sell: '2027-02-02'),
        c('late', sell: '2027-03-02'),
        c('hungry', days: 2),
        c('rich', days: 40),
      ],
    );
    expect([for (final x in Clients.sorted(view)) x['id']], ['hungry', 'sells', 'late', 'debt', 'rich']);
    expect([for (final x in Clients.soon(view)) x['id']], ['hungry', 'sells']);
    expect(Forms.data(view, 'visit.save', {'client': 'debt#x', 'avg_g': 5}, id: 'v'), {
      'id': 'v',
      'grant_id': 'debt',
      'flock': 'x',
      'avg_g': 5,
    });
  });
}
