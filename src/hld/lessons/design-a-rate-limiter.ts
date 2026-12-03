import type { HldLesson } from '../types';

export const designARateLimiterLesson: HldLesson = {
  slug: 'design-a-rate-limiter',
  lessonNumber: 13,
  moduleId: 'reliability',
  title: 'Design a Distributed Rate Limiter (100K+ RPM)',
  subtitle:
    'Block traffic tsunamis, bots, and noisy neighbors using API Gateways, atomic Redis Lua Token Buckets, and HTTP 429 headers.',
  difficulty: 'Intermediate',
  summary:
    'Learn how to design a rate limiter for 100K+ RPM systems. Compare Token Bucket, Leaky Bucket, Fixed Window, and Sliding Window, prevent race conditions with Redis Lua scripts, and handle clock skew and Redis failures.',
  seo: {
    metaTitle: 'Design a Rate Limiter: Animated System Design | Kshitij',
    metaDescription:
      'Step-by-step visual guide to design a rate limiter at 100K+ RPM. Compare Token Bucket vs Sliding Window, atomic Redis Lua scripts, clock skew, and fail-open.',
    primaryKeyword: 'design a rate limiter',
    secondaryKeywords: [
      'design a distributed rate limiter',
      'rate limiter system design interview',
      'token bucket vs leaky bucket',
      'fixed window vs sliding window counter',
      'redis lua script rate limiter',
    ],
    publishedAt: '2026-12-03',
    updatedAt: '2026-12-03',
    readingTimeMinutes: 7,
  },
  infographic: {
    src: '/assets/hld/design-a-rate-limiter-infographic.webp',
    alt: 'Distributed rate limiter architecture flow infographic showing legitimate users (2K RPS) and bot spike (40K RPS) hitting an API Gateway backed by a Redis Token Bucket Lua script (0.6ms), passing allowed 200 OK traffic to Order Service and PostgreSQL while blocking bots with HTTP 429 and Retry-After',
    caption: 'Distributed API Gateway rate limiter using atomic Redis Token Bucket Lua scripts to block 40K RPS bot floods with HTTP 429.',
    width: 1376,
    height: 768,
  },
  reel: {
    hook: 'How One Bot Script Takes Down a 100K RPM API',
    tag: 'HLD VISUAL · 13',
    cta: 'Interactive Redis Token Bucket at ikshitij.com/hld',
    accent: 'rose',
  },
  diagram: {
    ariaTitle: 'Animated distributed rate limiter system architecture diagram',
    ariaDescription:
      'Pictorial system design diagram illustrating traffic spikes hitting an API Gateway rate limiter backed by Redis Token Bucket Lua scripts, protecting downstream microservices and databases.',
    zones: [
      {
        id: 'ingress-zone',
        label: 'CLIENT TRAFFIC',
        x: 24,
        y: 36,
        width: 204,
        height: 428,
        reel: { x: 24, y: 18, width: 492, height: 112 },
        tone: 'zinc',
      },
      {
        id: 'limiter-zone',
        label: 'RATE LIMITER TIER (EDGE / GW)',
        x: 262,
        y: 36,
        width: 396,
        height: 428,
        reel: { x: 24, y: 152, width: 492, height: 278 },
        tone: 'rose',
      },
      {
        id: 'origin-zone',
        label: 'PROTECTED BACKEND',
        x: 692,
        y: 36,
        width: 244,
        height: 428,
        reel: { x: 24, y: 452, width: 492, height: 146 },
        tone: 'emerald',
      },
    ],
    nodes: [
      {
        id: 'users',
        label: 'Legit Users',
        sublabel: '2K Normal RPS',
        icon: 'mobile',
        pos: { x: 126, y: 155 },
        reelPos: { x: 145, y: 76 },
        inspector: {
          role: 'Normal mobile and web shoppers sending steady traffic within quota.',
          examples: ['iOS / Android Apps', 'Browsers'],
          bottleneck: 'Without per-user limits, real buyers hit 503 timeouts when one scraper saturates the pool.',
          scalingTip: 'Key limits by authenticated user_id or API key instead of one shared IP.',
        },
      },
      {
        id: 'bots',
        label: 'Bot / Spike',
        sublabel: '40K Scraper RPS',
        icon: 'firewall',
        pos: { x: 126, y: 345 },
        reelPos: { x: 395, y: 76 },
        inspector: {
          role: 'Price scrapers, credential-stuffing bots, or broken client retry loops.',
          examples: ['Scrapers', 'Buggy Mobile Retries', 'Flash-Sale Bots'],
          bottleneck: 'Floods exhaust worker threads, DB pools, and paid SMS/LLM budgets in seconds.',
          scalingTip: 'Drop bad traffic at the CDN WAF or API Gateway before it enters your VPC.',
        },
      },
      {
        id: 'gateway',
        label: 'API Gateway',
        sublabel: 'Envoy / Kong Proxy',
        icon: 'api-gateway',
        pos: { x: 382, y: 248 },
        reelPos: { x: 270, y: 222 },
        inspector: {
          role: 'Extracts the rate-limit key (user_id, IP, route) and enforces allow/drop decisions.',
          examples: ['Envoy', 'Kong', 'NGINX / Go Middleware'],
          bottleneck: 'A slow synchronous Redis call adds latency to every API request.',
          scalingTip: 'Keep rules in local gateway RAM and cap Redis calls with a strict 3–5ms timeout.',
        },
      },
      {
        id: 'redis',
        label: 'Redis Bucket',
        sublabel: 'Atomic Lua · 0.6ms',
        icon: 'token-bucket',
        pos: { x: 562, y: 148 },
        reelPos: { x: 145, y: 356 },
        inspector: {
          role: 'Holds shared token counts and refill timestamps across all gateway pods in RAM.',
          examples: ['Redis Cluster', 'Valkey', 'Dragonfly'],
          bottleneck: 'Separate GET then SET calls across pods create race conditions that leak 2–5x past the limit.',
          scalingTip: 'Run refill and decrement inside one atomic Redis Lua script (EVALSHA).',
        },
      },
      {
        id: 'rules',
        label: 'Rules Store',
        sublabel: 'Config · Cached Local',
        icon: 'monitor',
        pos: { x: 562, y: 356 },
        reelPos: { x: 395, y: 356 },
        inspector: {
          role: 'Stores per-route limits (100/min on /checkout, 5/min on /otp) synced into gateway RAM.',
          examples: ['etcd', 'Consul', 'GitOps YAML'],
          bottleneck: 'Fetching rules over the network per request wastes latency.',
          scalingTip: 'Support hot-reloading emergency throttles within 5 seconds during incidents.',
        },
      },
      {
        id: 'service',
        label: 'Order Service',
        sublabel: 'Protected Go Fleet',
        icon: 'microservice',
        pos: { x: 814, y: 168 },
        reelPos: { x: 145, y: 526 },
        inspector: {
          role: 'Revenue-critical microservice running checkout, pricing, and stock checks.',
          examples: ['Checkout API', 'Pricing Service', 'Auth / OTP'],
          bottleneck: 'Heavy DB writes and third-party calls fall over fast once concurrency crosses capacity.',
          scalingTip: 'Pair outer gateway rate limits with inner concurrency limits (adaptive load shedding).',
        },
      },
      {
        id: 'db',
        label: 'Primary DB',
        sublabel: 'Steady Write IOPS',
        icon: 'database',
        pos: { x: 814, y: 345 },
        reelPos: { x: 395, y: 526 },
        inspector: {
          role: 'Durable transactional store for orders, payments, and inventory.',
          examples: ['PostgreSQL', 'MongoDB'],
          bottleneck: 'Once the connection pool hits 100%, latency spikes vertically and takes minutes to drain.',
          scalingTip: 'Edge throttling keeps DB CPU inside the safe 40–60% band even during a 20x surge.',
        },
      },
    ],
    edges: [
      { id: 'users-gw', from: 'users', to: 'gateway', label: 'Normal 2K/s', curve: -12, reelCurve: -10 },
      { id: 'bots-gw', from: 'bots', to: 'gateway', label: 'Flood 40K/s', curve: 12, reelCurve: 10 },
      { id: 'gw-redis', from: 'gateway', to: 'redis', label: 'EVALSHA Lua', curve: -14, reelCurve: -10 },
      { id: 'rules-gw', from: 'rules', to: 'gateway', label: 'Local Rules', style: 'dashed', curve: 14, reelCurve: 10 },
      { id: 'gw-svc', from: 'gateway', to: 'service', label: 'Allowed 200', curve: -14, reelCurve: 0 },
      { id: 'svc-db', from: 'service', to: 'db', label: 'Safe Writes', curve: 0, reelCurve: 0 },
    ],
  },
  steps: [
    {
      id: 'rl-unprotected',
      stepNumber: 1,
      title: '1. Traffic tsunami without a rate limiter',
      reelCaption: 'A 40K RPS scraper flood hits your API and starves real users.',
      reelDurationSec: 5,
      explanation:
        'A scraper surge hits 40,000 RPS alongside 2,000 RPS of real buyers. With no limiter at the API Gateway, every call flows straight into Order Service and Postgres. Connection pools hit 100%, p99 passes 8 seconds, and paying users see 503 errors.',
      takeaway: 'Without edge throttling, a scraper and a paying checkout compete for the same DB connections.',
      nodeStates: {
        users: 'warning',
        bots: 'error',
        gateway: 'warning',
        redis: 'dimmed',
        rules: 'dimmed',
        service: 'error',
        db: 'error',
      },
      nodeBadges: {
        bots: { text: '40K RPS FLOOD', tone: 'rose' },
        service: { text: 'CPU 100%', tone: 'rose' },
        db: { text: 'POOL EXHAUSTED', tone: 'rose' },
      },
      activeEdges: ['users-gw', 'bots-gw', 'gw-svc', 'svc-db'],
      packets: [
        { id: 'p-u1', edgeId: 'users-gw', label: 'Checkout', tone: 'blue', durationSec: 1.8 },
        { id: 'p-b1', edgeId: 'bots-gw', label: '40K Flood!', tone: 'rose', durationSec: 1.0 },
        { id: 'p-s1', edgeId: 'gw-svc', label: 'Overload', tone: 'rose', durationSec: 1.1, delaySec: 0.3 },
        { id: 'p-d1', edgeId: 'svc-db', label: '503 Timeout', tone: 'rose', durationSec: 1.2, delaySec: 0.6 },
      ],
      metrics: [
        { label: 'Inbound Traffic', value: '42,000 RPS', delta: '21x Normal', trend: 'bad' },
        { label: 'Legit User p99', value: '8,400 ms', delta: '503 Failures', trend: 'bad' },
        { label: 'DB Connections', value: '500 / 500', delta: 'Saturated', trend: 'bad' },
        { label: 'Error Rate', value: '68%', delta: 'Outage', trend: 'bad' },
      ],
    },
    {
      id: 'rl-rules-loaded',
      stepNumber: 2,
      title: '2. Gateway checks token quota atomically in Redis',
      reelCaption: 'Gateway runs a 0.6ms atomic Redis Lua script to check tokens.',
      reelDurationSec: 5,
      explanation:
        'Quota rules (burst = 20 tokens, refill = 10/sec per user_id) stay in local gateway RAM for zero-latency reads. On each request, the gateway runs one atomic Redis Lua script (EVALSHA) that refills elapsed tokens and subtracts 1 without race conditions.',
      takeaway: 'Never split Redis GET and DECR into two calls. Concurrent pods will read stale counts and leak past the limit.',
      nodeStates: {
        users: 'active',
        bots: 'idle',
        gateway: 'active',
        redis: 'active',
        rules: 'healthy',
        service: 'idle',
        db: 'idle',
      },
      nodeBadges: {
        gateway: { text: 'INTERCEPT', tone: 'blue' },
        redis: { text: 'ATOMIC LUA', tone: 'emerald' },
        rules: { text: '10 REQ/S', tone: 'zinc' },
      },
      activeEdges: ['rules-gw', 'users-gw', 'gw-redis'],
      packets: [
        { id: 'p-rl1', edgeId: 'users-gw', label: 'uid:4821', tone: 'blue', durationSec: 1.5 },
        { id: 'p-rl2', edgeId: 'gw-redis', label: 'EVALSHA -1', tone: 'emerald', durationSec: 1.3, delaySec: 0.5 },
        { id: 'p-rl3', edgeId: 'gw-redis', reverse: true, label: 'OK (19 left)', tone: 'emerald', durationSec: 1.3, delaySec: 1.2 },
      ],
      metrics: [
        { label: 'Limiter Overhead', value: '0.7 ms', delta: '1 Redis Hop', trend: 'good' },
        { label: 'Race Conditions', value: '0', delta: 'Atomic Lua', trend: 'good' },
        { label: 'Tokens Left', value: '19 / 20', delta: 'Allowed', trend: 'good' },
        { label: 'Rule Lookup', value: '0.01 ms', delta: 'Local RAM', trend: 'good' },
      ],
    },
    {
      id: 'rl-legit-allowed',
      stepNumber: 3,
      title: '3. Legitimate shoppers pass cleanly at 28ms p99',
      reelCaption: 'Real shoppers have tokens available and sail through at 28ms.',
      reelDurationSec: 4.5,
      explanation:
        'User uid:4821 stays under 10 req/s (with burst room up to 20 for page loads). Redis returns allowed = 1 with 19 tokens remaining. The gateway forwards the call to Order Service and sets X-RateLimit-Remaining: 19.',
      takeaway: 'Token Bucket allows short natural bursts (like loading 5 widgets at once) while capping sustained rate.',
      nodeStates: {
        users: 'healthy',
        bots: 'idle',
        gateway: 'healthy',
        redis: 'healthy',
        rules: 'healthy',
        service: 'active',
        db: 'active',
      },
      nodeBadges: {
        gateway: { text: 'ALLOW · 200', tone: 'emerald' },
        service: { text: 'CPU 32%', tone: 'emerald' },
      },
      activeEdges: ['users-gw', 'gw-svc', 'svc-db'],
      packets: [
        { id: 'p-ok1', edgeId: 'users-gw', label: 'GET /cart', tone: 'emerald', durationSec: 1.4 },
        { id: 'p-ok2', edgeId: 'gw-svc', label: '200 Allowed', tone: 'emerald', durationSec: 1.4, delaySec: 0.4 },
        { id: 'p-ok3', edgeId: 'svc-db', label: 'Clean Write', tone: 'emerald', durationSec: 1.5, delaySec: 0.9 },
      ],
      metrics: [
        { label: 'Legit User p99', value: '28 ms', delta: 'Healthy SLA', trend: 'good' },
        { label: 'Service CPU', value: '32%', delta: 'Steady', trend: 'good' },
        { label: 'DB Connections', value: '42 / 500', delta: '91% Free', trend: 'good' },
        { label: 'Status Code', value: '200 OK', delta: 'X-RateLimit', trend: 'good' },
      ],
    },
    {
      id: 'rl-bot-throttled',
      stepNumber: 4,
      title: '4. Bot drains its bucket and gets HTTP 429 at the edge',
      reelCaption: 'Bot bucket hits 0 tokens and gets HTTP 429 before the backend.',
      reelDurationSec: 5,
      explanation:
        'The scraper burns all 20 tokens in milliseconds. Every excess request gets rejected immediately at the API Gateway with HTTP 429 Too Many Requests and a Retry-After header. Order Service and Postgres never even see the flood.',
      takeaway: 'Dropping 40,000 RPS at the gateway costs pennies compared to letting them hit microservices and SQL.',
      nodeStates: {
        users: 'healthy',
        bots: 'error',
        gateway: 'active',
        redis: 'warning',
        rules: 'healthy',
        service: 'healthy',
        db: 'healthy',
      },
      nodeBadges: {
        bots: { text: 'BLOCKED · 429', tone: 'rose' },
        redis: { text: '0 TOKENS', tone: 'amber' },
        service: { text: 'PROTECTED', tone: 'emerald' },
        db: { text: 'SAFE · 18% CPU', tone: 'emerald' },
      },
      activeEdges: ['bots-gw', 'gw-redis'],
      packets: [
        { id: 'p-drop1', edgeId: 'bots-gw', label: '40K Flood', tone: 'rose', durationSec: 1.2 },
        { id: 'p-drop2', edgeId: 'gw-redis', label: '0 Tokens!', tone: 'amber', durationSec: 1.1, delaySec: 0.3 },
        { id: 'p-drop3', edgeId: 'bots-gw', reverse: true, label: '429 Retry-After', tone: 'rose', durationSec: 1.2, delaySec: 0.7 },
      ],
      metrics: [
        { label: 'Blocked at Edge', value: '39,980 RPS', delta: '99.95% Dropped', trend: 'good' },
        { label: 'Backend Traffic', value: '2,020 RPS', delta: 'Flat Load', trend: 'good' },
        { label: 'Legit User p99', value: '31 ms', delta: 'No Impact', trend: 'good' },
        { label: 'Response Header', value: '429 + Retry', delta: 'RFC 6585', trend: 'good' },
      ],
    },
    {
      id: 'rl-fail-open',
      stepNumber: 5,
      title: '5. Resilience when Redis itself times out',
      reelCaption: 'If Redis blips, fail-open with local fallback so real buyers stay up.',
      reelDurationSec: 5.5,
      explanation:
        'A rate limiter should never become a single point of failure. Put a strict 5ms timeout on Redis. If Redis stalls, fail-open to a coarse in-memory per-pod bucket for revenue routes like /checkout, and fail-closed on high-cost security routes like /send-otp.',
      takeaway: 'Revenue endpoints fail-open with local fallback. Security and SMS-cost endpoints fail-closed.',
      nodeStates: {
        users: 'healthy',
        bots: 'warning',
        gateway: 'cached',
        redis: 'error',
        rules: 'healthy',
        service: 'healthy',
        db: 'healthy',
      },
      nodeBadges: {
        redis: { text: 'TIMEOUT >5ms', tone: 'rose' },
        gateway: { text: 'LOCAL FALLBACK', tone: 'amber' },
        service: { text: 'UP · 99.99%', tone: 'emerald' },
      },
      activeEdges: ['users-gw', 'gw-svc', 'svc-db'],
      packets: [
        { id: 'p-fo1', edgeId: 'users-gw', label: 'Checkout', tone: 'emerald', durationSec: 1.5 },
        { id: 'p-fo2', edgeId: 'gw-svc', label: 'Fail-Open Safe', tone: 'amber', durationSec: 1.5, delaySec: 0.5 },
        { id: 'p-fo3', edgeId: 'svc-db', label: 'Order Saved', tone: 'emerald', durationSec: 1.5, delaySec: 1.0 },
      ],
      metrics: [
        { label: 'Redis Timeout', value: '5 ms Cap', delta: 'Circuit Open', trend: 'warn' },
        { label: 'Fallback Mode', value: 'Local Bucket', delta: 'Per-Pod Cap', trend: 'good' },
        { label: 'Checkout Uptime', value: '100%', delta: 'Fail-Open', trend: 'good' },
        { label: 'OTP Security', value: 'Fail-Closed', delta: 'Zero Abuse', trend: 'good' },
      ],
    },
  ],
  deepDive: [
    {
      id: 'atomic-lua-script',
      heading: 'Why Atomic Redis Lua Scripts Are Required Across Pods',
      paragraphs: [
        'With 20 stateless gateway pods handling 100K+ RPM, separate GET and SET calls race constantly. Two pods read tokens = 1 at the same microsecond, both allow the call, and both write tokens = 0. Under heavy bursts, this race condition lets 3–10x extra traffic slip through.',
        'Redis runs Lua scripts single-threaded and atomically. Packing refill math, quota check, token decrement, and TTL expiry into one EVALSHA call eliminates the race condition in a single network hop. Use Redis server TIME inside Lua (instead of client wall clocks) so clock skew between gateway pods never corrupts refill math.',
      ],
      codeSnippet: {
        language: 'lua',
        title: 'Atomic Token Bucket script for Redis (EVALSHA)',
        code: `-- KEYS[1] = "rl:user:4821", ARGV = {capacity, refill_per_sec, requested}
local capacity  = tonumber(ARGV[1])
local rate      = tonumber(ARGV[2])
local requested = tonumber(ARGV[3])

-- Use Redis server TIME to avoid clock skew across gateway pods
local t = redis.call("TIME")
local now_ms = (tonumber(t[1]) * 1000) + math.floor(tonumber(t[2]) / 1000)

local data = redis.call("HMGET", KEYS[1], "tokens", "ts")
local tokens = tonumber(data[1]) or capacity
local last_ts = tonumber(data[2]) or now_ms

local elapsed_sec = math.max(0, (now_ms - last_ts) / 1000.0)
tokens = math.min(capacity, tokens + (elapsed_sec * rate))

local allowed = 0
if tokens >= requested then
  tokens = tokens - requested
  allowed = 1
end

local ttl = math.ceil((capacity / rate) * 2)
redis.call("HMSET", KEYS[1], "tokens", tokens, "ts", now_ms)
redis.call("EXPIRE", KEYS[1], ttl)
return { allowed, math.floor(tokens) }`,
      },
    },
    {
      id: 'picking-the-algorithm',
      heading: 'Picking the Right Algorithm in Practice',
      paragraphs: [
        'Textbooks list five algorithms. Most real production teams settle on two: Token Bucket or Sliding Window Counter.',
      ],
      bulletPoints: [
        {
          title: 'Token Bucket (Stripe, AWS API Gateway, Envoy)',
          detail:
            'Stores just two numbers per key (tokens and timestamp, ~160 bytes in Redis). Allows short user bursts up to capacity while capping the steady rate.',
        },
        {
          title: 'Fixed Window Counter (Watch the 2x Edge Bug)',
          detail:
            'Cheap to implement (INCR + EXPIRE 60), but a client can fire 100 calls at 12:00:59 and 100 more at 12:01:01, pushing 200 calls in 2 seconds.',
        },
        {
          title: 'Sliding Window Counter (Cloudflare)',
          detail:
            'Weights the previous and current window counts to approximate a rolling window. Kills boundary bursts while keeping O(1) memory per key.',
        },
      ],
    },
    {
      id: 'multi-region-and-extreme-scale',
      heading: 'Multi-Region, Clock Skew & 500K+ RPS Scaling Tricks',
      paragraphs: [
        'Never make a Mumbai gateway wait on a US-East Redis cluster (180ms RTT kills your latency SLA). Keep a Redis cluster per region with GeoDNS sticky routing, or sync coarse global counters asynchronously every 1–2 seconds.',
        'Past 500K RPS, even local Redis calls can bottleneck on a hot key. Batch-lease 50 tokens at a time from Redis into local gateway RAM so 49 out of 50 checks happen locally in nanoseconds.',
      ],
    },
  ],
  capacityMath: {
    heading: 'Redis Sizing for 100K+ RPM (10M Daily Users)',
    scenario:
      'Protect an API doing 120,000 RPM (2,000 avg RPS, 10,000 burst RPS) across 10M daily active users using Redis Token Buckets.',
    assumptions: [
      'Peak checks: 10,000 EVALSHA calls/sec',
      'Active keys within a 5-min TTL window: 500,000 keys',
      'Redis Hash overhead per key: ~160 bytes',
      'Single Redis shard handles 60K–100K simple Lua ops/sec',
    ],
    calculations: [
      {
        label: 'Active Redis RAM',
        formula: '500,000 keys × 160 bytes',
        result: '~80 MB (10M all at once is still only 1.6 GB)',
      },
      {
        label: 'Redis Shards Needed',
        formula: '10,000 ops/s ÷ 70,000 ops/s per shard',
        result: '1 shard (+ replica); 3 shards for safety',
      },
      {
        label: 'VPC Network Traffic',
        formula: '10,000 ops/s × 180 bytes round trip',
        result: '~1.8 MB/s (~14.4 Mbps)',
      },
    ],
    conclusion:
      'Token Bucket rate limiting uses very little memory. A small 3-shard Redis cluster handles hundreds of thousands of RPM with under 1ms overhead.',
  },
  comparison: {
    heading: 'Rate Limiting Algorithms Compared',
    summary:
      'Trade off burst allowance, edge accuracy, and per-key RAM.',
    columns: [
      'Algorithm',
      'Memory / Key',
      'Bursts',
      'Edge Accuracy',
      'When to Pick',
    ],
    rows: [
      [
        'Token Bucket',
        'O(1) (~160 B)',
        'Controlled bursts OK',
        'Exact',
        'Default pick for most APIs',
      ],
      [
        'Leaky Bucket',
        'O(queue)',
        'Smoothed to flat drip',
        'Exact',
        'Fragile downstream needing steady pace',
      ],
      [
        'Fixed Window',
        'O(1) (~80 B)',
        '2x burst at edge',
        'Loose at edges',
        'Coarse non-critical quotas only',
      ],
      [
        'Sliding Window Log',
        'O(N timestamps)',
        'Zero burst over window',
        '100% Exact',
        'Low-RPM strict routes (OTP, login)',
      ],
      [
        'Sliding Window Counter',
        'O(1) (~160 B)',
        'Smoothly damped',
        '~99.99% Exact',
        'High-volume edge/WAF protection',
      ],
    ],
  },
  cheatSheet: {
    whenToUse: [
      'Guard public APIs, OTP/login endpoints, LLM inference, and flash sales from bots and retry loops.',
      'Enforce limits at the API Gateway or edge so dropped traffic never touches app pods or DB pools.',
      'Return HTTP 429 with Retry-After and X-RateLimit-Remaining headers so SDKs back off cleanly.',
    ],
    whenToAvoid: [
      'Avoid limiting consumer mobile apps purely by IP. Carrier NAT (CGNAT) puts thousands of real users behind one IPv4 address.',
      'Avoid Sliding Window Log (Redis Sorted Sets of every timestamp) on high-RPS endpoints because RAM grows linearly with traffic.',
    ],
    keyNumbers: [
      { label: 'Redis Lua hop', value: '0.5 – 1.5 ms' },
      { label: 'Gateway Redis timeout', value: '3 – 5 ms cap' },
      { label: 'Token Bucket RAM', value: '~160 bytes/key' },
      { label: 'Throttle HTTP code', value: '429 Too Many Req' },
      { label: '1 Redis shard cap', value: '60K – 100K ops/s' },
      { label: 'Fixed Window bug', value: 'Up to 2x burst' },
    ],
    commonMistakes: [
      'Doing separate GET + INCR in app code instead of an atomic Redis Lua script.',
      'Passing gateway pod wall-clock timestamps instead of Redis TIME, causing clock skew bugs.',
      'Forgetting a Fail-Open vs Fail-Closed policy when Redis degrades.',
    ],
  },
  quiz: [
    {
      id: 'q1-fixed-window',
      prompt:
        'Your API uses a Fixed Window limit of 100 req/min. A client sends 100 calls at 12:00:58 and 100 more at 12:01:02. How many succeed in those 4 seconds?',
      options: [
        '100 succeed; the next 100 get HTTP 429',
        'All 200 succeed because the minute counter reset at 12:01:00',
        '150 succeed due to weighted averaging',
        '0 succeed because bursts violate fixed windows',
      ],
      correctIndex: 1,
      explanation:
        'Fixed Window resets cleanly at 12:01:00, letting a client push 2x the limit across a 2-second boundary. Use Token Bucket or Sliding Window Counter to prevent this.',
    },
    {
      id: 'q2-redis-fail',
      prompt:
        'Your rate-limiter Redis cluster drops packets for 30 seconds during peak dinner rush. What is the safest policy for /api/checkout vs /api/send-otp?',
      options: [
        'Fail-Closed on both so zero unchecked calls enter',
        'Fail-Open with a local per-pod cap on /checkout, and Fail-Closed on /send-otp',
        'Retry Redis 5 times synchronously on every request',
        'Fall back to counting requests in PostgreSQL',
      ],
      correctIndex: 1,
      explanation:
        'Failing closed on /checkout stops 100% of revenue for a Redis hiccup, so fail-open with a local safety cap. Failing open on /send-otp invites SMS-pumping fraud, so fail-closed there.',
    },
  ],
  faqs: [
    {
      question: 'Where should a distributed rate limiter sit?',
      answer:
        'Put it inside the API Gateway or edge proxy (Envoy, Kong, NGINX, Cloudflare) backed by Redis. Rejecting abusive traffic at the edge keeps bad requests off your app servers and database pools.',
    },
    {
      question: 'Why use a Redis Lua script instead of separate GET and SET calls?',
      answer:
        'Separate GET and SET calls from multiple gateway pods create race conditions where concurrent requests bypass the quota. One Redis Lua script (EVALSHA) runs atomically in a single round trip.',
    },
    {
      question: 'How do you handle clock skew in a distributed rate limiter?',
      answer:
        'Never trust individual gateway pod clocks for refill timestamps. Read Redis server TIME inside the Lua script so all pods share one monotonic time source per shard.',
    },
    {
      question: 'What is the difference between Token Bucket and Leaky Bucket?',
      answer:
        'Token Bucket allows short bursts up to bucket capacity while capping the average rate, which feels snappy for users. Leaky Bucket drains a FIFO queue at a strictly constant outflow rate to protect fragile downstream systems.',
    },
    {
      question: 'Should a rate limiter fail-open or fail-closed if Redis goes down?',
      answer:
        'Fail-open with a coarse local in-memory cap on revenue paths like browsing and checkout so buyers are not blocked. Fail-closed on security or paid paths like OTP SMS, password reset, and costly AI endpoints.',
    },
  ],
  relatedSlugs: ['what-happens-when-you-type-a-url', 'consistent-hashing'],
};
