import fs from "node:fs";
import zlib from "node:zlib";

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const smoothstep = (e0, e1, x) => {
  const t = clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
};
const sdCapsule = (px, py, ax, ay, bx, by, r) => {
  const pax = px - ax;
  const pay = py - ay;
  const bax = bx - ax;
  const bay = by - ay;
  const h = clamp((pax * bax + pay * bay) / (bax * bax + bay * bay), 0, 1);
  return Math.hypot(pax - bax * h, pay - bay * h) - r;
};

const SAGE = [94, 139, 126];
const CREAM = [250, 248, 245];

const table = new Int32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  table[n] = c;
}
const crc = (buf) => {
  let c = 0xffffffff;
  for (const b of buf) c = table[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
};
const chunk = (type, data) => {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const tag = Buffer.from(type, "ascii");
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc(Buffer.concat([tag, data])), 0);
  return Buffer.concat([len, tag, data, crcBuf]);
};

function makeIcon(size) {
  const raw = Buffer.alloc((size * 4 + 1) * size);
  const aa = 1.4 / size;
  for (let y = 0; y < size; y++) {
    const row = y * (size * 4 + 1);
    raw[row] = 0;
    for (let x = 0; x < size; x++) {
      let circle = 0;
      let glyph = 0;
      for (let sy = 0; sy < 2; sy++) {
        for (let sx = 0; sx < 2; sx++) {
          const u = (x + (sx + 0.5) / 2) / size;
          const v = (y + (sy + 0.5) / 2) / size;
          const dCircle = Math.hypot(u - 0.5, v - 0.5) - 0.34;
          circle += 1 - smoothstep(-aa, aa, dCircle);
          const dGlyph = Math.min(
            sdCapsule(u, v, 0.41, 0.325, 0.41, 0.65, 0.033),
            sdCapsule(u, v, 0.41, 0.65, 0.6, 0.65, 0.033),
            Math.hypot(u - 0.625, v - 0.385) - 0.027,
          );
          glyph += 1 - smoothstep(-aa, aa, dGlyph);
        }
      }
      circle /= 4;
      glyph = (glyph / 4) * circle;
      const offset = row + 1 + x * 4;
      for (let i = 0; i < 3; i++) {
        raw[offset + i] = Math.round(
          clamp(SAGE[i] + (CREAM[i] - SAGE[i]) * circle + (SAGE[i] - CREAM[i]) * glyph, 0, 255),
        );
      }
      raw[offset + 3] = 255;
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  const png = Buffer.concat([
    Buffer.from("89504e470d0a1a0a", "hex"),
    chunk("IHDR", ihdr),
    chunk("IDAT", zlib.deflateSync(raw, { level: 9 })),
    chunk("IEND", Buffer.alloc(0)),
  ]);
  fs.writeFileSync(`public/icons/icon-${size}.png`, png);
  console.log(`icon-${size}.png: ${png.length} bytes`);
}

makeIcon(192);
makeIcon(512);
