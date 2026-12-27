// Run: node tests/strip.mjs   Checks the metadata cutter taken straight out of index.html.
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const pick = (a, b) => { const i = html.indexOf(a), j = html.indexOf(b, i); assert(i > 0 && j > i, a); return html.slice(i, j); };
const {stripMeta, parseJPEG, parseWebP} = new Function(
  pick('const T_SIZE', 'function parsePNG') + pick('function parseWebP', 'function fmtv') +
  pick('function stripMeta', 'async function shrink') + 'return {stripMeta, parseJPEG, parseWebP}')();
const te = new TextEncoder(), cat = (...a) => Uint8Array.from(a.flatMap(x => [...(typeof x === 'string' ? te.encode(x) : x)]));
const has = (u, t) => Buffer.from(u).includes(t);
const seg = (m, ...d) => { const b = cat(...d); return cat([0xFF, m, (b.length + 2) >> 8, (b.length + 2) & 255], b); };
const tiff = turn => cat('MM', [0, 42, 0, 0, 0, 8, 0, 1, 1, 0x12, 0, 3, 0, 0, 0, 1, 0, turn, 0, 0, 0, 0, 0, 0], 'SECRET');
const jpeg = turn => cat([0xFF, 0xD8], seg(0xE0, 'JFIF\0', [1, 1, 0, 0, 1, 0, 1, 0, 0]), seg(0xE1, 'Exif\0\0', tiff(turn)),
  seg(0xE1, 'http://ns.adobe.com/xap/1.0/\0SECRET'), seg(0xE2, 'ICC_PROFILE\0COLOUR'), seg(0xE2, 'MPF\0SECRET'), seg(0xED, 'SECRET'), seg(0xFE, 'SECRET'),
  seg(0xDB, [0, 1, 2]), seg(0xDA, [1, 1, 0, 0, 63, 0]), [1, 0xFF, 0, 2, 0xFF, 0xD0, 3], seg(0xC4, [9, 0xFF, 0xD9]), seg(0xDA, [1]), [7, 8], [0xFF, 0xD9], 'SECRET second picture');
for (const turn of [1, 6]) {
  const u = jpeg(turn), c = stripMeta(u);
  assert(!has(c, 'SECRET') && has(c, 'COLOUR') && c.length < u.length);
  assert.equal(parseJPEG(c.slice().buffer).Orientation, turn > 1 ? turn : undefined);
  assert(has(c, Buffer.from([1, 0xFF, 0, 2, 0xFF, 0xD0, 3])) && has(c, Buffer.from([9, 0xFF, 0xD9])));
  assert.deepEqual([...stripMeta(c)], [...c]);
}
const ch = (t, d) => { const b = cat(d); return cat([0, 0, 0, b.length], t, b, [0, 0, 0, 0]); };
const png = cat([0x89, 0x50, 0x4E, 0x47, 13, 10, 26, 10], ch('IHDR', 'x'), ch('tEXt', 'SECRET'), ch('eXIf', 'SECRET'), ch('IDAT', 'pix'), ch('IEND', ''));
assert(!has(stripMeta(png), 'SECRET') && has(stripMeta(png), 'pix'));
const wc = (t, d) => { const b = cat(d); return cat(t, [b.length, 0, 0, 0], b, b.length & 1 ? [0] : []); };
const wb = cat(wc('VP8X', [0x2C, 0, 0, 0, 0, 0, 0, 0, 0, 0]), wc('VP8 ', 'pix'), wc('EXIF', tiff(6)), wc('XMP ', 'SECRET'));
const webp = cat('RIFF', [wb.length + 4, 0, 0, 0], 'WEBP', wb), w = stripMeta(webp);
assert.equal(parseWebP(webp.slice().buffer).Orientation, 6);
assert(!has(w, 'SECRET') && has(w, 'pix') && w[20] === 0x20 && w[4] === w.length - 8);
assert.equal(stripMeta(cat('GIF89a....................')), null);
assert.equal(stripMeta(jpeg(1).slice(0, 60)), null);
console.log('ok');
