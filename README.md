# 文明与地图 · Android 版

把 [guaner-334/civ-atlas](https://github.com/guaner-334/civ-atlas) 那个纯前端网页打包成**离线可用**的安卓应用：
同一颗星球、同一套推演，不联网、不要账号、不要存储权限。

> 非官方移植。**1.8.0网页本体**是上游 [v1.8.0](https://github.com/guaner-334/civ-atlas/releases/tag/v1.8.0)
> （提交 `0172a13`）的构建产物，**应用逻辑未作修改**，见 [assets/www/UPSTREAM.json](assets/www/UPSTREAM.json)。
> 上游代码以 **AGPL-3.0** 发布，本仓库同样以 AGPL-3.0 发布，详见[许可](#许可)。

## 该版本作者的话

本项目的 Android 移植部分（壳、打包脚本、文档）借助 AI 助手 **deepseek-v4.1-flash** 完成，
**可能存在兼容性问题**。游玩时遇到 bug 请及时反馈（[提 Issue](../../issues)）。

1.8.0 是一次尝试。后续版本的内容更新将**不再跟随上游仓库**，走自己的路线。

> 本仓库始终以 AGPL-3.0 发布，脱离上游更新不影响许可证义务，详见[许可](#许可)。
> 也可能不再更新与维护。
> 本文档的描述也可能有出入，发现问题请及时反馈。


## 装

到 [Releases](../../releases) 下 `civ-atlas-1.8.0.apk`，传到手机点开安装（需允许未知来源）。
安卓 5.0 以上，arm64 / armv7 / x86 都能装（纯 Java + WebView，没有原生库）。

## 和网页版有什么不同

只动包装，不动应用：

| 网页上的行为 | APK 里的行为 |
|---|---|
| 网站服务器发预压缩的 `.gz/.br` | 去掉，体积更小 |
| 首页先 `fetch` 数下载进度再挂脚本 | 换成直接挂 `<link>` / `<script type="module">`（原生桥补了个开屏兜底） |
| `<a download>` 存文件 | 交给系统的 `ACTION_CREATE_DOCUMENT`「保存到」，不用存储权限 |
| `<input type="file">` 选文件 | 交给系统文件选择器 |
| 新窗口链接 | 站内的留着，站外丢给系统浏览器 |
| Esc 关弹层 | 返回键先发一次 Esc，再退一层面板，最后才退出 |

生成算法、存档格式、分享链接原样保留：APK 存的 `.json` 存档网页版照样能打开，反之亦然。
「AI 辅助」要自备 DeepSeek / 阿里云百炼的 Key（两家都允许从 `127.0.0.1` 直连，验过），不填就完全离线。

## 为什么不用 `file://` 直接开

生成与推演全在 Web Worker 里跑，还要用 IndexedDB 存世界、`fetch` 读 wasm、ES module。
`file://` 的源是 `null`，这些在 WebView 里都不稳。所以壳里起了一个**只监听 127.0.0.1** 的小静态服务器
（`AssetServer.java`），页面从 `http://127.0.0.1:<端口>/` 打开——正常的安全源，能力与在线网站一致。
端口尽量固定（47610 起，上次用过的记在 SharedPreferences），因为 IndexedDB 是按「源」存的。

## 结构

```
.
├─ AndroidManifest.xml            清单（只要 INTERNET，给本机环回口）
├─ src/top/gerdor/civatlas/
│   ├─ MainActivity.java          WebView 壳：加载、存文件、选文件、返回键
│   └─ AssetServer.java           只监听 127.0.0.1 的极简静态服务器
├─ native.js                      注入页面的原生桥
├─ res/
│   ├─ drawable-*/ic_launcher.png 图标（tools/icon.mjs 画的）
│   └─ xml/network_security_config.xml  只对回环地址开明文
├─ assets/www/                    vite build 的产物（含 UPSTREAM.json 戳）
├─ tools/
│   ├─ build.sh                   aapt2 + javac + d8 + zipalign + apksigner，一步出包
│   ├─ prepare.mjs                dist → assets/www：去 .gz/.br、换掉网站那段加载器
│   ├─ stamp.mjs                  给 assets/www 盖上游版本 + 每个文件的 sha256
│   ├─ icon.mjs                   生成各密度图标
│   ├─ serve.mjs                  电脑上模拟 APK 环境（含 window.Android 桩）
│   ├─ smoke.mjs                  冒烟：开屏、Worker/IndexedDB/wasm/WebGL2、报错
│   └─ deep.mjs                   深入：走完新建向导、真跑一遍星球生成
└─ .github/workflows/build.yml    推 tag 自动出包并挂到 Release
```

## 自己打包

```bash
apt install openjdk-17-jdk-headless android-sdk-build-tools android-sdk-platform-23 apksigner zipalign zip
# 还需要两个单文件（不进仓库，第一次要自己下）：
#   tools/r8.jar              https://maven.google.com/com/android/tools/r8/8.9.35/r8-8.9.35.jar
#   tools/platform/android-29.jar
#     https://dl.google.com/android/repository/platform-29_r05.zip → android-10/android.jar

bash tools/build.sh                                   # 出 debug + release
bash tools/build.sh --site /path/to/civ-atlas/dist    # 顺便换上新的 vite 构建产物
bash tools/build.sh --debug-only                      # 只要调试版
```

签名：调试版用固定调试证书；正式版找 `keystore/release.jks`，口令取环境变量 `CIVATLAS_KS_PASS`
或 `keystore/release.pass`。**这把钥匙要自己收好**——以后升级必须同一把签，否则安卓不认是同一个应用，
只能卸载重装、存的世界全丢。

更新网页部分：

```bash
cd /path/to/civ-atlas && git checkout v1.8.0 && pnpm install && pnpm build
node tools/prepare.mjs dist assets/www native.js
node tools/stamp.mjs v1.8.0 "$(git rev-parse HEAD)"
bash tools/build.sh
```

## 验过什么

- `tools/deep.mjs`（Pixel 7 视口、无 GPU 的无头浏览器）：首页 → 新建世界 → 走完两步向导 →
  Worker 里真生成了一颗星球（种子 677150，约 28 秒，无头环境比真机慢很多），控制台零报错。
- `tools/smoke.mjs` 每版都跑：开屏能起来，Worker / IndexedDB / wasm / WebGL2 都在。
- `apksigner verify` 通过；`aapt dump xmltree` 核对过 `networkSecurityConfig` 已编进清单。

## 许可

- 打包进来的网页本体来自 [guaner-334/civ-atlas](https://github.com/guaner-334/civ-atlas)，
  版权归原作者（© 2026 guaner-334），以 **AGPL-3.0** 发布，全文见 [LICENSES/AGPL-3.0.txt](LICENSES/AGPL-3.0.txt)。
- 本仓库的壳（Java、脚本、图标）同样以 **AGPL-3.0** 发布，与上游保持一致，避免混着两种协议。
- 用这个工具做出来的世界、导出的地图和文字归你所有，AGPL 只约束代码。详见上游 README 的「许可」一节。
  **Android 壳（Java 代码、打包脚本、本文件）由本项目作者编写，同样以 AGPL-3.0 发布。**
- **关于「独立于上游」**：脱离上游自行开发是允许的，但 AGPL-3.0 的义务不因此免除：
  - 改过的文件须标明修改过及修改日期（AGPL §5）；
  - 本仓库始终以 AGPL-3.0 公开完整源码，并保留上游版权声明与许可证全文；
  - 若把本项目的修改版作为网络服务提供给他人，也须以同样协议公开改后的源码（AGPL §13）。

## 注意

- 账号、云同步、短链接是上游另一个独立服务端的功能，这里没有（也不需要）。
- 应用名「文明与地图」、包名 `top.gerdor.civatlas`、图标是照着它的星球图标另画的。
