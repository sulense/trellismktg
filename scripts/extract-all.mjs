import fs from 'fs';
import path from 'path';

const ROOT = process.cwd();
const OUT_RAW = path.join(ROOT, 'scripts', '.raw');
fs.mkdirSync(OUT_RAW, { recursive: true });

async function fetchJson(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return res.json();
}

async function fetchText(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return res.text();
}

console.log('1. Fetching WP REST API pages, posts, case studies, and categories...');
const [pages, posts, caseStudies, categories] = await Promise.all([
  fetchJson('https://trellismktg.com/wp-json/wp/v2/pages?per_page=50&_embed'),
  fetchJson('https://trellismktg.com/wp-json/wp/v2/posts?per_page=50&_embed'),
  fetchJson('https://trellismktg.com/wp-json/wp/v2/case-study?per_page=20&_embed'),
  fetchJson('https://trellismktg.com/wp-json/wp/v2/categories?per_page=50'),
]);

fs.writeFileSync(path.join(OUT_RAW, 'pages.json'), JSON.stringify(pages, null, 2));
fs.writeFileSync(path.join(OUT_RAW, 'posts.json'), JSON.stringify(posts, null, 2));
fs.writeFileSync(path.join(OUT_RAW, 'case-studies.json'), JSON.stringify(caseStudies, null, 2));
fs.writeFileSync(path.join(OUT_RAW, 'categories.json'), JSON.stringify(categories, null, 2));
console.log(`Saved ${pages.length} pages, ${posts.length} posts, ${caseStudies.length} case studies, ${categories.length} categories.`);

// Also fetch rendered HTML of core pages (to capture any Elementor background images, custom forms, or widgets)
const htmlPages = [
  ['home', 'https://trellismktg.com/'],
  ['about', 'https://trellismktg.com/about/'],
  ['web-design', 'https://trellismktg.com/web-design/'],
  ['ppc-ads', 'https://trellismktg.com/ppc-ads/'],
  ['home-builder', 'https://trellismktg.com/home-builder/'],
  ['our-case-studies', 'https://trellismktg.com/our-case-studies/'],
  ['google-algorithm-updates', 'https://trellismktg.com/google-algorithm-updates/'],
  ['trellis-grants', 'https://trellismktg.com/trellis-grants/'],
  ['cs-504', 'https://trellismktg.com/case-study/504-imaging-media-3/'],
  ['cs-nolita', 'https://trellismktg.com/case-study/nolita-bakery/'],
  ['cs-clements', 'https://trellismktg.com/case-study/clements-kindness/'],
];

console.log('2. Fetching rendered HTML for core pages & case studies...');
for (const [name, url] of htmlPages) {
  try {
    const html = await fetchText(url);
    fs.writeFileSync(path.join(OUT_RAW, `${name}.html`), html, 'utf8');
    console.log(`  OK ${name} (${Math.round(html.length / 1024)} KB)`);
  } catch (e) {
    console.log(`  WARN ${name}: ${e.message}`);
  }
}

console.log('Done fetching raw content!');
