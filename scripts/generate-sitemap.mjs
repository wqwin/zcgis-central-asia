import fs from 'node:fs';
import path from 'node:path';

const SITE_URL = (process.env.VITE_SITE_URL || 'https://zcgis-ca.com').replace(/\/+$/, '');
const LANGS = ['ru', 'zh', 'en'];
const ROUTES = [
  { path: '', priority: '1.0', changefreq: 'weekly' },
  { path: 'solutions', priority: '0.9', changefreq: 'weekly' },
  { path: 'solutions/agrisense', priority: '0.9', changefreq: 'weekly' },
  { path: 'products', priority: '0.9', changefreq: 'weekly' },
  { path: 'products/spacebase', priority: '0.9', changefreq: 'weekly' },
  { path: 'demo', priority: '0.9', changefreq: 'weekly' },
  { path: 'projects', priority: '0.8', changefreq: 'monthly' },
  { path: 'about', priority: '0.8', changefreq: 'monthly' },
  { path: 'partners', priority: '0.8', changefreq: 'monthly' },
  { path: 'resources', priority: '0.8', changefreq: 'weekly' },
  { path: 'news', priority: '0.8', changefreq: 'weekly' },
  { path: 'careers', priority: '0.7', changefreq: 'monthly' },
];

const today = new Date().toISOString().split('T')[0];

function buildUrl(lang, routePath) {
  return routePath ? `${SITE_URL}/${lang}/${routePath}` : `${SITE_URL}/${lang}/`;
}

const urlEntries = [];
for (const route of ROUTES) {
  for (const lang of LANGS) {
    const loc = buildUrl(lang, route.path);
    const alternates = LANGS.map(
      (altLang) =>
        `    <xhtml:link rel="alternate" hreflang="${altLang}" href="${buildUrl(altLang, route.path)}" />`
    ).join('\n');
    const xDefault = `    <xhtml:link rel="alternate" hreflang="x-default" href="${buildUrl('ru', route.path)}" />`;

    urlEntries.push(`  <url>
    <loc>${loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
${alternates}
${xDefault}
  </url>`);
  }
}

const sitemap0Xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlEntries.join('\n')}
</urlset>
`;

const sitemapIndexXml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${SITE_URL}/sitemap-0.xml</loc>
    <lastmod>${today}</lastmod>
  </sitemap>
</sitemapindex>
`;

const robotsTxt = `User-agent: *
Allow: /

# Yandex & Google Sitemaps
Sitemap: ${SITE_URL}/sitemap-index.xml
Host: ${SITE_URL.replace(/^https?:\/\//, '')}
`;

const targets = [
  path.resolve('public'),
  ...(fs.existsSync(path.resolve('dist')) ? [path.resolve('dist')] : []),
];

for (const dir of targets) {
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'sitemap-index.xml'), sitemapIndexXml, 'utf-8');
  fs.writeFileSync(path.join(dir, 'sitemap-0.xml'), sitemap0Xml, 'utf-8');
  fs.writeFileSync(path.join(dir, 'sitemap.xml'), sitemap0Xml, 'utf-8');
  fs.writeFileSync(path.join(dir, 'robots.txt'), robotsTxt, 'utf-8');
  console.log(`[sitemap] Generated sitemap-index.xml, sitemap-0.xml (${urlEntries.length} URLs) & robots.txt -> ${dir}`);
}
