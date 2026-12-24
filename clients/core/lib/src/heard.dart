import 'calc.dart';
import 'today.dart' show Json;

/// What a spoken sentence says about the day of a shed (F012). Rules only, on the phone, and no guess: a number whose
/// meaning is not clear is not taken, and the person sees which words were left out.
class Heard {
  Heard._(this.batch, this.amounts, this.feedUnit, this.unclear);

  /// The batch in the shed that was named. The only one there is when no shed was named.
  final String? batch;

  /// dead, culled, feed, water, temp, in thousandths, so that "সাড়ে চার বস্তা" is exact.
  final Map<String, int> amounts;

  /// bag, kg or mon, when it was said.
  final String? feedUnit;
  final List<String> unclear;

  /// Whole numbers only: nobody counts half a bird. Feed that is not whole in its unit is told in kilos, [each] is the
  /// weight of one unit in grams.
  (Map<String, int>, String) whole(String unit, int Function(String unit) each) {
    final said = feedUnit ?? unit, feed = amounts['feed'];
    final kilos = feed != null && feed % 1000 != 0;
    return (
      {
        for (final MapEntry(:key, :value) in amounts.entries)
          if (key == 'feed' && kilos)
            key: Calc.ratio([value, each(said)], [1000, 1000])
          else if (value % 1000 == 0)
            key: value ~/ 1000,
      },
      kilos ? 'kg' : said,
    );
  }

  static Heard of(String text, Json view) {
    final said = _read(text);
    final running = [
      for (final b in (view['batches'] as List? ?? const []).cast<Json>())
        if (const {'running', 'selling'}.contains(b['state'])) b,
    ];
    final (batch, rest, shedWords) = _shed(said, running, view);

    final unclear = <String>[?shedWords], amounts = <String, List<int>>{}, units = <String>{};
    for (var i = 0; i < rest.length; i++) {
      final n = rest[i];
      if (n.value == null) {
        final after = i + 1 < rest.length ? rest[i + 1].word : '';
        if (n.topic == 'dead' && (n.word.endsWith('নি') || const {'নি', 'নাই'}.contains(after))) {
          (amounts['dead'] ??= []).add(0);
        }
        continue;
      }
      // "তিন চার বস্তা" is about three or four: nobody knows which.
      if (i + 1 < rest.length && rest[i + 1].value != null) {
        unclear.add('${n.said} ${rest[i + 1].said}');
        i++;
        continue;
      }
      final unit = i + 1 < rest.length ? rest[i + 1].unit : null;
      final topic = switch (unit) {
        'bag' || 'kg' || 'mon' => 'feed',
        'litre' => 'water',
        'degree' => 'temp',
        _ => _about(rest, i),
      };
      if (topic == null || (n.value! % 1000 != 0 && (topic == 'dead' || topic == 'culled'))) {
        unclear.add(n.said);
        continue;
      }
      if (topic == 'feed' && unit != null) units.add(unit);
      (amounts[topic] ??= []).add(n.value!);
    }
    // "একটাও মরেনি" says it twice: the one that did not is none.
    if (amounts['dead'] case final dead? when dead.contains(0) && dead.every((n) => n <= 1000)) amounts['dead'] = [0];
    for (final topic in [...amounts.keys]) {
      if (amounts[topic]!.toSet().length > 1 || (topic == 'feed' && units.length > 1)) {
        unclear.add(amounts.remove(topic)!.map((v) => _digits(v)).join(', '));
      }
    }
    return Heard._(batch, {for (final e in amounts.entries) e.key: e.value.first}, units.firstOrNull, unclear);
  }

  // ---- words

  static const _topics = {
    'dead': ['মরেছে', 'মরেনি', 'মরা', 'মরে', 'মরছে', 'মৃত', 'মৃত্যু', 'মারা', 'died', 'dead'],
    'culled': ['বাতিল', 'culled', 'cull'],
    'feed': ['খাদ্য', 'খাবার', 'খাদ', 'ফিড', 'দানা', 'খেয়েছে', 'feed'],
    'water': ['পানি', 'জল', 'water'],
    'temp': ['তাপমাত্রা', 'তাপ', 'temperature'],
  };
  static const _units = {
    'bag': ['বস্তা', 'ব্যাগ', 'bag', 'bags'],
    'kg': ['কেজি', 'কিলো', 'কিলোগ্রাম', 'kg', 'kilo', 'kilos'],
    'mon': ['মণ', 'মন'],
    'litre': ['লিটার', 'litre', 'litres', 'liter', 'liters'],
    'degree': ['ডিগ্রি', 'ডিগ্রী', 'degree', 'degrees'],
  };

