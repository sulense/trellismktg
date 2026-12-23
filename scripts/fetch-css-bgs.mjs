import fs from 'fs';
import path from 'path';

const ROOT = process.cwd();
const RAW = path.join(ROOT, 'scripts', '.raw');
const ASSETS_DIR = path.join(ROOT, 'src', 'assets', 'trellis');

// 1. Scan all linked post-*.css in all HTML files + known page IDs for background images
const cssIds = new Set([511, 2765, 3106, 2219, 2910, 2955, 3245, 3219, 2792, 2715]);
for (const f of fs.readdirSync(RAW).filter(x => x.endsWith('.html'))) {
  const h = fs.readFileSync(path.join(RAW, f), 'utf8');
  for (const m of h.matchAll(/elementor\/css\/post-(\d+)\.css/g)) cssIds.add(Number(m[1]));
}

const extraBg = new Map();
for (const id of cssIds) {
  try {
    const r = await fetch(`https://trellismktg.com/wp-content/uploads/elementor/css/post-${id}.css`);
    if (!r.ok) continue;
    const css = await r.text();
    for (const m of css.matchAll(/url\(["']?(https:\/\/trellismktg\.com\/wp-content\/uploads\/[^"')]+)["']?\)/gi)) {
      const clean = m[1].split('?')[0];
      const name = path.basename(clean).replace(/[^a-zA-Z0-9._-]/g, '-');
      extraBg.set(name, { url: clean, postId: id });
    }
  } catch {}
}

console.log(`Found ${extraBg.size} CSS background URLs across ${cssIds.size} page stylesheets:`);
for (const [name, info] of extraBg.entries()) {
  const dest = path.join(ASSETS_DIR, name);
  const exists = fs.existsSync(dest);
  console.log(`  [post-${info.postId}] ${name} ${exists ? '(already downloaded)' : '(downloading...)'}`);
  if (!exists && !name.endsWith('.svg')) {
    try {
      const r = await fetch(info.url);
      if (r.ok) fs.writeFileSync(dest, Buffer.from(await r.arrayBuffer()));
    } catch {}
  }
}

// 2. Print external portfolio links on web-design, home-builder, case studies, google-algorithm-updates
for (const f of ['web-design.html', 'home-builder.html', 'cs-nolita.html', 'cs-clements.html', 'google-algorithm-updates.html']) {
  const h = fs.readFileSync(path.join(RAW, f), 'utf8');
  const links = [...h.matchAll(/href="(https?:\/\/[^"]+)"/gi)]
    .map(m => m[1])
    .filter(u => !/trellismktg\.com|fonts\.|facebook\.com|youtube\.com|linkedin\.com|instagram\.com|google\.com\/maps|gmpg\.org|api\.w\.org|w3\.org|yoast/i.test(u));
  console.log(`\n=== EXTERNAL LINKS IN ${f} ===`);
  console.log([...new Set(links)].join('\n'));
}

// 3. List all files now in src/assets/trellis/ and public/media/logos/
console.log('\n=== src/assets/trellis/ ===');
console.log(fs.readdirSync(ASSETS_DIR).sort().join('\n'));
console.log('\n=== public/media/logos/ ===');
console.log(fs.readdirSync(path.join(ROOT, 'public', 'media', 'logos')).sort().join('\n'));
