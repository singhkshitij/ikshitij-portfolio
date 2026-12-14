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
   - **Always commit and push validated changes directly to `main`** (only after `npm run validate:hld && npm run build` exits with code `0`).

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
| `diagram.nodes` | Standard: **5–8 nodes** · Workflow: **8–22 nodes** | Workflows use causal left-to-right flow layout (Pattern F) with original datastore icons. |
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

Safe Bounds: `x ∈ [82, 1038]`, `y ∈ [46, 724]`. Minimum separation: `|dx| ≥ 158` OR `|dy| ≥ 60` (aim for `dx ≈ 210–220px`, `dy ≥ 74px`).

**CRITICAL ARCHITECTURAL LEARNING — Causal HLD Flow Diagram (NEVER Stack Rigid Infra Layers):**
Do **NOT** dump components into 5 horizontal infrastructure-layer boxes (`Clients` / `Edge` / `Application` / `Data` / `Async`). Stacked infra layers force long diagonal crossing arrows and backward jumps.
Instead, organize the `1120×760` canvas as a **causal left-to-right branching HLD flow diagram** grouped by **request/data flows**, with shared datastores anchored along the right spine (`x ≈ 960–990`):

#### Pattern F: Causal Left-to-Right HLD Flow Layout (Gold Standard — see `design-url-shortener.ts`)

| Flow Zone | Zone Box `{ x, y, width, height, tone }` | Node Placement Strategy | Collision-Free `x` / `y` Coordinates |
|---|---|---|---|
| **Entry Actor(s) (Left Spine)** | *(Unboxed free left entry, or narrow left band `x: 24, w: 180`)* | Place `Clients` / `Producers` / `Alice & Bob` on far left branching right into primary flows | `x: 105, y: 250` (single entry) or `y: 150` / `y: 350` (dual entry) |
| **Top Flow Band** (`WRITE / PRODUCE / CONTROL FLOW`) | `{ x: 222, y: 16, width: 874, height: 224, tone: 'blue' }` | Primary write/control chain left→right along `y: 152`; helper/safety/coordinator branches above at `y: 66–78` and storage below at `y: 192` | Main row `y: 152`: `x = 315, 535, 755` · Right stack `x = 990`: `y = 78` & `y = 192` · Upper branch: `(535, 66)` |
| **Middle Flow Band** (`READ / DELIVERY / CONSUME FLOW`) | `{ x: 24, y: 318, width: 1072, height: 228, tone: 'emerald' }` | Hot path left→right (`DNS → CDN → WAF → LB` along `y: 386`), dropping into serving compute (`y: 498`) and shared right-spine datastores (`x: 990`) | Top row `y: 386`: `x = 115, 330, 545, 760, 990` · Bottom row `y: 498`: `x = 240, 460, 670, 990` |
| **Bottom Flow Band** (`ASYNC ANALYTICS, BATCH, EXPIRY & OPS`) | `{ x: 24, y: 564, width: 1072, height: 178, tone: 'cyan' }` | Async streaming pipeline left→right (`Kafka → Flink → ClickHouse → Grafana` at `y: 682`), metrics branch (`Prometheus` at `y: 608`), right-side maintenance worker (`x: 990, y: 656`) reaching up into cache/DB | Bottom row `y: 682`: `x = 125, 335, 545, 760` · Upper metric branch: `(760, 608)` · Right worker: `(990, 656)` |

#### Mandatory Visual & Edge-Routing Learnings (Prevent Overlapping Arrows & Clipped Labels)
1. **Left-to-Right Causality First:** Every primary hop (`W1→W2→W3`, `R1→R2→R3→R4`, `A1→A2→A3`) must move left-to-right or cleanly top-to-bottom. Avoid backward right-to-left edges except explicit return/cache-fill arcs (`curve` bent cleanly outside the row).
2. **Short Edge Labels on Adjacent Horizontal Hops:** When adjacent nodes have `dx ≈ 215px` (card width `156px`, clear gap `59px`), keep edge labels **≤ 9–10 characters** (`"R2 Edge"`, `"R3 Miss"`, `"W1 POST"`, `"A4 Stats"`, `"C2 Fetch"`). Longer labels overflow onto adjacent card borders in single-flow filter view!
3. **Never Cross Straight Through an Intermediate Node:** If an edge connects non-adjacent nodes (e.g., `Expiry Worker` at `(990, 656)` bypassing `Redis` at `(990, 498)` to reach `Cassandra` at `(990, 386)`), set an explicit `curve` (e.g., `curve: -228` or `±70..±160`) so the bezier arcs cleanly around the intermediate card.
4. **Shared Datastores on the Right Spine:** Anchor shared stores (`Redis`, `Cassandra`, `Postgres`, `S3`) at `x: 990` (or `x: 820–990`) so Write, Read, and Async/Expiry flows connect vertically into the exact same store without criss-crossing the center of the canvas.
5. **Original Datastore Icons Required:** Whenever a node is a concrete datastore, broker, or engine (Redis, PostgreSQL, MySQL, Cassandra, Kafka, ClickHouse, S3, Elasticsearch, MongoDB, DynamoDB, etcd, ZooKeeper, Flink, Spark, Prometheus, Grafana), **ALWAYS use its exact original brand icon** from Section 5.1 instead of generic `'database'` or `'cache'`.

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

