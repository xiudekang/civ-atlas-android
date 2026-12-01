/**
 * 画启动图标：深色底 + 一颗带陆块的星球，和网站的星球图标一个意思。
 * 每个密度各画一遍（不是缩放大图），所以小尺寸也干净。
 * 用法：node tools/icon.mjs <输出目录>
 */
import { deflateSync } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.argv[2] ?? 'res';
const SIZES = { mdpi: 48, hdpi: 72, xhdpi: 96, xxhdpi: 144, xxxhdpi: 192 };

// 归一化坐标（0..1）里的陆块，参照网站图标的样子随手分的几块
const LAND = [
  // 西大陆
  [[0.16, 0.20], [0.34, 0.16], [0.42, 0.26], [0.38, 0.38], [0.44, 0.48], [0.36, 0.60], [0.30, 0.74], [0.20, 0.78], [0.13, 0.66], [0.17, 0.52], [0.12, 0.40], [0.14, 0.28]],
  // 东大陆
  [[0.56, 0.18], [0.76, 0.22], [0.86, 0.34], [0.82, 0.48], [0.70, 0.56], [0.72, 0.68], [0.60, 0.80], [0.50, 0.70], [0.52, 0.56], [0.46, 0.44], [0.52, 0.34], [0.50, 0.24]],
  // 南边一小块
  [[0.30, 0.84], [0.42, 0.82], [0.46, 0.90], [0.34, 0.94], [0.26, 0.90]],
];

function inPoly(x, y, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0], yi = poly[i][1], xj = poly[j][0], yj = poly[j][1];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

// —— 极简 PNG 编码（RGBA，不滤波） ——
function crc32(buf) {
  let c, crc = 0xffffffff;
  for (let n = 0; n < buf.length; n++) {
    c = (crc ^ buf[n]) & 0xff;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    crc = c ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
}
function png(w, h, rgba) {
  const sig = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0);
  ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  const raw = Buffer.alloc((w * 4 + 1) * h);
  for (let y = 0; y < h; y++) {
    raw[y * (w * 4 + 1)] = 0;
    rgba.copy(raw, y * (w * 4 + 1) + 1, y * w * 4, (y + 1) * w * 4);
  }
  return Buffer.concat([sig, chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}

/** 画一张 size×size 的图标 */
function draw(size) {
  const px = Buffer.alloc(size * size * 4);
  const S = size;
  const cx = S / 2, cy = S / 2;
  const R = S * 0.375; // 星球半径
  const ss = 2; // 2×2 超采样，边缘不毛
  for (let y = 0; y < S; y++) {
    for (let x = 0; x < S; x++) {
      let r = 0, g = 0, b = 0, a = 0, n = 0;
      for (let sy = 0; sy < ss; sy++) {
        for (let sx = 0; sx < ss; sx++) {
          const px0 = x + (sx + 0.5) / ss, py0 = y + (sy + 0.5) / ss;
          const dx = (px0 - cx) / R, dy = (py0 - cy) / R;
          const d2 = dx * dx + dy * dy;
          const u = (px0 - (cx - R)) / (2 * R), v = (py0 - (cy - R)) / (2 * R);
          let cr = 0, cg = 0, cb = 0, ca = 0;
          // 底：深色圆角方块（老式图标在启动器上不会露出白底）
          const rr = S * 0.22;
          const qx = Math.max(rr - px0, 0, px0 - (S - rr));
          const qy = Math.max(rr - py0, 0, py0 - (S - rr));
          if (qx * qx + qy * qy <= rr * rr) {
            cr = 18; cg = 21; cb = 28; ca = 255;
          }
          if (d2 <= 1) {
            // 海里：从上到下略亮到略暗
            const t = Math.min(1, Math.max(0, (v - 0.05) / 0.9));
            cr = 47 + (t > 0.5 ? -14 * (t - 0.5) * 2 : 10 * (0.5 - t) * 2);
            cg = 96 + (t > 0.5 ? -22 * (t - 0.5) * 2 : 16 * (0.5 - t) * 2);
            cb = 152 + (t > 0.5 ? -26 * (t - 0.5) * 2 : 24 * (0.5 - t) * 2);
            // 陆块
            let land = false;
            for (const poly of LAND) if (inPoly(u, v, poly)) { land = true; break; }
            if (land) {
              // 赤道附近偏黄绿，两极高纬偏冷绿
              const k = Math.abs(u - 0.5) * 2;
              cr = 108 + 46 * (1 - k);
              cg = 176 - 16 * k;
              cb = 118 - 20 * k;
            }
            // 右上一道高光、左下一圈暗边，看着是个球
            const lit = Math.max(0, -(dx * 0.6 + dy * 0.8));
            cr += lit * 26; cg += lit * 26; cb += lit * 30;
            const rim = Math.min(1, Math.max(0, (Math.sqrt(d2) - 0.86) / 0.14));
            cr -= rim * 34; cg -= rim * 34; cb -= rim * 34;
            ca = 255;
          }
          r += cr; g += cg; b += cb; a += ca; n++;
        }
      }
      const i = (y * S + x) * 4;
      // 底：圆外的部分留透明，交给系统铺底色（启动器会自己加圆角/圆底）
      px[i] = Math.max(0, Math.min(255, r / n));
      px[i + 1] = Math.max(0, Math.min(255, g / n));
      px[i + 2] = Math.max(0, Math.min(255, b / n));
      px[i + 3] = Math.round(a / n);
    }
  }
  return png(S, S, px);
}

for (const [density, size] of Object.entries(SIZES)) {
  const dir = join(out, `drawable-${density}`);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'ic_launcher.png'), draw(size));
}
// 顺带一份大的，做商店图标/文档用
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'ic_launcher-512.png'), draw(512));
console.log(`图标画好了：${Object.keys(SIZES).join(' ')} + 512`);
