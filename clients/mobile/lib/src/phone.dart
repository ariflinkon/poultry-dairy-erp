import 'dart:io';

import 'package:connectivity_plus/connectivity_plus.dart';
import 'package:farm_core/farm_core.dart';
import 'package:flutter/services.dart';
import 'package:flutter/widgets.dart';
import 'package:flutter_local_notifications/flutter_local_notifications.dart';
import 'package:flutter_secure_storage/flutter_secure_storage.dart';
import 'package:flutter_tts/flutter_tts.dart';
import 'package:flutter_web_auth_2/flutter_web_auth_2.dart';
import 'package:home_widget/home_widget.dart';
import 'package:image_picker/image_picker.dart' hide XFile;
import 'package:just_audio/just_audio.dart';
import 'package:mobile_scanner/mobile_scanner.dart';
import 'package:path_provider/path_provider.dart';
import 'package:record/record.dart';
import 'package:share_plus/share_plus.dart';
import 'package:speech_to_text/speech_to_text.dart';
import 'package:timezone/timezone.dart' as tz;
import 'package:wakelock_plus/wakelock_plus.dart';

import 'background.dart';
import 'scale.dart';
import 'tag.dart';

/// The person closed the browser without signing in.
class Stopped implements Exception {}

/// Everything the app wants from the phone, in one place, so that the tests can put a pretend phone here.
abstract class Phone {
  Future<String?> secret(String name);
  Future<void> keepSecret(String name, String? value);

  Future<Directory> folder();
  Future<Uri> browse(Uri address, String scheme);

  /// Wi-Fi or another line that costs nothing.
  Future<bool> freeLine();
  Stream<void> get lineChanges;

  Future<Uint8List?> photo({required bool camera});
  Future<bool> startRecording();
  Future<Uint8List?> stopRecording();
  Future<void> play(Uint8List sound);
  Future<void> shareText(String text);
  Future<void> shareFile(String name, String mime, Uint8List body);

  /// Turns speech into words with the service of the phone. False when it cannot. [heard] comes again and again while
  /// the person speaks, [ended] when nothing more comes.
  Future<bool> hear({
    required bool bangla,
    required void Function(String words, {required bool done}) heard,
    required void Function() ended,
  });
  Future<void> hush();

  /// The weights of a Bluetooth scale nearby, in grams, as long as somebody listens. Ends with a [ScaleTrouble].
  Stream<int> scale();

  /// The numbers of NFC ear tags held to the phone, as long as somebody listens. Null when this phone cannot read them.
  Future<Stream<String>?> tags({required String words});

  /// Reads the words aloud with the voice of the phone.
  Future<void> speak(String text, {required bool bangla});

  /// Replaces all reminders that were set before.
  Future<void> remind(List<Reminder> list, {required String channel});
  Future<void> widget(Map<String, String> words);

  /// Somebody pressed "Write" on the widget of the home screen, also when that opened the app.
  Stream<void> get writeAsked;
  Future<void> stayAwake(bool on);

  /// Something is not sent yet and the app closes: the system sends it when there is a network.
  Future<void> sendLater();

  /// A camera page that gives the text of the first QR code. Null when the person goes back.
  Widget scanner(void Function(String text) found);
}

class RealPhone implements Phone {
  // Readable after the first unlock, because sending in the background happens with a locked screen.
  static const _vault = FlutterSecureStorage(
    iOptions: IOSOptions(accessibility: KeychainAccessibility.first_unlock_this_device),
  );
  final _pictures = ImagePicker();
  final _recorder = AudioRecorder();
  final _player = AudioPlayer();
  final _bell = FlutterLocalNotificationsPlugin();
  bool _bellReady = false;

  @override
  Future<String?> secret(String name) => _vault.read(key: name);

  @override
  Future<void> keepSecret(String name, String? value) =>
      value == null ? _vault.delete(key: name) : _vault.write(key: name, value: value);

  @override
  Future<Directory> folder() async =>
      Directory('${(await getApplicationSupportDirectory()).path}/farm')..createSync(recursive: true);

  @override
  Future<Uri> browse(Uri address, String scheme) async {
    try {
      return Uri.parse(await FlutterWebAuth2.authenticate(url: '$address', callbackUrlScheme: scheme));
    } on PlatformException catch (e) {
      if (e.code == 'CANCELED') throw Stopped();
      rethrow;
    }
  }

  @override
  Future<bool> freeLine() async {
    final kinds = await Connectivity().checkConnectivity();
    return kinds.contains(ConnectivityResult.wifi) || kinds.contains(ConnectivityResult.ethernet);
  }

  @override
  Stream<void> get lineChanges => Connectivity().onConnectivityChanged;

  @override
  Future<Uint8List?> photo({required bool camera}) async {
    // Large enough to see a comb or an udder, small enough for the line of a village.
    final one = await _pictures.pickImage(
      source: camera ? ImageSource.camera : ImageSource.gallery,
      maxWidth: 1600,
      maxHeight: 1600,
      imageQuality: 78,
    );
    if (one == null) return null;
    final file = File(one.path), body = await file.readAsBytes();
    // The copy of the app stays only in the encrypted store.
    if (camera && file.existsSync()) file.deleteSync();
    return body;
  }

  String? _sound;

