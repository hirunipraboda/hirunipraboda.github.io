const fs = require('fs');
const zlib = require('zlib');

const width = 600;
const height = 400;
const pixels = Buffer.alloc(width * height * 4);

function setPixel(x, y, r, g, b, a = 255) {
  if (x < 0 || x >= width || y < 0 || y >= height) return;
  const offset = (y * width + x) * 4;
  pixels[offset] = r;
  pixels[offset + 1] = g;
  pixels[offset + 2] = b;
  pixels[offset + 3] = a;
}

function fillRect(x, y, w, h, r, g, b, a = 255) {
  for (let yy = y; yy < y + h; yy++) {
    for (let xx = x; xx < x + w; xx++) {
      setPixel(xx, yy, r, g, b, a);
    }
  }
}

function drawLine(x1, y1, x2, y2, thickness, r, g, b, a = 255) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const steps = Math.max(Math.abs(dx), Math.abs(dy));
  for (let i = 0; i <= steps; i++) {
    const t = steps === 0 ? 0 : i / steps;
    const x = Math.round(x1 + dx * t);
    const y = Math.round(y1 + dy * t);
    fillRect(x - Math.floor(thickness / 2), y - Math.floor(thickness / 2), thickness, thickness, r, g, b, a);
  }
}

function drawRoundedRect(x, y, w, h, radius, r, g, b, a = 255) {
  fillRect(x, y + radius, w, h - 2 * radius, r, g, b, a);
  fillRect(x + radius, y, w - 2 * radius, h, r, g, b, a);
  for (let theta = 0; theta < Math.PI / 2; theta += 0.01) {
    const cx = radius * Math.cos(theta);
    const cy = radius * Math.sin(theta);
    setPixel(Math.round(x + radius - cx), Math.round(y + radius - cy), r, g, b, a);
    setPixel(Math.round(x + w - radius + cx - 1), Math.round(y + radius - cy), r, g, b, a);
    setPixel(Math.round(x + radius - cx), Math.round(y + h - radius + cy - 1), r, g, b, a);
    setPixel(Math.round(x + w - radius + cx - 1), Math.round(y + h - radius + cy - 1), r, g, b, a);
  }
}

function drawCircle(cx, cy, radius, r, g, b, a = 255) {
  for (let y = cy - radius; y <= cy + radius; y++) {
    for (let x = cx - radius; x <= cx + radius; x++) {
      const dx = x - cx;
      const dy = y - cy;
      if (dx * dx + dy * dy <= radius * radius) {
        setPixel(x, y, r, g, b, a);
      }
    }
  }
}

// Background
fillRect(0, 0, width, height, 219, 240, 255);

// Clipboard
const clipX = 120;
const clipY = 60;
const clipW = 360;
const clipH = 280;
const clipRadius = 30;
drawRoundedRect(clipX, clipY, clipW, clipH, clipRadius, 219, 240, 255);
fillRect(clipX + 2, clipY + 2, clipW - 4, clipH - 4, 255, 255, 255);

// Clipboard top holder
fillRect(clipX + 120, clipY - 24, 120, 24, 173, 216, 255);
fillRect(clipX + 120, clipY - 24, 120, 6, 142, 199, 255);

drawRoundedRect(clipX + 35, clipY + 80, 60, 40, 12, 238, 248, 255);

// Checklist lines
for (let i = 0; i < 5; i++) {
  const y = clipY + 80 + i * 36;
  fillRect(clipX + 90, y, 200, 12, 223, 233, 255);
}

// Checkboxes
for (let i = 0; i < 5; i++) {
  const y = clipY + 76 + i * 36;
  drawRoundedRect(clipX + 40, y, 28, 28, 6, 242, 242, 242);
  fillRect(clipX + 44, y + 4, 20, 20, 255, 255, 255);
}

// Checkmark
drawLine(clipX + 46, clipY + 90, clipX + 64, clipY + 108, 8, 216, 57, 76);
drawLine(clipX + 64, clipY + 108, clipX + 100, clipY + 72, 8, 216, 57, 76);

// Pencil
const pencilX = 460;
const pencilY = 240;
fillRect(pencilX, pencilY, 120, 26, 255, 229, 153);
fillRect(pencilX + 100, pencilY + 2, 12, 22, 255, 205, 112);
fillRect(pencilX + 112, pencilY + 2, 16, 22, 195, 138, 255);
fillRect(pencilX + 112, pencilY + 2, 4, 22, 255, 255, 255);
fillRect(pencilX, pencilY, 12, 26, 214, 147, 96);

// Shadows
for (let y = 0; y < clipH; y++) {
  const alpha = Math.max(0, Math.min(24, Math.round((1 - (y / clipH)) * 24)));
  for (let x = clipX + clipW - 1; x < clipX + clipW + 8; x++) {
    const oy = clipY + y;
    const offset = (oy * width + x) * 4;
    const existingAlpha = pixels[offset + 3];
    if (existingAlpha > 0) {
      pixels[offset] = Math.round((pixels[offset] * existingAlpha + 0 * alpha) / (existingAlpha + alpha));
      pixels[offset + 1] = Math.round((pixels[offset + 1] * existingAlpha + 0 * alpha) / (existingAlpha + alpha));
      pixels[offset + 2] = Math.round((pixels[offset + 2] * existingAlpha + 0 * alpha) / (existingAlpha + alpha));
    } else {
      setPixel(x, oy, 0, 0, 0, alpha);
    }
  }
}

function crc32(buf) {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = ((c & 1) ? 0xedb88320 ^ (c >>> 1) : c >>> 1);
    }
    table[i] = c;
  }
  let crc = 0xffffffff;
  for (const b of buf) crc = table[(crc ^ b) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type);
  const crc = Buffer.alloc(4);
  const crcData = Buffer.concat([typeBuf, data]);
  crc.writeUInt32BE(crc32(crcData), 0);
  return Buffer.concat([len, typeBuf, data, crc]);
}

const ihdr = Buffer.alloc(13);
ihdr.writeUInt32BE(width, 0);
ihdr.writeUInt32BE(height, 4);
ihdr[8] = 8; // bit depth
ihdr[9] = 6; // color type RGBA
ihdr[10] = 0;
ihdr[11] = 0;
ihdr[12] = 0;

const rawData = Buffer.alloc((width * 4 + 1) * height);
for (let y = 0; y < height; y++) {
  rawData[y * (width * 4 + 1)] = 0;
  pixels.copy(rawData, y * (width * 4 + 1) + 1, y * width * 4, y * width * 4 + width * 4);
}

const idat = zlib.deflateSync(rawData);
const png = Buffer.concat([
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
  chunk('IHDR', ihdr),
  chunk('IDAT', idat),
  chunk('IEND', Buffer.alloc(0)),
]);

fs.writeFileSync('digital-curator.png', png);
console.log('digital-curator.png created');