  static const _numbers =
      'শূন্য এক দুই তিন চার পাঁচ ছয় সাত আট নয় দশ এগারো বারো তেরো চৌদ্দ পনেরো ষোলো সতেরো আঠারো উনিশ '
      'বিশ একুশ বাইশ তেইশ চব্বিশ পঁচিশ ছাব্বিশ সাতাশ আটাশ ঊনত্রিশ ত্রিশ একত্রিশ বত্রিশ তেত্রিশ চৌত্রিশ পঁয়ত্রিশ ছত্রিশ '
      'সাঁইত্রিশ আটত্রিশ ঊনচল্লিশ চল্লিশ একচল্লিশ বিয়াল্লিশ তেতাল্লিশ চুয়াল্লিশ পঁয়তাল্লিশ ছেচল্লিশ সাতচল্লিশ আটচল্লিশ '
      'ঊনপঞ্চাশ পঞ্চাশ একান্ন বায়ান্ন তিপ্পান্ন চুয়ান্ন পঞ্চান্ন ছাপ্পান্ন সাতান্ন আটান্ন ঊনষাট ষাট একষট্টি বাষট্টি তেষট্টি '
      'চৌষট্টি পঁয়ষট্টি ছেষট্টি সাতষট্টি আটষট্টি ঊনসত্তর সত্তর একাত্তর বাহাত্তর তিয়াত্তর চুয়াত্তর পঁচাত্তর ছিয়াত্তর সাতাত্তর '
      'আটাত্তর ঊনআশি আশি একাশি বিরাশি তিরাশি চুরাশি পঁচাশি ছিয়াশি সাতাশি আটাশি ঊননব্বই নব্বই একানব্বই বিরানব্বই '
      'তিরানব্বই চুরানব্বই পঁচানব্বই ছিয়ানব্বই সাতানব্বই আটানব্বই নিরানব্বই';
  static const _english =
      'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen '
      'eighteen nineteen twenty';
  static final Map<String, int> _word = {
    for (final (i, w) in _numbers.split(' ').indexed) _plain(w): i * 1000,
    for (final (i, w) in _english.split(' ').indexed) w: i * 1000,
    for (final (w, n) in const [('দু', 2), ('চোদ্দ', 14), ('কুড়ি', 20), ('তিরিশ', 30), ('আঠাশ', 28)])
      _plain(w): n * 1000,
    _plain('দেড়'): 1500,
    _plain('আড়াই'): 2500,
    _plain('আধা'): 500,
  };
  static final Map<String, int> _more = {_plain('সাড়ে'): 500, _plain('সোয়া'): 250, _plain('পৌনে'): -250};
  static const _hundred = {'শ', 'শত', 'hundred'}, _thousand = {'হাজার', 'thousand'};

  /// The same word however it is spelled: no moon dot, one way of writing য় ড় ঢ়, no ো at the end.
  static String _plain(String w) => w
      .toLowerCase()
      .replaceAll('\u09af\u09bc', '\u09df')
      .replaceAll('\u09a1\u09bc', '\u09dc')
      .replaceAll('\u09a2\u09bc', '\u09dd')
      .replaceAll('ঁ', '')
      .replaceAll('ঊ', 'উ')
      .replaceFirst(RegExp(r'ো$'), '');

  static int? _number(String w) {
    final latin = w.replaceAllMapped(RegExp('[০-৯]'), (m) => String.fromCharCode(m[0]!.codeUnitAt(0) - 0x9e6 + 48));
    if (RegExp(r'^\d{1,6}(\.\d{1,3})?$').hasMatch(latin)) {
      final [whole, ...part] = latin.split('.');
      return int.parse(whole) * 1000 + int.parse((part.firstOrNull ?? '').padRight(3, '0'));
    }
    return _word[w];
  }

  static List<_Said> _read(String text) {
    final words = text
        .replaceAll(RegExp(r'(?<=\d|[০-৯]),(?=\d|[০-৯])'), '')
        .split(RegExp(r'[\s,।;:!?()"\-]+'))
        .map((w) => w.replaceAll(RegExp(r'^\.+|\.+$'), ''))
        .where((w) => w.isNotEmpty);
    final out = <_Said>[];
    // The number that is being put together: "দুই হাজার তিন শ পাঁচ".
    int total = 0, now = 0, more = 0;
    var parts = <String>[], open = false;
    void close() {
      if (open) out.add(_Said(parts.join(' '), '', value: total + now + more));
      total = now = more = 0;
      parts = [];
      open = false;
    }

    // What may still follow: after "পাঁচ" only a hundred or a thousand, after "তিন শ" also a number below a hundred.
    var below = 0;
    for (final said in words) {
      var w = _plain(said), times = 0;
      if (_more[w] case final m?) {
        close();
        more = m;
        parts = [said];
        continue;
      }
      var n = _number(w);
      if (n == null) {
        for (final end in const ['টাও', 'টিও', 'টা', 'টি', 'টে', 'ট', 'খানা', 'জন']) {
          if (n == null && w.endsWith(end)) n = _number(w.substring(0, w.length - end.length));
        }
      }
      if (n == null) {
        for (final (ends, by) in [(_hundred, 100), (_thousand, 1000)]) {
          for (final end in ends) {
            if (w == end) times = by;
            if (n == null && times == 0 && w.endsWith(end)) {
              if (_number(w.substring(0, w.length - end.length)) case final m?) (n, times) = (m, by);
            }
          }
        }
      }
      if (n != null) {
        if (open && (n >= below * 1000 || now != 0 || more != 0)) close();
        now = n;
        open = true;
        parts.add(said);
        if (times == 0) {
          below = 0;
          continue;
        }
      } else if (times > 0) {
        if (!open) now = 1000;
        open = true;
        parts.add(said);
      } else {
        close();
        out.add(_Said(said, w));
        continue;
      }
      total += (now + more) * times;
      now = more = 0;
      below = times;
    }
    close();
    return out;
  }

