/**
 * 在电脑上把打包出来的页面当手机打开一遍：看能不能起来、有没有报错。
 *   node tools/smoke.mjs [宽] [高]
 * 需要 playwright（仅测试用，不进 APK）。
 */
import { chromium, devices } from 'playwright';
import { spawn } from 'node:child_process';
import { setTimeout as sleep } from 'node:timers/promises';

const W = Number(process.argv[2] ?? 412);
const H = Number(process.argv[3] ?? 915);

const server = spawn(process.execPath, [new URL('./serve.mjs', import.meta.url).pathname, '8765'], {
  stdio: ['ignore', 'pipe', 'inherit'],
});
server.stdout.on('data', (d) => process.stdout.write('  [serve] ' + d));
await sleep(800);

const browser = await chromium.launch();
const ctx = await browser.newContext({
  ...devices['Pixel 7'],
  viewport: { width: W, height: H },
});
const page = await ctx.newPage();
const errors = [];
page.on('console', (m) => {
  const t = m.text();
  if (m.type() === 'error') errors.push(t);
  if (t.startsWith('[')) console.log('  ', t);
});
page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));

await page.goto('http://127.0.0.1:8765/index.html', { waitUntil: 'load' });

let booted = false;
for (let i = 0; i < 60; i++) {
  const state = await page.evaluate(() => ({
    ld: !!document.getElementById('ld'),
    root: document.getElementById('root')?.children.length ?? 0,
  }));
  if (state.root > 0 && !state.ld) { booted = true; break; }
  await sleep(500);
}
await sleep(2000);
await page.screenshot({ path: 'build/smoke-home.png', fullPage: false });

const info = await page.evaluate(() => ({
  href: location.href,
  worker: typeof Worker,
  idb: typeof indexedDB,
  wasm: (() => { try { return WebAssembly.validate(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0])); } catch (e) { return false; } })(),
  webgl2: !!document.createElement('canvas').getContext('webgl2'),
  native: !!window.__civNative,
  text: (document.body.innerText || '').replace(/\s+/g, ' ').slice(0, 200),
}));

console.log('\n起得来:', booted);
console.log('环境:', JSON.stringify({ ...info, text: undefined }));
console.log('首屏文字:', info.text);
console.log('报错:', errors.length ? errors.slice(0, 5) : '（无）');

await browser.close();
server.kill();
process.exit(booted && errors.length === 0 ? 0 : 1);
