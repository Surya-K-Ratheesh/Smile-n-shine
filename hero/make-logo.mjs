// Writes logo.mjs: the clinic's logo as printed on its prescription pad, letters turned into outlines (Crimson Text Bold, OFL).
import opentype from 'opentype.js'; import { readFileSync, writeFileSync } from 'node:fs';
const [font, out] = process.argv.slice(2), b = readFileSync(font), f = opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.length));
const TOOTH = 'M100 52C84 40 66 30 48 34C20 40 12 72 20 104C26 128 34 140 36 164C38 192 44 220 58 222C74 224 74 190 80 170C84 156 92 150 100 150C108 150 116 156 120 170C126 190 126 224 142 222C156 220 162 192 164 164C166 140 174 128 180 104C188 72 180 40 152 34C134 30 116 40 100 52Z';
const r = n => +n.toFixed(1), put = (cmds, fn) => cmds.map(c => c.type + [['x1', 'y1'], ['x2', 'y2'], ['x', 'y']].filter(k => k[0] in c).map(k => fn(c[k[0]], c[k[1]]).map(r).join(' ')).join(' ')).join('');
const map = (d, fn) => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, x, y) => fn(+x, +y).map(r).join(' '));
const line = (s, cx, y, size, width) => { const p = f.getPath(s, 0, 0, size), b = p.getBoundingBox(), k = width / (b.x2 - b.x1); return put(p.commands, (x, v) => [cx + (x - (b.x1 + b.x2) / 2) * k, y + v]); };
// letters on a circle with equal gaps between them, from angle a to b in degrees
const arc = (s, R, size, a, b, down) => {
  const L = [...s].map(c => { if (c === ' ') return { w: size * .34, p: null }; const p = f.getPath(c, 0, 0, size), q = p.getBoundingBox(); return { w: q.x2 - q.x1, p, m: (q.x1 + q.x2) / 2 }; });
  const len = Math.abs(b - a) * Math.PI / 180 * R, gap = (len - L.reduce((t, l) => t + l.w, 0)) / (L.length - 1); let at = 0, d = '';
  for (const l of L) { const t = (a * Math.PI / 180) + Math.sign(b - a) * (at + l.w / 2) / R; at += l.w + gap; if (!l.p) continue; const up = down ? -1 : 1, ux = Math.cos(t), uy = Math.sin(t), tx = -uy * up, ty = ux * up; d += put(l.p.commands, (x, y) => { const h = -y * up; return [200 + ux * (R + h) + tx * (x - l.m), 200 + uy * (R + h) + ty * (x - l.m)]; }); }
  return d;
};
const curve = (R, a, b) => { const p = d => [200 + R * Math.cos(d * Math.PI / 180), 200 + R * Math.sin(d * Math.PI / 180)].map(r).join(' '); return `M${p(a)}A${R} ${R} 0 0 1 ${p(b)}`; };
const o = {
  lines: curve(188, 185, 355) + curve(188, 18.5, 161.5) + curve(127, 203, 337) + curve(127, 28, 152),
  ring: arc('MULTISPECIALITY', 147, 26.5, 192, 348) + arc('DENTAL CLINIC', 173, 26.5, 151, 29, true),
  word: line('SMILE N SHINE', 200, 238.5, 59, 407), est: line('EST 2011', 201, 312, 22.5, 87),
  tooth: map(TOOTH, (x, y) => [97 + x * 1.04, 67 + y * 1.1]) };
writeFileSync(out, '// The clinic logo as on its prescription pad, letters as outlines (Crimson Text Bold, OFL), on a 400 x 400 square.\nexport default ' + JSON.stringify(o) + ';\n');
