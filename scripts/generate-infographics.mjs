#!/usr/bin/env node
/**
 * Deterministic Flow-Diagram Infographic Generator (WebP / PNG)
 *
 * Generates crisp 1600x900 ByteByteGo-style WebP (or PNG) infographics for any HLD lesson
 * that doesn't already have an infographic at `public/assets/hld/<slug>-infographic.webp`.
 *
 * Usage:
 *   npm run infographics:hld                 # generates missing infographics only
 *   npm run infographics:hld -- --force      # regenerates all infographics
 *   npm run infographics:hld -- --slug <id>  # generates for one specific slug
 *   npm run infographics:hld -- --format png # outputs PNG instead of WebP
 */
import { execSync } from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const tmpDir = path.join(rootDir, '.tmp-hld-infographics');
const outDir = path.join(rootDir, 'public', 'assets', 'hld');

function parseArgs(argv) {
  const args = { force: false, format: 'webp', slug: null };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--force') args.force = true;
    if (argv[i] === '--format' && argv[i + 1]) args.format = argv[++i].toLowerCase();
    if (argv[i] === '--slug' && argv[i + 1]) args.slug = argv[++i];
  }
  return args;
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildInfographicHtml(lesson) {
  const keyStep = lesson.steps[Math.min(lesson.steps.length - 1, 3)] ?? lesson.steps[0];
  const nodeMap = new Map(lesson.diagram.nodes.map((n) => [n.id, n]));
  const stats = (lesson.cheatSheet?.keyNumbers ?? []).slice(0, 3);

  // Build crisp light-theme schematic SVG directly from lesson nodes & edges
  const edgesSvg = lesson.diagram.edges
    .map((e) => {
      const a = nodeMap.get(e.from);
      const b = nodeMap.get(e.to);
      if (!a || !b) return '';
      const dx = b.pos.x - a.pos.x;
      const dy = b.pos.y - a.pos.y;
      const dist = Math.hypot(dx, dy) || 1;
      const trim = 42;
      const ux = dx / dist;
      const uy = dy / dist;
      const sx = a.pos.x + ux * Math.min(trim, dist * 0.35);
      const sy = a.pos.y + uy * Math.min(trim, dist * 0.35);
      const ex = b.pos.x - ux * Math.min(trim, dist * 0.35);
      const ey = b.pos.y - uy * Math.min(trim, dist * 0.35);
      const cx = (sx + ex) / 2 - uy * (e.curve ?? 0);
      const cy = (sy + ey) / 2 + ux * (e.curve ?? 0);
      const mx = 0.25 * sx + 0.5 * cx + 0.25 * ex;
      const my = 0.25 * sy + 0.5 * cy + 0.25 * ey;
      const active = keyStep.activeEdges.includes(e.id);
      const color = active ? '#10b981' : '#94a3b8';
      const dash = e.style === 'dashed' ? 'stroke-dasharray="6 5"' : '';
      const label = e.label
        ? `<g transform="translate(${mx.toFixed(1)},${my.toFixed(1)})">
             <rect x="${-(e.label.length * 3.8 + 8)}" y="-11" width="${e.label.length * 7.6 + 16}" height="22" rx="6" fill="#ffffff" stroke="${color}" stroke-width="1.2"/>
             <text x="0" y="4" text-anchor="middle" font-size="11" font-family="ui-monospace, monospace" font-weight="600" fill="#1e293b">${escapeXml(e.label)}</text>
           </g>`
        : '';
      return `<path d="M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${active ? 2.6 : 1.8}" ${dash} marker-end="url(#arrow-${active ? 'active' : 'idle'})"/>${label}`;
    })
    .join('\n');

  const zonesSvg = lesson.diagram.zones
    .map(
      (z) =>
        `<rect x="${z.x}" y="${z.y}" width="${z.width}" height="${z.height}" rx="12" fill="rgba(15,23,42,0.02)" stroke="#cbd5e1" stroke-width="1.2" stroke-dasharray="5 4"/>
         <text x="${z.x + 12}" y="${z.y + 19}" font-size="10.5" font-family="ui-monospace, monospace" font-weight="700" fill="#64748b">${escapeXml(z.label)}</text>`
    )
    .join('\n');

  const nodesSvg = lesson.diagram.nodes
    .map((n) => {
      const status = keyStep.nodeStates[n.id] ?? 'idle';
      const border =
        status === 'error'
          ? '#e11d48'
          : status === 'warning' || status === 'cached'
            ? '#d97706'
            : status === 'active' || status === 'healthy'
              ? '#059669'
              : '#1e293b';
      const badge = keyStep.nodeBadges?.[n.id];
      const badgeSvg = badge
        ? `<g transform="translate(0,-48)">
             <rect x="${-(badge.text.length * 3.8 + 10)}" y="-11" width="${badge.text.length * 7.6 + 20}" height="22" rx="11" fill="${border}"/>
             <text x="0" y="4" text-anchor="middle" font-size="10.5" font-family="ui-monospace, monospace" font-weight="700" fill="#ffffff">${escapeXml(badge.text)}</text>
           </g>`
        : '';
      return `<g transform="translate(${n.pos.x},${n.pos.y})">
        <rect x="-74" y="-36" width="148" height="72" rx="12" fill="#ffffff" stroke="${border}" stroke-width="2.4"/>
        <text x="0" y="${n.sublabel ? -4 : 5}" text-anchor="middle" font-size="14" font-family="system-ui, -apple-system, sans-serif" font-weight="700" fill="#0f172a">${escapeXml(n.label)}</text>
        ${n.sublabel ? `<text x="0" y="16" text-anchor="middle" font-size="11" font-family="ui-monospace, monospace" fill="#475569">${escapeXml(n.sublabel)}</text>` : ''}
        ${badgeSvg}
      </g>`;
    })
    .join('\n');

  const isWorkflow = lesson.diagram.layout === 'workflow';
  const viewBox = isWorkflow ? '0 0 1120 760' : '0 0 960 500';

  return `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1600px; height: 900px; overflow: hidden;
    background: #fafbfd;
    background-image: linear-gradient(to right, rgba(15,23,42,0.035) 1px, transparent 1px),
                      linear-gradient(to bottom, rgba(15,23,42,0.035) 1px, transparent 1px);
    background-size: 32px 32px;
    font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    color: #0f172a;
    display: flex; flex-direction: column; justify-content: space-between;
    padding: 44px 56px 34px;
  }
  .header { text-align: center; }
  .title { font-size: 44px; font-weight: 800; letter-spacing: -0.03em; color: #09090b; }
  .sub { margin-top: 8px; font-size: 20px; color: #475569; }
  .canvas { flex: 1; display: flex; align-items: center; justify-content: center; margin: 14px 0; }
  svg { width: 100%; height: 100%; max-height: 600px; }
  .footer-bar {
    display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px;
    border: 2px solid #1e293b; border-radius: 14px; background: #ffffff;
    padding: 16px 24px; text-align: center;
  }
  .stat-k { font-size: 13px; text-transform: uppercase; letter-spacing: 0.06em; color: #64748b; font-weight: 700; }
  .stat-v { margin-top: 2px; font-size: 21px; font-weight: 800; color: #09090b; font-family: ui-monospace, monospace; }
  .watermark { margin-top: 10px; text-align: right; font-size: 15px; font-family: ui-monospace, monospace; color: #475569; }
</style>
</head>
<body>
  <div class="header">
    <div class="title">${escapeXml(lesson.title)}</div>
    <div class="sub">${escapeXml(lesson.subtitle)}</div>
  </div>
  <div class="canvas">
    <svg viewBox="${viewBox}">
      <defs>
        <marker id="arrow-idle" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#94a3b8"/>
        </marker>
        <marker id="arrow-active" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#10b981"/>
        </marker>
      </defs>
      ${zonesSvg}
      ${edgesSvg}
      ${nodesSvg}
    </svg>
  </div>
  <div>
    <div class="footer-bar">
      ${stats
        .map(
          (s) =>
            `<div><div class="stat-k">${escapeXml(s.label)}</div><div class="stat-v">${escapeXml(s.value)}</div></div>`
        )
        .join('')}
    </div>
    <div class="watermark">ikshitij.com/hld</div>
  </div>
</body>
</html>`;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  await fs.mkdir(outDir, { recursive: true });
  await fs.rm(tmpDir, { recursive: true, force: true });
  await fs.mkdir(tmpDir, { recursive: true });

  execSync(
    `npx vite build --ssr src/hld/lessons/index.ts --outDir ${path.relative(rootDir, tmpDir)} --logLevel error`,
    { cwd: rootDir, stdio: 'inherit' }
  );

  const mod = await import(pathToFileURL(path.join(tmpDir, 'index.js')).href);
  const lessons = args.slug
    ? mod.hldLessons.filter((l) => l.slug === args.slug)
    : mod.hldLessons;

  let generated = 0;

  for (const lesson of lessons) {
    const ext = args.format === 'png' ? 'png' : 'webp';
    const targetPath = path.join(outDir, `${lesson.slug}-infographic.${ext}`);

    if (!args.force) {
      try {
        await fs.access(targetPath);
        console.log(`• Skipped ${lesson.slug} (already exists: ${path.relative(rootDir, targetPath)})`);
        continue;
      } catch {
        // does not exist yet -> generate
      }
    }

    const htmlPath = path.join(tmpDir, `${lesson.slug}.html`);
    const pngPath = path.join(tmpDir, `${lesson.slug}.png`);
    await fs.writeFile(htmlPath, buildInfographicHtml(lesson), 'utf-8');

    execSync(
      `google-chrome --headless --no-sandbox --disable-gpu --window-size=1600,900 --screenshot="${pngPath}" "file://${htmlPath}"`,
      { stdio: 'pipe' }
    );

    if (ext === 'png') {
      await fs.copyFile(pngPath, targetPath);
    } else {
      execSync(
        `python3 -c 'from PIL import Image; Image.open("${pngPath}").convert("RGB").save("${targetPath}", "WEBP", quality=88, method=6)'`,
        { stdio: 'pipe' }
      );
    }

    generated++;
    console.log(`✓ Generated ${path.relative(rootDir, targetPath)}`);
  }

  await fs.rm(tmpDir, { recursive: true, force: true });
  console.log(`Done. Generated ${generated} infographic(s).`);
}

main().catch(async (err) => {
  await fs.rm(tmpDir, { recursive: true, force: true });
  console.error(err);
  process.exit(1);
});
