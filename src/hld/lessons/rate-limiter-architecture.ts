import type { HldLesson } from '../types';

export const rateLimiterArchitectureLesson: HldLesson = {
  slug: 'rate-limiter-architecture',
  lessonNumber: 13,
  moduleId: 'reliability',
  title: 'How a Distributed Rate Limiter Works at 100K+ RPM',
  subtitle:
    'Stop traffic tsunamis, bots, and noisy neighbors using API Gateways, Redis Token Buckets, atomic Lua scripts, and HTTP 429 headers.',
  difficulty: 'Intermediate',
  summary:
    'See how production distributed rate limiters protect backend services during 10× traffic spikes. Step visually through token bucket refill mechanics, atomic Redis Lua execution to stop race conditions, HTTP 429 rejection at the gateway, and fail-open resilience when Redis degrades.',
  seo: {
    metaTitle: 'Distributed Rate Limiter System Design: Animated HLD | Kshitij',
    metaDescription:
      'Visual animated system design of a Distributed Rate Limiter at 100K+ RPM. Learn Token Bucket vs Sliding Window, atomic Redis Lua scripts, and HTTP 429 protection.',
    primaryKeyword: 'distributed rate limiter system design',
    secondaryKeywords: [
      'token bucket vs leaky bucket',
      'redis lua rate limiter',
      'api gateway rate limiting architecture',
      'HTTP 429 retry-after system design',
      'sliding window counter rate limiter',
    ],
    publishedAt: '2026-12-03',
    updatedAt: '2026-12-03',
    readingTimeMinutes: 10,
  },
  reel: {
    hook: 'How One Bot Script Takes Down a 100K RPM API',
    tag: 'HLD VISUAL · 13',
    cta: 'Interactive Redis Token Bucket walkthrough at ikshitij.com/hld',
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
          role: 'Everyday mobile and web shoppers sending normal request volumes within configured quotas.',
          examples: ['iOS / Android Apps', 'Authenticated Browsers'],
          bottleneck: 'Without per-user/IP rate limits, legitimate users suffer 503 timeouts when a single noisy neighbor saturates the cluster.',
          scalingTip: 'Always isolate rate-limit keys by user_id (authenticated) or subnet/API key rather than one global bucket.',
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
          role: 'Price scrapers, credential-stuffing bots, or buggy client retry loops sending 10–50× normal request volume.',
          examples: ['Automated Scrapers', 'Runaway Mobile Retry Loops', 'Flash-Sale Bots'],
          bottleneck: 'Unchecked spikes exhaust backend worker threads, database connections, and downstream paid LLM/SMS quotas.',
          scalingTip: 'Reject abusive traffic as early as possible (CDN WAF + API Gateway) before it touches business microservices.',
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
          role: 'Intercepts every inbound HTTP request, extracts the limit key (user_id, IP, route), and enforces allow/drop decisions.',
          examples: ['Envoy Ratelimit', 'Kong Gateway', 'NGINX / Go Middleware'],
          bottleneck: 'Adding a synchronous network hop to Redis on every request requires strict timeouts (<5ms) so the limiter never slows the API.',
          scalingTip: 'Load rules asynchronously into local gateway RAM and evaluate Redis counters over pipelined/persistent TCP pools.',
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
          role: 'Stores shared token counts and refill timestamps across all stateless API Gateway instances in RAM.',
          examples: ['Redis Cluster', 'Valkey', 'Dragonfly'],
          bottleneck: 'Naive GET-then-SET across multiple gateway pods creates race conditions allowing 2–5× limit bypasses.',
          scalingTip: 'Execute refill + decrement inside a single atomic Redis Lua script (EVALSHA) so check-and-update is strictly serialized.',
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
          role: 'Defines per-endpoint quotas (e.g., 100 req/min on /checkout, 5 req/min on /otp) synced to gateway memory.',
          examples: ['etcd / Consul', 'GitOps YAML Config', 'S3 + Polling'],
          bottleneck: 'Querying rules from disk per request would add huge latency; rules must stay hot in local gateway memory.',
          scalingTip: 'Push dynamic emergency throttle overrides within 5 seconds during live production incidents.',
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
          role: 'Core revenue-critical microservice executing checkout, pricing, and inventory operations.',
          examples: ['Checkout Service', 'Pricing API', 'OTP / Auth Service'],
          bottleneck: 'Expensive downstream calls (DB writes, payment gateways) collapse fast when concurrency exceeds capacity.',
          scalingTip: 'Combine outer edge rate limiting with inner service concurrency limits (adaptive load shedding).',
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
          role: 'Durable transactional database storing orders, payments, and stock counts.',
          examples: ['PostgreSQL', 'MongoDB Cluster'],
          bottleneck: 'Once connection pool saturation hits 100%, latency spikes vertically and recovery takes minutes.',
          scalingTip: 'Rate limiting keeps DB CPU inside the 40–60% safe operating zone even during a 20× traffic tsunami.',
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
      title: 'Step 1: Traffic Tsunami Without Rate Limiting',
      reelCaption: 'A 40K RPS scraper flood hits your API and starves real users.',
      reelDurationSec: 5,
      explanation:
        'During a flash sale or scraper attack, abusive traffic surges to 40,000 RPS alongside 2,000 RPS of paying customers. Without a rate limiter at the API Gateway, every single request flows straight into the Order Service and Primary Database. Connection pools hit 100%, latency balloons past 8 seconds, and real customers see 503 Service Unavailable errors.',
      takeaway: 'An unprotected backend treats a malicious scraper and a paying checkout user identically — taking everyone down together.',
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
        { label: 'Inbound Traffic', value: '42,000 RPS', delta: '21× Normal', trend: 'bad' },
        { label: 'Legit User p99', value: '8,400 ms', delta: '503 Failures', trend: 'bad' },
        { label: 'DB Connections', value: '500 / 500', delta: 'Saturated', trend: 'bad' },
        { label: 'Error Rate', value: '68%', delta: 'Total Outage', trend: 'bad' },
      ],
    },
    {
      id: 'rl-rules-loaded',
      stepNumber: 2,
      title: 'Step 2: API Gateway Loads Quota Rules & Checks Redis Atomically',
      reelCaption: 'Gateway runs a 0.6ms atomic Redis Lua script to check tokens.',
      reelDurationSec: 5,
      explanation:
        'Now we enable distributed rate limiting at the API Gateway. Quota rules (e.g., burst capacity = 20 tokens, refill rate = 10 tokens/sec per user_id or IP) are cached locally in gateway memory so rule lookups cost 0ms. For each request, the gateway sends a single atomic Redis Lua script (EVALSHA) that calculates refilled tokens and decrements 1 token in a single indivisible operation.',
      takeaway: 'Never do separate Redis GET + DECR calls from multiple gateways — concurrent requests will read the same count and bypass your limit.',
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
        { label: 'Limiter Overhead', value: '0.7 ms', delta: 'Redis Pipeline', trend: 'good' },
        { label: 'Race Conditions', value: '0', delta: 'Atomic Lua', trend: 'good' },
        { label: 'Tokens Left', value: '19 / 20', delta: 'Allowed', trend: 'good' },
        { label: 'Rule Lookup', value: '0.01 ms', delta: 'Local RAM', trend: 'good' },
      ],
    },
    {
      id: 'rl-legit-allowed',
      stepNumber: 3,
      title: 'Step 3: Legitimate Users Consume Tokens & Pass Cleanly',
      reelCaption: 'Real shoppers have tokens available — requests sail through at 28ms.',
      reelDurationSec: 4.5,
      explanation:
        'Because legitimate user uid:4821 stays within their 10 req/s quota (with burst allowance up to 20 for page loads), Redis returns allowed = true with 19 remaining tokens. The gateway forwards the request to the Order Service and attaches standard transparency headers: X-RateLimit-Remaining: 19 and X-RateLimit-Limit: 20.',
      takeaway: 'Token Bucket naturally allows short legitimate bursts (like loading 5 widgets at once) while capping sustained rate.',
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
        { label: 'Legit User p99', value: '28 ms', delta: '99.9% faster', trend: 'good' },
        { label: 'Service CPU', value: '32%', delta: 'Healthy', trend: 'good' },
        { label: 'DB Connections', value: '42 / 500', delta: '91% Headroom', trend: 'good' },
        { label: 'Status Code', value: '200 OK', delta: 'X-RateLimit', trend: 'good' },
      ],
    },
    {
      id: 'rl-bot-throttled',
      stepNumber: 4,
      title: 'Step 4: Bot Exhausts Bucket — Instant HTTP 429 at the Edge',
      reelCaption: 'Bot bucket hits 0 tokens → blocked with HTTP 429 before backend!',
      reelDurationSec: 5,
      explanation:
        'Within 5 milliseconds, the scraper IP drains all 20 tokens in its Redis bucket to zero. Every subsequent request from that bot is rejected immediately at the API Gateway with HTTP 429 Too Many Requests and a Retry-After header. Zero abusive traffic reaches the Order Service or Primary Database — saving thousands of dollars in autoscaling and protecting paying shoppers.',
      takeaway: 'Dropping 40,000 RPS at the gateway costs pennies in CPU compared to running them through microservices and SQL.',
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
        { label: 'Backend Traffic', value: '2,020 RPS', delta: 'Completely Flat', trend: 'good' },
        { label: 'Legit User p99', value: '31 ms', delta: 'Zero Impact', trend: 'good' },
        { label: 'Response Header', value: '429 + Retry', delta: 'RFC 6585', trend: 'good' },
      ],
    },
    {
      id: 'rl-fail-open',
      stepNumber: 5,
      title: 'Step 5: Resilience — What If Redis Itself Times Out?',
      reelCaption: 'If Redis blips, fail-open with local fallback so real users keep buying.',
      reelDurationSec: 5.5,
      explanation:
        'A distributed rate limiter must never become a Single Point of Failure. Set an aggressive 5ms Redis timeout at the gateway. If Redis becomes unreachable, choose per-route degradation: "Fail-Open + Local In-Memory Bucket" for revenue endpoints like /checkout (so shoppers can still buy with a coarse per-pod safety cap), and "Fail-Closed" for high-cost security endpoints like /send-otp or /reset-password.',
      takeaway: 'Revenue paths fail-open with local fallback; security/SMS-cost paths fail-closed. Never let a Redis hiccup take down checkout.',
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
      heading: 'Why Atomic Redis Lua Scripts Are Mandatory in Multi-Pod Gateways',
      paragraphs: [
        'In a single-server toy prototype, reading a counter from Redis, checking if count < limit, and incrementing it works fine. In production with 20 API Gateway pods handling 100K+ RPM, two pods routinely read tokens = 1 at the exact same microsecond, both decide the request is allowed, and both write back tokens = 0. Under heavy concurrency, this TOCTOU (Time-of-Check to Time-of-Use) race lets bursts leak 3–10× past your configured threshold.',
        'Because Redis executes Lua scripts atomically on its single-threaded command loop, bundling timestamp refill calculation, quota check, token decrement, and key TTL expiry inside one EVALSHA script eliminates race conditions completely with just 1 network round trip.',
      ],
      codeSnippet: {
        language: 'lua',
        title: 'Production Atomic Token Bucket Script for Redis (EVALSHA)',
        code: `-- KEYS[1] = "rl:user:4821", ARGV = {capacity, refill_per_sec, now_ms, requested}
local capacity   = tonumber(ARGV[1])
local rate       = tonumber(ARGV[2])
local now_ms     = tonumber(ARGV[3])
local requested  = tonumber(ARGV[4])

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
      id: 'five-rate-limiting-algorithms',
      heading: 'Choosing the Right Algorithm: Token Bucket vs. Sliding Window Counter',
      paragraphs: [
        'Interviewers love comparing the five classic rate-limiting algorithms. The practical reality in modern production stacks is that 90% of high-scale companies converge on either Token Bucket (when short user bursts should feel snappy) or Sliding Window Counter (when strict smooth enforcement with tiny memory overhead is required).',
      ],
      bulletPoints: [
        {
          title: 'Token Bucket (Stripe, AWS API Gateway, Envoy)',
          detail:
            'Stores only 2 numbers per key (tokens + last_refill_ts — ~48 bytes). Permits controlled bursts up to bucket capacity while bounding long-term average rate.',
        },
        {
          title: 'Fixed Window Counter (Watch the Boundary Burst Bug!)',
          detail:
            'Simplest to code (INCR key + EXPIRE 60), but allows 2× the limit across a minute boundary (e.g., 100 requests at 12:00:59 and 100 more at 12:01:01 = 200 in 2 seconds).',
        },
        {
          title: 'Sliding Window Counter (Cloudflare Production Favorite)',
          detail:
            'Approximates a rolling window using a weighted average of the current and previous fixed windows. Eliminates boundary spikes while keeping O(1) memory (just 2 counters per key).',
        },
      ],
    },
    {
      id: 'multi-region-synchronization',
      heading: 'Scaling Across Multiple Regions Without Global Latency',
      paragraphs: [
        'Never send synchronous rate-limiter checks from a Mumbai API Gateway to a Redis cluster in US-East — the 180ms round trip destroys your latency SLA. For multi-region architectures, route users to regional Redis clusters via GeoDNS (sticky sessions) or run local regional quota slices that asynchronously sync global counters every 1–2 seconds via gossip or Kafka streams.',
        'At extreme scale (500K+ RPS), even local Redis round trips can bottleneck on a single hot key. Use a Two-Tier Limiter: batch-allocate 50 tokens at a time from Redis into local gateway RAM so 49 out of 50 requests validate in 100 nanoseconds locally with zero network calls.',
      ],
    },
  ],
  capacityMath: {
    heading: 'Redis Memory & Throughput Sizing for 100K+ RPM (10M Active Users)',
    scenario:
      'You are protecting an API handling 120,000 RPM (2,000 average RPS, 10,000 burst RPS) across 10 million daily active users with Token Bucket rate limiting in Redis.',
    assumptions: [
      'Peak check throughput: 10,000 Redis EVALSHA calls/sec',
      'Active concurrent keys inside a 5-minute TTL window: 500,000 keys (not all 10M users at the exact same minute)',
      'Memory per Redis Hash key (key name + tokens + ts + Redis dict overhead): ~160 bytes',
      'Single Redis shard easily sustains 60,000–100,000 simple Lua ops/sec',
    ],
    calculations: [
      {
        label: 'Peak Redis RAM Usage (Active Window)',
        formula: '500,000 active keys × 160 bytes',
        result: '~80 MB RAM (tiny! Even 10M simultaneous users is only 1.6 GB)',
      },
      {
        label: 'Redis Shard CPU Capacity Needed',
        formula: '10,000 ops/sec ÷ 70,000 ops/sec per shard',
        result: '1 primary shard (+ 1 replica for HA); 3-node cluster for headroom',
      },
      {
        label: 'Network Bandwidth (Gateway ↔ Redis)',
        formula: '10,000 ops/sec × 180 bytes round-trip payload',
        result: '~1.8 MB/s (~14.4 Mbps — negligible inside a VPC)',
      },
    ],
    conclusion:
      'Token Bucket rate limiting is astonishingly memory-efficient. A modest 3-shard Redis Cluster with 4 GB RAM per node can guard hundreds of thousands of RPM with sub-millisecond overhead.',
  },
  comparison: {
    heading: 'Rate Limiting Algorithms Compared Side-by-Side',
    summary:
      'Select your rate limiting algorithm based on burst tolerance, boundary strictness, and per-user Redis memory cost.',
    columns: [
      'Algorithm',
      'Memory / Key',
      'Burst Handling',
      'Boundary Accuracy',
      'Production Verdict',
    ],
    rows: [
      [
        'Token Bucket',
        'O(1) (~160 B)',
        'Allows controlled bursts',
        'Exact',
        'Default choice for most public & internal APIs',
      ],
      [
        'Leaky Bucket (Queue)',
        'O(queue size)',
        'Smooths bursts to constant drip',
        'Exact',
        'Best when downstream needs strictly steady write pace',
      ],
      [
        'Fixed Window Counter',
        'O(1) (~80 B)',
        'Allows 2× burst at window edges',
        'Poor at edges',
        'Only for coarse non-critical quotas',
      ],
      [
        'Sliding Window Log',
        'O(N timestamps)',
        'Strict zero-burst over window',
        '100% Exact',
        'Expensive RAM; use only for low-RPM sensitive routes (OTP)',
      ],
      [
        'Sliding Window Counter',
        'O(1) (~160 B)',
        'Smoothly damped',
        '~99.99% Exact',
        'Top choice for high-volume edge/WAF protection',
      ],
    ],
  },
  cheatSheet: {
    whenToUse: [
      'Protect public APIs, login/OTP endpoints, expensive LLM inference endpoints, and flash-sale checkouts from bots and noisy neighbors.',
      'Place primary rate limiting at the API Gateway / Edge layer so rejected traffic never consumes application compute or DB connections.',
      'Always return HTTP 429 Too Many Requests with Retry-After and X-RateLimit-Remaining headers so well-behaved SDKs back off cleanly.',
    ],
    whenToAvoid: [
      'Do not rely purely on static IP rate limits for consumer mobile apps — carrier-grade NAT (CGNAT) puts thousands of real users behind one mobile IP; key by authenticated user_id whenever possible.',
      'Do not use Sliding Window Log (Redis Sorted Sets storing every timestamp) on 100K RPS routes — memory explodes linearly with request count.',
    ],
    keyNumbers: [
      { label: 'Redis Lua check latency', value: '0.5 – 1.5 ms' },
      { label: 'Gateway Redis timeout', value: '3 – 5 ms strict cap' },
      { label: 'Token Bucket RAM / key', value: '~160 bytes' },
      { label: 'HTTP throttle status', value: '429 Too Many Requests' },
      { label: 'Single Redis shard RPS', value: '60K – 100K ops/s' },
      { label: 'Fixed Window edge bug', value: 'Up to 2× burst spike' },
    ],
    commonMistakes: [
      'Using GET followed by INCR in application code instead of an atomic Redis Lua script, creating race conditions.',
      'Forgetting Fail-Open vs Fail-Closed policy when Redis goes down.',
      'Rate-limiting strictly by IP address for mobile users behind corporate Wi-Fi or 4G/5G CGNAT.',
    ],
  },
  quiz: [
    {
      id: 'q1-fixed-window',
      prompt:
        'Your API uses a Fixed Window rate limiter set to 100 requests per minute. A client sends 100 requests at 12:00:58 and 100 more requests at 12:01:02. How many requests succeed within that 4-second span?',
      options: [
        '100 requests succeed; the next 100 get HTTP 429',
        'All 200 requests succeed because the minute bucket reset at 12:01:00',
        '150 requests succeed due to weighted averaging',
        '0 requests succeed because bursts violate fixed windows',
      ],
      correctIndex: 1,
      explanation:
        'This is the famous Fixed Window edge-burst flaw: because the counter resets cleanly at 12:01:00, a client can send 2× the quota across a 2-second boundary. Switching to Token Bucket or Sliding Window Counter fixes this completely.',
    },
    {
      id: 'q2-redis-fail',
      prompt:
        'During an evening grocery rush, your Rate Limiter’s Redis cluster experiences a 30-second network partition. What is the safest strategy for POST /api/checkout vs POST /api/send-otp?',
      options: [
        'Fail-Closed on both so zero unverified traffic enters the VPC',
        'Fail-Open with local per-pod fallback on /checkout, and Fail-Closed on /send-otp',
        'Retry Redis synchronously 5 times with exponential backoff on every HTTP request',
        'Fall back to querying PostgreSQL on every request to count user requests',
      ],
      correctIndex: 1,
      explanation:
        'Failing closed on /checkout halts 100% of company revenue for a Redis blip — instead fail-open with a coarse local in-memory cap. Failing open on /send-otp exposes you to massive SMS-pumping fraud, so security/paid endpoints should fail-closed (or tighten aggressively).',
    },
  ],
  faqs: [
    {
      question: 'Where should a distributed rate limiter live in system architecture?',
      answer:
        'Place the primary rate limiter inside the API Gateway or Edge Proxy (such as Envoy, Kong, NGINX, or Cloudflare) backed by a low-latency Redis cluster. Blocking abusive traffic at the perimeter prevents bad requests from consuming application threads, downstream microservice hops, or database connections.',
    },
    {
      question: 'Why use Redis Lua scripts instead of Redis MULTI/EXEC or separate GET/SET calls?',
      answer:
        'Separate GET and SET calls across multiple gateway instances suffer from race conditions where concurrent requests read stale token counts and bypass quotas. A single Redis Lua script (invoked via EVALSHA) runs atomically inside Redis’s single-threaded engine in one network round trip, guaranteeing exact quota enforcement.',
    },
    {
      question: 'What is the difference between Token Bucket and Leaky Bucket rate limiting?',
      answer:
        'Token Bucket allows short bursts up to the bucket capacity as long as tokens have accumulated, making user-facing APIs feel responsive while capping average rate. Leaky Bucket drains requests from a FIFO queue at a strictly constant outflow rate, smoothing bursts into flat traffic for fragile downstream systems.',
    },
    {
      question: 'Should a rate limiter fail-open or fail-closed if Redis goes down?',
      answer:
        'It depends on the endpoint’s business risk. Revenue-critical endpoints like product browsing and checkout should fail-open with a local in-memory per-pod safety limiter so real customers are not locked out. High-risk or high-cost endpoints like OTP SMS triggers, password resets, and expensive AI endpoints should fail-closed.',
    },
    {
      question: 'Why is rate limiting strictly by IP address dangerous for mobile apps?',
      answer:
        'Mobile telecom carriers use Carrier-Grade NAT (CGNAT), and offices/universities use shared NAT gateways, meaning thousands of legitimate users often share one public IPv4 address. Always rate-limit authenticated traffic by user_id or API key, reserving IP limits for unauthenticated edge DDoS thresholds.',
    },
  ],
  relatedSlugs: ['how-a-request-travels', 'consistent-hashing'],
};
