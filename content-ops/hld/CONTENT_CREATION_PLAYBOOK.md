# HLD Visual Lessons — Exhaustive Content Creation Playbook (Internal · Non-Indexed)

> **INDEXING POLICY:** This directory (`content-ops/`) lives outside `public/` and `src/` and is **NEVER** bundled into `dist/`, **NEVER** deployed to Cloudflare Workers/Pages, and defensively blocked via `Disallow: /content-ops/` in `public/robots.txt`. Do **NOT** move any file from `content-ops/` into `public/`.

---

## 1. Purpose & Target Operator

This playbook is an **exhaustive, zero-ambiguity operating manual** designed so **lower-performance / smaller LLMs** (e.g., Gemini Flash-Lite, Claude Haiku, GPT-4o-mini, Qwen 14B/32B, Llama 8B/70B) can consistently produce:

1. **ByteByteGo-grade animated pictorial architecture diagrams** with zero overlapping nodes or broken arrows.
2. **High-retention 9:16 Reels / YouTube Shorts animations** from the exact same data file.
3. **Google-friendly, high-E-E-A-T, non-thin SEO pages** (1,300+ words, structured comparison tables, capacity math, FAQs, and JSON-LD) that automatically pre-render into static HTML and enter `sitemap.xml`.

**Golden Rule for Small Models:** You do **NOT** write React components, CSS, SVG paths, HTML, or XML. You ONLY create **one TypeScript data file** (`src/hld/lessons/<slug>.ts`) conforming strictly to [`HldLesson`](../../src/hld/types.ts), register it in **one line**, and run `npm run validate:hld && npm run build`.

---

## 2. Exact 7-Step Creation SOP (Step 0 & Anti-Duplication Are Mandatory)

Follow these steps in strict order for every new lesson or System Design Workflow. **`npm run validate:hld` will fail if Step 0 or anti-duplication checks are skipped.**

0. **Check for Existing Similar Lesson + Run Keyword Brief (MANDATORY PREREQUISITE):**
   - **Anti-Duplication Rule (Zero Similar Lessons Across Site):** Before creating a new file, inspect `src/hld/lessons/index.ts` and `CURRICULUM_ROADMAP.md`. If a similar lesson already exists on `/hld/` (for example, `design-url-shortener`, `design-a-rate-limiter`, `design-realtime-chat-system`, `kafka-architecture-partitions`), **upgrade that existing file in-place** (keeping its canonical `/hld/<slug>` URL!) rather than creating a second page on the same topic.
   - Check if `content-ops/hld/briefs/<slug>.json` already exists.
   - If not, harvest live Google + YouTube suggestions (and optional Keyword Planner CSV / DataForSEO volume):
     ```bash
     npm run research:hld -- --slug <slug> --seed "<primary search query>"
     ```
   - Finalize the brief in `content-ops/hld/briefs/<slug>.json`:
     - Lock in the highest-volume `primaryKeyword` (must be unique across all `/hld/` pages) and exact `slug`.
     - List **8–12 `mandatoryEntities`** (LSI / co-occurring protocols, algorithms, failure modes, and real tools expected by Google, YouTube transcripts, and LLM Query Fan-Out).
     - List **5+ `fanOutQuestions`** (real People Also Ask + LLM sub-questions).
1. **Verify roadmap alignment & track** in [`CURRICULUM_ROADMAP.md`](./CURRICULUM_ROADMAP.md):
   - Core building blocks use `track: 'concept-lesson'` (default), `diagram.layout: 'standard'` (`960×500`, 5–8 nodes), and `LESSON_TEMPLATE.ts.txt`.
   - End-to-end system design workflows use `track: 'system-design-workflow'`, `systemDesignCategory` (one of the 9 official categories below), `diagram.layout: 'workflow'` (`1120×760`, 8–22 nodes), and [`WORKFLOW_TEMPLATE.ts.txt`](./WORKFLOW_TEMPLATE.ts.txt).
   - **All pages publish under `/hld/<slug>`** — never invent a second top-level route prefix.