  @override
  Future<bool> startRecording() async {
    if (!await _recorder.hasPermission()) return false;
    _sound = '${(await getTemporaryDirectory()).path}/note.m4a';
    await _recorder.start(const RecordConfig(sampleRate: 16000, numChannels: 1, bitRate: 32000), path: _sound!);
    return true;
  }

  @override
  Future<Uint8List?> stopRecording() async {
    final path = await _recorder.stop();
    if (path == null) return null;
    final file = File(path), body = await file.readAsBytes();
    file.deleteSync();
    return body;
  }

  @override
  Future<void> play(Uint8List sound) async {
    final file = File('${(await getTemporaryDirectory()).path}/play.m4a')..writeAsBytesSync(sound);
    try {
      await _player.setFilePath(file.path);
      await _player.play();
    } finally {
      await _player.stop();
      if (file.existsSync()) file.deleteSync();
    }
  }

  final _ears = SpeechToText();
  void Function()? _ended;

  @override
  Future<bool> hear({
    required bool bangla,
    required void Function(String words, {required bool done}) heard,
    required void Function() ended,
  }) async {
    _ended = ended;
    try {
      final ready = await _ears.initialize(
        onStatus: (s) => s == SpeechToText.doneStatus ? _ended?.call() : null,
        onError: (_) => _ended?.call(),
        // The headset would need a permission of its own.
        options: [SpeechToText.androidNoBluetooth],
      );
      if (!ready) return false;
      await _ears.listen(
        onResult: (r) => heard(r.recognizedWords, done: r.finalResult),
        listenOptions: SpeechListenOptions(
          localeId: bangla ? 'bn-BD' : 'en-US',
          listenMode: ListenMode.dictation,
          listenFor: const Duration(seconds: 40),
          pauseFor: const Duration(seconds: 4),
          cancelOnError: true,
        ),
      );
      return true;
    } on Exception {
      return false;
    }
  }

  @override
  Future<void> hush() => _ears.stop();

  @override
  Stream<int> scale() => bluetoothScale();

  @override
  Future<Stream<String>?> tags({required String words}) => nfcTags(words);

  final _voice = FlutterTts();

  @override
  Future<void> speak(String text, {required bool bangla}) async {
    await _voice.stop();
    await _voice.setLanguage(bangla ? 'bn-BD' : 'en-US');
    await _voice.speak(text);
  }

  @override
  Future<void> shareText(String text) => SharePlus.instance.share(ShareParams(text: text));

  @override
  Future<void> shareFile(String name, String mime, Uint8List body) => SharePlus.instance.share(
    ShareParams(
      files: [XFile.fromData(body, mimeType: mime, name: name)],
      fileNameOverrides: [name],
    ),
  );

  @override
  Future<void> remind(List<Reminder> list, {required String channel}) async {
    if (!_bellReady) {
      await _bell.initialize(
        settings: const InitializationSettings(
          android: AndroidInitializationSettings('ic_bell'),
          iOS: DarwinInitializationSettings(requestBadgePermission: false),
        ),
      );
      await _bell
          .resolvePlatformSpecificImplementation<AndroidFlutterLocalNotificationsPlugin>()
          ?.requestNotificationsPermission();
      _bellReady = true;
    }
    await _bell.cancelAll();
    final now = DateTime.now().toUtc();
    for (final (i, r) in list.indexed) {
      // Dhaka is at UTC+6 all the year.
      final at = DateTime.parse('${r.day}T${r.time}:00Z').subtract(const Duration(hours: 6));
      if (!at.isAfter(now)) continue;
      await _bell.zonedSchedule(
        id: i,
        title: r.title,
        scheduledDate: tz.TZDateTime.from(at, tz.UTC),
        // A few minutes early or late do no harm, and the exact alarm would need a permission of its own.
        androidScheduleMode: AndroidScheduleMode.inexactAllowWhileIdle,
        notificationDetails: NotificationDetails(
          android: AndroidNotificationDetails('work', channel),
          iOS: const DarwinNotificationDetails(),
        ),
      );
    }
  }

  @override
  Future<void> widget(Map<String, String> words) async {
    await _group();
    for (final MapEntry(:key, :value) in words.entries) {
      await HomeWidget.saveWidgetData(key, value);
    }
    await HomeWidget.updateWidget(androidName: 'TodayWidget', iOSName: 'TodayWidget');
  }

  /// The folder that an iPhone lets the app and its widget share.
  Future<void> _group() async {
    if (Platform.isIOS) await HomeWidget.setAppGroupId('group.app.farmbook');
  }

  @override
  Stream<void> get writeAsked async* {
    await _group();
    yield* HomeWidget.launches((uri) => uri.host == 'write' ? uri : null);
  }

  @override
  Future<void> sendLater() => Background.later();

  @override
  Future<void> stayAwake(bool on) => WakelockPlus.toggle(enable: on);

  @override
  Widget scanner(void Function(String text) found) => _Scanner(found);
}

class _Scanner extends StatefulWidget {
  const _Scanner(this.found);

  final void Function(String text) found;

  @override
  State<_Scanner> createState() => _ScannerState();
}

class _ScannerState extends State<_Scanner> {
  bool _done = false;

  @override
  Widget build(BuildContext context) => MobileScanner(
    onDetect: (capture) {
      final text = capture.barcodes.map((b) => b.rawValue).nonNulls.firstOrNull;
      if (text == null || _done) return;
      _done = true;
      widget.found(text);
    },
  );
}
