import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');

const template = await fs.readFile(path.join(distDir, 'index.html'), 'utf-8');
const ssrEntry = await import(
  pathToFileURL(path.join(ssrDir, 'entry-server.js')).href
);

// Ensure pre-rendered HTML is immediately visible for non-JS crawlers (no opacity:0 lock)
function cleanForCrawlers(html) {
  return html.replace(/opacity:\s*0;?/g, 'opacity:1;');
}

function escapeAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildSeoHtmlPage(baseTemplate, renderedHtml, seo) {
  const safeTitle = escapeHtml(seo.title);
  const safeTitleAttr = escapeAttr(seo.title);
  const safeDesc = escapeAttr(seo.description);
  const safeKeywords = escapeAttr(seo.keywords);
  const safeCanonical = escapeAttr(seo.canonical);
  const safeImage = escapeAttr(seo.ogImage);
  const safeImageType = escapeAttr(seo.ogImageType || 'image/webp');
  const safeImageAlt = escapeAttr(seo.ogImageAlt);
  const jsonLdStr = JSON.stringify(seo.jsonLd, null, 2).replace(/<\//g, '<\\/');

  const extraArticleMeta =
    seo.ogType === 'article' && seo.publishedTime
      ? `\n    <meta property="article:published_time" content="${escapeAttr(seo.publishedTime)}" />\n    <meta property="article:modified_time" content="${escapeAttr(seo.modifiedTime ?? seo.publishedTime)}" />\n    <meta property="article:author" content="https://ikshitij.com/" />`
      : '';

  return baseTemplate
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="title"\s+content="[\s\S]*?"\s*\/>/,
      `<meta name="title" content="${safeTitleAttr}" />`
    )
    .replace(
      /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
      `<meta name="description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+name="keywords"\s+content="[\s\S]*?"\s*\/>/,
      `<meta name="keywords" content="${safeKeywords}" />`
    )
    .replace(
      /<link rel="canonical" href="[^"]*" \/>/,
      `<link rel="canonical" href="${safeCanonical}" />`
    )
    .replace(
      /<meta property="og:type" content="[^"]*" \/>/,
      `<meta property="og:type" content="${seo.ogType}" />${extraArticleMeta}`
    )
    .replace(
      /<meta property="og:url" content="[^"]*" \/>/,
      `<meta property="og:url" content="${safeCanonical}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/>/,
      `<meta property="og:title" content="${safeTitleAttr}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/,
      `<meta property="og:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta property="og:image" content="[^"]*" \/>/,
      `<meta property="og:image" content="${safeImage}" />`
    )
    .replace(
      /<meta property="og:image:secure_url" content="[^"]*" \/>/,
      `<meta property="og:image:secure_url" content="${safeImage}" />`
    )
    .replace(
      /<meta property="og:image:type" content="[^"]*" \/>/,
      `<meta property="og:image:type" content="${safeImageType}" />`
    )
    .replace(
      /<meta property="og:image:alt" content="[^"]*" \/>/,
      `<meta property="og:image:alt" content="${safeImageAlt}" />`
    )
    .replace(
      /<meta name="twitter:url" content="[^"]*" \/>/,
      `<meta name="twitter:url" content="${safeCanonical}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/>/,
      `<meta name="twitter:title" content="${safeTitleAttr}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/,
      `<meta name="twitter:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta name="twitter:image" content="[^"]*" \/>/,
      `<meta name="twitter:image" content="${safeImage}" />`
    )
    .replace(
      /<meta name="twitter:image:alt" content="[^"]*" \/>/,
      `<meta name="twitter:image:alt" content="${safeImageAlt}" />`
    )
    .replace(
      /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
      `<script type="application/ld+json">\n${jsonLdStr}\n    </script>`
    )
    .replace('<!--app-html-->', renderedHtml);
}

// 1. Pre-render home page (/)
const homeHtml = cleanForCrawlers(ssrEntry.render('/'));
const finalHome = template.replace('<!--app-html-->', homeHtml);
await fs.writeFile(path.join(distDir, 'index.html'), finalHome, 'utf-8');

// 2. Pre-render /resume with tailored SEO metadata
const resumeHtml = cleanForCrawlers(ssrEntry.render('/resume'));
const resumePage = template
  .replace(
    /<title>[\s\S]*?<\/title>/,
    '<title>Kshitij Singh — Resume | Engineering Manager (Zepto, ex-Gojek, Nokia)</title>'
  )
  .replace(
    /content="Official portfolio of Kshitij Singh[^"]*"/,
    'content="Interactive and printable resume of Kshitij Singh — Engineering Manager at Zepto with 8+ years of software engineering experience across Zepto, Gojek, and Nokia."'
  )
  .replace(
    /<link rel="canonical" href="https:\/\/ikshitij\.com\/" \/>/,
    '<link rel="canonical" href="https://ikshitij.com/resume" />'
  )
  .replace(
    /<meta property="og:url" content="https:\/\/ikshitij\.com\/" \/>/,
    '<meta property="og:url" content="https://ikshitij.com/resume" />'
  )
  .replace(
    /<meta name="twitter:url" content="https:\/\/ikshitij\.com\/" \/>/,
    '<meta name="twitter:url" content="https://ikshitij.com/resume" />'
  )
  .replace('<!--app-html-->', resumeHtml);

const resumeOutDir = path.join(distDir, 'resume');
await fs.mkdir(resumeOutDir, { recursive: true });
await fs.writeFile(path.join(resumeOutDir, 'index.html'), resumePage, 'utf-8');

// 3. Pre-render /hld/ and every /hld/<slug> lesson with full route-specific SEO & JSON-LD
const hldRoutes = ssrEntry.getHldPrerenderRoutes();
const renderedSummary = [];

for (const entry of hldRoutes) {
  const htmlBody = cleanForCrawlers(ssrEntry.render(entry.urlPath));
  const fullHtml = buildSeoHtmlPage(template, htmlBody, entry.seo);
  const outDir = path.join(distDir, entry.outSubdir);
  await fs.mkdir(outDir, { recursive: true });
  await fs.writeFile(path.join(outDir, 'index.html'), fullHtml, 'utf-8');
  renderedSummary.push(`${entry.urlPath} (${fullHtml.length} bytes)`);
}

// 4. Auto-generate complete sitemap.xml inside dist/ (and sync public/sitemap.xml)
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
>
  <url>
    <loc>https://ikshitij.com/</loc>
    <lastmod>2026-12-03</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
    <image:image>
      <image:loc>https://ikshitij.com/assets/kshitij.png</image:loc>
      <image:title>Kshitij Singh — Engineering Manager</image:title>
      <image:caption>Profile photo of Kshitij Singh, Engineering Manager at Zepto</image:caption>
    </image:image>
  </url>
  <url>
    <loc>https://ikshitij.com/resume</loc>
    <lastmod>2026-12-03</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
${hldRoutes
  .map((r) => {
    const imgBlock = r.seo.ogImage
      ? `\n    <image:image>
      <image:loc>${escapeHtml(r.seo.ogImage)}</image:loc>
      <image:title>${escapeHtml(r.seo.ogImageTitle || r.seo.title)}</image:title>
      <image:caption>${escapeHtml(r.seo.ogImageCaption || r.seo.ogImageAlt)}</image:caption>
    </image:image>`
      : '';
    return `  <url>
    <loc>${r.seo.canonical}</loc>
    <lastmod>${r.lastmod}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>${imgBlock}
  </url>`;
  })
  .join('\n')}
  <url>
    <loc>https://ikshitij.com/assets/kshitij_resume.pdf</loc>
    <lastmod>2026-12-03</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://ikshitij.com/llms.txt</loc>
    <lastmod>2026-12-03</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://ikshitij.com/llms-full.txt</loc>
    <lastmod>2026-12-03</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
</urlset>
`;

await fs.writeFile(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');
if (!process.env.CI) {
  await fs.writeFile(path.join(rootDir, 'public', 'sitemap.xml'), sitemapXml, 'utf-8');
}

// 5. Remove temporary SSR build artifacts
await fs.rm(ssrDir, { recursive: true, force: true });

console.log(
  `Pre-rendered / (${finalHome.length} bytes), /resume (${resumePage.length} bytes), and ${hldRoutes.length} HLD pages:\n  - ${renderedSummary.join('\n  - ')}`
);
