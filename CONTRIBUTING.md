# 说明

这是个包装仓库：网页本体来自上游 [guaner-334/civ-atlas](https://github.com/guaner-334/civ-atlas)，
这里只有 Android 壳（`src/`）、注入脚本（`native.js`）和打包脚本（`tools/`）。

## 网页本身有问题

界面、推演、存档格式这些请提到**上游**仓库：<https://github.com/guaner-334/civ-atlas/issues>。
上游明确不接受外部 Pull Request，这里也一样。

## 壳有问题

- 装不上、白屏、返回键、存文件、选文件：提到本仓库的 Issue，附机型、安卓版本、WebView 版本
  （设置 → 应用 → Android System WebView），以及 `adb logcat | grep -i chromium` 的最后几十行。
- 重新打包前先跑 `node tools/smoke.mjs`，它会告诉你页面到底能不能起来。

## 更新到新的上游版本

```bash
git clone --depth 1 -b v1.9.0 https://github.com/guaner-334/civ-atlas .upstream   # 换 tag
cd .upstream && pnpm install && pnpm build && cd ..
node tools/prepare.mjs .upstream/dist assets/www native.js
node tools/stamp.mjs v1.9.0 "$(git -C .upstream rev-parse HEAD)"
# 改 AndroidManifest 里的 versionName、tools/build.sh 里的 VERSION_NAME 和 --version-code
bash tools/build.sh
git commit -am "bump to civ-atlas v1.9.0" && git tag v1.9.0 && git push --follow-tags
```

上游改了生成器版本时，旧存档仍能打开（上游保证向后兼容），但同一种子生成的世界会变——
升级说明里要写清楚这一点。
