import 'dart:async';
import 'dart:convert';
import 'dart:io';

import 'package:http/http.dart' as http;

/// The server said no, or nothing answered.
class ApiError implements Exception {
  const ApiError(this.code, {this.status = 0, this.message});

  /// A code of the server such as `sign_in` or `wipe`, or `network`.
  final String code;
  final int status;
  final String? message;

  bool get passing => code == 'network' || status == 429 || status >= 500;

  @override
  String toString() => 'ApiError($code, $status)';
}

class Api {
  Api(this.base, this.key, {http.Client? client}) : _client = client ?? http.Client();

  final Uri base;
  final String key;
  final http.Client _client;

  Future<Map<String, dynamic>> state() => _call('GET', 'state');

  Future<Map<String, dynamic>> send(List<Map<String, dynamic>> entries) =>
      _call('POST', 'entries', {'entries': entries});

  Future<Map<String, dynamic>> _call(String method, String path, [Object? body]) async {
    final request = http.Request(method, base.resolve('api/v1/$path'))
      ..headers.addAll({'Accept': 'application/json', 'Authorization': 'Bearer $key'});
    if (body != null) {
      request.headers['Content-Type'] = 'application/json';
      request.body = jsonEncode(body);
    }
    final http.Response answer;
    try {
      answer = await http.Response.fromStream(await _client.send(request))
          .timeout(const Duration(seconds: 40));
    } on Exception catch (e) {
      if (e is SocketException || e is http.ClientException || e is TimeoutException || e is TlsException) {
        throw const ApiError('network');
      }
      rethrow;
    }
    final Object? json;
    try {
      json = jsonDecode(utf8.decode(answer.bodyBytes));
    } on FormatException {
      // The page of a Wi-Fi that wants a sign-in, or of a proxy: not our server.
      throw ApiError('network', status: answer.statusCode);
    }
    if (json is Map<String, dynamic> && answer.statusCode == 200) return json;
    final error = json is Map ? json['error'] : null;
    throw ApiError(
      error is Map ? '${error['code']}' : 'http',
      status: answer.statusCode,
      message: error is Map ? error['message'] as String? : null,
    );
  }
}
