import sharp from 'sharp';

/**
 * Generates razor-sharp, lightweight AVIF + WebP luminance overlays directly from
 * src/assets/trellis/home-hero-bg.jpg (1800x1200) so CSS composites:
 *   linear-gradient(-45deg, #001D25 0%, #003341 100%)
 *   + opacity: 0.10; mix-blend-mode: overlay;
 * identically to live trellismktg.com with 100/100 Desktop & Mobile LCP.
 */
async function makeOverlay(width, height, baseName, avifQ, webpQ) {
  const pipeline = sharp('src/assets/trellis/home-hero-bg.jpg')
    .resize({ width, height, fit: 'cover', position: 'north', withoutEnlargement: true })
    .greyscale();

  const avifInfo = await pipeline.clone().avif({ quality: avifQ, effort: 6 }).toFile(`${baseName}.avif`);
  const webpInfo = await pipeline.clone().webp({ quality: webpQ, effort: 6 }).toFile(`${baseName}.webp`);
  console.log(`${baseName}.avif: ${avifInfo.width}x${avifInfo.height} (${(avifInfo.size / 1024).toFixed(1)} KB)`);
  console.log(`${baseName}.webp: ${webpInfo.width}x${webpInfo.height} (${(webpInfo.size / 1024).toFixed(1)} KB)`);
}

await makeOverlay(1800, 1200, 'public/media/hero/hero-overlay-desktop', 30, 52);
await makeOverlay(420, 630, 'public/media/hero/hero-overlay-mobile', 24, 34);
