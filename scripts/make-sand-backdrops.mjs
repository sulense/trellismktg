import sharp from 'sharp';

/**
 * Generates crisp, uncropped 3:2 sand-window and sand-tile WebP backdrops
 * matching live trellismktg.com's Elementor CSS:
 *   background-color: #EAE3D2;
 *   background-image: url(home-perspectives-bg.jpg / home-case-studies-bg.jpg);
 *   ::before { background-color: #EAE3D2; opacity: 0.90; }
 * Exact 0.905 blend matches live measured luminance [225,216,201]..[235,228,211] (delta=11).
 */
async function makeSandBackdrop(srcPath, outPath, width, height, overlayOpacity, quality, position = 'center') {
  const { data: src, info } = await sharp(srcPath)
    .resize({ width, height, fit: 'cover', position })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const outBuf = Buffer.alloc(src.length);
  const bg = [0xea, 0xe3, 0xd2]; // #EAE3D2
  const keep = 1 - overlayOpacity;

  for (let i = 0; i < src.length; i += 3) {
    outBuf[i] = Math.round(src[i] * keep + bg[0] * overlayOpacity);
    outBuf[i + 1] = Math.round(src[i + 1] * keep + bg[1] * overlayOpacity);
    outBuf[i + 2] = Math.round(src[i + 2] * keep + bg[2] * overlayOpacity);
  }

  const outInfo = await sharp(outBuf, {
    raw: { width: info.width, height: info.height, channels: 3 },
  })
    .webp({ quality, effort: 6 })
    .toFile(outPath);

  console.log(`${outPath}: ${outInfo.width}x${outInfo.height} (${(outInfo.size / 1024).toFixed(1)} KB)`);
}

await makeSandBackdrop(
  'src/assets/trellis/home-perspectives-bg.jpg',
  'public/media/hero/sand-window-desktop.webp',
  1500,
  1000,
  0.905,
  74
);
await makeSandBackdrop(
  'src/assets/trellis/home-perspectives-bg.jpg',
  'public/media/hero/sand-window-mobile.webp',
  640,
  800,
  0.905,
  68,
  'north'
);
await makeSandBackdrop(
  'src/assets/trellis/home-case-studies-bg.jpg',
  'public/media/hero/sand-tile-desktop.webp',
  1500,
  1000,
  0.91,
  74
);
