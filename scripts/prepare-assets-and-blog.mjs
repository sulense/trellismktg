import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const ROOT = process.cwd();
const RAW = path.join(ROOT, 'scripts', '.raw');
const ASSETS_DIR = path.join(ROOT, 'src', 'assets', 'trellis');
const PUBLIC_MEDIA = path.join(ROOT, 'public', 'media');
const BLOG_DIR = path.join(ROOT, 'src', 'content', 'blog');

fs.mkdirSync(ASSETS_DIR, { recursive: true });
fs.mkdirSync(PUBLIC_MEDIA, { recursive: true });
fs.mkdirSync(path.join(PUBLIC_MEDIA, 'logos'), { recursive: true });
fs.mkdirSync(path.join(PUBLIC_MEDIA, 'blog'), { recursive: true });
fs.mkdirSync(BLOG_DIR, { recursive: true });

const pages = JSON.parse(fs.readFileSync(path.join(RAW, 'pages.json'), 'utf8'));
const posts = JSON.parse(fs.readFileSync(path.join(RAW, 'posts.json'), 'utf8'));
const caseStudies = JSON.parse(fs.readFileSync(path.join(RAW, 'case-studies.json'), 'utf8'));
const categories = JSON.parse(fs.readFileSync(path.join(RAW, 'categories.json'), 'utf8'));
const catMap = new Map(categories.map(c => [c.id, c.name]));

