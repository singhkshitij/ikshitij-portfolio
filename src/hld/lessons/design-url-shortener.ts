import type { HldLesson } from '../types';

export const designUrlShortenerLesson: HldLesson = {
  slug: 'design-url-shortener',
  lessonNumber: 20,
  moduleId: 'case-studies',
  title: 'Design a URL Shortener (TinyURL / Bitly)',
  subtitle:
    'Scale TinyURL to 116K reads/sec using Base62 KGS blocks, Redis cache-aside, 301 vs 302 redirects, Kafka analytics, and sharded SQL.',
  difficulty: 'Intermediate',
  summary:
    'Learn URL shortener system design end to end for TinyURL and Bitly scale. Trace how 100M daily links get collision-free 7-character Base62 codes from a Key Generation Service (KGS) or Snowflake IDs, serve 116K redirects/sec from Redis cache in under 1ms, choose between HTTP 301 and 302 redirects, stream click analytics via Kafka, and isolate viral hot keys.',
  seo: {
    metaTitle: 'URL Shortener System Design: TinyURL & Base62 | Kshitij',
    metaDescription:
      'Animated URL shortener system design guide (TinyURL / Bitly): Base62 encoding, KGS vs Snowflake IDs, 301 vs 302 redirects, Redis caching, and DB sharding.',
    primaryKeyword: 'url shortener system design',
    secondaryKeywords: [
      'design a url shortener like bitly',
      'tinyurl system design interview',
      'base62 encoding url shortener',
      '301 vs 302 redirect url shortener',
      'key generation service kgs url shortener',
    ],
    publishedAt: '2026-12-13',
    updatedAt: '2026-12-13',
    readingTimeMinutes: 8,
  },
  infographic: {
    src: '/assets/hld/design-url-shortener-infographic.png',
    alt: 'URL shortener system design infographic showing Base62 Key Generation Service (KGS) write flow, Feistel scrambling, Redis cache-aside redirect flow with HTTP 301 vs 302, Bloom filter protection, and async Kafka click analytics',
    caption:
      'Write path using KGS Base62 blocks and custom alias guards alongside the 100:1 Redis read path, 301/302 redirects, and async Kafka click analytics.',
    width: 1344,
    height: 756,
  },
  reel: {
    hook: 'Design TinyURL for 100M Links in 45 Seconds',
    tag: 'HLD VISUAL · 20',
    cta: 'Interactive TinyURL flow at ikshitij.com/hld',
    accent: 'emerald',
  },
  diagram: {
    ariaTitle: 'Animated URL shortener system design diagram for TinyURL and Bitly',
    ariaDescription:
      'Pictorial system architecture diagram tracing link creation through an API Gateway, Key Generation Service (KGS) Base62 encoder, and Sharded DB, and tracing 100:1 redirects through Redis Cluster, Bloom filter, and async Kafka click analytics.',
    zones: [
      {
        id: 'client-zone',
        label: 'CLIENTS & EDGE',
        x: 24,
        y: 34,
        width: 185,
        height: 432,
        reel: { x: 24, y: 18, width: 492, height: 112 },
        tone: 'zinc',
      },
      {
        id: 'gateway-zone',
        label: 'GATEWAY & REDIRECT',
        x: 245,
        y: 34,
        width: 200,
        height: 432,
        reel: { x: 24, y: 142, width: 492, height: 112 },
        tone: 'blue',
      },
      {
        id: 'core-zone',
        label: 'CACHE & KGS',
        x: 485,
        y: 34,
        width: 200,
        height: 432,
        reel: { x: 24, y: 276, width: 492, height: 136 },
        tone: 'emerald',
      },
      {
        id: 'data-zone',
        label: 'SHARDS & ANALYTICS',
        x: 725,
        y: 34,
        width: 210,
        height: 432,
        reel: { x: 24, y: 434, width: 492, height: 158 },
        tone: 'amber',
      },
    ],
    nodes: [
      {
        id: 'clickers',
        label: 'Short Clickers',
        sublabel: '116K Reads/sec',
        icon: 'mobile',
        pos: { x: 115, y: 155 },
        reelPos: { x: 140, y: 74 },
        inspector: {
          role: 'Browsers and mobile apps clicking short links at a 100:1 read-to-write ratio.',
          examples: ['Social Feeds', 'SMS Campaigns', 'QR Codes'],
          bottleneck: 'Viral celebrity links drive tens of thousands of simultaneous hits to one short_code.',
          scalingTip: 'Return HTTP 301 for static cacheable redirects or pair HTTP 302 with edge caching and Redis.',
        },
      },
      {
        id: 'creators',
        label: 'Link Creators',
        sublabel: '1.16K Writes/s',
        icon: 'browser',
        pos: { x: 115, y: 345 },
        reelPos: { x: 400, y: 74 },
        inspector: {
          role: 'Users and backend jobs shortening long URLs via POST /shorten or reserving a custom alias.',
          examples: ['Bitly Dashboard', 'Marketing API', 'Share SDK'],
          bottleneck: 'Spam bots flood write endpoints or probe custom aliases unless rate limiting is enforced.',
          scalingTip: 'Apply per-API-key Token Bucket rate limiting and scan destinations against Safe Browsing lists.',
        },
      },
      {
        id: 'gateway',
        label: 'API & Redirect',
        sublabel: 'WAF · Rate Limit',
        icon: 'api-gateway',
        pos: { x: 345, y: 250 },
        reelPos: { x: 270, y: 196 },
        inspector: {
          role: 'Validates URLs, enforces rate limits, checks Bloom filters for unknown keys, and issues 301 or 302 redirects.',
          examples: ['Go HTTP Fleet', 'Envoy Proxy', 'Cloudflare Workers'],
          bottleneck: 'Writing click counts synchronously to SQL doubles redirect latency and locks hot rows.',
          scalingTip: 'Emit click events asynchronously to Kafka and respond immediately after cache lookup.',
        },
      },
      {
        id: 'redis',
        label: 'Redis Cluster',
        sublabel: 'Hot Links · 0.8ms',
        icon: 'cache',
        pos: { x: 585, y: 145 },
        reelPos: { x: 140, y: 350 },
        inspector: {
          role: 'Caches the hottest 20% of short links (80/20 Pareto traffic) in RAM for sub-millisecond redirects.',
          examples: ['Redis 7 Cluster', 'Valkey', 'L1 In-Process LRU'],
          bottleneck: 'When one viral link expires, thousands of cache misses hit the DB together; fake codes trigger 404 misses.',
          scalingTip: 'Combine Single-Flight request coalescing with a Bloom filter and 24h jittered TTLs.',
        },
      },
      {
        id: 'kgs',
        label: 'KGS / Base62',
        sublabel: '7-Char · Zero Dup',
        icon: 'microservice',
        pos: { x: 585, y: 355 },
        reelPos: { x: 400, y: 350 },
        inspector: {
          role: 'Allocates non-overlapping 10K-ID token ranges to pods and encodes each ID via Feistel permutation + Base62.',
          examples: ['etcd Range Lease', 'Snowflake ID', 'Base62 Encoder'],
          bottleneck: 'Hashing URLs with MD5 causes birthday-paradox collisions requiring slow DB read-before-write loops.',
          scalingTip: 'Lease pre-allocated numeric blocks per pod so short-code generation runs in 0ms in local RAM.',
        },
      },
      {
        id: 'shards',
        label: 'Sharded DB',
        sublabel: 'hash(short_code)',
        icon: 'database',
        pos: { x: 825, y: 145 },
        reelPos: { x: 140, y: 516 },
        inspector: {
          role: 'Stores durable short_code to long_url mappings partitioned by consistent hashing across SQL or NoSQL shards.',
          examples: ['Sharded PostgreSQL', 'DynamoDB', 'Vitess / MySQL'],
          bottleneck: 'One unsharded primary fills disk at 36.5 TB over 10 years and bottlenecks on cold miss scans.',
          scalingTip: 'Shard by hash(short_code) for single-shard O(1) lookups and clean horizontal growth.',
        },
      },
      {
        id: 'kafka',
        label: 'Kafka Analytics',
        sublabel: 'Async Click Log',
        icon: 'queue',
        pos: { x: 825, y: 355 },
        reelPos: { x: 400, y: 516 },
        inspector: {
          role: 'Buffers click telemetry (short_code, country, referrer, timestamp) asynchronously for batch or stream aggregation.',
          examples: ['Apache Kafka', 'ClickHouse', 'Flink Aggregator'],
          bottleneck: 'Synchronous DB updates on every click crush row locks on viral links.',
          scalingTip: 'Batch click events every 10ms in Go workers and flush rollups into ClickHouse.',
        },
      },
    ],
    edges: [
      { id: 'click-gw', from: 'clickers', to: 'gateway', label: 'GET /:code', curve: -10, reelCurve: -8 },
      { id: 'create-gw', from: 'creators', to: 'gateway', label: 'POST /shorten', curve: 10, reelCurve: 8 },
      { id: 'gw-redis', from: 'gateway', to: 'redis', label: 'Cache Lookup', curve: -12, reelCurve: -10 },
      { id: 'gw-kgs', from: 'gateway', to: 'kgs', label: 'Mint Base62', curve: 12, reelCurve: 10 },
      { id: 'redis-shards', from: 'redis', to: 'shards', label: 'Miss Fallback', style: 'dashed', curve: 0, reelCurve: 0 },
      { id: 'kgs-shards', from: 'kgs', to: 'shards', label: 'Insert PK', curve: 0, reelCurve: 0 },
      { id: 'gw-kafka', from: 'gateway', to: 'kafka', label: 'Async Click', style: 'dashed', curve: -85, reelCurve: 110 },
    ],
  },
  steps: [
    {
      id: 'url-collision-and-db-overload',
      stepNumber: 1,
      title: '1. Naive MD5 truncation collides and uncached reads melt the DB',
      reelCaption: 'Truncated MD5 hashes trigger collisions while 116K reads/sec crush Postgres.',
      reelDurationSec: 5,
      explanation:
        'Using truncated MD5 or random strings triggers birthday-paradox hash collisions as rows cross billions, forcing slow SELECT-before-INSERT retries. Meanwhile, serving 116K redirects/sec straight from one uncached database saturates disk IOPS and spikes latency past 4.8 seconds.',
      takeaway: 'Never query the database to check random code collisions or serve 100:1 redirect traffic without cache.',
      nodeStates: {
        clickers: 'error',
        creators: 'warning',
        gateway: 'warning',
        redis: 'dimmed',
        kgs: 'error',
        shards: 'error',
        kafka: 'dimmed',
      },
      nodeBadges: {
        clickers: { text: '116K READS/S', tone: 'rose' },
        kgs: { text: 'HASH COLLISION', tone: 'rose' },
        shards: { text: 'DB SATURATED', tone: 'rose' },
      },
      activeEdges: ['click-gw', 'create-gw', 'gw-kgs', 'kgs-shards'],
      packets: [
        { id: 'p-u1a', edgeId: 'click-gw', label: '116K GET/s', tone: 'rose', durationSec: 1.1 },
        { id: 'p-u1b', edgeId: 'gw-kgs', label: 'MD5 Retry Loop', tone: 'amber', durationSec: 1.3, delaySec: 0.3 },
        { id: 'p-u1c', edgeId: 'kgs-shards', label: 'Pool Full 503', tone: 'rose', durationSec: 1.4, delaySec: 0.7 },
      ],
      metrics: [
        { label: 'DB Read QPS', value: '116,000/s', delta: 'No Cache Layer', trend: 'bad' },
        { label: 'Redirect p99', value: '4,800 ms', delta: 'Pool Exhausted', trend: 'bad' },
        { label: 'Write Collisions', value: 'Retry Loops', delta: 'MD5 Truncation', trend: 'bad' },
        { label: 'Error Rate', value: '62%', delta: '503 Timeouts', trend: 'bad' },
      ],
    },
    {
      id: 'url-kgs-base62-write',
      stepNumber: 2,
      title: '2. Write path mints 7-character Base62 codes with zero collisions',
      reelCaption: 'KGS leases 10K-ID ranges to pods and encodes 7-character Base62 codes.',
      reelDurationSec: 5,
      explanation:
        'Link Creators send 1,160 writes/sec. API Gateway applies Token Bucket rate limiting and reserves custom aliases (409 Conflict if taken). For auto-generated links, KGS leases disjoint 10K-ID blocks to pod memory. A Feistel permutation plus Base62 encoding turns each integer into a non-guessable 7-character code.',
      takeaway: 'Pre-minting KGS ID blocks and scrambling with Base62 yields O(1) generation with 3.52 trillion unique codes.',
      nodeStates: {
        clickers: 'dimmed',
        creators: 'active',
        gateway: 'active',
        redis: 'idle',
        kgs: 'active',
        shards: 'healthy',
        kafka: 'dimmed',
      },
      nodeBadges: {
        gateway: { text: 'RATE LIMIT OK', tone: 'blue' },
        kgs: { text: 'KGS + BASE62', tone: 'emerald' },
        shards: { text: 'INSERT PK 12ms', tone: 'emerald' },
      },
      activeEdges: ['create-gw', 'gw-kgs', 'kgs-shards'],
      packets: [
        { id: 'p-u2a', edgeId: 'create-gw', label: 'POST /shorten', tone: 'blue', durationSec: 1.3 },
        { id: 'p-u2b', edgeId: 'gw-kgs', label: 'Block ID #9042', tone: 'emerald', durationSec: 1.2, delaySec: 0.3 },
        { id: 'p-u2c', edgeId: 'kgs-shards', label: 'Code: x9Km2Pq', tone: 'emerald', durationSec: 1.3, delaySec: 0.7 },
      ],
      metrics: [
        { label: 'Keyspace (62^7)', value: '3.52 Trillion', delta: '83+ Years @ 100M/d', trend: 'good' },
        { label: 'ID Collision Risk', value: '0%', delta: 'Disjoint KGS Block', trend: 'good' },
        { label: 'Write Latency', value: '12 ms', delta: '1 Shard Insert', trend: 'good' },
        { label: 'Guessability', value: 'Scrambled', delta: 'Feistel Cipher', trend: 'good' },
      ],
    },
    {
      id: 'url-redis-redirect-happy-path',
      stepNumber: 3,
      title: '3. Read path hits Redis in 0.8ms and streams clicks to Kafka',
      reelCaption: 'Redis serves 95%+ of 116K/s redirects in 0.8ms while Kafka tracks clicks async.',
      reelDurationSec: 5,
      explanation:
        'Short Clickers send 116K GET requests/sec (100:1 read/write). Following the 80/20 Pareto rule, 95%+ hit Redis Cluster in 0.8ms. The redirect service returns HTTP 301 (browser-cached) or HTTP 302 (server-tracked) and publishes an async click analytics event to Kafka without blocking.',
      takeaway: 'Never write analytics synchronously on redirects. Serve from Redis and push clicks asynchronously to Kafka.',
      nodeStates: {
        clickers: 'healthy',
        creators: 'idle',
        gateway: 'active',
        redis: 'cached',
        kgs: 'idle',
        shards: 'dimmed',
        kafka: 'active',
      },
      nodeBadges: {
        gateway: { text: '301 / 302 RESP', tone: 'emerald' },
        redis: { text: 'HIT · 0.8ms', tone: 'emerald' },
        kafka: { text: 'ASYNC CLICK', tone: 'blue' },
      },
      activeEdges: ['click-gw', 'gw-redis', 'gw-kafka'],
      packets: [
        { id: 'p-u3a', edgeId: 'click-gw', label: 'GET /x9Km2Pq', tone: 'emerald', durationSec: 1.2 },
        { id: 'p-u3b', edgeId: 'gw-redis', label: 'HIT 0.8ms', tone: 'emerald', durationSec: 1.1, delaySec: 0.3 },
        { id: 'p-u3c', edgeId: 'gw-kafka', label: 'Click Event', tone: 'blue', durationSec: 1.4, delaySec: 0.7 },
      ],
      metrics: [
        { label: 'Redirect p99', value: '4.2 ms', delta: 'Redis RAM Hit', trend: 'good' },
        { label: 'Cache Hit Rate', value: '95.8%', delta: '80/20 Pareto', trend: 'good' },
        { label: 'DB Read QPS', value: '4,870/s', delta: '-95.8% Offload', trend: 'good' },
        { label: 'Analytics Lag', value: '0 ms Blocking', delta: 'Async Kafka', trend: 'good' },
      ],
    },
    {
      id: 'url-viral-hotkey-and-db-miss',
      stepNumber: 4,
      title: '4. Viral link expiry and 404 probes trigger shard hot spots',
      reelCaption: 'An expired viral link plus 404 scanner bots send 85K misses at one DB shard.',
      reelDurationSec: 5,
      explanation:
        'A celebrity short link drawing 85K RPS expires in Redis while bots probe random 7-character codes (cache penetration). Without guards, 85K misses hit one DB shard simultaneously, and non-existent codes waste SQL reads instead of returning fast 404 Not Found or 410 Gone for expired links.',
      takeaway: 'Viral short links create severe hot-key misses, and fake codes penetrate straight through Redis to SQL.',
      nodeStates: {
        clickers: 'warning',
        creators: 'idle',
        gateway: 'warning',
        redis: 'warning',
        kgs: 'idle',
        shards: 'error',
        kafka: 'idle',
      },
      nodeBadges: {
        clickers: { text: '85K VIRAL + BOTS', tone: 'rose' },
        redis: { text: 'TTL EXPIRED', tone: 'amber' },
        shards: { text: 'SHARD #2 98% CPU', tone: 'rose' },
      },
      activeEdges: ['click-gw', 'gw-redis', 'redis-shards'],
      packets: [
        { id: 'p-u4a', edgeId: 'click-gw', label: '85K Burst + 404s', tone: 'rose', durationSec: 1.1 },
        { id: 'p-u4b', edgeId: 'gw-redis', label: 'MISS / NULL', tone: 'amber', durationSec: 1.1, delaySec: 0.3 },
        { id: 'p-u4c', edgeId: 'redis-shards', label: 'Stampede SQL!', tone: 'rose', durationSec: 1.3, delaySec: 0.6 },
      ],
      metrics: [
        { label: 'Shard #2 Load', value: '98% CPU', delta: 'Hot-Key Miss', trend: 'bad' },
        { label: '404 Probe Rate', value: '12K/sec', delta: 'Penetrated DB', trend: 'bad' },
        { label: 'Redirect p99', value: '920 ms', delta: 'Miss Queueing', trend: 'warn' },
        { label: 'Expired Link Code', value: '410 Gone', delta: 'TTL Enforced', trend: 'neutral' },
      ],
    },
    {
      id: 'url-singleflight-bloom-sharding',
      stepNumber: 5,
      title: '5. Bloom filter, Single-Flight, L1 cache, and sharding isolate faults',
      reelCaption: 'Bloom filters drop fake codes while Single-Flight and L1 cache tame viral links.',
      reelDurationSec: 5,
      explanation:
        'A compact Bloom filter in gateway RAM rejects 99% of bogus codes before touching Redis or SQL. Single-Flight coalesces 85K misses on an expired viral key into 1 shard read, then pins it in an L1 pod cache for 5 seconds. Consistent hashing distributes cold reads evenly across shards.',
      takeaway: 'Layer Bloom filters, Single-Flight coalescing, and L1 caches over hash-sharded storage to neutralize hot spots.',
      nodeStates: {
        clickers: 'healthy',
        creators: 'idle',
        gateway: 'active',
        redis: 'active',
        kgs: 'idle',
        shards: 'healthy',
        kafka: 'healthy',
      },
      nodeBadges: {
        gateway: { text: 'BLOOM + L1 CACHE', tone: 'emerald' },
        redis: { text: 'SINGLE-FLIGHT 1X', tone: 'emerald' },
        shards: { text: 'SHARD CPU 22%', tone: 'emerald' },
      },
      activeEdges: ['click-gw', 'gw-redis', 'redis-shards'],
      packets: [
        { id: 'p-u5a', edgeId: 'click-gw', label: 'Bogus -> 404 RAM', tone: 'amber', durationSec: 1.2 },
        { id: 'p-u5b', edgeId: 'gw-redis', label: 'Coalesced Miss', tone: 'blue', durationSec: 1.2, delaySec: 0.3 },
        { id: 'p-u5c', edgeId: 'redis-shards', label: '1 Query / 85K', tone: 'emerald', durationSec: 1.4, delaySec: 0.7 },
      ],
      metrics: [
        { label: 'Fake ID DB Hits', value: '< 1%', delta: 'Bloom Filtered', trend: 'good' },
        { label: 'Stampede SQL', value: '1 / pod', delta: 'Single-Flight', trend: 'good' },
        { label: 'Viral Link p99', value: '1.1 ms', delta: 'L1 In-Memory', trend: 'good' },
        { label: 'Shard CPU', value: '22%', delta: 'Consistent Hash', trend: 'good' },
      ],
    },
    {
      id: 'url-production-steady-state',
      stepNumber: 6,
      title: '6. Multi-region CDN, sharded DB, and async TTL cleanup hit 99.99%',
      reelCaption: 'CDN edge redirects, Redis, sharded DB, and Kafka sustain 116K+ RPS at 99.99%.',
      reelDurationSec: 4.5,
      explanation:
        'In steady production, Edge CDN caches 301 links close to users, Redis serves 96%+ of 302 tracked redirects in sub-millisecond RAM, consistent hashing balances Sharded DB replicas, background jobs prune expired rows (410 Gone), and Kafka streams rollups to ClickHouse at 99.99% uptime.',
      takeaway: 'Separate low-volume write generation from heavily cached read redirects and asynchronous analytics pipelines.',
      nodeStates: {
        clickers: 'healthy',
        creators: 'healthy',
        gateway: 'healthy',
        redis: 'healthy',
        kgs: 'healthy',
        shards: 'healthy',
        kafka: 'healthy',
      },
      nodeBadges: {
        gateway: { text: 'CDN + L1 · 3ms', tone: 'emerald' },
        redis: { text: '96% HIT · LRU', tone: 'emerald' },
        kafka: { text: 'CLICKHOUSE OK', tone: 'blue' },
      },
      activeEdges: ['click-gw', 'create-gw', 'gw-redis', 'gw-kgs', 'kgs-shards', 'gw-kafka'],
      packets: [
        { id: 'p-u6a', edgeId: 'click-gw', label: '302 Tracked', tone: 'emerald', durationSec: 1.2 },
        { id: 'p-u6b', edgeId: 'gw-redis', label: '0.8ms Hit', tone: 'emerald', durationSec: 1.2, delaySec: 0.3 },
        { id: 'p-u6c', edgeId: 'gw-kafka', label: 'Async Batch', tone: 'blue', durationSec: 1.2, delaySec: 0.6 },
        { id: 'p-u6d', edgeId: 'kgs-shards', label: 'Safe Write', tone: 'emerald', durationSec: 1.2, delaySec: 0.8 },
      ],
      metrics: [
        { label: 'Read Throughput', value: '116K+ RPS', delta: '99.99% Uptime', trend: 'good' },
        { label: 'Warm Redirect p99', value: '3.8 ms', delta: 'CDN + Redis', trend: 'good' },
        { label: 'Cache Hit Ratio', value: '96.4%', delta: 'TTL Jittered', trend: 'good' },
        { label: 'Click Pipeline', value: 'Zero Block', delta: 'Kafka -> OLAP', trend: 'good' },
      ],
    },
  ],
  deepDive: [
    {
      id: 'base62-kgs-and-id-generation',
      heading: 'Short Code Generation: Base62, KGS, Snowflake IDs, and Hash Collisions',
      paragraphs: [
        'Base62 uses [0-9, a-z, A-Z] (62 characters). Six characters give 62^6 = 56.8B codes; seven characters give 62^7 = 3.52T codes, lasting 96+ years at 100M links/day.',
        'Truncating MD5 or SHA-256 causes birthday-paradox hash collisions and DB retry loops. A Key Generation Service (KGS) or Snowflake ID generator avoids collisions completely.',
      ],
      bulletPoints: [
        {
          title: 'Key Generation Service (KGS) Blocks',
          detail:
            'KGS leases 10K-ID blocks via etcd into pod RAM. Pods encode IDs locally in nanoseconds without DB locks.',
        },
        {
          title: 'Feistel Scrambling',
          detail:
            'Sequential IDs leak creation volume. Pass each ID through a 42-bit Feistel cipher before Base62 encoding.',
        },
        {
          title: 'Snowflake ID Trade-off',
          detail:
            'A 64-bit Snowflake ID needs 11 Base62 characters unless packed into a tighter 42-bit layout.',
        },
      ],
      codeSnippet: {
        language: 'go',
        title: 'Collision-Free Base62 Encoder + Redis Cache-Aside Redirect in Go',
        code: `const alphabet = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"

func EncodeBase62(id uint64) string {
    // Bijective Feistel/XOR mask hides sequential volume without collisions
    scrambled := (id ^ 0x5A3C96F1A2) & ((1 << 41) - 1)
    var buf [7]byte
    for i := 6; i >= 0; i-- {
        buf[i] = alphabet[scrambled%62]
        scrambled /= 62
    }
    return string(buf[:])
}

func (s *Redirector) HandleRedirect(w http.ResponseWriter, r *http.Request, code string) {
    if longURL, ok := s.redis.Get(r.Context(), "u:"+code); ok {
        s.kafka.EmitAsync(code, r.RemoteAddr) // Never block HTTP 302 on analytics
        http.Redirect(w, r, longURL, http.StatusFound) // 302 for click tracking
        return
    }
    longURL, err := s.singleflightLoad(r.Context(), code) // 1 DB lookup on viral miss
    if errors.Is(err, ErrExpired) {
        http.Error(w, "Link expired", http.StatusGone) // 410 Gone
        return
    }
    http.Redirect(w, r, longURL, http.StatusFound)
}`,
      },
    },
    {
      id: 'redirects-caching-and-analytics',
      heading: 'HTTP 301 vs. 302 Redirects, Redis Cache-Aside & Async Click Analytics',
      paragraphs: [
        'In URL shortener system design, an HTTP 301 redirect caches permanently in browsers and proxies, cutting server traffic. An HTTP 302 redirect hits your server every click so you can track analytics and edit target URLs.',
        'At a 100:1 read ratio, store the top 20% Pareto links in a Redis cache cluster with 24h jittered TTLs. Guard 404 probes with a Bloom filter and stream click analytics asynchronously to Kafka.',
      ],
      bulletPoints: [
        {
          title: 'HTTP 301 vs. 302 Default',
          detail:
            'Use 302 when click tracking or mutable links matter; pick 301 only to maximize browser caching.',
        },
        {
          title: 'Single-Flight + L1 Hot Cache',
          detail:
            'Single-Flight merges 85K viral misses into 1 DB read per pod while a 5s L1 cache absorbs bursts.',
        },
      ],
    },
    {
      id: 'sharding-custom-alias-and-abuse',
      heading: 'Database Sharding, Custom Aliases, TTL Expiration & Rate Limiting',
      paragraphs: [
        'Each URL row takes ~500 bytes (short_code PK, long_url, user_id, created_at, expires_at). Ten years reaches ~182 TB, requiring horizontal database sharding by consistent hashing on short_code.',
        'Validate custom aliases with a unique constraint (409 Conflict if taken) and block reserved paths. Return 410 Gone lazily on expired TTL links, purge expired rows in batches, and guard POST /shorten with Token Bucket rate limiting.',
      ],
    },
  ],
  capacityMath: {
    heading: 'URL Shortener Sizing (100M Links/Day · 100:1 Read Ratio)',
    scenario:
      'Size TinyURL for 100M new URLs/day, a 100:1 read/write ratio, and 5-year retention (~500 bytes/row).',
    assumptions: [
      'Writes: 100M/day; Reads: 10B/day (100:1)',
      'Row size: ~500 bytes including indexes',
      'Redis caches hottest 20% of daily active links',
      '7-char Base62 provides 62^7 = 3.52T codes',
    ],
    calculations: [
      {
        label: 'Write & Read QPS',
        formula: '100M / 86,400s = 1,157 W/s × 100',
        result: '~1.16K W/s · ~116K R/s',
      },
      {
        label: '5-Year DB Storage',
        formula: '100M × 365 × 5 × 500 B',
        result: '~91.25 TB (32+ shards)',
      },
      {
        label: 'Redis Hot RAM',
        formula: '~150M hot URLs × 500 B',
        result: '~75 GB (3-5 shards)',
      },
      {
        label: 'Keyspace Headroom',
        formula: '3.52T / 182.5B links',
        result: '19x margin (96+ yrs)',
      },
    ],
    conclusion:
      'A 75 GB Redis cluster serves 95%+ of 116K RPS, keeping sharded SQL at ~5K cold reads/sec.',
  },
  comparison: {
    heading: 'Short Code Generation Approaches Compared',
    summary:
      'Trade off code length, hash collisions, and coordination cost.',
    columns: [
      'Approach',
      'Length',
      'Collisions',
      'Predictable',
      'Verdict',
    ],
    rows: [
      [
        'KGS + Base62 + Feistel',
        '7 chars',
        'Zero',
        'No',
        'Best for TinyURL / Bitly',
      ],
      [
        'DB Auto-Inc + Base62',
        '1-7 chars',
        'Zero',
        'Yes',
        'Single primary bottleneck',
      ],
      [
        'Snowflake + Base62',
        '11 chars',
        'Zero',
        'Partial',
        'No central lock, longer link',
      ],
      [
        'MD5 / SHA-256 Truncated',
        '7 chars',
        'High',
        'No',
        'Needs DB retry loop',
      ],
      [
        'Random 7-Char String',
        '7 chars',
        'Birthday',
        'No',
        'Collision retries grow',
      ],
    ],
  },
  cheatSheet: {
    whenToUse: [
      'Pick 7-char Base62 with KGS blocks and Feistel scrambling.',
      'Front sharded SQL with Redis cache-aside, L1 LRU, and a Bloom filter.',
      'Use HTTP 302 + async Kafka when analytics or link edits are needed.',
    ],
    whenToAvoid: [
      'Avoid truncated MD5 hashes or sequential unscrambled IDs.',
      'Never update SQL click counts synchronously during GET /:code.',
      'Skip HTTP 301 if analytics or destination updates matter.',
    ],
    keyNumbers: [
      { label: '7-char Base62 space', value: '62^7 = 3.52T codes' },
      { label: '6-char Base62 space', value: '62^6 = 56.8B codes' },
      { label: '100M links/day writes', value: '~1,160 writes/sec' },
      { label: '100:1 read traffic', value: '~116,000 reads/sec' },
      { label: 'Redis cache hit speed', value: '0.5 - 1.5 ms' },
      { label: '5-year DB footprint', value: '~91 TB @ 500 B/row' },
    ],
    commonMistakes: [
      'Writing click analytics synchronously to SQL on redirects.',
      'Using HTTP 301 and losing repeat clicks to browser caching.',
      'Skipping rate limiting and phishing checks on POST /shorten.',
    ],
  },
  quiz: [
    {
      id: 'q1-redirect-analytics',
      prompt:
        'You launched a Bitly clone using HTTP 301 redirects, and analytics miss 65% of repeat visitors. Why?',
      options: [
        'Base62 decoding fails on mobile proxies',
        'Browsers and ISPs cache 301 permanent redirects locally, skipping your servers',
        'Kafka drops duplicate events from identical IPs',
        'Redis evicts 301 responses after 60 seconds',
      ],
      correctIndex: 1,
      explanation:
        'HTTP 301 instructs browsers and proxies to cache the redirect permanently. Use HTTP 302 with Cache-Control: no-store so every click hits your analytics pipeline.',
    },
    {
      id: 'q2-viral-miss-storm',
      prompt:
        'A viral link at 80K RPS expires in Redis while bots probe 10K fake codes/sec. What protects your DB shard?',
      options: [
        'Switch short_code to 32-char UUIDv4',
        'Replace HTTP 302 with SQL JOINs',
        'Bloom filter for fake codes, Single-Flight on miss, plus 5s L1 pod cache',
        'Increment SQL click counters synchronously first',
      ],
      correctIndex: 2,
      explanation:
        'A Bloom filter drops bogus codes before SQL, Single-Flight collapses 80K misses into one query per pod, and a 5-second L1 cache handles viral bursts.',
    },
  ],
  faqs: [
    {
      question: 'How many characters should a Base62 short URL have for 100M daily links?',
      answer:
        'Use 7 Base62 characters (62^7 = 3.52 trillion codes). At 100M daily links, 6 characters (56.8B) fills in 18 months, while 7 characters lasts over 96 years.',
    },
    {
      question: 'Should you use Base62 counter encoding, MD5 hashing, or a Key Generation Service (KGS)?',
      answer:
        'Use KGS or distributed counters with Base62 encoding and Feistel scrambling. Unlike truncated MD5 hashes, KGS leases disjoint ID blocks in RAM with zero hash collisions or DB retries.',
    },
    {
      question: 'When should a URL shortener return HTTP 301 vs HTTP 302 redirects?',
      answer:
        'Return HTTP 301 permanent redirects when browser caching matters more than tracking. Return HTTP 302 temporary redirects to capture click analytics, run A/B tests, or update link destinations.',
    },
    {
      question: 'How do you scale reads to 100K+ RPS and track click analytics without slowing redirects?',
      answer:
        'Serve hot links from Redis cache-aside paired with L1 pod caches and Bloom filters in ~1ms. Stream click events asynchronously to Apache Kafka so redirects never block on analytics.',
    },
    {
      question: 'How do you handle custom aliases, expired links, and database sharding?',
      answer:
        'Shard mappings by hash(short_code) via consistent hashing for single-shard lookups. Guard custom aliases with a unique index (409 Conflict) and return 410 Gone lazily for expired TTL links.',
    },
  ],
  relatedSlugs: [
    'caching-strategies-explained',
    'consistent-hashing',
    'design-a-rate-limiter',
  ],
};
