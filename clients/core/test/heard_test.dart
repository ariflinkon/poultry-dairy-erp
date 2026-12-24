import 'package:farm_core/farm_core.dart';
import 'package:test/test.dart';

Json farm(List<String> sheds) => {
  'units': [
    for (final (i, s) in sheds.indexed) {'id': 'u$i', 'name': s},
  ],
  'batches': [
    for (final (i, _) in sheds.indexed) {'id': 'b$i', 'unit_id': 'u$i', 'state': 'running'},
  ],
};

void main() {
  final three = farm(['শেড ১', 'শেড ২', 'শেড ৩']), one = farm(['উত্তরের শেড']);
  List<Object?> of(String text, [Json? view]) {
    final h = Heard.of(text, view ?? one);
    return [h.batch, h.amounts, h.feedUnit, h.unclear.isEmpty];
  }

  test('F012 the sentence of the brief', () {
    final h = Heard.of('তিন নম্বর শেডে পাঁচটা মরেছে, খাদ্য চার বস্তা', three);
    expect(
      [h.batch, h.amounts, h.feedUnit, h.unclear],
      [
        'b2',
        {'dead': 5000, 'feed': 4000},
        'bag',
        isEmpty,
      ],
    );
  });

  test('the same in other words and orders', () {
    for (final (text, amounts) in [
      ('মরেছে ৫টা খাদ্য ৪ বস্তা', {'dead': 5000, 'feed': 4000}),
      ('৪ বস্তা খাবার দিয়েছি আর পাঁচটি মারা গেছে', {'dead': 5000, 'feed': 4000}),
      ('আজ দুইটা মরেছে, একটা বাতিল, পানি দুইশ লিটার', {'dead': 2000, 'culled': 1000, 'water': 200000}),
      ('মরেছে তিনটা বাতিল দুইটা', {'dead': 3000, 'culled': 2000}),
      ('একটাও মরেনি, ফিড তিন বস্তা', {'dead': 0, 'feed': 3000}),
      ('মরেনি', {'dead': 0}),
      ('তাপমাত্রা ৩১ ডিগ্রি', {'temp': 31000}),
      ('5 died, feed 4 bags', {'dead': 5000, 'feed': 4000}),
    ]) {
      expect(of(text), ['b0', amounts, amounts.containsKey('feed') ? 'bag' : null, true], reason: text);
    }
  });

  test('numbers as people say them', () {
    for (final (words, n) in [
      ('পঁচিশ', 25000),
      ('পচিশ', 25000),
      ('এগার', 11000),
      ('একশ', 100000),
      ('এক শ পাঁচ', 105000),
      ('এক হাজার দুই শ পঞ্চাশ', 1250000),
      ('দেড়শ', 150000),
      ('সাড়ে তিনশ', 350000),
      ('১২৫০', 1250000),
      ('১,২৫০', 1250000),
      ('নিরানব্বই', 99000),
    ]) {
      expect(of('পানি $words লিটার'), [
        'b0',
        {'water': n},
        null,
        true,
      ], reason: words);
    }
  });

  test('half a bag is told in kilos, half a bird is not taken', () {
    final h = Heard.of('সাড়ে চার বস্তা খাদ্য', one);
    final (amounts, unit) = h.whole('bag', (u) => u == 'bag' ? 50000 : 1000);
    expect(
      [amounts, unit],
      [
        {'feed': 225},
        'kg',
      ],
    );
    expect(Heard.of('আড়াইটা মরেছে', one).amounts, isEmpty);
    final (kilos, kg) = Heard.of('খাদ্য ৮০ কেজি', one).whole('bag', (_) => 1000);
    expect(
      [kilos, kg],
      [
        {'feed': 80},
        'kg',
      ],
    );
  });

  test('what is not clear is not taken, and is told', () {
    expect(of('তিন চার বস্তা খাদ্য')[1], isEmpty);
    expect(Heard.of('তিন চার বস্তা খাদ্য', one).unclear, ['তিন চার']);
    expect(Heard.of('সাত', one).unclear, ['সাত']);
    expect(Heard.of('পাঁচটা মরেছে না সাতটা মরেছে', one).amounts, isEmpty);
    expect(Heard.of('আজ ভালো আছে', one).amounts, isEmpty);
    // A shed that is not there, and one that was not named.
    final other = Heard.of('নয় নম্বর শেডে পাঁচটা মরেছে', three);
    expect(
      [other.batch, other.amounts, other.unclear],
      [
        null,
        {'dead': 5000},
        ['নয় নম্বর শেডে'],
      ],
    );
    expect(Heard.of('পাঁচটা মরেছে', three).batch, isNull);
  });

  test('sheds by their name', () {
    final view = farm(['উত্তরের শেড', 'দক্ষিণের শেড', '৩ নম্বর শেড', 'পুকুর পাড়']);
    expect(Heard.of('দক্ষিণের শেডে দুইটা মরেছে', view).batch, 'b1');
    expect(Heard.of('তিন নম্বর শেডে দুইটা মরেছে', view).batch, 'b2');
    expect(Heard.of('পুকুর পাড়ে ২টা মরেছে', view).batch, 'b3');
    view['batches'][1]['state'] = 'closed';
    expect(Heard.of('দক্ষিণের শেডে দুইটা মরেছে', view).batch, isNull);
  });
}
