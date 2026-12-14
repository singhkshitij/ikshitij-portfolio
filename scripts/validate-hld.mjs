import { execFileSync } from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const tmpOut = path.join(rootDir, '.tmp-hld-validate');
const ssrEntryFile = path.join(rootDir, 'dist-ssr', 'entry-server.js');

const ALLOWED_MODULES = new Set([
  'fundamentals',
  'scaling',
  'storage',
  'reliability',
  'messaging',
  'case-studies',
]);

const ALLOWED_TRACKS = new Set(['concept-lesson', 'system-design-workflow']);

const ALLOWED_SYSTEM_DESIGN_CATEGORIES = new Set([
  'read-heavy-systems',
  'event-driven-systems',
  'async-jobs-workers',
  'distributed-storage',
  'transactional-systems',
  'batch-data-pipelines',
  'realtime-collaborative',
  'media-streaming',
  'agentic-ai-systems',
]);

const ALLOWED_ICONS = new Set([
  'browser',
  'mobile',
  'users',
  'dns',
  'cdn',
  'load-balancer',
  'api-gateway',
  'server',
  'microservice',
  'cache',
  'database',
  'replica',
  'coordinator',
  'queue',
  'worker',
  'stream-processor',
  'analytics-db',
  'dashboard',
  'rate-limiter',
  'storage',
  'firewall',
  'monitor',
  'token-bucket',
  'llm',
  'search',
  'redis',
  'postgresql',
  'mysql',
  'cassandra',
  'kafka',
  'clickhouse',
  's3',
  'elasticsearch',
  'mongodb',
  'dynamodb',
  'etcd',
  'zookeeper',
  'flink',
  'spark',
  'prometheus',
  'grafana',
]);

const FORBIDDEN_CLICHES = [
  "in today's",
  'in todays',
  'delve into',
  'delving into',
  'game-changer',
  'game changer',
  'revolutionize',
  'it is important to note',
  'crucial to understand',
  'tapestry',
  'ever-evolving landscape',
  'unlock the power of',
  'in conclusion,',
  'moreover,',
  'furthermore,',
  'notably,',
  'serves as a ',
  'seamlessly',
  'leverage the power',
];

