import 'text.dart';

/// The kinds of animals a farm can have, with their word and picture.
abstract final class Kinds {
  static const birds = ['broiler', 'sonali', 'layer', 'cock', 'duck', 'quail', 'turkey', 'pigeon'];
  static const cattle = ['dairy', 'fattening', 'buffalo', 'goat', 'sheep'];

  static String name(String kind) => switch (kind) {
    'broiler' => tr('ব্রয়লার', 'Broiler'),
    'sonali' => tr('সোনালী', 'Sonali'),
    'layer' => tr('লেয়ার', 'Layer'),
    'cock' => tr('কক', 'Cockerel'),
    'duck' => tr('হাঁস', 'Duck'),
    'quail' => tr('কোয়েল', 'Quail'),
    'turkey' => tr('টার্কি', 'Turkey'),
    'pigeon' => tr('কবুতর', 'Pigeon'),
    'dairy' || 'cow' => tr('দুধের গাভী', 'Dairy cow'),
    'fattening' => tr('গরু মোটাতাজা', 'Beef fattening'),
    'buffalo' => tr('মহিষ', 'Buffalo'),
    'goat' => tr('ছাগল', 'Goat'),
    'desk' => tr('ডিলার বা কোম্পানির প্যানেল', 'Panel of a dealer or a company'),
    _ => tr('ভেড়া', 'Sheep'),
  };

  static String icon(String kind) => switch (kind) {
    'cock' => 'farm/sonali',
    'desk' => 'ui/storefront',
    'dairy' => 'farm/cow',
    'fattening' => 'farm/bull',
    _ => 'farm/$kind',
  };
}