2. **Copy the matching template** ([`LESSON_TEMPLATE.ts.txt`](./LESSON_TEMPLATE.ts.txt) or [`WORKFLOW_TEMPLATE.ts.txt`](./WORKFLOW_TEMPLATE.ts.txt)) to `src/hld/lessons/<slug>.ts` (or open the existing file to upgrade in-place).
3. **Write the lesson directly against the brief (and reference Notion HLD diagram when building a workflow):**
   - Include `brief.primaryKeyword` naturally in `title`/`seo.metaTitle` and `seo.metaDescription`.
   - Cover **≥80% (target 100%)** of `brief.mandatoryEntities` naturally across diagram nodes, notes, workflow flows, steps, deep dive, comparison table, and FAQs.
   - Answer every `brief.fanOutQuestions` item cleanly in Deep Dive or FAQs.
   - For `system-design-workflow` pages, populate `workflowFlows` (color-coded numbered paths like `W1–W8`, `R1–R9`, `A1–A4`, `E1–E2`), `node.note` callouts on key components, and `failureModes` (`>= 4` concrete failure scenarios + mitigations).
   - Follow ALL rules in Sections 3–8 below (zero placeholders, human concise tone, pre-computed coordinates).
4. **Register the lesson & generate its WebP/PNG flow infographic:**
   - Import the exported `HldLesson` object in [`src/hld/lessons/index.ts`](../../src/hld/lessons/index.ts) and add it to `hldLessons` (if new).
   - Ensure the attached WebP/PNG architecture flow infographic exists at `public/assets/hld/<slug>-infographic.(webp|png)`:
     ```bash
     npm run infographics:hld -- --slug <slug>
     ```
   - Update its status in `CURRICULUM_ROADMAP.md` to `published`.
5. **Run the automated verification gate:**
   ```bash
   npm run validate:hld && npm run build
   ```
   - Validator automatically verifies: keyword brief exists, unique `primaryKeyword` (no duplicate topics), primary keyword placement, **≥80% LSI entity coverage**, **WebP/PNG infographic exists with SEO alt text**, zero SVG node overlaps, valid `workflowFlows`/`failureModes` references, human cadence (`<= 3` em-dashes, zero AI clichés), and density.
   - Confirm `dist/hld/<slug>/index.html` and `dist/sitemap.xml` built cleanly.
   - **Never commit directly to `main`** unless the repository owner explicitly instructs you to. Work on a feature branch (e.g., `content/hld-<slug>`).

---

## 3. Strict Schema & Quantitative Constraints (Enforced by `scripts/validate-hld.mjs`)

Every constraint below is **hard-checked by the automated validator**. Violating any rule will fail the build.