  /// The word that a number without a unit belongs to: "পাঁচটা মরেছে", else "মরেছে পাঁচটা". Not past another number.
  static String? _about(List<_Said> words, int at) {
    String? near(int step) {
      for (var i = at + step; i >= 0 && i < words.length && (i - at).abs() <= 3; i += step) {
        if (words[i].value != null) return null;
        // The word of the next number is not this one's: "মরেছে পাঁচটা, বাতিল দুইটা".
        if (words[i].topic case final t?) return t;
      }
      return null;
    }

    final after = near(1), before = near(-1);
    if (after == null || before == null || after == before) return after ?? before;
    // Both sides have one. In one sentence people keep to one order, so the first number of the sentence tells it.
    final first = words.indexWhere((w) => w.value != null), topic = words.indexWhere((w) => w.topic != null);
    return first < topic ? after : before;
  }

  static (String?, List<_Said>, String?) _shed(List<_Said> said, List<Json> running, Json view) {
    final units = (view['units'] as List? ?? const []).cast<Json>();
    final names = {
      for (final b in running)
        b['id'] as String: _read(units.where((u) => u['id'] == b['unit_id']).firstOrNull?['name'] as String? ?? ''),
    };
    bool same(_Said name, _Said word) =>
        name.value != null ? name.value == word.value : word.value == null && word.starts(name.word);
    // The whole name of a shed.
    final whole = <(String, int, int)>[];
    for (final MapEntry(key: id, value: name) in names.entries) {
      if (name.isEmpty) continue;
      for (var i = 0; i + name.length <= said.length; i++) {
        if ([for (var k = 0; k < name.length; k++) same(name[k], said[i + k])].every((x) => x)) {
          whole.add((id, i, name.length));
          break;
        }
      }
    }
    if (whole.isNotEmpty) {
      final longest = whole.map((w) => w.$3).reduce((a, b) => a > b ? a : b);
      final best = whole.where((w) => w.$3 == longest).toList();
      final (id, at, long) = best.first;
      final rest = [...said]..removeRange(at, at + long);
      return best.length == 1 ? (id, rest, null) : (null, rest, said.skip(at).take(long).map((w) => w.said).join(' '));
    }
    // "তিন নম্বর শেড", when the shed is called "শেড ৩".
    for (var i = 0; i + 1 < said.length; i++) {
      if (said[i].value == null || !const {'নম্বর', 'নাম্বার', 'নং'}.contains(said[i + 1].word)) continue;
      final long = i + 2 < said.length && said[i + 2].isShed ? 3 : 2;
      final hits = [
        for (final MapEntry(:key, :value) in names.entries)
          if (value.any((w) => w.value == said[i].value)) key,
      ];
      final words = said.skip(i).take(long).map((w) => w.said).join(' ');
      final rest = [...said]..removeRange(i, i + long);
      return hits.length == 1 ? (hits.single, rest, null) : (null, rest, words);
    }
    return (running.length == 1 ? running.single['id'] as String : null, said, null);
  }

  static String _digits(int v) =>
      v % 1000 == 0 ? '${v ~/ 1000}' : '${v ~/ 1000}.${(v % 1000).toString().padLeft(3, '0')}';
}

class _Said {
  _Said(this.said, this.word, {this.value});

  /// As it was spoken, and the same in one spelling. A number has only a value.
  final String said, word;
  final int? value;

  static const _ends = ['', 'ে', 'ের', 'র', 'তে', 'য়', 'টা', 'টি', 'টায়', 'টাতে', 'কে', 'ও'];
  bool starts(String stem) => stem.isNotEmpty && _ends.any((e) => word == stem + Heard._plain(e));
  bool get isShed => const ['শেড', 'ঘর', 'shed'].any(starts);

  static String? _find(Map<String, List<String>> all, bool Function(String) hit) {
    for (final MapEntry(:key, :value) in all.entries) {
      if (value.map(Heard._plain).any(hit)) return key;
    }
    return null;
  }

  late final String? topic = value != null ? null : _find(Heard._topics, starts);
  late final String? unit = value != null ? null : _find(Heard._units, starts);
}
