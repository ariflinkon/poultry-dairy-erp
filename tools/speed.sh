#!/bin/sh
# Test 34 on a running emulator or a phone at the cable: open within 3 seconds, save within 100 ms.
# Build it first: cd clients/mobile && flutter build apk --release --target-platform android-x64 -t speed/main.dart
set -e
app=app.farmbook.test
adb install -r "${1:-clients/mobile/build/app/outputs/flutter-apk/app-release.apk}"
adb shell pm grant $app android.permission.POST_NOTIFICATIONS || true
heard() { # waits for a line of the app and gives what stands behind the word
    for _ in $(seq 1 90); do
        line=$(adb logcat -d -s flutter | grep -o "SPEED $1.*" | tail -1)
        [ -n "$line" ] && { echo "$line" | cut -d' ' -f3-; return; }
        sleep 1
    done
    adb logcat -d | tail -80 >&2
    return 1
}
start() {
    adb logcat -c
    began=$(adb shell date +%s%3N | tr -d '\r')
    adb shell am start -W -n "$app/app.farmbook.MainActivity"
}
start
heard kept
adb shell cat /proc/meminfo | head -1
slowest=0
for run in 1 2 3; do
    sleep 5
    adb shell am force-stop $app
    sleep 5
    start
    opened=$(($(heard open) - began))
    echo "open $run: $opened ms"
    [ $opened -gt $slowest ] && slowest=$opened
done
set -- $(heard save)
echo "save: middle $(($1 / 1000)) ms, slowest $(($2 / 1000)) ms"
[ $slowest -le 3000 ] || { echo "Opening took more than 3 seconds" >&2; exit 1; }
[ "$2" -le 100000 ] || { echo "Saving took more than 100 ms" >&2; exit 1; }