| Field | Exact Constraint | Notes |
|---|---|---|
| `slug` | Lowercase kebab-case `^[a-z0-9]+(-[a-z0-9]+)*$` | Must be unique across all lessons and match filename `<slug>.ts`. |
| `lessonNumber` | Unique positive integer | Must match `CURRICULUM_ROADMAP.md`. |
| `moduleId` | One of `'fundamentals' \| 'scaling' \| 'storage' \| 'reliability' \| 'messaging' \| 'case-studies'` | Exact string match (workflows typically use `'case-studies'` or their primary domain module). |
| `track` | `'concept-lesson'` (default) or `'system-design-workflow'` | Separates Core HLD Lessons from 9-category System Design Workflows inside `/hld/`. |
| `systemDesignCategory` | Required when `track === 'system-design-workflow'`: `'read-heavy-systems' \| 'event-driven-systems' \| 'async-jobs-workers' \| 'distributed-storage' \| 'transactional-systems' \| 'batch-data-pipelines' \| 'realtime-collaborative' \| 'media-streaming' \| 'agentic-ai-systems'` | Matches the 9 System Design Workflow categories on `/hld/`. |
| `difficulty` | One of `'Beginner' \| 'Intermediate' \| 'Advanced'` | Exact string match. |
| `title` | 30–65 characters | Clear, concrete H1 containing the core concept. |
| `subtitle` | 85–155 characters | Explains concrete mechanism + benefit (not vague hype). |
| `summary` | 45–80 words | Concise executive summary rendered in DOM and `HowTo` JSON-LD. |
| `seo.metaTitle` | **45–65 characters** | Must include primary keyword + `| Kshitij` suffix. |
| `seo.metaDescription` | **135–165 characters** | Must include primary keyword + concrete hook (animated, math, trade-offs). |
| `seo.primaryKeyword` | Unique target phrase | Must be unique site-wide and appear in `title`/`metaTitle` AND `metaDescription`. |
| `seo.secondaryKeywords` | **4–6 distinct phrases** | Long-tail search queries (e.g., `"token bucket vs leaky bucket"`). |
| `seo.publishedAt` / `updatedAt` | `YYYY-MM-DD` | Valid ISO calendar date. |
| `seo.readingTimeMinutes` | Integer `7–14` | Roughly `Math.ceil(totalWords / 180)`. |
| `reel.hook` | **5–11 words** | High-curiosity, specific pain/number hook for first 3 seconds. |
| `reel.tag` | Max 20 chars | Format: `HLD VISUAL · 04` (match `lessonNumber`). |
| `reel.cta` | Max 65 chars | Always end with `ikshitij.com/hld`. |
| `reel.accent` | `'emerald' \| 'blue' \| 'amber' \| 'rose'` | Match module mood. |
| `diagram.layout` | `'standard'` (default) or `'workflow'` | Required `'workflow'` (`1120×760`) for `system-design-workflow` lessons. |
| `diagram.nodes` | Standard: **5–8 nodes** · Workflow: **8–22 nodes** | Multi-tier workflows model full Clients → Edge → Application → Data → Async tiers. |
| `diagram.nodes[].label` | **Max 18 characters** | Prevents horizontal overflow inside SVG node cards. |
| `diagram.nodes[].sublabel` | **Max 22 characters** | Short technical spec (e.g., `In-Memory · ~1ms`, `L7 Proxy`). |
| `diagram.nodes[].note` | Optional concise callout | Shown as an amber Architecture Note when clicked (TTL, RF, lease size, hit ratio). |
| `diagram.edges` | Standard: **4–9** · Workflow: **8–32** | Every `from` and `to` MUST exist in `diagram.nodes`. Set `flowId` and `tone` on workflow edges. |
| `workflowFlows` | Required for workflows (`≥ 2` flows) | Named color-coded paths (e.g., Write `W1–W8`, Read `R1–R9`, Analytics `A1–A4`, Expiry `E1–E2`) with hover spotlight + step jump. |
| `failureModes` | Required for workflows (`≥ 4` rows) | Component failure scenario + production mitigation matrix. |
| `steps` | **4 to 8 steps** (sweet spot: **5 or 6**) | Sequential `stepNumber` `1..N`. |
| `steps[].reelCaption` | **Max 16 words** (target: 8–13 words) | Short, punchy subtitle readable on a phone screen in 2 seconds. |
| `steps[].reelDurationSec` | **3.5 to 7.0** | Total sum across all steps MUST be **22–45 seconds**. |
| `steps[].explanation` | **35–65 words** | Direct, concrete, short sentences explaining *what happens* and *why*. |
| `steps[].takeaway` | **10–22 words** | One crisp engineering rule-of-thumb. |
| `steps[].metrics` | **Exactly 4 metrics** (min 3, max 4) | Must dynamically change across steps to show architectural impact! |
| `steps[].nodeBadges[id].text` | **Max 18 characters** | Crisp status pill (e.g., `CACHE MISS`, `429 BLOCKED`, `CPU 98%`). |
| `steps[].packets[].label` | **Max 18 characters** | Crisp traveling pill (e.g., `GET /sku`, `200 OK`, `EVALSHA -1`). |
| **Total Prose Word Count** | **≥ 650 words** (Standard target **850–1,450**, Workflow target **1,100–1,950**) | Thorough coverage with zero fluff padding (warns above 1,650 / 2,200). |
| `deepDive` | **3 sections** (min 2) | Include at least 1 real `codeSnippet` (Go, SQL, Lua, HTTP, YAML, or Pseudocode). |
| `capacityMath` | **≥ 3 assumptions, ≥ 3 calculations** | Concrete back-of-the-envelope numbers (QPS, RAM, bandwidth, latency). |
| `comparison` | **4–5 columns, 4–5 rows** | Every row MUST have the exact same length as `columns`. |
| `cheatSheet` | `≥2 whenToUse`, `≥2 whenToAvoid`, `6 keyNumbers`, `≥3 commonMistakes` | Crisp interview revision bullets. |
| `quiz` | **2–3 scenario questions** | Exactly **4 options** per question; `explanation` **≥ 15 words**. |
| `faqs` | **5–6 Q&A pairs** | Each answer **18–50 words**, direct answer in sentence 1! |
| `relatedSlugs` | 2–3 published lesson slugs | Must point to real slugs in `src/hld/lessons/index.ts`. |

