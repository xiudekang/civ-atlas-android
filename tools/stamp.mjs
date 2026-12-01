/**
 * 给 assets/www 盖个戳：记录上游仓库、版本、提交号，以及每个文件的 sha256。
 * 别人拿到源码后可以自己重跑一遍 prepare + stamp，跟这里的对一遍，就能确认「打包的网页就是这个提交的产物」。
 *
 *   node tools/stamp.mjs <tag> <commit>
 */
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const [, , tag, commit] = process.argv;
const root = new URL('../assets/www/', import.meta.url).pathname;

const files = [];
(function walk(dir, prefix) {
  for (const name of readdirSync(dir).sort()) {
    const p = join(dir, name);
    const rel = prefix ? `${prefix}/${name}` : name;
    if (statSync(p).isDirectory()) walk(p, rel);
    else if (name !== 'UPSTREAM.json') files.push(rel);
  }
})(root, '');

const entries = files.map((rel) => {
  const buf = readFileSync(join(root, rel));
  return { path: rel, bytes: buf.length, sha256: createHash('sha256').update(buf).digest('hex') };
});

const total = entries.reduce((n, e) => n + e.bytes, 0);

const out = {
  upstream: 'https://github.com/guaner-334/civ-atlas',
  license: 'AGPL-3.0-only',
  tag: tag ?? null,
  commit: commit ?? null,
  note: '网页本体是上游代码的未修改构建产物，本地只做了三步：去掉 .gz/.br 预压缩副本、把 index.html 里的下载进度加载器换成直接挂标签、插入 native.js。没有改动任何应用逻辑。',
  files: entries.length,
  bytes: total,
  entries,
};

writeFileSync(join(root, 'UPSTREAM.json'), JSON.stringify(out, null, 1) + '\n');
console.log(`盖好了：${entries.length} 个文件，共 ${(total / 1048576).toFixed(1)} MB，提交 ${commit ?? '(未知)'}`);
