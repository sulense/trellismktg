import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const ROOT = process.cwd();
const FONTS_DIR = path.join(ROOT, 'public', 'fonts');
const HERO_DIR = path.join(ROOT, 'public', 'media', 'hero');
fs.mkdirSync(HERO_DIR, { recursive: true });

// 1. Fetch ultra-compact Latin-subset WOFF2 URLs from Google Fonts (Chrome UA returns WOFF2) and self-host locally
const cssUrl = 'https://fonts.googleapis.com/css2?family=Merriweather:wght@400;700&family=Lato:wght@400;700&family=Josefin+Sans:wght@700&display=swap';
const css = await (await fetch(cssUrl, {
  headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36' }
})).text();

const blocks = [...css.matchAll(/\/\*\s*latin\s*\*\/\s*@font-face\s*\{([^}]+)\}/g)];
console.log(`Found ${blocks.length} compact Latin WOFF2 blocks:`);
const map = {
  'Merriweather|400': 'merriweather-400.woff2',
  'Merriweather|700': 'merriweather-700.woff2',
  'Lato|400': 'lato-400.woff2',
  'Lato|700': 'lato-700.woff2',
  'Josefin Sans|700': 'josefin-sans-700.woff2',
};

for (const m of blocks) {
  const body = m[1];
  const fam = (body.match(/font-family:\s*'([^']+)'/) || [])[1];
  const w = (body.match(/font-weight:\s*(\d+)/) || [])[1];
  const url = (body.match(/url\(([^)]+\.woff2)\)/) || [])[1];
  const key = `${fam}|${w}`;
  if (map[key] && url) {
    const buf = Buffer.from(await (await fetch(url)).arrayBuffer());
    const dest = path.join(FONTS_DIR, map[key]);
    fs.writeFileSync(dest, buf);
    console.log(`  Self-hosted ${map[key]}: ${Math.round(buf.length / 1024)} KB (was ~${key.startsWith('Merriweather') ? '48' : '23'} KB)`);
  }
}

// 2. Build ultra-clean mobile + desktop WebP hero & lattice backdrops in public/media/hero/
const jobs = [
  ['src/assets/trellis/home-hero-bg.jpg', 'hero-bg-mobile.webp', 640, 42, 0.8],
  ['src/assets/trellis/home-hero-bg.jpg', 'hero-bg-desktop.webp', 1280, 52, 0.6],
  ['src/assets/trellis/home-lattice-backdrop.jpg', 'lattice-bg-mobile.webp', 540, 38, 0.6],
  ['src/assets/trellis/home-lattice-backdrop.jpg', 'lattice-bg-desktop.webp', 1024, 46, 0.5],
];

for (const [src, outName, width, quality, blur] of jobs) {
  const info = await sharp(path.join(ROOT, src))
    .resize({ width, withoutEnlargement: true })
    .blur(blur)
    .webp({ quality, effort: 6 })
    .toFile(path.join(HERO_DIR, outName));
  console.log(`  Backdrop ${outName}: ${info.width}x${info.height} (${Math.round(info.size / 1024)} KB)`);
}
