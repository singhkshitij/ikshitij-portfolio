import type { HldLesson } from '../types';

export const howARequestTravelsLesson: HldLesson = {
  slug: 'how-a-request-travels',
  lessonNumber: 1,
  moduleId: 'fundamentals',
  title: 'How a Web Request Travels Across the Internet',
  subtitle:
    'Trace every hop from browser click to database row — DNS, TLS, CDN, load balancing, caching, and response delivery.',
  difficulty: 'Beginner',
  summary:
    'Learn the end-to-end lifecycle of an HTTPS request in a production distributed system. Step through DNS lookup, TLS handshake, CDN edge offload, Layer-7 load balancing, Redis cache hit vs miss, and PostgreSQL reads while watching real latency budgets shift at every layer.',
  seo: {
    metaTitle: 'How a Web Request Travels: Animated HLD Lesson | Kshitij',
    metaDescription:
      'Interactive animated guide to how an HTTPS web request travels through DNS, TLS, CDN, L7 Load Balancer, Redis cache, and PostgreSQL with real latency math.',
    primaryKeyword: 'how a web request travels',
    secondaryKeywords: [
      'web request lifecycle system design',
      'DNS TLS CDN load balancer flow',
      'HTTP request architecture diagram',
      'high level design fundamentals',
      'system design latency breakdown',
    ],
    publishedAt: '2026-12-03',
    updatedAt: '2026-12-03',
    readingTimeMinutes: 9,
  },
  reel: {
    hook: 'What Happens in 85ms When You Tap Buy?',
    tag: 'HLD VISUAL · 01',
    cta: 'Full interactive diagram & latency math at ikshitij.com/hld',
    accent: 'emerald',
  },
  diagram: {
    ariaTitle: 'Animated architecture diagram of a web request lifecycle',
    ariaDescription:
      'Pictorial system design diagram tracing a client request through DNS resolver, CDN edge, Layer-7 load balancer, application servers, Redis cache, and PostgreSQL database.',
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
          role: 'Initiates DNS queries, negotiates TCP/TLS, sends HTTP/2 or HTTP/3 requests, and renders responses.',
          examples: ['Chrome / Safari', 'iOS & Android Apps', 'curl / API SDKs'],
          bottleneck: 'Cold connections incur full DNS + TCP + TLS round trips; poor mobile networks add 40–150ms RTT.',
          scalingTip: 'Enable HTTP/3 (QUIC) with 0-RTT resumption, connection keep-alive, and Brotli compression.',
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
          role: 'Translates human-readable hostnames like api.shop.com into the nearest healthy edge IP address.',
          examples: ['Cloudflare 1.1.1.1', 'AWS Route 53', 'Google Public DNS'],
          bottleneck: 'Short TTLs force frequent cache misses; uncached recursive lookups add 25–120ms.',
          scalingTip: 'Use Anycast GeoDNS with sensible TTLs (60–300s) and automated health-checked failover.',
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
          role: 'Terminates TLS close to the user (5–15ms away), serves cached assets/pages, and filters DDoS traffic.',
          examples: ['Cloudflare', 'Fastly', 'AWS CloudFront', 'Akamai'],
          bottleneck: 'Cache misses must traverse the WAN back to the origin region, inflating tail latency.',
          scalingTip: 'Enable origin shielding, tiered caching, and stale-while-revalidate headers for catalog pages.',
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
          role: 'Distributes incoming HTTP requests across healthy stateless application instances using path rules and health checks.',
          examples: ['Envoy', 'NGINX', 'AWS ALB', 'HAProxy'],
          bottleneck: 'Single-AZ LB or misconfigured timeouts can silently drop requests or pile up slow-loris sockets.',
          scalingTip: 'Run active-active across availability zones with least-request routing and graceful connection draining.',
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
          role: 'Runs business logic, validates auth tokens, orchestrates cache/DB calls, and serializes JSON responses.',
          examples: ['Golang Services', 'Node.js / Java Spring', 'Kubernetes Pods'],
          bottleneck: 'Thread/goroutine exhaustion or unbounded DB connection pools during downstream latency spikes.',
          scalingTip: 'Keep servers strictly stateless so horizontal auto-scalers can add pods in under 30 seconds.',
        },
      },
      {
        id: 'cache',
        label: 'Redis Cache',
        sublabel: 'In-Memory · ~1ms',
        icon: 'cache',
        pos: { x: 828, y: 155 },
        reelPos: { x: 140, y: 506 },
        inspector: {
          role: 'Serves hot key-value lookups directly from RAM in sub-millisecond latency, shielding the primary database.',
          examples: ['Redis Cluster', 'Valkey', 'Memcached', 'Dragonfly'],
          bottleneck: 'Hot keys saturating a single shard CPU, or mass TTL expiry causing a cache stampede.',
          scalingTip: 'Add jittered TTLs, local L1 in-process LRU cache for ultra-hot keys, and single-flight request coalescing.',
        },
      },
      {
        id: 'db',
        label: 'PostgreSQL DB',
        sublabel: 'Durable Disk · ~18ms',
        icon: 'database',
        pos: { x: 828, y: 345 },
        reelPos: { x: 400, y: 506 },
        inspector: {
          role: 'Authoritative persistent store enforcing ACID transactions, relational integrity, and durable WAL commits.',
          examples: ['PostgreSQL', 'MySQL / Vitess', 'Aurora', 'CockroachDB'],
          bottleneck: 'Disk IOPS, lock contention, and connection overhead make databases the first tier to saturate at scale.',
          scalingTip: 'Use PgBouncer connection pooling, covering B-Tree indexes, and read replicas for read-heavy routes.',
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
      title: 'Step 1: DNS Resolution Finds the Nearest IP',
      reelCaption: 'First, your browser asks DNS where api.shop.com lives.',
      reelDurationSec: 4.5,
      explanation:
        'Before a single HTTP byte leaves your device, the browser checks its local DNS cache and operating system stub resolver. On a miss, it queries a recursive DNS resolver (such as 1.1.1.1 or your ISP). Using Anycast GeoDNS, the authoritative nameserver returns the IP address of the closest healthy Edge Point of Presence (PoP) rather than a single distant data center.',
      takeaway: 'Cached DNS takes <1ms; a cold recursive lookup costs 20–60ms before TCP even starts.',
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
      title: 'Step 2: TCP + TLS Handshake at the CDN Edge',
      reelCaption: 'TLS terminates at a nearby CDN Edge — saving 100ms+.',
      reelDurationSec: 4.5,
      explanation:
        'With the IP in hand, the browser opens an encrypted connection to the CDN Edge PoP located 10–15ms away instead of crossing oceans to your origin servers. TLS 1.3 completes cryptographic negotiation in just 1 round trip (or 0-RTT for returning sessions). If the requested asset is static (JS bundle, product photo, or edge-cached catalog JSON), the CDN replies immediately and the journey ends here.',
      takeaway: 'Terminating TLS at the edge turns a 180ms cross-continent handshake into a 25ms local handshake.',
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
        { label: 'Elapsed Time', value: '48 ms', delta: '+26ms TLS', trend: 'good' },
        { label: 'Edge Distance', value: '12 ms RTT', delta: 'vs 140ms Origin', trend: 'good' },
        { label: 'Static Offload', value: '82%', delta: 'Served at Edge', trend: 'good' },
        { label: 'TLS Overhead', value: '1 RTT', delta: 'TLS 1.3', trend: 'good' },
      ],
    },
    {
      id: 'step-lb-routing',
      stepNumber: 3,
      title: 'Step 3: Origin Miss Routes to L7 Load Balancer & App Pool',
      reelCaption: 'Dynamic API calls bypass edge cache into the L7 Load Balancer.',
      reelDurationSec: 4.5,
      explanation:
        'Because /api/v1/product/sku-42 contains personalized pricing and live inventory, the CDN forwards it over a persistent, pre-warmed connection pool to your origin Layer-7 Load Balancer. The load balancer inspects headers and URL paths, strips bad traffic, and routes the request to the least-loaded healthy stateless server in your application pool.',
      takeaway: 'Keep-alive pools between CDN and origin eliminate repeat TCP/TLS handshakes on every dynamic API call.',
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
      title: 'Step 4: Cold Cache Miss Falls Back to PostgreSQL',
      reelCaption: 'First request misses Redis and queries PostgreSQL on disk.',
      reelDurationSec: 5,
      explanation:
        'Following the Cache-Aside pattern, the application server checks Redis first using key product:sku-42. On a cold cache miss, Redis responds in under 1 millisecond with nil. The server then queries PostgreSQL via a connection pooler (PgBouncer), hitting a B-Tree primary key index on SSD storage (~18ms) and populates Redis with a 5-minute TTL so subsequent users stay fast.',
      takeaway: 'Even one indexed DB query (~18ms) is 15–20× slower than an in-memory Redis lookup (~1ms).',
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
      title: 'Step 5: Warm Cache Hit Protects the Database',
      reelCaption: 'Next 10,000 users hit Redis in 1ms — PostgreSQL stays idle.',
      reelDurationSec: 5,
      explanation:
        'Now the second through ten-thousandth visitors request the same product page. The application server checks Redis and gets an immediate in-memory hit in 0.9ms. PostgreSQL receives zero read traffic for this SKU, keeping database CPU flat and cutting p99 backend latency by over 85%.',
      takeaway: 'A 95% cache hit ratio gives your primary database a 20× effective read-scaling multiplier.',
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
      title: 'Step 6: Compressed Response Streams Back to Browser',
      reelCaption: 'Brotli-compressed JSON returns 200 OK in under 45ms total.',
      reelDurationSec: 5,
      explanation:
        'The application server serializes the payload, attaches Cache-Control and ETag headers, and streams it back through the load balancer and CDN Edge. The edge applies Brotli compression (shrinking a 48KB JSON payload down to ~8KB) and flushes packets back to the browser over the existing HTTP/2 stream, completing a warm-connection request in under 45ms end-to-end.',
      takeaway: 'Real-world speed is rarely one magic trick — it is shaving 10–30ms off every hop in the critical path.',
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
        client: { text: '200 OK · 42ms', tone: 'emerald' },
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
      id: 'why-request-lifecycle-matters',
      heading: 'Why Mastering the Web Request Lifecycle Wins System Design Interviews',
      paragraphs: [
        'Every high-level design problem — whether you are architecting a 10-minute quick-commerce catalog at 100K+ RPM, a global news feed, or a low-latency payment API — starts with a single question: where does time go between a user tap and a painted pixel? Engineers who guess blindly add caches or microservices in the wrong tier. Engineers who map the exact network, compute, and storage hops pinpoint bottlenecks in seconds.',
        'Notice how the critical path splits cleanly into three latency domains: the Wide-Area Network (DNS + TCP/TLS + user-to-edge RTT), the Compute Tier (load balancing, TLS termination, serialization, business logic), and the Data Tier (RAM cache vs SSD B-Tree lookup). Optimizing a 12ms SQL query to 6ms barely helps if a mobile client on 4G is spending 240ms repeating cold TCP and TLS handshakes across continents.',
      ],
      bulletPoints: [
        {
          title: 'First-Byte Bottleneck (Cold Connection)',
          detail:
            'On a brand-new connection without HTTP/3 or CDN edge termination, DNS (30ms) + TCP SYN/ACK (1 RTT) + TLS 1.3 (1 RTT) + HTTP request (1 RTT) can easily burn 250–400ms before your application code executes line one.',
        },
        {
          title: 'Tail Latency Amplification (p99 vs p50)',
          detail:
            'If a homepage triggers 8 downstream microservices in parallel and each has a 1% chance of a slow GC pause or DB miss, the probability that the user experiences a slow page jumps to nearly 8% (1 - 0.99^8).',
        },
        {
          title: 'Connection Pooling Is Non-Negotiable',
          detail:
            'Opening a fresh PostgreSQL connection takes 5–15ms and ~5–10MB of backend RAM. Always place a pooler like PgBouncer in transaction mode between stateless Go/Node pods and PostgreSQL.',
        },
      ],
    },
    {
      id: 'edge-vs-origin-architecture',
      heading: 'What Should Run at the Edge vs. Inside Your VPC Origin?',
      paragraphs: [
        'A common architectural mistake is sending 100% of traffic through your application fleet. Static media, JavaScript chunks, immutable product metadata, and even short-TTL public catalog feeds belong at CDN Edge PoPs. Pushing TLS termination and DDoS absorption to the edge keeps malformed packets and TLS handshake CPU load completely off your Kubernetes clusters.',
        'Conversely, personalized mutations (checkout, cart updates, wallet debits) must reach your VPC origin cleanly through an L7 Load Balancer. Between your CDN and origin load balancer, maintain persistent HTTP/2 keep-alive connections and mutual TLS (mTLS) so origin fetches never waste round trips renegotiating sockets.',
      ],
      codeSnippet: {
        language: 'http',
        title: 'Production Cache-Control Header for High-Read Catalog APIs',
        code: `HTTP/2 200 OK
Content-Type: application/json; charset=utf-8
Content-Encoding: br
Cache-Control: public, max-age=15, s-maxage=60, stale-while-revalidate=300
ETag: "sku-42-v19"
Vary: Accept-Encoding`,
      },
    },
    {
      id: 'failure-modes-every-hop',
      heading: 'Production Failure Modes at Every Hop',
      paragraphs: [
        'In real production systems handling tens of thousands of requests per second, clean happy-path diagrams break in predictable ways. Walking an interviewer proactively through how each hop fails — and how your architecture degrades gracefully — immediately signals senior/staff-level maturity.',
      ],
      bulletPoints: [
        {
          title: 'DNS Propagation & Stale ISP Caches',
          detail:
            'Some residential ISPs ignore ultra-low TTLs (<30s). Rely on Anycast BGP health checks at the edge rather than expecting DNS updates alone to evacuate a failing region within seconds.',
        },
        {
          title: 'Cache Stampede (Thundering Herd)',
          detail:
            'When a viral product key expires in Redis at 5,000 RPS, all 5,000 concurrent app requests miss simultaneously and hammer PostgreSQL. Mitigate using single-flight request coalescing or probabilistic early expiration.',
        },
        {
          title: 'L7 Load Balancer Slow-Backend Queueing',
          detail:
            'If one app server hangs due to a deadlock, naive round-robin continues sending it 1/Nth of all requests. Always pair least-outstanding-requests routing with strict upstream timeouts and active /healthz probes.',
        },
      ],
    },
  ],
  capacityMath: {
    heading: 'Back-of-the-Envelope Latency & Throughput Math (100K RPM)',
    scenario:
      'Suppose an e-commerce product detail API receives 100,000 requests per minute during an evening flash sale, with an average uncompressed JSON response of 30 KB (6 KB after Brotli compression) and a 95% Redis cache hit ratio.',
    assumptions: [
      'Peak traffic: 100,000 RPM ≈ 1,667 RPS (bursts 3× up to 5,000 RPS)',
      'Redis cache hit ratio: 95% (5% miss rate reaches PostgreSQL)',
      'Single stateless Go pod handles ~1,000 RPS comfortably at <50% CPU',
      'Compressed egress payload: 6 KB per response',
    ],
    calculations: [
      {
        label: 'Sustained & Burst RPS',
        formula: '100,000 / 60 = 1,667 RPS; 3× burst = 5,000 RPS',
        result: '1,667 avg / 5,000 peak RPS',
      },
      {
        label: 'Database Read QPS After Cache',
        formula: '5,000 peak RPS × (1 - 0.95 miss rate)',
        result: '250 DB QPS (easily handled by 1 primary + 1 replica)',
      },
      {
        label: 'Required App Server Fleet (with N+2 headroom)',
        formula: 'ceil(5,000 / 1,000) × 1.5 safety factor',
        result: '8–10 stateless pods across 3 AZs',
      },
      {
        label: 'Compressed Egress Bandwidth',
        formula: '5,000 RPS × 6 KB × 8 bits/byte',
        result: '240 Mbps (~30 MB/s)',
      },
    ],
    conclusion:
      'Without the 95% Redis layer, PostgreSQL would face 5,000 QPS directly — requiring expensive vertical scaling or 4+ read replicas. With CDN offload + Redis, a modest 8-pod cluster handles 100K+ RPM with sub-50ms p95 latency.',
  },
  comparison: {
    heading: 'Latency Budget Comparison Across Caching & Edge Tiers',
    summary:
      'Comparing where a request terminates shows why pushing reads closer to the client yields order-of-magnitude latency and cost wins.',
    columns: [
      'Termination Tier',
      'Typical Latency',
      'Freshness / Consistency',
      'Best Use Case',
      'Primary Risk',
    ],
    rows: [
      [
        'Browser Local Cache',
        '0–1 ms',
        'Eventual (TTL bound)',
        'Versioned JS/CSS bundles, immutable icons',
        'Stale UI if assets lack content hashes',
      ],
      [
        'CDN Edge PoP',
        '8–25 ms',
        'Seconds to minutes',
        'Product images, SEO HTML, public catalog JSON',
        'Purge propagation lag on urgent price drops',
      ],
      [
        'Redis In-Memory Cache',
        '1–3 ms (+edge RTT)',
        'Sub-second via invalidation',
        'Hot product SKUs, user sessions, rate limits',
        'Hot-key CPU saturation or stampede on expiry',
      ],
      [
        'PostgreSQL Primary',
        '12–40 ms (+edge RTT)',
        'Strong ACID consistency',
        'Checkout inventory lock, wallet ledger, orders',
        'Connection exhaustion & IOPS saturation at scale',
      ],
    ],
  },
  cheatSheet: {
    whenToUse: [
      'Always map the full DNS → Edge → LB → App → Cache → DB path at the start of any web-scale HLD interview.',
      'Terminate TLS and serve immutable/semi-static responses at the CDN Edge before requests hit your cloud VPC.',
      'Use HTTP/2 or HTTP/3 multiplexing plus server-side connection pools (CDN→LB and App→DB) to kill handshake overhead.',
    ],
    whenToAvoid: [
      'Do not cache strictly transactional endpoints (payments, stock decrements, auth token issuance) at the CDN edge.',
      'Avoid prematurely splitting the stateless App Server tier into 15 microservices before identifying actual team or scaling bottlenecks.',
    ],
    keyNumbers: [
      { label: 'DNS cached / uncached', value: '<1 ms / 25–60 ms' },
      { label: 'TLS 1.3 handshake', value: '1 RTT (0-RTT resumed)' },
      { label: 'In-DC Redis lookup', value: '0.5–1.5 ms' },
      { label: 'Indexed SSD SQL read', value: '5–20 ms' },
      { label: 'Cross-continent fiber RTT', value: '120–180 ms' },
      { label: 'Brotli JSON savings', value: '75–85% smaller' },
    ],
    commonMistakes: [
      'Forgetting DNS + TCP + TLS round trips when estimating mobile user latency.',
      'Drawing a direct line from Browser to Database or omitting the L7 Load Balancer health checks.',
      'Ignoring what happens when Redis goes down or a hot key expires under peak traffic.',
    ],
  },
  quiz: [
    {
      id: 'q1-tls-edge',
      prompt:
        'Users in Mumbai report 380ms latency hitting a US-East origin API. Your backend execution time is only 15ms. What single change cuts the largest chunk of cold-connection latency?',
      options: [
        'Optimize PostgreSQL queries from 12ms to 4ms',
        'Add a CDN Edge PoP in Mumbai to terminate TLS locally and reuse warm connections to US-East',
        'Increase the number of Kubernetes app pods in US-East from 8 to 24',
        'Switch JSON serialization from UTF-8 to Base64',
      ],
      correctIndex: 1,
      explanation:
        'A cold connection from Mumbai to US-East (~180ms RTT) burns ~360ms just on TCP + TLS handshakes. Terminating TLS at a Mumbai edge PoP (~12ms RTT) and riding pre-warmed persistent connections to origin immediately saves 1–2 full transoceanic round trips.',
    },
    {
      id: 'q2-cache-ratio',
      prompt:
        'Your product API serves 4,000 RPS with a 95% Redis hit rate. If Redis unexpectedly flushes all keys at once, by what factor does PostgreSQL read QPS jump?',
      options: [
        '2× (from 200 QPS to 400 QPS)',
        '5× (from 800 QPS to 4,000 QPS)',
        '20× (from 200 QPS to 4,000 QPS)',
        'No change because the L7 Load Balancer caches SQL rows',
      ],
      correctIndex: 2,
      explanation:
        'At 95% hit rate, only 5% (200 QPS) reaches PostgreSQL. Dropping to 0% sends 100% (4,000 QPS) straight to the database — an instant 20× surge that frequently triggers cascading outages unless protected by single-flight coalescing and rate limiting.',
    },
  ],
  faqs: [
    {
      question: 'What is the exact order of steps when a browser sends an HTTPS request?',
      answer:
        'First, the browser resolves the domain name to an IP address via DNS. Next, it establishes a TCP (or QUIC/UDP) transport connection and performs a TLS handshake for encryption. Once encrypted, it sends the HTTP request to the CDN Edge or Load Balancer, which routes dynamic requests to a stateless application server that reads from Redis cache or PostgreSQL before returning a compressed HTTP response.',
    },
    {
      question: 'Why does terminating TLS at a CDN Edge make dynamic APIs faster even on a cache miss?',
      answer:
        'Even when a dynamic API call cannot be cached at the edge, TCP and TLS handshakes require multiple round trips between client and terminator. Terminating TLS 10ms away from the user instead of 150ms away removes hundreds of milliseconds of handshake latency, while the CDN forwards the HTTP payload over already-open persistent connections to your origin.',
    },
    {
      question: 'How does an L7 Load Balancer differ from a CDN in the web request flow?',
      answer:
        'A CDN operates globally across hundreds of Edge Points of Presence close to end users to cache assets, terminate TLS early, and mitigate DDoS attacks. An L7 Load Balancer typically sits at the entry of your cloud VPC/data center to inspect HTTP paths and headers, run health checks, and distribute origin traffic evenly across your application servers.',
    },
    {
      question: 'What is the difference between a cold request and a warm request latency budget?',
      answer:
        'A cold request includes uncached DNS resolution, a fresh TCP handshake, and a TLS 1.3 handshake (often 100–300ms overhead) plus a possible database cache miss. A warm request reuses an open HTTP/2 or HTTP/3 connection and hits an in-memory Redis cache, frequently completing in 20–50ms end-to-end.',
    },
    {
      question: 'Why should application servers stay stateless in high-level system design?',
      answer:
        'Stateless servers store zero user session data in local process memory; instead, shared state lives in Redis or a database. This allows the L7 Load Balancer to route any user request to any healthy server and lets auto-scalers add or terminate instances cleanly during traffic spikes.',
    },
  ],
  relatedSlugs: ['consistent-hashing', 'rate-limiter-architecture'],
};
