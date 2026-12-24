import 'dart:io';

/// The same as `version` in pubspec.yaml; a test holds them together.
const appVersion = '0.1.0', appBuild = 1;

/// What the server hears with every call, so that a version that is too old gets clear words.
final appIs = '${Platform.isIOS ? 'ios' : 'android'} $appBuild $appVersion';
