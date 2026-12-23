import sharp from 'sharp';

async function makeHero(width, out, quality) {
  const base = await sharp('src/assets/trellis/home-hero-bg.jpg')
    .resize({ width })
    .blur(0.9)
    .toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = base.info;
  const overlaySvg = Buffer.from(
    `<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#001D25" stop-opacity="0.88"/><stop offset="50%" stop-color="#003341" stop-opacity="0.78"/><stop offset="100%" stop-color="#001D25" stop-opacity="0.90"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/></svg>`
  );
  const info = await sharp(base.data)
    .composite([{ input: overlaySvg, blend: 'over' }])
    .webp({ quality, effort: 6 })
    .toFile(out);
  console.log(`${out}: ${info.width}x${info.height} (${(info.size / 1024).toFixed(1)} KB)`);
}

await makeHero(560, 'public/media/hero/hero-bg-mobile.webp', 58);
await makeHero(1280, 'public/media/hero/hero-bg-desktop.webp', 68);
