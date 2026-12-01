/**
 * 把 vite build 出来的 dist/ 收拾成能塞进 APK 的 assets/www：
 *   1. 删掉给网站服务器用的预压缩文件（.gz / .br），WebView 用不上，白白占体积
 *   2. 把网站写在 index.html 里的那一段「先 fetch 数进度再挂脚本」的加载器换掉：
 *      file:// 下 fetch 会失败，改成直接挂 <link> 和 <script type="module">
 *   3. 把 native.js（原生桥）放在最前面
 *
 * 用法：node tools/prepare.mjs <dist 目录> <输出 www 目录>
 */
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const [, , distDir, outDir, nativeJs] = process.argv;
if (!distDir || !outDir) {
  console.error('用法: node tools/prepare.mjs <dist> <www> [native.js]');
  process.exit(1);
}

rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });
cpSync(distDir, outDir, { recursive: true });

// 1. 去掉预压缩的副本
let dropped = 0;
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(gz|br)$/.test(name)) { rmSync(p); dropped++; }
  }
})(outDir);

// 2. 重写 index.html
const indexPath = join(outDir, 'index.html');
let html = readFileSync(indexPath, 'utf8');

const entry = /assets\/index-[\w-]+\.js/.exec(html);
const css = /assets\/index-[\w-]+\.css/.exec(html);
// 有的版本里 CSS 只出现在 __ldFiles 清单里
const cssInList = /\["\.\/(assets\/index-[\w-]+\.css)"/.exec(html);
const cssHref = css ? css[0] : cssInList ? cssInList[1] : null;
if (!entry) {
  console.error('index.html 里找不到入口脚本，构建结果不对');
  process.exit(2);
}

// 去掉网站那段加载器 <script>…</script>（里面有 __ldFiles 和 fetch 计数）
html = html.replace(/<script>[\s\S]*?__ldFiles[\s\S]*?<\/script>\s*/g, '');
// 万一还有别的 __ldFiles 残留（写在 head 里的变量），一并清掉
html = html.replace(/<script>[^<]*__ldFiles[\s\S]*?<\/script>\s*/g, '');

const head = [
  nativeJs ? '<script src="./native.js"></script>' : '',
  cssHref ? `<link rel="stylesheet" href="./${cssHref}">` : '',
].filter(Boolean).join('\n    ');

const tail = `<script type="module" src="./${entry[0]}"></script>`;

html = html.replace('</head>', `    ${head}\n  </head>`);
html = html.replace('</body>', `    ${tail}\n  </body>`);

writeFileSync(indexPath, html);

// 3. 原生桥
if (nativeJs && existsSync(nativeJs)) {
  cpSync(nativeJs, join(outDir, 'native.js'));
}

let bytes = 0;
(function size(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const s = statSync(p);
    if (s.isDirectory()) size(p);
    else bytes += s.size;
  }
})(outDir);

console.log(`OK  入口 ${entry[0]}`);
console.log(`    CSS ${cssHref ?? '（没有单独的样式表）'}`);
console.log(`    删掉 ${dropped} 个预压缩副本`);
console.log(`    www 共 ${(bytes / 1048576).toFixed(1)} MB`);
