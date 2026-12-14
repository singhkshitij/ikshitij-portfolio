import type { HldLesson } from '../types';

export const whatHappensWhenYouTypeAUrlLesson: HldLesson = {
  slug: 'what-happens-when-you-type-a-url',
  lessonNumber: 1,
  moduleId: 'fundamentals',
  title: 'What Happens When You Type a URL in Your Browser?',
  subtitle:
    'Follow one HTTPS request from Enter key to painted pixel across DNS, TCP, TLS 1.3, CDN, load balancer, Redis, and PostgreSQL.',
  difficulty: 'Beginner',
  summary:
    'Trace what happens when you type a URL and press Enter: DNS lookup, TCP three-way handshake, TLS 1.3 at the CDN edge, L7 load balancing, Redis cache hit vs miss, PostgreSQL reads, and browser rendering with real latency numbers.',
  seo: {
    metaTitle: 'What Happens When You Type a URL? Visual HLD | Kshitij',
    metaDescription:
      'Step-by-step animated guide to what happens when you type a URL in your browser: DNS, TCP handshake, TLS 1.3, CDN, L7 load balancer, Redis, and Postgres.',
    primaryKeyword: 'what happens when you type a url',
    secondaryKeywords: [
      'what happens when you type a url in your browser',
      'what happens when you type a url and press enter',
      'DNS TCP TLS HTTP request flow',
      'web request lifecycle system design',
      'how the internet works system design',
    ],
    publishedAt: '2026-12-03',
    updatedAt: '2026-12-03',
    readingTimeMinutes: 6,
  },
  infographic: {
    src: '/assets/hld/what-happens-when-you-type-a-url-infographic.webp',
    alt: 'Flow diagram infographic of what happens when you type a URL: Browser to DNS Resolver (22ms), CDN Edge with TCP and TLS 1.3 (26ms), L7 Load Balancer over HTTP/2, App Servers, Redis Cache (1ms hit), and PostgreSQL DB (18ms miss)',
    caption: 'End-to-end web request flow from browser URL to Redis cache hit or PostgreSQL read, with typical latency at each hop.',
    width: 1376,
    height: 768,
  },
  reel: {
    hook: 'What Happens in 85ms When You Type a URL?',
    tag: 'HLD VISUAL · 01',
    cta: 'Interactive request diagram at ikshitij.com/hld',
    accent: 'emerald',
  },
  diagram: {
    ariaTitle: 'Animated system design diagram of what happens when you type a URL',
    ariaDescription:
      'Pictorial system design diagram tracing a browser URL request through DNS resolver, CDN edge, Layer-7 load balancer, application servers, Redis cache, and PostgreSQL database.',
    zones: [
      {
        id: 'edge-zone',
        label: 'EDGE & RESOLUTION',
        x: 225,
        y: 32,
        width: 210,
        height: 432,
        reel: { x: 24, y: 122, width: 492, height: 120 },
        tone: 'blue',
      },
      {
        id: 'compute-zone',
        label: 'ROUTING & COMPUTE',
        x: 470,
        y: 32,
        width: 215,
        height: 432,
        reel: { x: 24, y: 266, width: 492, height: 132 },
        tone: 'emerald',
      },
      {
        id: 'data-zone',
        label: 'CACHE & DATA TIER',
        x: 720,
        y: 32,
        width: 216,
        height: 432,
        reel: { x: 24, y: 422, width: 492, height: 162 },
        tone: 'amber',
      },
    ],
    nodes: [
      {
        id: 'client',
        label: 'Browser / App',
        sublabel: 'HTTPS Client',
        icon: 'browser',
        pos: { x: 105, y: 245 },
        reelPos: { x: 270, y: 66 },
        inspector: {
          role: 'Parses the URL, resolves DNS, runs the TCP/TLS handshake, fetches payloads, and renders the DOM.',
          examples: ['Chrome', 'Safari', 'iOS / Android'],
          bottleneck: 'Cold mobile connections burn 100–300ms on DNS, TCP, and TLS before the API even runs.',
          scalingTip: 'Use HTTP/3 (QUIC), keep-alive connections, and Brotli compression.',
        },
      },
      {
        id: 'dns',
        label: 'DNS Resolver',
        sublabel: 'Anycast · UDP 53',
        icon: 'dns',
        pos: { x: 330, y: 135 },
        reelPos: { x: 140, y: 186 },
        inspector: {
          role: 'Maps hostnames like api.shop.com to the nearest healthy edge IP address.',
          examples: ['Cloudflare 1.1.1.1', 'Route 53', 'Google DNS'],
          bottleneck: 'Low TTLs force frequent lookups. Uncached recursive resolution adds 25–100ms.',
          scalingTip: 'Use Anycast GeoDNS with 60–300s TTLs and health-checked failover.',
        },
      },
      {
        id: 'cdn',
        label: 'CDN Edge PoP',
        sublabel: 'TLS + Static Cache',
        icon: 'cdn',
        pos: { x: 330, y: 345 },
        reelPos: { x: 400, y: 186 },
        inspector: {
          role: 'Terminates TCP and TLS 10–15ms from the user, serves cached assets, and absorbs DDoS spikes.',
          examples: ['Cloudflare', 'Fastly', 'CloudFront'],
          bottleneck: 'Cache misses travel across the WAN to your origin region, inflating tail latency.',
          scalingTip: 'Turn on origin shielding and stale-while-revalidate for public catalog pages.',
        },
      },
      {
        id: 'lb',
        label: 'L7 Load Balancer',
        sublabel: 'Reverse Proxy',
        icon: 'load-balancer',
        pos: { x: 578, y: 155 },
        reelPos: { x: 140, y: 336 },
        inspector: {
          role: 'Acts as a reverse proxy inspecting HTTP paths and headers, running health checks, and routing to app pods.',
          examples: ['Envoy', 'NGINX', 'AWS ALB', 'HAProxy'],
          bottleneck: 'Naive round-robin keeps sending requests to a hung server unless health checks and timeouts are tight.',
          scalingTip: 'Run multi-AZ with least-outstanding-requests routing and graceful connection draining.',
        },
      },
      {
        id: 'app',
        label: 'App Server Pool',
        sublabel: 'Stateless Go / Node',
        icon: 'server',
        pos: { x: 578, y: 345 },
        reelPos: { x: 400, y: 336 },
        inspector: {
          role: 'Validates auth, runs business logic, queries Redis or PostgreSQL, and serializes JSON.',
          examples: ['Go Services', 'Node.js', 'Spring Boot'],
          bottleneck: 'Goroutine/thread pileups or exhausted DB connection pools during downstream slowdowns.',
          scalingTip: 'Keep servers stateless so autoscaling adds capacity in under 30 seconds.',
        },
      },
      {
        id: 'cache',
        label: 'Redis Cache',
        sublabel: 'In-Memory · ~1ms',
        icon: 'redis',
        pos: { x: 828, y: 155 },
        reelPos: { x: 140, y: 506 },
        inspector: {
          role: 'Serves hot key-value reads directly from RAM in ~1ms so PostgreSQL stays quiet.',
          examples: ['Redis Cluster', 'Valkey', 'Memcached'],
          bottleneck: 'Hot keys pegging one shard CPU, or mass TTL expiry causing a cache stampede.',
          scalingTip: 'Add TTL jitter, single-flight coalescing, and an L1 in-process LRU cache for hot keys.',
        },
      },
      {
        id: 'db',
        label: 'PostgreSQL DB',
        sublabel: 'Durable Disk · ~18ms',
        icon: 'postgresql',
        pos: { x: 828, y: 345 },
        reelPos: { x: 400, y: 506 },
        inspector: {
          role: 'Source of truth for ACID writes, durable WAL commits, and indexed relational queries.',
          examples: ['PostgreSQL', 'MySQL', 'Aurora'],
          bottleneck: 'Disk IOPS, row locks, and per-connection RAM make the DB the first tier to saturate.',
          scalingTip: 'Put PgBouncer in front, index hot filters, and offload reads to replicas.',
        },
      },
    ],
    edges: [
      { id: 'client-dns', from: 'client', to: 'dns', label: 'DNS Query', style: 'dashed', curve: -18, reelCurve: -14 },
      { id: 'client-cdn', from: 'client', to: 'cdn', label: 'HTTPS / TLS', curve: 18, reelCurve: 14 },
      { id: 'cdn-lb', from: 'cdn', to: 'lb', label: 'Origin Fetch', curve: -20, reelCurve: 0 },
      { id: 'lb-app', from: 'lb', to: 'app', label: 'HTTP/2 Proxy', curve: 0, reelCurve: 0 },
      { id: 'app-cache', from: 'app', to: 'cache', label: 'GET key', curve: -18, reelCurve: 0 },
      { id: 'app-db', from: 'app', to: 'db', label: 'SQL SELECT', curve: 0, reelCurve: 0 },
    ],
  },
  steps: [
    {
      id: 'step-dns',
      stepNumber: 1,
      title: '1. DNS resolution finds the nearest edge IP address',
      reelCaption: 'First, your browser asks DNS where api.shop.com lives.',
      reelDurationSec: 4.5,
      explanation:
        'After parsing the URL, the browser checks its DNS cache and OS resolver. On a miss, a recursive resolver (like 1.1.1.1) queries root, TLD, and authoritative servers. Anycast GeoDNS returns the closest healthy Edge PoP IP.',
      takeaway: 'Cached DNS takes under 1ms. A cold recursive lookup burns 20–60ms before TCP even starts.',
      nodeStates: {
        client: 'active',
        dns: 'active',
        cdn: 'dimmed',
        lb: 'dimmed',
        app: 'dimmed',
        cache: 'dimmed',
        db: 'dimmed',
      },
      nodeBadges: {
        dns: { text: '104.18.2.9', tone: 'blue' },
      },
      activeEdges: ['client-dns'],
      packets: [
        { id: 'p-dns-q', edgeId: 'client-dns', label: 'A api.shop.com?', tone: 'blue', durationSec: 1.6 },
        { id: 'p-dns-r', edgeId: 'client-dns', reverse: true, label: '104.18.2.9', tone: 'emerald', durationSec: 1.6, delaySec: 0.8 },
      ],
      metrics: [
        { label: 'Elapsed Time', value: '22 ms', delta: '+22ms DNS', trend: 'neutral' },
        { label: 'Round Trips', value: '1 RTT', delta: 'UDP 53', trend: 'neutral' },
        { label: 'Origin Load', value: '0%', delta: 'Untouched', trend: 'good' },
        { label: 'Protocol', value: 'DNS / DoH', delta: 'TTL 300s', trend: 'neutral' },
      ],
    },
    {
      id: 'step-tls-cdn',
      stepNumber: 2,
      title: '2. TCP three-way handshake and TLS 1.3 terminate at the CDN Edge',
      reelCaption: 'TCP and TLS 1.3 finish at a nearby CDN Edge, saving 100ms+.',
      reelDurationSec: 4.5,
      explanation:
        'The browser completes a TCP three-way handshake (SYN, SYN-ACK, ACK) and TLS 1.3 negotiation with a CDN Edge PoP 10–15ms away instead of crossing oceans. TLS 1.3 takes 1 RTT (0-RTT on resumed sessions). Static files and cached pages finish right here.',
      takeaway: 'Edge TLS turns a 180ms cross-continent handshake into a 25ms local one.',
      nodeStates: {
        client: 'active',
        dns: 'healthy',
        cdn: 'active',
        lb: 'dimmed',
        app: 'dimmed',
        cache: 'dimmed',
        db: 'dimmed',
      },
      nodeBadges: {
        cdn: { text: 'TLS 1.3 · EDGE', tone: 'emerald' },
      },
      activeEdges: ['client-cdn'],
      packets: [
        { id: 'p-tls-syn', edgeId: 'client-cdn', label: 'TLS 1.3 + GET', tone: 'emerald', durationSec: 1.7 },
      ],
      metrics: [
        { label: 'Elapsed Time', value: '48 ms', delta: '+26ms TCP+TLS', trend: 'good' },
        { label: 'Edge Distance', value: '12 ms RTT', delta: 'vs 140ms Origin', trend: 'good' },
        { label: 'Static Offload', value: '82%', delta: 'Served at Edge', trend: 'good' },
        { label: 'Handshake', value: '2 RTT total', delta: 'TCP + TLS 1.3', trend: 'good' },
      ],
    },
    {
      id: 'step-lb-routing',
      stepNumber: 3,
      title: '3. Dynamic API calls route through the L7 Load Balancer to app pods',
      reelCaption: 'Dynamic API calls bypass edge cache into the L7 Load Balancer.',
      reelDurationSec: 4.5,
      explanation:
        'Live inventory and user pricing cannot sit in public edge cache. The CDN forwards GET /api/v1/product/sku-42 over a warm HTTP/2 connection pool to your origin L7 Load Balancer (reverse proxy), which sends it to the least-busy healthy app pod.',
      takeaway: 'Keep-alive pools between CDN and origin avoid repeating TCP and TLS handshakes on every API call.',
      nodeStates: {
        client: 'healthy',
        dns: 'healthy',
        cdn: 'cached',
        lb: 'active',
        app: 'active',
        cache: 'idle',
        db: 'idle',
      },
      nodeBadges: {
        cdn: { text: 'DYNAMIC PASS', tone: 'amber' },
        lb: { text: 'LEAST-CONN', tone: 'blue' },
      },
      activeEdges: ['cdn-lb', 'lb-app'],
      packets: [
        { id: 'p-cdn-lb', edgeId: 'cdn-lb', label: 'GET /sku-42', tone: 'blue', durationSec: 1.5 },
        { id: 'p-lb-app', edgeId: 'lb-app', label: 'Pod #4', tone: 'emerald', durationSec: 1.4, delaySec: 0.6 },
      ],
      metrics: [
        { label: 'Elapsed Time', value: '62 ms', delta: '+14ms Origin', trend: 'neutral' },
        { label: 'Active Pods', value: '16 healthy', delta: '0 unhealthy', trend: 'good' },
        { label: 'App CPU', value: '34%', delta: 'Balanced', trend: 'good' },
        { label: 'Connection', value: 'Reused', delta: 'HTTP/2 Pool', trend: 'good' },
      ],
    },
    {
      id: 'step-cache-miss',
      stepNumber: 4,
      title: '4. Cold Redis cache miss falls back to PostgreSQL on SSD',
      reelCaption: 'First request misses Redis and queries PostgreSQL on disk.',
      reelDurationSec: 5,
      explanation:
        'The app checks Redis for product:sku-42 first (Cache-Aside). Redis returns nil in under 1ms. The app queries PostgreSQL through PgBouncer, runs a B-Tree primary key lookup (~18ms), and writes the result into Redis with a 5-minute TTL.',
      takeaway: 'An indexed SQL read (~18ms) is roughly 15–20x slower than an in-memory Redis read (~1ms).',
      nodeStates: {
        client: 'healthy',
        dns: 'healthy',
        cdn: 'healthy',
        lb: 'healthy',
        app: 'active',
        cache: 'warning',
        db: 'active',
      },
      nodeBadges: {
        cache: { text: 'CACHE MISS', tone: 'amber' },
        db: { text: 'INDEX SCAN 18ms', tone: 'rose' },
      },
      activeEdges: ['app-cache', 'app-db'],
      packets: [
        { id: 'p-miss', edgeId: 'app-cache', label: 'MISS (nil)', tone: 'amber', durationSec: 1.3 },
        { id: 'p-sql', edgeId: 'app-db', label: 'SELECT *', tone: 'rose', durationSec: 1.8, delaySec: 0.5 },
        { id: 'p-row', edgeId: 'app-db', reverse: true, label: 'Row JSON', tone: 'emerald', durationSec: 1.8, delaySec: 1.3 },
      ],
      metrics: [
        { label: 'Elapsed Time', value: '85 ms', delta: '+23ms DB Miss', trend: 'warn' },
        { label: 'Cache Hit Rate', value: '0% (Cold)', delta: 'Populating TTL', trend: 'warn' },
        { label: 'DB QPS', value: '12,000/s', delta: 'High IOPS risk', trend: 'bad' },
        { label: 'DB Latency', value: '18.4 ms', delta: 'SSD B-Tree', trend: 'warn' },
      ],
    },
    {
      id: 'step-cache-hit',
      stepNumber: 5,
      title: '5. Warm Redis hits shield PostgreSQL from 95%+ of read load',
      reelCaption: 'Next 10,000 users hit Redis in 1ms while PostgreSQL stays idle.',
      reelDurationSec: 5,
      explanation:
        'Every subsequent shopper requesting sku-42 hits Redis RAM in 0.9ms. PostgreSQL sees zero reads for that key, keeping database CPU flat and cutting backend p99 latency by over 85%.',
      takeaway: 'A 95% cache hit ratio cuts database read QPS by 20x.',
      nodeStates: {
        client: 'healthy',
        dns: 'healthy',
        cdn: 'healthy',
        lb: 'healthy',
        app: 'active',
        cache: 'cached',
        db: 'dimmed',
      },
      nodeBadges: {
        cache: { text: 'HIT · 0.9ms', tone: 'emerald' },
        db: { text: 'PROTECTED', tone: 'zinc' },
      },
      activeEdges: ['app-cache'],
      packets: [
        { id: 'p-hit-q', edgeId: 'app-cache', label: 'GET sku-42', tone: 'emerald', durationSec: 1.2 },
        { id: 'p-hit-r', edgeId: 'app-cache', reverse: true, label: '200 HIT 0.9ms', tone: 'emerald', durationSec: 1.2, delaySec: 0.6 },
      ],
      metrics: [
        { label: 'Backend Time', value: '3.2 ms', delta: '-85% vs DB', trend: 'good' },
        { label: 'Cache Hit Rate', value: '96.4%', delta: 'Warm RAM', trend: 'good' },
        { label: 'DB QPS', value: '430/s', delta: '-96% DB Load', trend: 'good' },
        { label: 'Max Throughput', value: '100K+ RPM', delta: 'Linear Scale', trend: 'good' },
      ],
    },
    {
      id: 'step-response',
      stepNumber: 6,
      title: '6. Brotli response returns and browser rendering paints the page',
      reelCaption: 'Brotli-compressed response returns 200 OK and the browser paints DOM.',
      reelDurationSec: 5,
      explanation:
        'The app returns HTML/JSON with Cache-Control and ETag headers through the load balancer and CDN. Brotli shrinks a 48KB payload to ~8KB over HTTP/2. The browser parses HTML into the DOM, applies CSS, and paints pixels in under 45ms network time.',
      takeaway: 'Fast pages come from shaving 10–30ms off every hop: network, backend, payload size, and DOM paint.',
      nodeStates: {
        client: 'healthy',
        dns: 'healthy',
        cdn: 'healthy',
        lb: 'healthy',
        app: 'healthy',
        cache: 'healthy',
        db: 'idle',
      },
      nodeBadges: {
        client: { text: '200 OK · PAINT', tone: 'emerald' },
        cdn: { text: 'BROTLI 8KB', tone: 'blue' },
      },
      activeEdges: ['lb-app', 'cdn-lb', 'client-cdn'],
      packets: [
        { id: 'p-res-1', edgeId: 'lb-app', reverse: true, label: '200 JSON', tone: 'emerald', durationSec: 1.2 },
        { id: 'p-res-2', edgeId: 'cdn-lb', reverse: true, label: 'Stream', tone: 'emerald', durationSec: 1.3, delaySec: 0.4 },
        { id: 'p-res-3', edgeId: 'client-cdn', reverse: true, label: '200 OK (8KB)', tone: 'emerald', durationSec: 1.4, delaySec: 0.8 },
      ],
      metrics: [
        { label: 'Warm E2E p50', value: '42 ms', delta: 'Production Target', trend: 'good' },
        { label: 'Payload Size', value: '8.1 KB', delta: '-83% Brotli', trend: 'good' },
        { label: 'Status Code', value: '200 OK', delta: 'HTTP/2', trend: 'good' },
        { label: 'Availability', value: '99.99%', delta: 'Multi-AZ', trend: 'good' },
      ],
    },
  ],
  deepDive: [
    {
      id: 'where-latency-goes',
      heading: 'Where Latency Actually Goes',
      paragraphs: [
        'Most engineers jump straight to SQL tuning when a site feels slow. That misses the bigger picture. Cutting a query from 12ms to 6ms barely shows up if a user on 4G spends 280ms on cold DNS, TCP three-way handshake, and TLS handshakes to a distant region.',
        'Break every request into three buckets: WAN handshakes (DNS + TCP + TLS), compute routing (LB + serialization + app logic), and data access (RAM cache vs disk I/O). Fix the largest bucket first.',
      ],
      bulletPoints: [
        {
          title: 'Cold connections hurt mobile users most',
          detail:
            'Without edge TLS or HTTP/3 (QUIC), DNS (30ms) + TCP (1 RTT) + TLS 1.3 (1 RTT) + HTTP (1 RTT) easily burns 250–400ms before your backend runs line one.',
        },
        {
          title: 'Fan-out amplifies tail latency',
          detail:
            'If one homepage call hits 8 backend services in parallel and each has a 1% chance of a slow GC pause, your user sees a slow page nearly 8% of the time (1 - 0.99^8).',
        },
        {
          title: 'Pool every database connection',
          detail:
            'Opening a raw PostgreSQL connection costs 5–15ms and ~5–10MB of server RAM. Put PgBouncer in transaction mode between stateless pods and Postgres.',
        },
      ],
    },
    {
      id: 'edge-vs-origin',
      heading: 'What Belongs at the Edge vs. Origin',
      paragraphs: [
        'Push static assets, JS bundles, product photos, and short-TTL public catalog endpoints to CDN Edge PoPs. Letting the edge terminate TLS and drop DDoS packets keeps huge CPU load completely off your Kubernetes nodes.',
        'Send personalized mutations (checkout, cart writes, wallet debits) straight to your origin L7 Load Balancer over persistent HTTP/2 pools with mTLS. Never cache user-specific writes at a shared CDN.',
      ],
      codeSnippet: {
        language: 'http',
        title: 'Cache-Control header for high-read catalog APIs',
        code: `HTTP/2 200 OK
Content-Type: application/json; charset=utf-8
Content-Encoding: br
Cache-Control: public, max-age=15, s-maxage=60, stale-while-revalidate=300
ETag: "sku-42-v19"
Vary: Accept-Encoding`,
      },
    },
    {
      id: 'what-breaks-at-each-hop',
      heading: 'What Breaks in Production at Each Hop',
      paragraphs: [
        'Happy-path diagrams are easy. Systems fall over in specific, repeatable ways under peak traffic:',
      ],
      bulletPoints: [
        {
          title: 'Stale ISP DNS caches',
          detail:
            'Residential ISPs routinely ignore ultra-low TTLs (<30s). Use Anycast BGP failover at the edge instead of relying on DNS edits for fast disaster recovery.',
        },
        {
          title: 'Cache stampede on TTL expiry',
          detail:
            'When a viral SKU expires at 5,000 RPS, all 5,000 requests miss together and slam Postgres. Use single-flight coalescing so only one goroutine fetches from DB while others wait.',
        },
        {
          title: 'Hung backends behind round-robin LBs',
          detail:
            'One deadlocked pod keeps getting 1/Nth of traffic under naive round-robin. Pair least-outstanding-requests routing with strict upstream timeouts and active /healthz probes.',
        },
      ],
    },
  ],
  capacityMath: {
    heading: 'Quick Capacity Math (100K RPM Product API)',
    scenario:
      'A product detail API takes 100,000 requests per minute during a flash sale, with 30 KB JSON payloads (6 KB after Brotli) and a 95% Redis hit rate.',
    assumptions: [
      'Traffic: 100,000 RPM = 1,667 avg RPS (3x peak burst = 5,000 RPS)',
      'Redis hit ratio: 95% (5% misses hit PostgreSQL)',
      'One stateless Go pod handles ~1,000 RPS comfortably under 50% CPU',
      'Compressed payload: 6 KB per response',
    ],
    calculations: [
      {
        label: 'Peak Burst RPS',
        formula: '(100,000 / 60) × 3',
        result: '5,000 peak RPS',
      },
      {
        label: 'Database QPS After Cache',
        formula: '5,000 RPS × 5% miss rate',
        result: '250 DB QPS (1 primary + 1 replica)',
      },
      {
        label: 'App Pod Fleet (N+2 headroom)',
        formula: 'ceil(5,000 / 1,000) × 1.5',
        result: '8–10 pods across 3 AZs',
      },
      {
        label: 'Compressed Egress Bandwidth',
        formula: '5,000 RPS × 6 KB × 8 bits',
        result: '240 Mbps (~30 MB/s)',
      },
    ],
    conclusion:
      'Without Redis, Postgres takes 5,000 QPS directly and needs heavy vertical scaling or 4+ replicas. With CDN offload and a 95% Redis hit rate, 8 small pods handle 100K+ RPM easily.',
  },
  comparison: {
    heading: 'Where a Request Can Terminate',
    summary:
      'Stopping reads closer to the user cuts latency by orders of magnitude, at the cost of looser freshness.',
    columns: [
      'Tier',
      'Typical Latency',
      'Freshness',
      'Best For',
      'Main Risk',
    ],
    rows: [
      [
        'Browser Cache',
        '0–1 ms',
        'TTL bound',
        'Hashed JS/CSS bundles, icons',
        'Stale UI without content hashes',
      ],
      [
        'CDN Edge PoP',
        '8–25 ms',
        'Seconds to minutes',
        'Images, SEO HTML, public catalog',
        'Purge lag on sudden price changes',
      ],
      [
        'Redis Cache',
        '1–3 ms (+edge)',
        'Sub-second via invalidation',
        'Hot SKUs, sessions, rate limits',
        'Hot-key CPU spike or stampede',
      ],
      [
        'PostgreSQL',
        '12–40 ms (+edge)',
        'Strong ACID',
        'Checkout, inventory lock, ledger',
        'Connection exhaustion & IOPS cap',
      ],
    ],
  },
  cheatSheet: {
    whenToUse: [
      'Start every web-scale system design by tracing DNS -> TCP/TLS -> CDN -> L7 LB -> App -> Cache -> DB.',
      'Terminate TLS at the CDN edge and keep persistent HTTP/2 pools to origin.',
      'Use PgBouncer and single-flight caching whenever read traffic outstrips writes.',
    ],
    whenToAvoid: [
      'Never cache transactional writes (payments, stock decrements, OTPs) at a CDN edge.',
      'Skip splitting stateless app servers into microservices until you hit a real team or scaling boundary.',
    ],
    keyNumbers: [
      { label: 'DNS cached / cold', value: '<1 ms / 25–60 ms' },
      { label: 'TCP + TLS 1.3', value: '2 RTT (1 RTT HTTP/3)' },
      { label: 'In-DC Redis read', value: '0.5–1.5 ms' },
      { label: 'Indexed SSD SQL read', value: '5–20 ms' },
      { label: 'Cross-continent RTT', value: '120–180 ms' },
      { label: 'Brotli JSON savings', value: '75–85% smaller' },
    ],
    commonMistakes: [
      'Skipping the TCP three-way handshake and TLS round trips when estimating mobile latency.',
      'Leaving out connection pooling between stateless pods and PostgreSQL.',
      'Forgetting what happens to the DB when Redis flushes or a hot key expires.',
    ],
  },
  quiz: [
    {
      id: 'q1-tls-edge',
      prompt:
        'Users in Mumbai see 380ms latency hitting a US-East API, even though your backend finishes in 15ms. What single change removes the biggest chunk of cold-request latency?',
      options: [
        'Tune PostgreSQL queries from 12ms down to 4ms',
        'Add a Mumbai CDN Edge PoP to terminate TCP and TLS locally over warm origin connections',
        'Scale US-East app pods from 8 to 24',
        'Base64-encode the JSON response',
      ],
      correctIndex: 1,
      explanation:
        'Mumbai to US-East is ~180ms RTT, so cold TCP + TLS handshakes burn ~360ms before the API runs. Terminating TLS 12ms away at a Mumbai edge PoP immediately cuts 1–2 full transoceanic round trips.',
    },
    {
      id: 'q2-cache-ratio',
      prompt:
        'Your product API serves 4,000 RPS at a 95% Redis hit rate. If Redis flushes all keys at once, how much does PostgreSQL read QPS jump?',
      options: [
        '2x (200 to 400 QPS)',
        '5x (800 to 4,000 QPS)',
        '20x (200 to 4,000 QPS)',
        'No change because the L7 Load Balancer caches SQL rows',
      ],
      correctIndex: 2,
      explanation:
        'At 95% hit rate, only 5% (200 QPS) reaches Postgres. Dropping to 0% sends all 4,000 QPS straight to disk, an instant 20x surge that triggers outages unless you have single-flight coalescing and rate limiting.',
    },
  ],
  faqs: [
    {
      question: 'What happens when you type a URL and press Enter?',
      answer:
        'The browser parses the URL, resolves the domain IP via DNS, completes a TCP three-way handshake and TLS 1.3 handshake, sends an HTTPS request to the CDN or L7 load balancer, gets a compressed response from app/Redis/Postgres, and renders the DOM.',
    },
    {
      question: 'How do DNS, TCP three-way handshake, and TLS 1.3 work together?',
      answer:
        'DNS turns the hostname into an IP address over UDP. Next, TCP establishes a reliable socket using SYN, SYN-ACK, and ACK (1 RTT). TLS 1.3 then verifies certificates and derives session keys in 1 RTT before encrypted HTTP bytes flow.',
    },
    {
      question: 'Why does a CDN speed up dynamic APIs even on a cache miss?',
      answer:
        'TCP and TLS handshakes take multiple round trips. Terminating TLS at an edge PoP 12ms from the user avoids crossing the ocean for handshakes, while the CDN forwards the dynamic request over already-open persistent connections to origin.',
    },
    {
      question: 'How is an L7 Load Balancer different from a CDN?',
      answer:
        'A CDN sits globally at edge locations near users to cache content, terminate TLS early, and absorb DDoS traffic. An L7 Load Balancer sits at your cloud VPC entry to inspect HTTP paths, run health checks, and balance traffic across app pods.',
    },
    {
      question: 'What is the difference between a cold and warm request?',
      answer:
        'A cold request pays full DNS, TCP, and TLS handshakes (often 100–300ms) plus a possible DB cache miss. A warm request reuses an open HTTP/2 or HTTP/3 connection and hits Redis RAM, often finishing in 20–50ms.',
    },
  ],
  relatedSlugs: ['consistent-hashing', 'design-a-rate-limiter'],
};