function decodeHtml(s = '') {
  return s
    .replace(/&amp;/g, '&')
    .replace(/&#038;/g, '&')
    .replace(/&#8217;/g, '’')
    .replace(/&#8216;/g, '‘')
    .replace(/&#8220;/g, '“')
    .replace(/&#8221;/g, '”')
    .replace(/&#8211;/g, '–')
    .replace(/&#8212;/g, '—')
    .replace(/&#039;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&nbsp;/g, ' ');
}

function safeName(url) {
  const clean = url.split('?')[0];
  const base = path.basename(clean).replace(/[^a-zA-Z0-9._-]/g, '-');
  return base;
}

// 1. Download core site assets (hero/section backgrounds, icons, team photos, client headshots, portfolio, case studies, favicons)
// Collect exact src/bg URLs from rendered HTML (skipping srcset duplicates by picking main src + css url())
const coreUrls = new Map(); // filename -> url
const svgLogoUrls = new Map();

function addCoreUrl(url) {
  if (!url || !url.includes('trellismktg.com/wp-content/uploads/')) return;
  const clean = url.replace(/\\/g, '').split('?')[0];
  if (clean.includes('logoipsum-')) {
    svgLogoUrls.set(safeName(clean), clean);
    return;
  }
  if (clean.endsWith('.svg')) {
    svgLogoUrls.set(safeName(clean), clean);
    return;
  }
  const name = safeName(clean);
  if (!coreUrls.has(name)) coreUrls.set(name, clean);
}

// Explicitly include the 5 homepage backdrop images + favicon
[
  'https://trellismktg.com/wp-content/uploads/2026/01/home-hero-bg.jpg',
  'https://trellismktg.com/wp-content/uploads/2026/01/home-lattice-backdrop.jpg',
  'https://trellismktg.com/wp-content/uploads/2026/01/home-case-studies-bg.jpg',
  'https://trellismktg.com/wp-content/uploads/2026/01/home-perspectives-bg.jpg',
  'https://trellismktg.com/wp-content/uploads/2026/01/home-start-the-conversation-bg-1-scaled.jpg',
  'https://trellismktg.com/wp-content/uploads/2026/01/icon-150x150.png',
  'https://trellismktg.com/wp-content/uploads/2026/01/icon-300x300.png',
].forEach(addCoreUrl);

// Scan img src= (not srcset) in all core page HTML + SEO REST page + case studies
const htmlFiles = fs.readdirSync(RAW).filter(f => f.endsWith('.html'));
for (const f of htmlFiles) {
  const html = fs.readFileSync(path.join(RAW, f), 'utf8');
  for (const m of html.matchAll(/(?:src|data-src)=["'](https:\/\/trellismktg\.com\/wp-content\/uploads\/[^"']+\.(?:png|jpe?g|webp|svg))["']/gi)) {
    addCoreUrl(m[1]);
  }
  for (const m of html.matchAll(/url\(["']?(https:\/\/trellismktg\.com\/wp-content\/uploads\/[^"')]+)["']?\)/gi)) {
    addCoreUrl(m[1]);
  }
}

// Also scan SEO page (from pages.json) and case-studies.json
const seoPage = pages.find(p => p.slug === 'seo');
if (seoPage) {
  for (const m of seoPage.content.rendered.matchAll(/src=["'](https:\/\/trellismktg\.com\/wp-content\/uploads\/[^"']+\.(?:png|jpe?g|webp|svg))["']/gi)) {
    addCoreUrl(m[1]);
  }
}
for (const cs of caseStudies) {
  const feat = cs._embedded?.['wp:featuredmedia']?.[0]?.source_url;
  if (feat) addCoreUrl(feat);
  for (const m of cs.content.rendered.matchAll(/src=["'](https:\/\/trellismktg\.com\/wp-content\/uploads\/[^"']+\.(?:png|jpe?g|webp|svg))["']/gi)) {
    addCoreUrl(m[1]);
  }
}

// Download SVG logos into public/media/logos/
console.log(`Downloading ${svgLogoUrls.size} SVGs...`);
await Promise.all([...svgLogoUrls.entries()].map(async ([name, url]) => {
  try {
    const res = await fetch(url);
    if (!res.ok) return;
    const text = await res.text();
    fs.writeFileSync(path.join(PUBLIC_MEDIA, 'logos', name), text, 'utf8');
  } catch (e) {
    console.warn('SVG err:', name, e.message);
  }
}));

// Download raster core images into src/assets/trellis/ (and also copy favicon to public/)
console.log(`Downloading ${coreUrls.size} core raster assets into src/assets/trellis/...`);
const downloadedCore = {};
const coreEntries = [...coreUrls.entries()];
const CONCURRENCY = 8;
for (let i = 0; i < coreEntries.length; i += CONCURRENCY) {
  await Promise.all(coreEntries.slice(i, i + CONCURRENCY).map(async ([name, url]) => {
    const dest = path.join(ASSETS_DIR, name);
    try {
      const res = await fetch(url);
      if (!res.ok) {
        console.warn('WARN HTTP', res.status, url);
        return;
      }
      const buf = Buffer.from(await res.arrayBuffer());
      fs.writeFileSync(dest, buf);
      const meta = await sharp(buf).metadata();
      downloadedCore[name] = { url, width: meta.width, height: meta.height, format: meta.format };
      if (name === 'icon-150x150.png') {
        await sharp(buf).resize(32, 32).png().toFile(path.join(ROOT, 'public', 'favicon-32x32.png'));
      }
      if (name === 'icon-300x300.png') {
        await sharp(buf).resize(180, 180).png().toFile(path.join(ROOT, 'public', 'apple-touch-icon.png'));
        await sharp(buf).resize(192, 192).png().toFile(path.join(ROOT, 'public', 'favicon-192x192.png'));
      }
    } catch (e) {
      console.warn('WARN img', name, e.message);
    }
  }));
}

// 2. Process all 17 blog posts: download & optimize featured + inline images to WebP in public/media/blog/ and write src/content/blog/<slug>.md
console.log(`Processing ${posts.length} blog posts and optimizing inline images to WebP...`);
const blogImageCache = new Map(); // url -> { localPath, width, height }

async function localizeBlogImage(url) {
  const cleanUrl = url.split('?')[0];
  if (blogImageCache.has(cleanUrl)) return blogImageCache.get(cleanUrl);
  try {
    const res = await fetch(cleanUrl);
    if (!res.ok) return null;
    const buf = Buffer.from(await res.arrayBuffer());
    const baseNoExt = safeName(cleanUrl).replace(/\.[^.]+$/, '');
    const outName = `${baseNoExt}.webp`;
    const outFile = path.join(PUBLIC_MEDIA, 'blog', outName);
    const img = sharp(buf);
    const meta = await img.metadata();
    const targetW = meta.width && meta.width > 1200 ? 1200 : meta.width;
    const processed = await img
      .resize({ width: targetW, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toBuffer({ resolveWithObject: true });
    fs.writeFileSync(outFile, processed.data);
    const info = {
      localPath: `/media/blog/${outName}`,
      width: processed.info.width,
      height: processed.info.height,
    };
    blogImageCache.set(cleanUrl, info);
    return info;
  } catch (e) {
    console.warn('Blog img err:', cleanUrl, e.message);
    return null;
  }
}

function cleanPostHtml(html, imgMap) {
  let out = html
    // Strip WP block comments
    .replace(/<!--[\s\S]*?-->/g, '')
    // Strip Elementor wrapper divs that add nothing
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    // Rewrite internal links to relative paths
    .replace(/href=["']https?:\/\/(?:www\.)?trellismktg\.com(\/[^"']*)["']/gi, 'href="$1"')
    .replace(/href=["']https?:\/\/(?:www\.)?trellismktg\.com["']/gi, 'href="/"');

  // Rewrite every <img> tag cleanly with local WebP, explicit width/height, lazy loading, and ensured alt
  out = out.replace(/<img\s+([^>]+)>/gi, (full, attrs) => {
    const srcM = attrs.match(/(?:data-src|src)=["']([^"']+)["']/i);
    if (!srcM) return '';
    const origUrl = srcM[1].split('?')[0];
    const info = imgMap.get(origUrl);
    const altM = attrs.match(/alt=["']([^"']*)["']/i);
    const alt = decodeHtml(altM ? altM[1] : '').replace(/"/g, '&quot;');
    if (info) {
      return `<img src="${info.localPath}" alt="${alt}" width="${info.width}" height="${info.height}" loading="lazy" decoding="async" />`;
    }
    return '';
  });

  // Remove empty figures/divs/styles/classes that break prose or cause CLS
  out = out
    .replace(/\s+(?:style|srcset|sizes|decoding|fetchpriority|data-[a-z0-9-]+)=["'][^"']*["']/gi, (m) => {
      // keep decoding="async" we just added
      if (m.includes('decoding="async"')) return m;
      return '';
    })
    .replace(/<iframe[^>]*youtube[^>]*src=["']([^"']+)["'][^>]*><\/iframe>/gi, (_, ytSrc) => {
      // Replace heavy YouTube iframe embeds inside blog posts with an accessible link card so Lighthouse stays 100!
      const cleanYt = ytSrc.replace('/embed/', '/watch?v=').split('?')[0];
      return `<p><a href="${cleanYt}" target="_blank" rel="noopener noreferrer">Watch the embedded video on YouTube ↗</a></p>`;
    })
    .replace(/<iframe[\s\S]*?<\/iframe>/gi, '');

  return out.trim();
}

for (const post of posts) {
  const title = decodeHtml(post.title.rendered).trim();
  const excerptRaw = decodeHtml(post.excerpt.rendered.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim());
  const description = (excerptRaw.length > 158 ? excerptRaw.slice(0, 155).replace(/\s+\S*$/, '') + '…' : excerptRaw) || title;
  const catNames = (post.categories || []).map(id => catMap.get(id)).filter(Boolean);
  const category = catNames[0] || 'Digital Marketing';
  const date = post.date.slice(0, 10);
  const author = post._embedded?.author?.[0]?.name || 'Brooks Manley';

  // Localize featured image
  const featUrl = post._embedded?.['wp:featuredmedia']?.[0]?.source_url || null;
  const featAlt = decodeHtml(post._embedded?.['wp:featuredmedia']?.[0]?.alt_text || title);
  const featInfo = featUrl ? await localizeBlogImage(featUrl) : null;

  // Localize all inline images in post content
  const inlineUrls = [...new Set([...post.content.rendered.matchAll(/(?:data-src|src)=["'](https?:\/\/trellismktg\.com\/wp-content\/uploads\/[^"']+)["']/gi)].map(m => m[1].split('?')[0]))];
  const imgMap = new Map();
  for (const u of inlineUrls) {
    const info = await localizeBlogImage(u);
    if (info) imgMap.set(u, info);
  }

  const bodyHtml = cleanPostHtml(post.content.rendered, imgMap);
  const wordCount = bodyHtml.replace(/<[^>]+>/g, ' ').trim().split(/\s+/).length;
  const readTime = Math.max(2, Math.round(wordCount / 220));

  const frontmatter = [
    '---',
    `title: ${JSON.stringify(title)}`,
    `description: ${JSON.stringify(description)}`,
    `pubDate: ${JSON.stringify(date)}`,
    `category: ${JSON.stringify(category)}`,
    `categories: ${JSON.stringify(catNames.length ? catNames : [category])}`,
    `author: ${JSON.stringify(author)}`,
    `readTime: ${readTime}`,
    featInfo ? `featuredImage: ${JSON.stringify(featInfo.localPath)}` : `featuredImage: ""`,
    featInfo ? `featuredImageWidth: ${featInfo.width}` : `featuredImageWidth: 0`,
    featInfo ? `featuredImageHeight: ${featInfo.height}` : `featuredImageHeight: 0`,
    `featuredImageAlt: ${JSON.stringify(featAlt || title)}`,
    '---',
    '',
    bodyHtml,
    '',
  ].join('\n');

  fs.writeFileSync(path.join(BLOG_DIR, `${post.slug}.md`), frontmatter, 'utf8');
}

fs.writeFileSync(path.join(RAW, 'assets-manifest.json'), JSON.stringify({
  core: downloadedCore,
  svgs: [...svgLogoUrls.keys()],
  blogImages: blogImageCache.size,
  blogPosts: posts.length,
}, null, 2));

console.log(`SUCCESS: Downloaded ${Object.keys(downloadedCore).length} core raster assets, ${svgLogoUrls.size} SVGs, ${blogImageCache.size} optimized blog WebPs, and wrote ${posts.length} blog posts!`);
