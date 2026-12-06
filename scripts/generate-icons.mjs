import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const publicDir = path.resolve(process.cwd(), 'public');
fs.mkdirSync(publicDir, { recursive: true });

const crcTable = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) {
    c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  crcTable[n] = c >>> 0;
}

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const typeBuf = Buffer.from(type, 'ascii');
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(data.length, 0);
  const crcInput = Buffer.concat([typeBuf, data]);
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(crcInput), 0);
  return Buffer.concat([lenBuf, typeBuf, data, crcBuf]);
}

function encodePng(width, height, rgba) {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const stride = width * 4 + 1;
  const raw = Buffer.alloc(stride * height);
  for (let y = 0; y < height; y++) {
    raw[y * stride] = 0;
    rgba.copy(raw, y * stride + 1, y * width * 4, (y + 1) * width * 4);
  }
  const idat = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([
    signature,
    chunk('IHDR', ihdr),
    chunk('IDAT', idat),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

function sdRoundedRect(px, py, cx, cy, hw, hh, r) {
  const dx = Math.abs(px - cx) - hw + r;
  const dy = Math.abs(py - cy) - hh + r;
  const qx = Math.max(dx, 0);
  const qy = Math.max(dy, 0);
  return Math.hypot(qx, qy) + Math.min(Math.max(dx, dy), 0) - r;
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function sampleIgGradient(u, v) {
  // Diagonal blend: bottom-left amber/orange (#FCAF45 -> #F77737) to middle pink (#E1306C) to top-right purple (#833AB4)
  const t = Math.max(0, Math.min(1, 0.55 * u + 0.45 * (1 - v)));
  const stops = [
    { pos: 0.0, r: 252, g: 175, b: 69 },  // #FCAF45
    { pos: 0.32, r: 247, g: 119, b: 55 }, // #F77737
    { pos: 0.65, r: 225, g: 48, b: 108 }, // #E1306C
    { pos: 1.0, r: 131, g: 58, b: 180 },  // #833AB4
  ];
  for (let i = 0; i < stops.length - 1; i++) {
    const a = stops[i];
    const b = stops[i + 1];
    if (t >= a.pos && t <= b.pos) {
      const local = (t - a.pos) / (b.pos - a.pos);
      return [
        Math.round(lerp(a.r, b.r, local)),
        Math.round(lerp(a.g, b.g, local)),
        Math.round(lerp(a.b, b.b, local)),
      ];
    }
  }
  return [131, 58, 180];
}

function renderIcon(size, maskable = false) {
  const rgba = Buffer.alloc(size * size * 4);
  const cx = size / 2;
  const cy = size / 2;
  const cardHw = size * (maskable ? 0.5 : 0.46);
  const cardRadius = maskable ? 0 : size * 0.22;

  // Inner camera rounded frame
  const camScale = maskable ? 0.56 : 0.68;
  const camHw = (size * camScale) / 2;
  const camRadius = size * camScale * 0.28;
  const stroke = Math.max(2, size * (maskable ? 0.048 : 0.058));

  // Center lens circle + viewfinder dot
  const lensR = size * camScale * 0.21;
  const dotR = size * camScale * 0.058;
  const dotX = cx + camHw * 0.54;
  const dotY = cy - camHw * 0.54;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const px = x + 0.5;
      const py = y + 0.5;
      const idx = (y * size + x) * 4;

      const dCard = maskable
        ? -10
        : sdRoundedRect(px, py, cx, cy, cardHw, cardHw, cardRadius);

      if (dCard > 0.8) {
        rgba[idx] = 255;
        rgba[idx + 1] = 255;
        rgba[idx + 2] = 255;
        rgba[idx + 3] = 0;
        continue;
      }

      const [gr, gg, gb] = sampleIgGradient(px / size, py / size);
      let r = gr;
      let g = gg;
      let b = gb;
      let a = 255;

      // Anti-alias outer edge on non-maskable icons
      if (!maskable && dCard > -0.8) {
        const cov = Math.max(0, Math.min(1, 0.8 - dCard));
        a = Math.round(cov * 255);
      }

      // Outer camera rounded stroke
      const dCam = sdRoundedRect(px, py, cx, cy, camHw, camHw, camRadius);
      const onCamStroke = Math.abs(dCam) <= stroke / 2;

      // Center lens ring
      const distLens = Math.hypot(px - cx, py - cy) - lensR;
      const onLensRing = Math.abs(distLens) <= stroke / 2;

      // Top-right dot
      const distDot = Math.hypot(px - dotX, py - dotY);
      const onDot = distDot <= dotR;

      if (onCamStroke || onLensRing || onDot) {
        r = 255;
        g = 255;
        b = 255;
      }

      rgba[idx] = r;
      rgba[idx + 1] = g;
      rgba[idx + 2] = b;
      rgba[idx + 3] = a;
    }
  }
  return encodePng(size, size, rgba);
}

const targets = [
  { file: 'pwa-192x192.png', size: 192, maskable: false },
  { file: 'pwa-512x512.png', size: 512, maskable: false },
  { file: 'pwa-maskable-512x512.png', size: 512, maskable: true },
  { file: 'apple-touch-icon.png', size: 180, maskable: true },
];

for (const t of targets) {
  const png = renderIcon(t.size, t.maskable);
  fs.writeFileSync(path.join(publicDir, t.file), png);
  console.log(`Generated ${t.file} (${png.length} bytes)`);
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" fill="none">
  <defs>
    <linearGradient id="igGrad" x1="12" y1="116" x2="116" y2="12" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#FCAF45"/>
      <stop offset="32%" stop-color="#F77737"/>
      <stop offset="65%" stop-color="#E1306C"/>
      <stop offset="100%" stop-color="#833AB4"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="120" height="120" rx="30" fill="url(#igGrad)"/>
  <rect x="26" y="26" width="76" height="76" rx="22" stroke="#FFFFFF" stroke-width="7.5"/>
  <circle cx="64" cy="64" r="18" stroke="#FFFFFF" stroke-width="7.5"/>
  <circle cx="85" cy="43" r="4.8" fill="#FFFFFF"/>
</svg>
`;
fs.writeFileSync(path.join(publicDir, 'favicon.svg'), svg, 'utf8');
console.log('Generated favicon.svg');