---

## 4. Deterministic Coordinate Grids (ZERO Node Overlaps!)

Small models frequently fail when inventing raw `(x, y)` coordinates from scratch. **NEVER invent random coordinates.** Pick ONLY from the pre-verified collision-free slot tables below!

### 4.1 Standard Landscape Canvas (`viewBox="0 0 960 500"`, Card = `144×72`)

Safe Bounds: `x ∈ [75, 885]`, `y ∈ [60, 445]`. Minimum separation: `|dx| ≥ 146` OR `|dy| ≥ 76`.

#### Pattern A: 4-Column Left-to-Right Flow (Best for 6–8 nodes)
| Slot Name | `(x, y)` | Typical Role |
|---|---|---|
| `L4-C1-TOP` | `{ x: 115, y: 155 }` | Primary Client / Legit Users |
| `L4-C1-MID` | `{ x: 115, y: 250 }` | Single Client / Browser |
| `L4-C1-BOT` | `{ x: 115, y: 345 }` | Secondary Client / Bots / Mobile |
| `L4-C2-TOP` | `{ x: 345, y: 145 }` | DNS / Edge / WAF |
| `L4-C2-MID` | `{ x: 345, y: 250 }` | CDN / API Gateway |
| `L4-C2-BOT` | `{ x: 345, y: 355 }` | Load Balancer / Auth |
| `L4-C3-TOP` | `{ x: 585, y: 145 }` | App Service 1 / Redis Limiter |
| `L4-C3-MID` | `{ x: 585, y: 250 }` | Stateless App Pool / Broker |
| `L4-C3-BOT` | `{ x: 585, y: 355 }` | Worker / Rules Store / Queue |
| `L4-C4-TOP` | `{ x: 825, y: 145 }` | Redis Cache / Primary DB |
| `L4-C4-MID` | `{ x: 825, y: 250 }` | Secondary Store / Replica |
| `L4-C4-BOT` | `{ x: 825, y: 355 }` | PostgreSQL / Object Storage / DLQ |

**Matching 3-Zone Rectangles for Pattern A:**
- Zone 1 (Edge/Gateway): `{ x: 245, y: 34, width: 200, height: 432 }`
- Zone 2 (Compute/Core): `{ x: 485, y: 34, width: 200, height: 432 }`
- Zone 3 (Data/Storage): `{ x: 725, y: 34, width: 210, height: 432 }`

#### Pattern B: Center Ring / Hub Topology (Best for Consistent Hashing, Consensus, Sharding)
- Left Column (`x: 145`): `y: 165` and `y: 345`
- Center Ring Overlay: `centerX: 495, centerY: 255, radius: 122` (Keep zone `x: 300, y: 36, width: 390, height: 428` free of node cards!)
- Right Column (`x: 825`): `y: 125`, `y: 255`, `y: 385`

---

### 4.2 System Design Workflow Canvas (`layout: 'workflow'`, `viewBox="0 0 1120 760"`, Card = `156×56`)

Safe Bounds: `x ∈ [82, 1038]`, `y ∈ [46, 724]`. Minimum separation: `|dx| ≥ 158` OR `|dy| ≥ 60`.
Mirrors the 5-tier horizontal architecture layout (`Clients → Edge → Application → Data → Async`).

#### Pattern W: 5-Tier Multi-Path Architecture Grid (Best for 10–20 nodes)

| Tier Zone | Zone Box `{ x, y, width, height, tone }` | Row `y` | Collision-Free `x` Slots (Pick up to 6 per row) |
|---|---|---|---|
| **Tier 1: CLIENTS** | `{ x: 360, y: 16, width: 400, height: 102, tone: 'zinc' }` | `y: 76` | Center `560`, or Dual `460` / `660` |
| **Tier 2: EDGE** | `{ x: 24, y: 136, width: 1072, height: 126, tone: 'blue' }` | `y: 208` | 5-col: `130, 345, 560, 775, 990` (gap `215px`) |
| **Tier 3: APPLICATION** | `{ x: 24, y: 280, width: 1072, height: 126, tone: 'emerald' }` | `y: 352` | 4-col: `180, 433, 686, 940` OR 5-col: `130, 345, 560, 775, 990` |
| **Tier 4: DATA** | `{ x: 24, y: 424, width: 1072, height: 126, tone: 'amber' }` | `y: 496` | 4-col: `180, 433, 686, 940` OR 5-col: `130, 345, 560, 775, 990` |
| **Tier 5: ASYNC & OPS** | `{ x: 24, y: 568, width: 1072, height: 168, tone: 'cyan' }` | `y: 636` (or `y: 626` + `y: 696` dual-row) | 5-col: `130, 345, 560, 775, 990` OR 6-col (`dx=174`): `120, 294, 468, 642, 816, 990` |

