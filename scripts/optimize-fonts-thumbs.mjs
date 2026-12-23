import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const ROOT = process.cwd();
const FONTS_OUT = path.join(ROOT, 'public', 'fonts');
fs.mkdirSync(FONTS_OUT, { recursive: true });

// Copy exact crisp Latin WOFF2 files from @fontsource packages
const fontCopies = [
  ['node_modules/@fontsource/merriweather/files/merriweather-latin-400-normal.woff2', 'merriweather-400.woff2'],
  ['node_modules/@fontsource/merriweather/files/merriweather-latin-700-normal.woff2', 'merriweather-700.woff2'],
  ['node_modules/@fontsource/lato/files/lato-latin-400-normal.woff2', 'lato-400.woff2'],
  ['node_modules/@fontsource/lato/files/lato-latin-700-normal.woff2', 'lato-700.woff2'],
  ['node_modules/@fontsource/josefin-sans/files/josefin-sans-latin-700-normal.woff2', 'josefin-sans-700.woff2'],
];

for (const [srcRel, destName] of fontCopies) {
  const src = path.join(ROOT, srcRel);
  const dest = path.join(FONTS_OUT, destName);
  fs.copyFileSync(src, dest);
  console.log(`Font OK: /fonts/${destName} (${Math.round(fs.statSync(dest).size / 1024)} KB)`);
}

// Generate crisp 640px WebP thumbnails for every blog featured image in public/media/blog/
const BLOG_IMG_DIR = path.join(ROOT, 'public', 'media', 'blog');
const THUMB_DIR = path.join(BLOG_IMG_DIR, 'thumbs');
fs.mkdirSync(THUMB_DIR, { recursive: true });

const files = fs.readdirSync(BLOG_IMG_DIR).filter(f => f.endsWith('.webp'));
for (const f of files) {
  const inFile = path.join(BLOG_IMG_DIR, f);
  const outFile = path.join(THUMB_DIR, f);
  const info = await sharp(inFile)
    .resize({ width: 640, withoutEnlargement: true })
    .webp({ quality: 75 })
    .toFile(outFile);
  console.log(`Thumb OK: ${f} -> ${info.width}x${info.height} (${Math.round(info.size / 1024)} KB)`);
}