function countWords(text) {
  return String(text || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

function collectLessonWordCount(lesson) {
  const chunks = [
    lesson.title,
    lesson.subtitle,
    lesson.summary,
    ...(lesson.workflowFlows ?? []).flatMap((f) => [
      f.label,
      ...f.items.map((item) => item.summary),
    ]),
    ...(lesson.failureModes ?? []).flatMap((fm) => [fm.component, fm.mitigation]),
    ...lesson.steps.flatMap((s) => [s.title, s.explanation, s.takeaway]),
    ...lesson.deepDive.flatMap((d) => [
      d.heading,
      ...d.paragraphs,
      ...(d.bulletPoints ?? []).flatMap((b) => [b.title, b.detail]),
    ]),
    lesson.capacityMath.heading,
    lesson.capacityMath.scenario,
    ...lesson.capacityMath.assumptions,
    ...lesson.capacityMath.calculations.flatMap((c) => [c.label, c.formula, c.result]),
    lesson.capacityMath.conclusion,
    lesson.comparison.heading,
    lesson.comparison.summary,
    ...lesson.comparison.rows.flat(),
    ...lesson.cheatSheet.whenToUse,
    ...lesson.cheatSheet.whenToAvoid,
    ...lesson.cheatSheet.commonMistakes,
    ...lesson.quiz.flatMap((q) => [q.prompt, ...q.options, q.explanation]),
    ...lesson.faqs.flatMap((f) => [f.question, f.answer]),
  ];
  return countWords(chunks.join(' '));
}

function collectProseText(lesson) {
  return [
    lesson.subtitle,
    lesson.summary,
    ...(lesson.failureModes ?? []).map((fm) => fm.mitigation),
    ...lesson.steps.flatMap((s) => [s.explanation, s.takeaway]),
    ...lesson.deepDive.flatMap((d) => [
      ...d.paragraphs,
      ...(d.bulletPoints ?? []).map((b) => b.detail),
    ]),
    ...lesson.faqs.map((f) => f.answer),
  ].join(' ');
}

async function main() {
  const fromSsr = process.argv.includes('--from-ssr');
  let mod;

  if (fromSsr) {
    mod = await import(pathToFileURL(ssrEntryFile).href);
  } else {
    await fs.rm(tmpOut, { recursive: true, force: true });
    const viteBin = path.join(rootDir, 'node_modules', 'vite', 'bin', 'vite.js');
    execFileSync(
      process.execPath,
      [
        viteBin,
        'build',
        '--ssr',
        'src/hld/lessons/index.ts',
        '--outDir',
        path.relative(rootDir, tmpOut),
        '--logLevel',
        'error',
      ],
      { cwd: rootDir, stdio: 'inherit' }
    );
    mod = await import(pathToFileURL(path.join(tmpOut, 'index.js')).href);
  }

  const lessons = mod.hldLessons;

  const errors = [];
  const warnings = [];
  const seenSlugs = new Set();
  const seenNumbers = new Set();
  const seenPrimaryKeywords = new Map();

  for (const lesson of lessons) {
    const prefix = `[${lesson.slug || 'UNKNOWN'}]`;
    const track = lesson.track ?? 'concept-lesson';
    const isWorkflow = track === 'system-design-workflow';
    const isWorkflowCanvas = lesson.diagram.layout === 'workflow';

    // 1. Identity, Track & Anti-Duplication Checks
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(lesson.slug)) {
      errors.push(`${prefix} slug must be lowercase kebab-case.`);
    }
    if (seenSlugs.has(lesson.slug)) {
      errors.push(`${prefix} duplicate slug detected.`);
    }
    seenSlugs.add(lesson.slug);

    if (seenNumbers.has(lesson.lessonNumber)) {
      errors.push(`${prefix} duplicate lessonNumber: ${lesson.lessonNumber}.`);
    }
    seenNumbers.add(lesson.lessonNumber);

    if (!ALLOWED_MODULES.has(lesson.moduleId)) {
      errors.push(`${prefix} invalid moduleId "${lesson.moduleId}".`);
    }
    if (!ALLOWED_TRACKS.has(track)) {
      errors.push(`${prefix} invalid track "${track}".`);
    }
    if (isWorkflow) {
      if (!lesson.systemDesignCategory || !ALLOWED_SYSTEM_DESIGN_CATEGORIES.has(lesson.systemDesignCategory)) {
        errors.push(
          `${prefix} system-design-workflow requires a valid systemDesignCategory (${Array.from(ALLOWED_SYSTEM_DESIGN_CATEGORIES).join(', ')}).`
        );
      }
      if (!isWorkflowCanvas) {
        errors.push(`${prefix} system-design-workflow must set diagram.layout = 'workflow'.`);
      }
    }

    const normPk = String(lesson.seo.primaryKeyword || '').trim().toLowerCase();
    if (normPk) {
      if (seenPrimaryKeywords.has(normPk)) {
        errors.push(
          `${prefix} duplicate topic/primaryKeyword "${normPk}" already covered by "${seenPrimaryKeywords.get(normPk)}". Upgrade existing lesson instead of duplicating.`
        );
      }
      seenPrimaryKeywords.set(normPk, lesson.slug);
    }

    // 2. SEO Metadata Checks
    const titleLen = lesson.seo.metaTitle.length;
    if (titleLen < 45 || titleLen > 65) {
      errors.push(`${prefix} seo.metaTitle length is ${titleLen} (must be 45–65 chars).`);
    }
    const descLen = lesson.seo.metaDescription.length;
    if (descLen < 135 || descLen > 165) {
      errors.push(`${prefix} seo.metaDescription length is ${descLen} (must be 135–165 chars).`);
    }
    if ((lesson.seo.secondaryKeywords?.length ?? 0) < 4) {
      errors.push(`${prefix} seo.secondaryKeywords must contain at least 4 keywords.`);
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(lesson.seo.publishedAt)) {
      errors.push(`${prefix} seo.publishedAt must be YYYY-MM-DD.`);
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(lesson.seo.updatedAt)) {
      errors.push(`${prefix} seo.updatedAt must be YYYY-MM-DD.`);
    }

    // 3. Thoroughness & Knowledge Density Checks (No Fluff Padding)
    const totalWords = collectLessonWordCount(lesson);
    if (totalWords < 650) {
      errors.push(
        `${prefix} total lesson word count is ${totalWords} (minimum 650 words to cover topic thoroughly without being thin).`
      );
    }
    const softWordWarn = isWorkflow ? 2200 : 1650;
    if (totalWords > softWordWarn) {
      warnings.push(
        `${prefix} total lesson word count is ${totalWords} (consider tightening fluff; ideal dense target is ${isWorkflow ? '1,100–1,950' : '850–1,450'} words).`
      );
    }

    if (lesson.deepDive.length < 2) {
      errors.push(`${prefix} deepDive must have at least 2 sections (3 recommended).`);
    }
    if (lesson.capacityMath.assumptions.length < 3 || lesson.capacityMath.calculations.length < 3) {
      errors.push(`${prefix} capacityMath needs at least 3 assumptions and 3 calculations.`);
    }
    if (lesson.comparison.columns.length < 4 || lesson.comparison.rows.length < 4) {
      errors.push(`${prefix} comparison table needs at least 4 columns and 4 rows.`);
    }
    for (const [rIdx, row] of lesson.comparison.rows.entries()) {
      if (row.length !== lesson.comparison.columns.length) {
        errors.push(`${prefix} comparison row ${rIdx} has ${row.length} cells, expected ${lesson.comparison.columns.length}.`);
      }
    }
    if (lesson.cheatSheet.keyNumbers.length < 5) {
      errors.push(`${prefix} cheatSheet.keyNumbers must have at least 5 metrics.`);
    }
    if (lesson.quiz.length < 2) {
      errors.push(`${prefix} quiz must contain at least 2 scenario questions.`);
    }
    for (const q of lesson.quiz) {
      if (q.options.length !== 4) {
        errors.push(`${prefix} quiz "${q.id}" must have exactly 4 options.`);
      }
      if (q.correctIndex < 0 || q.correctIndex >= q.options.length) {
        errors.push(`${prefix} quiz "${q.id}" has invalid correctIndex.`);
      }
      if (countWords(q.explanation) < 15) {
        errors.push(`${prefix} quiz "${q.id}" explanation must be >= 15 words.`);
      }
    }
    if (lesson.faqs.length < 5) {
      errors.push(`${prefix} faqs must have at least 5 Q&A items.`);
    }
    for (const faq of lesson.faqs) {
      if (countWords(faq.answer) < 18) {
        errors.push(`${prefix} FAQ "${faq.question}" answer is too short (${countWords(faq.answer)} words, min 18).`);
      }
    }

    // 4. Diagram Geometry & Overlap Collision Checks
    const nodeIds = new Set();
    const minNodes = isWorkflowCanvas ? 8 : 5;
    const maxNodes = isWorkflowCanvas ? 22 : 8;
    if (lesson.diagram.nodes.length < minNodes || lesson.diagram.nodes.length > maxNodes) {
      errors.push(
        `${prefix} diagram.nodes.length is ${lesson.diagram.nodes.length} (must be ${minNodes}–${maxNodes} for ${isWorkflowCanvas ? 'workflow' : 'standard'} layout).`
      );
    }

    for (const n of lesson.diagram.nodes) {
      if (nodeIds.has(n.id)) errors.push(`${prefix} duplicate node id "${n.id}".`);
      nodeIds.add(n.id);
      if (!ALLOWED_ICONS.has(n.icon)) {
        errors.push(`${prefix} node "${n.id}" has invalid icon "${n.icon}".`);
      }
      if (n.label.length > 18) {
        errors.push(`${prefix} node "${n.id}" label "${n.label}" exceeds 18 chars.`);
      }
      if (n.sublabel && n.sublabel.length > 22) {
        errors.push(`${prefix} node "${n.id}" sublabel "${n.sublabel}" exceeds 22 chars.`);
      }
      if (isWorkflowCanvas) {
        if (n.pos.x < 82 || n.pos.x > 1038 || n.pos.y < 46 || n.pos.y > 724) {
          errors.push(
            `${prefix} node "${n.id}" workflow pos (${n.pos.x},${n.pos.y}) outside safe bounds [82..1038, 46..724].`
          );
        }
      } else {
        if (n.pos.x < 75 || n.pos.x > 885 || n.pos.y < 60 || n.pos.y > 445) {
          errors.push(
            `${prefix} node "${n.id}" landscape pos (${n.pos.x},${n.pos.y}) outside safe bounds [75..885, 60..445].`
          );
        }
      }
      if (n.reelPos.x < 72 || n.reelPos.x > 468 || n.reelPos.y < 52 || n.reelPos.y > 578) {
        errors.push(`${prefix} node "${n.id}" reelPos (${n.reelPos.x},${n.reelPos.y}) outside safe bounds [72..468, 52..578].`);
      }
    }

    // Pairwise overlap detection (Landscape & Reel)
    const nodes = lesson.diagram.nodes;
    const minDx = isWorkflowCanvas ? 158 : 146;
    const minDy = isWorkflowCanvas ? 60 : 76;
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i];
        const b = nodes[j];
        if (Math.abs(a.pos.x - b.pos.x) < minDx && Math.abs(a.pos.y - b.pos.y) < minDy) {
          errors.push(
            `${prefix} LANDSCAPE OVERLAP between "${a.id}" (${a.pos.x},${a.pos.y}) and "${b.id}" (${b.pos.x},${b.pos.y}).`
          );
        }
        if (!isWorkflowCanvas && Math.abs(a.reelPos.x - b.reelPos.x) < 126 && Math.abs(a.reelPos.y - b.reelPos.y) < 68) {
          errors.push(
            `${prefix} REEL OVERLAP between "${a.id}" (${a.reelPos.x},${a.reelPos.y}) and "${b.id}" (${b.reelPos.x},${b.reelPos.y}).`
          );
        }
      }
    }

    const edgeIds = new Set();
    for (const e of lesson.diagram.edges) {
      if (edgeIds.has(e.id)) errors.push(`${prefix} duplicate edge id "${e.id}".`);
      edgeIds.add(e.id);
      if (!nodeIds.has(e.from)) errors.push(`${prefix} edge "${e.id}" references missing from node "${e.from}".`);
      if (!nodeIds.has(e.to)) errors.push(`${prefix} edge "${e.id}" references missing to node "${e.to}".`);
    }

    // 4b. System Design Workflow Flow Paths & Failure Handling Checks
    if (isWorkflow) {
      if (!Array.isArray(lesson.workflowFlows) || lesson.workflowFlows.length < 2) {
        errors.push(`${prefix} system-design-workflow must define at least 2 workflowFlows (e.g., Write & Read paths).`);
      } else {
        const flowIds = new Set();
        for (const flow of lesson.workflowFlows) {
          if (flowIds.has(flow.id)) errors.push(`${prefix} duplicate workflowFlow id "${flow.id}".`);
          flowIds.add(flow.id);
          if (!Array.isArray(flow.items) || flow.items.length < 1) {
            errors.push(`${prefix} workflowFlow "${flow.id}" must include numbered items.`);
          }
          for (const item of flow.items ?? []) {
            if (item.stepNumber < 1 || item.stepNumber > lesson.steps.length) {
              errors.push(`${prefix} workflowFlow "${flow.id}" item "${item.code}" references invalid stepNumber ${item.stepNumber}.`);
            }
            for (const nId of item.highlightNodes ?? []) {
              if (!nodeIds.has(nId)) errors.push(`${prefix} workflowFlow "${flow.id}" item "${item.code}" references unknown node "${nId}".`);
            }
            for (const eId of item.highlightEdges ?? []) {
              if (!edgeIds.has(eId)) errors.push(`${prefix} workflowFlow "${flow.id}" item "${item.code}" references unknown edge "${eId}".`);
            }
          }
        }
      }

      if (!Array.isArray(lesson.failureModes) || lesson.failureModes.length < 4) {
        errors.push(`${prefix} system-design-workflow must list at least 4 failureModes.`);
      }
    }

    // 5. Step & Video Pipeline Pacing Checks
    if (lesson.steps.length < 4 || lesson.steps.length > 8) {
      errors.push(`${prefix} steps.length is ${lesson.steps.length} (must be 4–8).`);
    }
    let totalReelSec = 0;
    lesson.steps.forEach((s, idx) => {
      if (s.stepNumber !== idx + 1) {
        errors.push(`${prefix} step "${s.id}" has stepNumber ${s.stepNumber}, expected ${idx + 1}.`);
      }
      if (countWords(s.reelCaption) > 16) {
        errors.push(`${prefix} step "${s.id}" reelCaption has ${countWords(s.reelCaption)} words (max 16).`);
      }
      if (s.reelDurationSec < 3.5 || s.reelDurationSec > 7) {
        errors.push(`${prefix} step "${s.id}" reelDurationSec=${s.reelDurationSec} must be 3.5–7.0.`);
      }
      totalReelSec += s.reelDurationSec;
      if (s.metrics.length < 3 || s.metrics.length > 4) {
        errors.push(`${prefix} step "${s.id}" must have 3–4 telemetry metrics.`);
      }
      for (const nId of Object.keys(s.nodeStates)) {
        if (!nodeIds.has(nId)) errors.push(`${prefix} step "${s.id}" nodeStates references unknown node "${nId}".`);
      }
      for (const [nId, b] of Object.entries(s.nodeBadges ?? {})) {
        if (!nodeIds.has(nId)) errors.push(`${prefix} step "${s.id}" nodeBadges references unknown node "${nId}".`);
        if (b.text.length > 18) errors.push(`${prefix} step "${s.id}" badge "${b.text}" exceeds 18 chars.`);
      }
      for (const eId of s.activeEdges) {
        if (!edgeIds.has(eId)) errors.push(`${prefix} step "${s.id}" activeEdges references unknown edge "${eId}".`);
      }
      for (const pkt of s.packets) {
        if (!edgeIds.has(pkt.edgeId)) errors.push(`${prefix} step "${s.id}" packet "${pkt.id}" references unknown edge "${pkt.edgeId}".`);
        if (pkt.label.length > 18) errors.push(`${prefix} step "${s.id}" packet label "${pkt.label}" exceeds 18 chars.`);
      }
    });

    if (totalReelSec < 18 || totalReelSec > 55) {
      warnings.push(`${prefix} total video runtime is ${totalReelSec}s (ideal target: 22–45s).`);
    }
    if (countWords(lesson.reel.hook) > 11) {
      errors.push(`${prefix} reel.hook is too long (${countWords(lesson.reel.hook)} words, max 11).`);
    }

    // 6. Human Voice & Anti-AI-Slop Checks
    const rawProse = collectProseText(lesson);
    const lowerProse = rawProse.toLowerCase();
    for (const cliche of FORBIDDEN_CLICHES) {
      if (lowerProse.includes(cliche)) {
        errors.push(`${prefix} contains robotic/AI-cliché phrase: "${cliche}".`);
      }
    }
    const emDashCount = (rawProse.match(/—/g) || []).length;
    if (emDashCount > 3) {
      errors.push(
        `${prefix} uses ${emDashCount} em-dashes (—) in prose (max 3; use periods, commas, or colons for natural human cadence).`
      );
    }

    // 7. Mandatory Keyword & LSI Entity Research Brief Prerequisite (Step 0)
    const briefPath = path.join(rootDir, 'content-ops', 'hld', 'briefs', `${lesson.slug}.json`);
    let entitySummary = 'NO BRIEF';
    try {
      const briefRaw = await fs.readFile(briefPath, 'utf-8');
      const brief = JSON.parse(briefRaw);

      if (!brief.primaryKeyword) {
        errors.push(`${prefix} keyword brief is missing primaryKeyword.`);
      } else {
        const pk = brief.primaryKeyword.toLowerCase();
        const titleHaystack = `${lesson.title} ${lesson.seo.metaTitle}`.toLowerCase();
        if (!titleHaystack.includes(pk)) {
          errors.push(
            `${prefix} title/metaTitle must include brief primaryKeyword "${brief.primaryKeyword}".`
          );
        }
        if (!lesson.seo.metaDescription.toLowerCase().includes(pk)) {
          errors.push(
            `${prefix} seo.metaDescription must include brief primaryKeyword "${brief.primaryKeyword}".`
          );
        }
      }

      const entities = Array.isArray(brief.mandatoryEntities) ? brief.mandatoryEntities : [];
      if (entities.length < 8) {
        errors.push(`${prefix} keyword brief must list at least 8 mandatoryEntities (found ${entities.length}).`);
      }
      if (!Array.isArray(brief.fanOutQuestions) || brief.fanOutQuestions.length < 4) {
        errors.push(`${prefix} keyword brief must list at least 4 fanOutQuestions.`);
      }

      const fullSearchable = [
        lesson.title,
        lesson.subtitle,
        lesson.summary,
        lesson.seo.metaTitle,
        lesson.seo.metaDescription,
        ...lesson.seo.secondaryKeywords,
        ...lesson.diagram.nodes.flatMap((n) => [
          n.label,
          n.sublabel ?? '',
          n.note ?? '',
          n.inspector.role,
          ...n.inspector.examples,
          n.inspector.bottleneck,
          n.inspector.scalingTip,
        ]),
        ...(lesson.workflowFlows ?? []).flatMap((f) => [
          f.label,
          ...f.items.map((item) => `${item.code} ${item.summary}`),
        ]),
        ...(lesson.failureModes ?? []).flatMap((fm) => [fm.component, fm.mitigation]),
        ...lesson.steps.flatMap((s) => [s.title, s.explanation, s.takeaway]),
        ...lesson.deepDive.flatMap((d) => [
          d.heading,
          ...d.paragraphs,
          ...(d.bulletPoints ?? []).flatMap((b) => [b.title, b.detail]),
          d.codeSnippet?.title ?? '',
          d.codeSnippet?.code ?? '',
        ]),
        lesson.capacityMath.heading,
        lesson.capacityMath.scenario,
        ...lesson.capacityMath.assumptions,
        lesson.capacityMath.conclusion,
        lesson.comparison.heading,
        lesson.comparison.summary,
        ...lesson.comparison.rows.flat(),
        ...lesson.cheatSheet.whenToUse,
        ...lesson.cheatSheet.whenToAvoid,
        ...lesson.cheatSheet.commonMistakes,
        ...lesson.quiz.flatMap((q) => [q.prompt, ...q.options, q.explanation]),
        ...lesson.faqs.flatMap((f) => [f.question, f.answer]),
      ]
        .join(' ')
        .toLowerCase();

      const missingEntities = [];
      let matchedCount = 0;

      for (const item of entities) {
        const term = typeof item === 'string' ? item : item.term;
        const aliases = typeof item === 'string' ? [] : item.aliases ?? [];
        if (String(term).startsWith('TODO:')) {
          errors.push(`${prefix} keyword brief still contains unedited TODO entity: "${term}".`);
          continue;
        }
        const candidates = [term, ...aliases].map((s) => String(s).toLowerCase());
        const found = candidates.some((c) => c && fullSearchable.includes(c));
        if (found) {
          matchedCount++;
        } else {
          missingEntities.push(term);
        }
      }

      const ratio = entities.length ? matchedCount / entities.length : 0;
      entitySummary = `${matchedCount}/${entities.length} LSI entities`;
      if (ratio < 0.8) {
        errors.push(
          `${prefix} LSI entity coverage is ${matchedCount}/${entities.length} (${Math.round(ratio * 100)}%, min 80%). Missing: ${missingEntities.join(', ')}`
        );
      } else if (missingEntities.length > 0) {
        warnings.push(
          `${prefix} optional LSI entities not yet mentioned: ${missingEntities.join(', ')}`
        );
      }
    } catch {
      errors.push(
        `${prefix} MISSING REQUIRED KEYWORD BRIEF at content-ops/hld/briefs/${lesson.slug}.json. Run: npm run research:hld -- --slug ${lesson.slug} --seed "<primary keyword>"`
      );
    }

    // 8. Required Flow-Diagram Infographic Check (WebP or PNG in public/assets/hld/)
    if (!lesson.infographic?.src) {
      errors.push(`${prefix} is missing required infographic object (src, alt, caption, width, height).`);
    } else {
      if (!/\.(webp|png)$/i.test(lesson.infographic.src)) {
        errors.push(`${prefix} infographic.src "${lesson.infographic.src}" must be a .webp or .png file.`);
      }
      if ((lesson.infographic.alt?.length ?? 0) < 25) {
        errors.push(`${prefix} infographic.alt must be descriptive (>= 25 chars).`);
      }
      const imgDiskPath = path.join(rootDir, 'public', lesson.infographic.src.replace(/^\/+/, ''));
      try {
        await fs.access(imgDiskPath);
      } catch {
        errors.push(
          `${prefix} infographic file not found at ${path.relative(rootDir, imgDiskPath)}. Generate it with: npm run infographics:hld -- --slug ${lesson.slug}`
        );
      }
    }

    console.log(
      `✓ Checked ${lesson.slug}: ${totalWords} words | ${lesson.steps.length} steps | ${entitySummary} | ${lesson.diagram.nodes.length} nodes`
    );
  }

  await fs.rm(tmpOut, { recursive: true, force: true });

  if (warnings.length) {
    console.warn('\nWarnings:');
    for (const w of warnings) console.warn(`  ⚠ ${w}`);
  }

  if (errors.length) {
    console.error(`\nFAILED with ${errors.length} validation error(s):`);
    for (const e of errors) console.error(`  ✗ ${e}`);
    process.exit(1);
  }

  console.log(`\nALL ${lessons.length} HLD LESSONS PASSED STRICT SEO, GEOMETRY & REEL VALIDATION.`);
}

main().catch(async (err) => {
  await fs.rm(tmpOut, { recursive: true, force: true });
  console.error(err);
  process.exit(1);
});