> **Geometry Tip:** Every horizontal slot gap above is `≥ 174px` (well above the `158px` validator threshold), and every tier vertical gap is `132–144px` (well above `60px`). Zero overlaps guaranteed!

---

### 4.3 Vertical 9:16 Reel Canvas (`viewBox="0 0 540 620"`, Card = `128×66`)

Safe Bounds: `x ∈ [72, 468]`, `y ∈ [52, 578]`. Minimum separation: `|dx| ≥ 126` OR `|dy| ≥ 68` (enforced for `standard` lessons).
Flow runs **TOP → BOTTOM** in Reel mode so phone viewers read naturally downward!

#### Reel Pattern A: 4-Row Top-to-Bottom Stack (6–8 nodes)
| Slot Name | `(x, y)` | Matching Reel Zone |
|---|---|---|
| `R-ROW1-CENTER` | `{ x: 270, y: 68 }` | *(No zone or top client band `y: 18, h: 100`)* |
| `R-ROW1-LEFT` / `RIGHT` | `{ x: 140, y: 74 }` / `{ x: 400, y: 74 }` | Zone 1: `{ x: 24, y: 18, width: 492, height: 112 }` |
| `R-ROW2-LEFT` / `RIGHT` | `{ x: 140, y: 196 }` / `{ x: 400, y: 196 }` | Zone 2: `{ x: 24, y: 142, width: 492, height: 112 }` |
| `R-ROW3-LEFT` / `RIGHT` | `{ x: 140, y: 350 }` / `{ x: 400, y: 350 }` | Zone 3: `{ x: 24, y: 276, width: 492, height: 136 }` |
| `R-ROW4-LEFT` / `RIGHT` | `{ x: 140, y: 516 }` / `{ x: 400, y: 516 }` | Zone 4: `{ x: 24, y: 434, width: 492, height: 158 }` |
| `R-ROW4-3COL` | `x: 105`, `x: 270`, `x: 435` at `y: 536` | *(Use for 3 bottom shards/DBs — gap is 165px, zero overlap!)* |

#### Reel Pattern B: Ring Topology (Consistent Hashing / Quorum)
- Top Row (`y: 78`): `x: 145` and `x: 395`
- Center Ring Overlay: `reelCenterX: 270, reelCenterY: 316, reelRadius: 102` (Zone `x: 24, y: 152, width: 492, height: 320`)
- Bottom Row (`y: 546`): `x: 120`, `x: 270`, `x: 420`

---

## 5. Pictorial Component Icon Dictionary (`NodeIconType`)

Use **ONLY** these 25 exact icon strings:

