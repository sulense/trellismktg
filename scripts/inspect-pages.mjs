import fs from 'fs';
import path from 'path';

const RAW = path.join(process.cwd(), 'scripts', '.raw');
const pages = JSON.parse(fs.readFileSync(path.join(RAW, 'pages.json'), 'utf8'));
const posts = JSON.parse(fs.readFileSync(path.join(RAW, 'posts.json'), 'utf8'));
const caseStudies = JSON.parse(fs.readFileSync(path.join(RAW, 'case-studies.json'), 'utf8'));

function decodeHtml(s) {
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
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

function extractReadable(html) {
  let body = html;
  const m = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  if (m) body = m[1];
  // Remove header & footer if present to focus on page main content
  body = body
    .replace(/<header[\s\S]*?<\/header>/gi, '')
    .replace(/<footer[\s\S]*?<\/footer>/gi, '')
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<svg[\s\S]*?<\/svg>/gi, '')
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, '');

  const lines = body
    .replace(/<(h[1-6])[^>]*>/gi, '\n[$1] ')
    .replace(/<\/(h[1-6]|p|li|div|section|article|blockquote|figcaption|dt|dd|a|button|label)>/gi, '\n')
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<[^>]+>/g, '')
    .split('\n')
    .map(l => decodeHtml(l).replace(/\s+/g, ' ').trim())
    .filter(l => l.length > 0 && !/^\[h[1-6]\]$/.test(l));

  return lines.filter((l, i) => i === 0 || l !== lines[i - 1]);
}

// Collect all media URLs from everything
const mediaUrls = new Set();
function scanMedia(text) {
  const matches = text.matchAll(/https?:\/\/trellismktg\.com\/wp-content\/uploads\/[^\s"'<>\\)]+\.(?:png|jpe?g|webp|svg|gif)/gi);
  for (const m of matches) {
    const clean = m[0].replace(/\\\/?/g, '/').replace(/&amp;/g, '&');
    mediaUrls.add(clean);
  }
}

// Also grab background-image URLs from page CSS files linked in each HTML file
const cssUrls = new Set();
const htmlFiles = fs.readdirSync(RAW).filter(f => f.endsWith('.html'));
for (const f of htmlFiles) {
  const html = fs.readFileSync(path.join(RAW, f), 'utf8');
  scanMedia(html);
  for (const m of html.matchAll(/https:\/\/trellismktg\.com\/wp-content\/uploads\/elementor\/css\/post-\d+\.css/g)) {
    cssUrls.add(m[0]);
  }
}

// Fetch those Elementor post CSS files to discover every section background image!
console.log(`Scanning ${cssUrls.size} Elementor CSS files for background images...`);
await Promise.all([...cssUrls].map(async u => {
  try {
    const css = await (await fetch(u)).text();
    scanMedia(css);
  } catch {}
}));

// Also scan WP REST JSON (including SEO page 3106 and all 17 blog posts & 3 case studies)
scanMedia(JSON.stringify(pages));
scanMedia(JSON.stringify(posts));
scanMedia(JSON.stringify(caseStudies));

// Dump clean readable summaries of each page into scripts/.raw/parsed/
const PARSED = path.join(RAW, 'parsed');
fs.mkdirSync(PARSED, { recursive: true });

for (const p of pages) {
  const htmlFile = path.join(RAW, `${p.slug}.html`);
  const sourceHtml = fs.existsSync(htmlFile) ? fs.readFileSync(htmlFile, 'utf8') : p.content.rendered;
  const lines = extractReadable(sourceHtml);
  const imgs = [...new Set([...sourceHtml.matchAll(/https:\/\/trellismktg\.com\/wp-content\/uploads\/[^\s"'<>\\)]+\.(?:png|jpe?g|webp|svg)/gi)].map(m => m[0]))];
  fs.writeFileSync(
    path.join(PARSED, `page-${p.slug}.txt`),
    `TITLE: ${decodeHtml(p.title.rendered)}\nSLUG: ${p.slug}\n\n--- IMAGES (${imgs.length}) ---\n${imgs.join('\n')}\n\n--- TEXT (${lines.length} lines) ---\n${lines.join('\n')}`,
    'utf8'
  );
}

for (const cs of caseStudies) {
  const shortMap = { '504-imaging-media-3': 'cs-504', 'nolita-bakery': 'cs-nolita', 'clements-kindness': 'cs-clements' };
  const htmlFile = path.join(RAW, `${shortMap[cs.slug]}.html`);
  const sourceHtml = fs.existsSync(htmlFile) ? fs.readFileSync(htmlFile, 'utf8') : cs.content.rendered;
  const lines = extractReadable(sourceHtml);
  const imgs = [...new Set([...sourceHtml.matchAll(/https:\/\/trellismktg\.com\/wp-content\/uploads\/[^\s"'<>\\)]+\.(?:png|jpe?g|webp|svg)/gi)].map(m => m[0]))];
  fs.writeFileSync(
    path.join(PARSED, `case-study-${cs.slug}.txt`),
    `TITLE: ${decodeHtml(cs.title.rendered)}\nSLUG: ${cs.slug}\n\n--- IMAGES (${imgs.length}) ---\n${imgs.join('\n')}\n\n--- TEXT (${lines.length} lines) ---\n${lines.join('\n')}`,
    'utf8'
  );
}

// Save deduplicated media manifest (normalize away duplicate WordPress resize variants if original exists, keeping exact URLs used in content)
const sortedMedia = [...mediaUrls].sort();
fs.writeFileSync(path.join(RAW, 'media-urls.json'), JSON.stringify(sortedMedia, null, 2));
console.log(`Cataloged ${sortedMedia.length} unique media URLs and parsed all pages & case studies.`);
