#!/usr/bin/env bash
# 不用 Gradle，直接拿 aapt2 + javac + d8 + zipalign + apksigner 拼 APK。
# 依赖：openjdk-17、android-sdk-build-tools(29.0.3)、android-sdk-platform-23、zipalign、apksigner、zip，
#       以及 tools/r8.jar（里面是 D8）
#
#   ./tools/build.sh                      # 出调试版 + 正式版（正式签名用 keystore/release.jks）
#   ./tools/build.sh --site <dist 目录>    # 顺便把新的 vite 构建产物整理成 assets/www
#   ./tools/build.sh --debug-only          # 只要调试版
#
# 正式版的签名口令从哪来（按顺序找）：环境变量 CIVATLAS_KS_PASS，
# 或仓库根下的 keystore/release.pass（一行口令，别提交进公开仓库）。
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"

SITE=""
MODE="both"
while [ $# -gt 0 ]; do
  case "$1" in
    --site) SITE="${2:-}"; shift 2 ;;
    --debug-only) MODE="debug"; shift ;;
    *) echo "不认识的参数：$1"; exit 1 ;;
  esac
done

if [ -n "$SITE" ]; then
  echo "==> 0/6 从 $SITE 整理 assets/www"
  node "$ROOT/tools/prepare.mjs" "$SITE" "$ROOT/assets/www" "$ROOT/native.js"
fi

SDK="${ANDROID_SDK:-/usr/lib/android-sdk}"
BT="$SDK/build-tools/29.0.3"
# android.jar 用 API 29 的：targetSdk 29 用得上 networkSecurityConfig 这类 24+ 才有的属性。
# 优先用仓库里带的 tools/platform/android-29.jar，没有再退回发行版装的 android-23。
ANDROID_JAR="$ROOT/tools/platform/android-29.jar"
[ -f "$ANDROID_JAR" ] || ANDROID_JAR="$SDK/platforms/android-23/android.jar"
D8_JAR="${D8_JAR:-$ROOT/tools/r8.jar}"
BUILD="$ROOT/build"
APP_NAME="civ-atlas"
VERSION_NAME="1.8.0-mobile"
# 产物文件名只用 ASCII：中文名传到 GitHub / 各种网盘会被悄悄吃掉，
# 之前就出过一次「文明与地图-1.8.0-release.apk」变成「-1.8.0-release.apk」的事故
SHORT_VERSION="${VERSION_NAME%%-*}"

AAPT2="$BT/aapt2"
ZIPALIGN="$BT/zipalign"
APKSIGNER="$BT/apksigner"

[ -x "$AAPT2" ] || { echo "找不到 aapt2：$AAPT2"; exit 1; }
[ -f "$ANDROID_JAR" ] || { echo "找不到 android.jar：$ANDROID_JAR"; exit 1; }
[ -f "$D8_JAR" ] || { echo "找不到 r8.jar（里面是 D8）：$D8_JAR"; exit 1; }

rm -rf "$BUILD"
mkdir -p "$BUILD/compiled" "$BUILD/gen" "$BUILD/classes"

echo "==> 1/6 编译资源"
"$AAPT2" compile --dir "$ROOT/res" -o "$BUILD/compiled/res.zip"

echo "==> 2/6 链接资源（生成 R.java）"
"$AAPT2" link \
  -o "$BUILD/base.apk" \
  -I "$ANDROID_JAR" \
  --manifest "$ROOT/AndroidManifest.xml" \
  --java "$BUILD/gen" \
  --min-sdk-version 21 \
  --target-sdk-version 29 \
  --version-code 1 --version-name "$VERSION_NAME" \
  -A "$ROOT/assets" \
  "$BUILD/compiled/res.zip"

echo "==> 3/6 编译 Java"
find "$ROOT/src" "$BUILD/gen" -name '*.java' > "$BUILD/sources.txt"
javac -source 8 -target 8 -nowarn -encoding UTF-8 \
  -bootclasspath "$ANDROID_JAR" -classpath "$ANDROID_JAR" \
  -d "$BUILD/classes" @"$BUILD/sources.txt" 2>&1 | grep -v 'bootstrap class path' || true

echo "==> 4/6 dex（D8）"
find "$BUILD/classes" -name '*.class' > "$BUILD/classes.txt"
java -cp "$D8_JAR" com.android.tools.r8.D8 \
  --release --min-api 21 --lib "$ANDROID_JAR" \
  --output "$BUILD" @"$BUILD/classes.txt"

echo "==> 5/6 把 classes.dex 和 assets 塞进 APK"
( cd "$BUILD" && zip -q -X base.apk classes.dex )

echo "==> 6/6 对齐 + 签名"
"$ZIPALIGN" -p -f 4 "$BUILD/base.apk" "$BUILD/$APP_NAME-aligned.apk"

# ---------------------------------------------------------------- 调试签名（固定口令，谁都能装）
KS_DEBUG="$ROOT/keystore/debug.jks"
if [ ! -f "$KS_DEBUG" ]; then
  mkdir -p "$ROOT/keystore"
  keytool -genkeypair -v -keystore "$KS_DEBUG" -storepass android -keypass android \
    -alias androiddebugkey -keyalg RSA -keysize 2048 -validity 10950 \
    -dname "CN=civ-atlas debug, OU=mobile, O=civ-atlas, L=-, ST=-, C=CN" >/dev/null 2>&1
fi

"$APKSIGNER" sign --ks "$KS_DEBUG" --ks-pass pass:android --key-pass pass:android \
  --ks-key-alias androiddebugkey --v1-signing-enabled true --v2-signing-enabled true \
  --out "$BUILD/$APP_NAME-$SHORT_VERSION-debug.apk" "$BUILD/$APP_NAME-aligned.apk"

# ---------------------------------------------------------------- 正式签名
if [ "$MODE" = "both" ]; then
  KS_REL="$ROOT/keystore/release.jks"
  PASS="${CIVATLAS_KS_PASS:-}"
  if [ -z "$PASS" ] && [ -f "$ROOT/keystore/release.pass" ]; then
    PASS="$(tr -d '\r\n' < "$ROOT/keystore/release.pass")"
  fi
  if [ ! -f "$KS_REL" ] || [ -z "$PASS" ]; then
    echo "   跳过正式签名（没有 keystore/release.jks 或口令；见文件头说明）"
  else
    "$APKSIGNER" sign --ks "$KS_REL" --ks-pass "pass:$PASS" --key-pass "pass:$PASS" \
      --ks-key-alias civ-atlas --v1-signing-enabled true --v2-signing-enabled true \
      --out "$BUILD/$APP_NAME-$SHORT_VERSION.apk" "$BUILD/$APP_NAME-aligned.apk"
    echo "   正式版：$BUILD/$APP_NAME-$SHORT_VERSION.apk"
  fi
fi

rm -f "$BUILD/$APP_NAME-aligned.apk" "$BUILD/base.apk" "$BUILD/classes.dex"

echo
for f in "$BUILD"/*.apk; do
  [ -f "$f" ] || continue
  echo "$(basename "$f")  $(du -h "$f" | cut -f1)"
  "$APKSIGNER" verify --print-certs "$f" | sed -n '2p;4p' | sed 's/^/    /'
done