| Icon Value | Visual Pictogram | Use For |
|---|---|---|
| `'browser'` | Browser window with traffic lights | Web client, desktop user |
| `'mobile'` | Smartphone frame | iOS/Android mobile shopper/user |
| `'users'` | Multi-user silhouette group | Web / mobile / API clients tier |
| `'dns'` | Globe + check badge | DNS resolver, GeoDNS, Route 53 |
| `'cdn'` | Radial edge PoP nodes | Cloudflare, CloudFront, Fastly edge |
| `'load-balancer'` | Traffic splitter arrows | L4/L7 Load Balancer, Envoy, NGINX, ALB |
| `'api-gateway'` | Vertical gate + pass-through | Kong, API Gateway, BFF |
| `'server'` | Stacked 2U rack servers | Stateless Web/App Server Pool |
| `'microservice'` | 3D isometric service cube | Domain microservice (Order, Feed, Chat, KGS) |
| `'cache'` | Lightning RAM box | Redis, Valkey, Memcached, L1 LRU |
| `'database'` | Classic 3-ring cylinder | PostgreSQL, MySQL, Cassandra, MongoDB |
| `'replica'` | Dual synced cylinders | Read Replica, Standby DB |
| `'coordinator'` | 3-node consensus mesh | ZooKeeper, etcd, Consul leases |
| `'queue'` | Partitioned message slots | Kafka, RabbitMQ, SQS, Kinesis |
| `'worker'` | Spinning processor gear | Async Consumer, Expiry/Background Worker |
| `'stream-processor'` | Parallel wave streams | Apache Flink, Spark Streaming, Kafka Streams |
| `'analytics-db'` | Columnar bar chart box | ClickHouse, BigQuery, Druid, Pinot |
| `'dashboard'` | Split chart monitor | Grafana, Kibana, Stats API UI |
| `'rate-limiter'` | Shield with gate | Rate Limiter Middleware |
| `'token-bucket'` | Bucket with dripping tokens | Redis Token Bucket / Leaky Bucket |
| `'firewall'` | Shield block | WAF, Bot Traffic, DDoS Attacker |
| `'storage'` | Layered object vault | Amazon S3, GCS, Blob Storage |
| `'monitor'` | Heartbeat pulse screen | Prometheus, Datadog, Circuit Monitor |
| `'llm'` | Sparkle compute chip | LLM Inference, Agent Runtime, Embeddings |
| `'search'` | Magnifying lens | Elasticsearch, OpenSearch, Trie, Vector DB |

---

## 6. ByteByteGo Visual Storytelling & Animation Arc

Every lesson MUST tell a **5-to-6-step visual story with rising tension and measurable resolution**. Do NOT write flat "definition slides."

### Mandatory Story Arc
1. **Step 1 — Baseline OR Painful Problem (Red/Amber Tension):** Show what breaks at scale (e.g., 75% cache miss flood, 40K bot flood, cold 380ms round trip, DB lock contention). Metrics MUST show `trend: 'bad'` or `'warn'`.
2. **Step 2 — Introduce the Core Mechanism (Blue/Emerald):** Activate the key architectural component (Hash Ring, Redis Lua, CDN Edge, Kafka Partition). Highlight `activeEdges` and send 1–3 labeled packets.
3. **Step 3 — Trace the Happy Path in Detail:** Show exact request/data routing with crisp packet pills (`GET /sku`, `EVALSHA -1`, `CW → S1`). Metrics improve visibly (`trend: 'good'`).
4. **Step 4 — Stress Test / Failure Mode:** Trigger a real failure (node crash, cache miss, bot spike, consumer lag, network partition) using `nodeStates[id] = 'error'` and red/amber `nodeBadges`.
5. **Step 5 (and optional Step 6) — Production Resilience & Scaled Steady State:** Show the senior-level safeguard (Virtual Nodes, Fail-Open + Local Fallback, Single-Flight Coalescing, Brotli + Warm Pool) returning metrics to green `99.99%` / `<45ms`.

### Color Semantics (Consistent Across Every Lesson)
- **`emerald`**: Healthy, allowed `200 OK`, cache hit, active happy-path packet, protected DB.
- **`blue`**: Lookup/routing metadata, DNS query, L7 proxy, secondary balanced shard.
- **`amber`**: Warning, cache miss, warm-up phase, failover redirect, fallback mode.
- **`rose`**: Error, crash/offline, `429` blocked, `503` timeout, CPU `100%`, bot flood.
- **`zinc`**: Neutral/idle metadata, protected/untouched standby node.

### Animation Cleanliness Rules
- Keep **1 to 4 packets** per step (never 8 chaotic dots flying everywhere).
- Stagger `delaySec` (`0`, `0.4`, `0.8`, `1.2`) along multi-hop paths so viewers' eyes follow the causal chain A → B → C!
- Dim unrelated nodes with `nodeStates[id] = 'dimmed'` during early steps to focus attention like ByteByteGo spotlights.

---

## 7. 9:16 Reels & YouTube Shorts Production Rules

Every lesson is dual-purpose: interactive web lesson + vertical short-form video.

1. **The 3-Second Hook (`reel.hook`):**
   - MUST be 5–11 words.
   - Use concrete stakes, numbers, or "Why X Breaks" tension.
   - Good: `"Why One Dead Redis Node Crashes Your Entire DB"`
   - Good: `"How One Bot Script Takes Down a 100K RPM API"`
   - Bad: `"Understanding Distributed Caching Systems"` *(boring, zero scroll-stop power)*
