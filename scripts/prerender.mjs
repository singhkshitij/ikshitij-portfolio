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

// 3. Remove temporary SSR build artifacts
await fs.rm(ssrDir, { recursive: true, force: true });

console.log(
  `Pre-rendered / (${finalHome.length} bytes) and /resume (${resumePage.length} bytes)`
);
