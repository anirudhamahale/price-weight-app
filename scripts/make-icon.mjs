// Generates the app icon (and Android adaptive foreground) from an inline SVG.
// Run: node scripts/make-icon.mjs
import sharp from 'sharp';
import { writeFileSync } from 'node:fs';

const ACCENT = '#2563EB';
const ACCENT_DARK = '#1D4ED8';
const WHITE = '#FFFFFF';

// A balance scale = the "price ⟷ weight" proportion this app computes.
// Designed on a 1024×1024 full-bleed canvas (the OS applies corner rounding).
const scale = (cx) => `
  <!-- hanging strings -->
  <line x1="512" y1="372" x2="${cx - 92}" y2="486" stroke="${WHITE}" stroke-width="12" stroke-linecap="round"/>
  <line x1="512" y1="372" x2="${cx + 92}" y2="486" stroke="${WHITE}" stroke-width="12" stroke-linecap="round"/>
  <!-- pan/bowl -->
  <path d="M ${cx - 100} 486 A 100 78 0 0 0 ${cx + 100} 486 Z" fill="${WHITE}"/>
`;

const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="1024" height="1024" viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${ACCENT}"/>
      <stop offset="1" stop-color="${ACCENT_DARK}"/>
    </linearGradient>
  </defs>

  <rect width="1024" height="1024" fill="url(#bg)"/>

  <!-- top hanger ring -->
  <circle cx="512" cy="276" r="34" fill="none" stroke="${WHITE}" stroke-width="16"/>

  <!-- central post -->
  <rect x="498" y="300" width="28" height="404" rx="14" fill="${WHITE}"/>

  <!-- beam -->
  <rect x="284" y="350" width="456" height="28" rx="14" fill="${WHITE}"/>
  <circle cx="284" cy="364" r="14" fill="${WHITE}"/>
  <circle cx="740" cy="364" r="14" fill="${WHITE}"/>

  <!-- two pans -->
  ${scale(284)}
  ${scale(740)}

  <!-- base -->
  <rect x="386" y="700" width="252" height="40" rx="20" fill="${WHITE}"/>
</svg>`;

writeFileSync(new URL('../assets/icon.svg', import.meta.url), svg);

// Main store/app icon — full-bleed 1024×1024.
await sharp(Buffer.from(svg)).png().toFile(new URL('../assets/icon.png', import.meta.url).pathname);

// Android adaptive foreground — same glyph on a transparent canvas, scaled to
// ~68% so it sits inside the launcher safe zone. Background color from app.json.
const fgSvg = svg.replace(
  '<rect width="1024" height="1024" fill="url(#bg)"/>',
  ''
);
const glyph = await sharp(Buffer.from(fgSvg)).resize(700, 700).png().toBuffer();
await sharp({
  create: {
    width: 1024,
    height: 1024,
    channels: 4,
    background: { r: 0, g: 0, b: 0, alpha: 0 },
  },
})
  .composite([{ input: glyph, gravity: 'centre' }])
  .png()
  .toFile(new URL('../assets/adaptive-icon.png', import.meta.url).pathname);

console.log('Wrote assets/icon.png, assets/adaptive-icon.png, assets/icon.svg');