Use **ONLY** these **41 exact icon strings** (16 original brand datastore/engine icons + 25 generic architectural icons).

### 5.1 Original Brand Datastore & Data-Engine Icons (PREFERRED whenever naming a real datastore/tool)

| Icon Value | Brand Mark | Always Use For |
|---|---|---|
| `'redis'` | Red stacked isometric cubes + white glyphs | Redis Cluster, Valkey, Redis Cache, Redis ZSET, Redis Lua Bucket |
| `'postgresql'` | Slonik blue elephant | PostgreSQL, Rules DB (Postgres), Aurora Postgres, Key DB (Postgres) |
| `'mysql'` | Teal Sakila dolphin + orange arc | MySQL, Vitess, Key & Account DB (MySQL) |
| `'cassandra'` | Cyan/blue stylized eye + lashes | Apache Cassandra, ScyllaDB, Wide-Column URL/Chat/History Store |
| `'kafka'` | Connected-node K emblem | Apache Kafka, Redpanda, Partitioned Commit Log / Broker |
| `'clickhouse'` | Red-footed + 4 yellow columnar bars | ClickHouse, OLAP Analytics DB |
| `'s3'` | AWS green 3D storage bucket | Amazon S3, Tiered Storage (S3), Snapshot Lake, Blob Store |
| `'elasticsearch'` | Multi-color Elastic arcs | Elasticsearch, OpenSearch, Fuzzy Search Fallback |
| `'mongodb'` | Dual-tone green leaf | MongoDB, DocumentDB |
| `'dynamodb'` | Blue cylinder + golden lightning bolt | Amazon DynamoDB |
| `'etcd'` | Blue hexagon + twin chevrons | etcd Config Push / Consensus Store |
| `'zookeeper'` | Amber-cyan quorum crown | Apache ZooKeeper Leases / Shard Map |
| `'flink'` | Coral-red curling squirrel | Apache Flink Stream Processor |
| `'spark'` | Orange 5-pointed star | Apache Spark Daily Batch Builder |
| `'prometheus'` | Orange-red flame circle | Prometheus Metrics Scraper |
| `'grafana'` | Orange spiral sun burst | Grafana Dashboards & Alerting |

### 5.2 Generic Infrastructure & Compute Icons (Use for non-datastore nodes or abstract stores)

| Icon Value | Visual Pictogram | Use For |
|---|---|---|
| `'browser'` | Browser window with traffic lights | Web client, desktop user |
| `'mobile'` | Smartphone frame | iOS/Android mobile shopper/user |
| `'users'` | Multi-user silhouette group | Web / mobile / API clients |
| `'dns'` | Globe + check badge | DNS resolver, GeoDNS, Route 53 |
| `'cdn'` | Radial edge PoP nodes | Cloudflare, CloudFront, Fastly edge |
| `'load-balancer'` | Traffic splitter arrows | L4/L7 Load Balancer, Envoy, NGINX, ALB |
| `'api-gateway'` | Vertical gate + pass-through | Kong, API Gateway, BFF |
| `'server'` | Stacked 2U rack servers | Stateless Web/App Server Pool, Chat Servers |
| `'microservice'` | 3D isometric service cube | Domain microservice (Order, Write, Redirect, KGS, Trie) |
| `'cache'` | Lightning RAM box | Abstract L1/LRU cache (use `'redis'` when Redis!) |
| `'database'` | Classic 3-ring cylinder | Abstract relational/NoSQL DB (prefer `'postgresql'`/`'mysql'`/`'cassandra'`/`'mongodb'`/`'dynamodb'`!) |
| `'replica'` | Dual synced cylinders | Read Replica, Standby DB, Failover Replica |
| `'coordinator'` | 3-node consensus mesh | Abstract consensus / KRaft controller (use `'zookeeper'`/`'etcd'` when named!) |
| `'queue'` | Partitioned message slots | Abstract queue / RabbitMQ / SQS / DLQ (use `'kafka'` when Kafka!) |
| `'worker'` | Spinning processor gear | Async Consumer, Expiry/Background Worker |
| `'stream-processor'` | Parallel wave streams | Abstract stream processor (use `'flink'`/`'spark'` when named!) |
| `'analytics-db'` | Columnar bar chart box | Abstract OLAP DB (use `'clickhouse'` when ClickHouse!) |
| `'dashboard'` | Split chart monitor | Abstract dashboard (use `'grafana'` when Grafana!) |
| `'rate-limiter'` | Shield with gate | Rate Limiter Middleware / Filter Service |
| `'token-bucket'` | Bucket with dripping tokens | Abstract Token Bucket / Local L1 Limiter |
| `'firewall'` | Shield block | WAF, Bot Traffic, DDoS Attacker |
| `'storage'` | Layered object vault | Abstract object/disk storage (use `'s3'` when S3!) |
| `'monitor'` | Heartbeat pulse screen | Abstract monitor / Push Gateway / Alerting (use `'prometheus'` when Prometheus!) |
| `'llm'` | Sparkle compute chip | LLM Inference, Agent Runtime, Embeddings |
| `'search'` | Magnifying lens | Abstract search / Trie / Vector DB (use `'elasticsearch'` when Elasticsearch!) |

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
