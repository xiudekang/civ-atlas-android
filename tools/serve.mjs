/**
 * 本地起一个「和 APK 里一模一样」的环境：静态服务器端出 assets/www，
 * 并且按 MainActivity 注入的那段原生桥模拟 window.Android（只把存文件改成写磁盘）。
 *
 * 用来在电脑上先把页面验一遍，省得每次装到手机上看。
 *
 *   node tools/serve.mjs [端口=8765]
 *   然后浏览器开 http://127.0.0.1:8765/index.html
 */
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';

const root = new URL('../assets/www/', import.meta.url).pathname;
const outDir = new URL('../build/saved/', import.meta.url).pathname;
const port = Number(process.argv[2] ?? 8765);

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.wasm': 'application/wasm',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.md': 'text/markdown; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.mp4': 'video/mp4',
};

const bridge = `
<script>
// 模拟 APK 里的 window.Android：只把 saveFile 落到 build/saved/
window.Android = {
  toast: function (m) { console.log('[toast]', m); },
  platform: function () { return 'node-serve (模拟)'; },
  finish: function () { console.log('[finish]'); },
  openUrl: function (u) { console.log('[openUrl]', u); window.open(u, '_blank'); },
  saveFile: function (name, mime, b64) {
    console.log('[saveFile]', name, mime, b64.length, 'chars');
    fetch('/__save?name=' + encodeURIComponent(name), { method: 'POST', body: b64 });
  }
};
</script>
`;

const server = createServer(async (req, res) => {
  const url = new URL(req.url, 'http://127.0.0.1');

  if (url.pathname === '/__save' && req.method === 'POST') {
    const chunks = [];
    for await (const c of req) chunks.push(c);
    const b64 = Buffer.concat(chunks).toString('utf8');
    const name = (url.searchParams.get('name') ?? 'file.bin').replace(/[/\\]/g, '_');
    await mkdir(outDir, { recursive: true });
    await writeFile(join(outDir, name), Buffer.from(b64, 'base64'));
    console.log('  存下', name);
    res.writeHead(200).end('ok');
    return;
  }

  let p = decodeURIComponent(url.pathname);
  if (p.endsWith('/')) p += 'index.html';
  const file = join(root, normalize(p).replace(/^(\.\.[/\\])+/, ''));
  if (!existsSync(file)) {
    // 和 APK 里的服务器一样：找不到就给 index.html
    res.writeHead(200, { 'content-type': TYPES['.html'] });
    res.end(await readFile(join(root, 'index.html'), 'utf8'));
    return;
  }
  let body = await readFile(file);
  const ext = extname(file);
  if (ext === '.html') {
    // 页面一开头就把模拟桥插进去（和 APK 里 native.js 的位置一致）
    const html = body.toString('utf8').replace('<head>', '<head>' + bridge);
    body = Buffer.from(html, 'utf8');
  }
  res.writeHead(200, {
    'content-type': TYPES[ext] ?? 'application/octet-stream',
    'content-length': body.length,
    'cache-control': 'no-cache',
  });
  res.end(body);
});

server.listen(port, '127.0.0.1', () => {
  console.log(`http://127.0.0.1:${port}/index.html`);
  console.log('（存下来的文件在 build/saved/）');
});
