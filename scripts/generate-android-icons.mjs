import fs from "node:fs";
import zlib from "node:zlib";

const SIZE = 1024;
const SAGE = [94, 139, 126];
const CREAM = [250, 248, 245];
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

function encodePng(size, pixels) {
  const raw = Buffer.alloc((size * 4 + 1) * size);
  for (let y = 0; y < size; y++) {
    const row = y * (size * 4 + 1);
    raw[row] = 0;
    pixels.copy(raw, row + 1, y * size * 4, (y + 1) * size * 4);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  return Buffer.concat([
    Buffer.from("89504e470d0a1a0a", "hex"),
    chunk("IHDR", ihdr),
    chunk("IDAT", zlib.deflateSync(raw, { level: 9 })),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

function writePng(name, pixels) {
  const png = encodePng(SIZE, pixels);
  fs.writeFileSync(`assets/${name}`, png);
  console.log(`${name}: ${png.length} bytes`);
}

fs.mkdirSync("assets", { recursive: true });

const aa = 1.4 / SIZE;
const only = Buffer.alloc(SIZE * SIZE * 4);
const foreground = Buffer.alloc(SIZE * SIZE * 4);
const background = Buffer.alloc(SIZE * SIZE * 4);

for (let y = 0; y < SIZE; y++) {
  for (let x = 0; x < SIZE; x++) {
    let circle = 0;
    let glyph = 0;
    for (let sy = 0; sy < 2; sy++) {
      for (let sx = 0; sx < 2; sx++) {
        const u = (x + (sx + 0.5) / 2) / SIZE;
        const v = (y + (sy + 0.5) / 2) / SIZE;
        circle += 1 - smoothstep(-aa, aa, Math.hypot(u - 0.5, v - 0.5) - 0.27);
        const dGlyph = Math.min(
          sdCapsule(u, v, 0.43, 0.37, 0.43, 0.615, 0.026),
          sdCapsule(u, v, 0.43, 0.615, 0.565, 0.615, 0.026),
          Math.hypot(u - 0.585, v - 0.415) - 0.021,
        );
        glyph += 1 - smoothstep(-aa, aa, dGlyph);
      }
    }
    circle /= 4;
    glyph = (glyph / 4) * circle;
    const o = (y * SIZE + x) * 4;

    for (let i = 0; i < 3; i++) only[o + i] = Math.round(clamp(SAGE[i] + (CREAM[i] - SAGE[i]) * circle + (SAGE[i] - CREAM[i]) * glyph, 0, 255));
    only[o + 3] = 255;

    for (let i = 0; i < 3; i++) foreground[o + i] = Math.round(clamp(CREAM[i] + (SAGE[i] - CREAM[i]) * glyph, 0, 255));
    foreground[o + 3] = Math.round(clamp(circle * 255, 0, 255));

    for (let i = 0; i < 3; i++) background[o + i] = SAGE[i];
    background[o + 3] = 255;
  }
}

writePng("icon-only.png", only);
writePng("icon-foreground.png", foreground);
writePng("icon-background.png", background);
