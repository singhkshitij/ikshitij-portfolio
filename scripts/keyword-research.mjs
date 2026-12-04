#!/usr/bin/env node
/**
 * Step 0 Prerequisite: Multi-Channel Keyword & Entity Research Brief Generator
 *
 * Queries live Google Autocomplete + YouTube Autocomplete across intent modifiers,
 * optionally ingests exact monthly volumes from a Keyword Planner / Ahrefs CSV or
 * DataForSEO API, and creates/updates `content-ops/hld/briefs/<slug>.json`.
 *
 * Usage:
 *   npm run research:hld -- --slug caching-strategies-explained --seed "caching strategies system design"
 *   npm run research:hld -- --slug caching-strategies-explained --seed "caching strategies" --csv keywords.csv
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const briefsDir = path.join(rootDir, 'content-ops', 'hld', 'briefs');

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (token.startsWith('--')) {
      const key = token.slice(2);
      const val = argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[++i] : 'true';
      args[key] = val;
    }
  }
  return args;
}

async function fetchJsonWithTimeout(url, timeoutMs = 4500) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; HLDResearchBot/1.0)',
      },
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function fetchGoogleSuggestions(query) {
  const url = `https://suggestqueries.google.com/complete/search?client=firefox&q=${encodeURIComponent(query)}`;
  const data = await fetchJsonWithTimeout(url);
  return Array.isArray(data?.[1]) ? data[1].map(String) : [];
}

async function fetchYouTubeSuggestions(query) {
  const url = `https://suggestqueries.google.com/complete/search?client=youtube&ds=yt&client=firefox&q=${encodeURIComponent(query)}`;
  const data = await fetchJsonWithTimeout(url);
  return Array.isArray(data?.[1]) ? data[1].map(String) : [];
}

async function parseVolumeCsv(csvPath) {
  const raw = await fs.readFile(path.resolve(rootDir, csvPath), 'utf-8');
  const lines = raw.split(/\r?\n/).filter(Boolean);
  const volumes = {};
  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].split(',').map((c) => c.replace(/^"|"$/g, '').trim());
    if (cols.length >= 2) {
      const kw = cols[0].toLowerCase();
      const vol = Number(cols[1].replace(/[^0-9]/g, ''));
      if (kw && !Number.isNaN(vol)) {
        volumes[kw] = vol;
      }
    }
  }
  return volumes;
}

async function fetchDataForSeoVolumes(keywords) {
  const login = process.env.DATAFORSEO_LOGIN;
  const password = process.env.DATAFORSEO_PASSWORD;
  if (!login || !password || !keywords.length) return {};

  try {
    const auth = Buffer.from(`${login}:${password}`).toString('base64');
    const res = await fetch(
      'https://api.dataforseo.com/v3/keywords_data/google_ads/search_volume/live',
      {
        method: 'POST',
        headers: {
          Authorization: `Basic ${auth}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify([
          {
            keywords: keywords.slice(0, 50),
            language_code: 'en',
            location_code: 2840,
          },
        ]),
      }
    );
    if (!res.ok) return {};
    const json = await res.json();
    const items = json?.tasks?.[0]?.result ?? [];
    const map = {};
    for (const item of items) {
      if (item?.keyword && typeof item.search_volume === 'number') {
        map[item.keyword.toLowerCase()] = item.search_volume;
      }
    }
    return map;
  } catch {
    return {};
  }
}

function dedupe(arr) {
  return Array.from(new Set(arr.map((s) => s.trim()).filter(Boolean)));
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const slug = args.slug;
  const seed = args.seed;

  if (!slug || !seed) {
    console.error(
      'Usage: npm run research:hld -- --slug <kebab-slug> --seed "<primary search query>" [--intent visual-concept|tradeoff-comparison|interview-design] [--csv path/to/volumes.csv]'
    );
    process.exit(1);
  }

  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
    console.error(`Invalid slug "${slug}". Must be lowercase kebab-case.`);
    process.exit(1);
  }

  const modifiers = [
    '',
    ' system design',
    ' interview',
    ' vs ',
    ' explained',
    ' diagram',
  ];

  const googleRaw = [];
  const youtubeRaw = [];

  for (const mod of modifiers) {
    const q = `${seed}${mod}`.trim();
    const [g, yt] = await Promise.all([
      fetchGoogleSuggestions(q),
      fetchYouTubeSuggestions(q),
    ]);
    googleRaw.push(...g);
    youtubeRaw.push(...yt);
  }

  const googleSuggestions = dedupe(googleRaw).slice(0, 25);
  const youtubeSuggestions = dedupe(youtubeRaw).slice(0, 25);

  let volumeMap = {};
  let volumeSource = 'autocomplete-demand-signal';

  if (args.csv) {
    volumeMap = await parseVolumeCsv(args.csv);
    volumeSource = `csv:${args.csv}`;
  } else if (process.env.DATAFORSEO_LOGIN && process.env.DATAFORSEO_PASSWORD) {
    volumeMap = await fetchDataForSeoVolumes(
      dedupe([seed, ...googleSuggestions, ...youtubeSuggestions])
    );
    if (Object.keys(volumeMap).length) {
      volumeSource = 'dataforseo-google-ads';
    }
  }

  await fs.mkdir(briefsDir, { recursive: true });
  const briefPath = path.join(briefsDir, `${slug}.json`);

  let existing = {};
  try {
    existing = JSON.parse(await fs.readFile(briefPath, 'utf-8'));
  } catch {
    // new brief
  }

  const today = new Date().toISOString().slice(0, 10);
  const brief = {
    slug,
    targetUrl: `https://ikshitij.com/hld/${slug}`,
    searchIntent: args.intent || existing.searchIntent || 'visual-concept',
    primaryKeyword: existing.primaryKeyword || seed.toLowerCase(),
    secondaryKeywords:
      existing.secondaryKeywords?.length >= 4
        ? existing.secondaryKeywords
        : dedupe([
            ...googleSuggestions.slice(0, 4),
            `${seed.toLowerCase()} system design`,
            `${seed.toLowerCase()} interview`,
          ]).slice(0, 6),
    youtubeTitle: existing.youtubeTitle || `${seed} — System Design Explained Visually`,
    youtubeKeywords:
      existing.youtubeKeywords?.length
        ? existing.youtubeKeywords
        : youtubeSuggestions.slice(0, 8),
    videoHookIdeas: existing.videoHookIdeas?.length
      ? existing.videoHookIdeas
      : [
          `Why naive ${seed} breaks in production`,
          `${seed} explained in 40 seconds`,
        ],
    mandatoryEntities: existing.mandatoryEntities?.length
      ? existing.mandatoryEntities
      : [
          { term: seed.toLowerCase(), aliases: [] },
          { term: 'TODO: add 7+ real technical LSI entities before writing lesson', aliases: [] },
        ],
    fanOutQuestions: existing.fanOutQuestions?.length
      ? existing.fanOutQuestions
      : [
          `How does ${seed} work step by step?`,
          `What breaks in ${seed} under peak load?`,
          `What are the main trade-offs in ${seed}?`,
          `When should you avoid ${seed}?`,
        ],
    googleSuggestions: googleSuggestions.length
      ? googleSuggestions
      : existing.googleSuggestions ?? [],
    youtubeSuggestions: youtubeSuggestions.length
      ? youtubeSuggestions
      : existing.youtubeSuggestions ?? [],
    monthlyVolumes: Object.keys(volumeMap).length
      ? volumeMap
      : existing.monthlyVolumes ?? {},
    volumeSource,
    researchedAt: today,
  };

  await fs.writeFile(briefPath, `${JSON.stringify(brief, null, 2)}\n`, 'utf-8');

  console.log(`Saved keyword brief: ${path.relative(rootDir, briefPath)}`);
  console.log(
    `  Google suggestions: ${brief.googleSuggestions.length} | YouTube suggestions: ${brief.youtubeSuggestions.length} | Volume source: ${volumeSource}`
  );
  if (
    brief.mandatoryEntities.some((e) =>
      String(typeof e === 'string' ? e : e.term).startsWith('TODO:')
    )
  ) {
    console.log(
      '  NEXT STEP: Populate 8-12 real `mandatoryEntities` and 5+ `fanOutQuestions` in the brief before creating the lesson.'
    );
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