2. **Per-Step Captions (`step.reelCaption`):**
   - Max 16 words (ideal: 9–13 words).
   - Spoken conversational voice, active verbs, concrete numbers (`"Next 10,000 users hit Redis in 1ms — PostgreSQL stays idle."`).
3. **Total Runtime Budget:**
   - Sum of `reelDurationSec` across all steps: **24 to 45 seconds**.
   - Never exceed 55 seconds (Reels/Shorts retention cliff).
4. **Downstream Video Pipeline Integration (No Website UI):**
   - The public `/hld/` web UI intentionally stays minimal with **no** Reel Studio buttons or modals.
   - Instead, `reel`, `diagram.nodes[].reelPos`, `diagram.zones[].reel`, `steps[].reelCaption`, and `steps[].reelDurationSec` remain strict required fields on every `HldLesson` object (and `HldDiagramSvg` accepts `mode="reel"`) so a future standalone video pipeline (Remotion, Playwright, or FFmpeg) can deterministically batch-render 1080×1920 vertical Reels/Shorts directly from `src/hld/lessons/*.ts`.

---

## 8. Human Writing Voice, Knowledge Density & Google SEO Rules

Google rewards thorough, first-principles technical depth — **not** bloated word counts. Write like a senior engineer explaining a system to a teammate on a whiteboard. Every sentence must carry concrete information.

1. **Knowledge Density Over Word Count:**
   - Hard validator floor: **650 words** (just to ensure the topic is covered thoroughly across steps, deep dive, math, comparison, cheat sheet, and FAQs).
   - **Sweet spot: 850–1,400 tight, high-signal words.** The validator warns above `1,650` words to stop models from padding prose with filler!
   - Prefer short sentences (10–20 words). Cut every throat-clearing intro ("Let us examine...", "To understand X, we must first...").
2. **Real Engineering Substance (E-E-A-T):**
   - Cover the *full* topic thoroughly: happy path, exact failure modes, production tools (Envoy, PgBouncer, Valkey, Cloudflare, Debezium, MurmurHash3), concrete numbers (`0.6ms`, `16,384 slots`, `~160 bytes/key`, `1 RTT`), capacity math, and trade-offs.
   - Answer FAQs directly in Sentence 1 (20–45 words total). No fluff preambles.
3. **Human Cadence & Anti-AI Guardrails (Auto-Enforced by Validator):**
   - **Max 3 em-dashes (`—`) across the entire lesson's prose.** Use periods, commas, or colons instead — excessive em-dashes are the #1 tell of AI-generated copy.
   - **Forbidden robotic / AI-slop phrases (auto-rejected):**
     - `"in today's"` / `"delve into"` / `"game-changer"` / `"revolutionize"`
     - `"it is important to note"` / `"crucial to understand"` / `"serves as a"`
     - `"moreover,"` / `"furthermore,"` / `"notably,"` / `"seamlessly"`
     - `"tapestry"` / `"ever-evolving landscape"` / `"unlock the power of"` / `"in conclusion,"`
4. **Structured Featured-Snippet Targets:**
   - Include a crisp **Capacity Math** block (3+ assumptions, 3+ formulas).
   - Include a **Comparison Table** (`4–5 columns × 4–5 rows`).
   - Include **5–6 FAQs** answering real search queries directly.
5. **Internal Linking Cluster:**
   - Set `relatedSlugs` to 2–3 closely related **already-published** lessons.

---

## 9. Post-Generation Quality Gate Checklist

Before opening a PR or committing on a branch, verify:

- [ ] `npm run validate:hld` exits with code `0` and zero errors.
- [ ] `npm run build` exits with code `0`.
- [ ] `dist/hld/<slug>/index.html` exists and contains:
  - [ ] Unique `<title>` matching `seo.metaTitle`
  - [ ] Unique `<link rel="canonical" href="https://ikshitij.com/hld/<slug>" />`
  - [ ] Valid `<script type="application/ld+json">` with `TechArticle`, `HowTo`, `BreadcrumbList`, and `FAQPage`
  - [ ] Complete visible HTML transcript for all steps, deep dive, table, and FAQs
- [ ] `dist/sitemap.xml` includes `https://ikshitij.com/hld/<slug>`.
- [ ] No files from `content-ops/` were copied into `dist/`.
