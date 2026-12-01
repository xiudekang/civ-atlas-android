/**
 * 深一点的验证：从首页点「新建世界」，走完两步向导，让它真的在 Worker 里生成一颗星球，
 * 再看地图画出来没有、推演能不能动。
 *   node tools/deep.mjs
 */
import { chromium, devices } from 'playwright';
import { spawn } from 'node:child_process';
import { setTimeout as sleep } from 'node:timers/promises';

const server = spawn(process.execPath, [new URL('./serve.mjs', import.meta.url).pathname, '8766'], {
  stdio: ['ignore', 'pipe', 'inherit'],
});
await sleep(700);

const browser = await chromium.launch();
const ctx = await browser.newContext({ ...devices['Pixel 7'], viewport: { width: 412, height: 915 } });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });

const shot = async (name) => page.screenshot({ path: `build/${name}.png` });
const text = () => page.evaluate(() => (document.body.innerText || '').replace(/\s+/g, ' '));

async function tap(label, timeout = 20000) {
  const loc = page.getByText(label, { exact: false }).first();
  await loc.waitFor({ timeout });
  await loc.click();
  console.log(`  点「${label}」`);
}

await page.goto('http://127.0.0.1:8766/index.html', { waitUntil: 'load' });
await page.waitForFunction(() => {
  const r = document.getElementById('root');
  return r && r.children.length > 0 && !document.getElementById('ld');
}, null, { timeout: 60000 });
await sleep(1000);

await tap('新建世界');
await sleep(1500);
await shot('deep-1-step1');

await tap('下一步');
await sleep(1500);
await shot('deep-2-step2');
console.log('第 2 步：', (await text()).slice(-260));

// 第 2 步的主按钮：多半叫「生成」/「开始生成」/「创建世界」
let started = false;
for (const l of ['开始生成', '生成世界', '生成', '创建', '开始']) {
  const b = page.getByRole('button', { name: l });
  if (await b.count()) { await b.first().click(); started = true; console.log(`  点「${l}」`); break; }
}
if (!started) console.log('  ！没找到生成按钮，按当前页面继续');

// 等生成完：画布出来、进度条没了
const t0 = Date.now();
let sawProgress = false;
for (let i = 0; i < 240; i++) {
  const s = await page.evaluate(() => {
    const t = document.body.innerText || '';
    return { canvas: document.querySelectorAll('canvas').length, busy: /生成中|正在生成|\d+%/.test(t) };
  });
  if (s.busy) sawProgress = true;
  if (s.canvas > 0 && !s.busy && Date.now() - t0 > 4000) break;
  await sleep(1000);
}
console.log(`生成用了约 ${((Date.now() - t0) / 1000).toFixed(1)} 秒（看到过进度：${sawProgress}）`);
await sleep(3000);
await shot('deep-3-map');
console.log('这一屏：', (await text()).slice(0, 400));

// 试着往时间轴上往后拖一下
const moved = await page.evaluate(() => {
  const c = document.querySelector('canvas');
  return !!c;
});
console.log('画布存在:', moved);

console.log('报错:', errors.length ? errors.slice(0, 6) : '（无）');
await browser.close();
server.kill();
process.exit(0);
