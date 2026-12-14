import type { HldLesson } from '../types';

export const cachingStrategiesExplainedLesson: HldLesson = {
  slug: 'caching-strategies-explained',
  lessonNumber: 7,
  moduleId: 'scaling',
  title: 'Cache-Aside, Write-Through & Thundering Herds',
  subtitle:
    'Compare Cache-Aside, Read-Through, Write-Through, and Write-Back in Redis while stopping thundering herds, cache penetration, and avalanches.',
  difficulty: 'Intermediate',
  summary:
    'Master the five core caching strategies in system design: Cache-Aside (lazy loading), Read-Through, Write-Through, Write-Back (write-behind), and Write-Around. Trace how Redis serves reads in under 1ms, stop thundering herds with single-flight coalescing, block cache penetration using Bloom filters, prevent cache avalanches with TTL jitter, and choose between LRU and LFU eviction.',
  seo: {
    metaTitle: 'Caching Strategies: Cache-Aside & Thundering Herd | Kshitij',
    metaDescription:
      'Animated visual guide to caching strategies in system design. Compare Cache-Aside, Write-Through, and Write-Back, fix thundering herds, and size Redis.',
    primaryKeyword: 'caching strategies',
    secondaryKeywords: [
      'caching strategies system design',
      'cache-aside vs write-through vs write-back',
      'thundering herd cache stampede',
      'cache penetration vs cache avalanche',
      'redis eviction policies lru vs lfu',
    ],
    publishedAt: '2026-12-08',
    updatedAt: '2026-12-08',
    readingTimeMinutes: 8,
  },
  infographic: {
    src: '/assets/hld/caching-strategies-explained-infographic.png',
    alt: 'Caching strategies architecture infographic comparing Cache-Aside, Write-Through, and Write-Back flows alongside Single-Flight locking for thundering herds, Bloom filters against cache penetration, and TTL jitter to block cache avalanches',
    caption:
      'Read and write caching patterns compared side by side with single-flight, Bloom filter, and TTL jitter safeguards.',
    width: 1376,
    height: 768,
  },
  reel: {
    hook: 'How 1 Expired Redis Key Crashes Production',
    tag: 'HLD VISUAL · 07',
    cta: 'Interactive cache flow & math at ikshitij.com/hld',
    accent: 'blue',
  },
  diagram: {
    ariaTitle: 'Animated caching strategies and thundering herd protection diagram',
    ariaDescription:
      'Pictorial system design diagram tracing Cache-Aside, Write-Through, and Write-Back flows alongside Single-Flight coalescing, Bloom filters, and TTL jitter protecting Redis and PostgreSQL.',
    zones: [
      {
        id: 'traffic-zone',
        label: 'CLIENT TRAFFIC',
        x: 24,
        y: 34,
        width: 185,
        height: 432,
        reel: { x: 24, y: 18, width: 492, height: 112 },
        tone: 'zinc',
      },
      {
        id: 'app-zone',
        label: 'API & COALESCING',
        x: 245,
        y: 34,
        width: 200,
        height: 432,
        reel: { x: 24, y: 142, width: 492, height: 112 },
        tone: 'blue',
      },
      {
        id: 'cache-zone',
        label: 'CACHE & QUEUE TIER',
        x: 485,
        y: 34,
        width: 200,
        height: 432,
        reel: { x: 24, y: 276, width: 492, height: 136 },
        tone: 'emerald',
      },
      {
        id: 'storage-zone',
        label: 'DURABLE STORAGE',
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
        id: 'clients',
        label: 'Shoppers',
        sublabel: '10K Reads/sec',
        icon: 'mobile',
        pos: { x: 115, y: 155 },
        reelPos: { x: 140, y: 74 },
        inspector: {
          role: 'Mobile and web users browsing hot catalog SKUs and updating stock or user profiles.',
          examples: ['iOS / Android Apps', 'Storefront Web'],
          bottleneck: 'Hot flash-sale items drive thousands of concurrent reads per second for one single key.',
          scalingTip: 'Pair shared Redis caches with a 2-second in-process L1 LRU cache for ultra-hot keys.',
        },
      },
      {
        id: 'burst',
        label: 'Stampede / Bots',
        sublabel: 'Hot Key & Nulls',
        icon: 'firewall',
        pos: { x: 115, y: 345 },
        reelPos: { x: 400, y: 74 },
        inspector: {
          role: 'Concurrent misses when a viral TTL expires, plus crawlers probing non-existent IDs.',
          examples: ['Expired Hot SKU', 'Scanner Probes (id=-1)'],
          bottleneck: 'Unbounded miss fan-out saturates PostgreSQL connection pools and disk IOPS in seconds.',
          scalingTip: 'Guard miss paths with single-flight coalescing and a compact in-memory Bloom filter.',
        },
      },
      {
        id: 'app',
        label: 'Catalog API',
        sublabel: 'Stateless + L1',
        icon: 'server',
        pos: { x: 345, y: 145 },
        reelPos: { x: 140, y: 196 },
        inspector: {
          role: 'Implements Cache-Aside reads, DB writes, cache invalidation, and short-TTL L1 caching.',
          examples: ['Go Services', 'Node.js', 'Spring Boot'],
          bottleneck: 'Updating cache before DB or holding stale reads causes race conditions under concurrent writes.',
          scalingTip: 'Write to PostgreSQL first, then issue DEL on Redis instead of overwriting cached values.',
        },
      },
      {
        id: 'guard',
        label: 'Single-Flight',
        sublabel: 'Lock + Bloom',
        icon: 'api-gateway',
        pos: { x: 345, y: 355 },
        reelPos: { x: 400, y: 196 },
        inspector: {
          role: 'Coalesces identical cache misses into one DB query and drops fake keys before Redis or SQL.',
          examples: ['Go singleflight', 'Guava BloomFilter', 'Redis Bitmaps'],
          bottleneck: 'Without coalescing, 8,000 pods or goroutines query PostgreSQL simultaneously for one expired key.',
          scalingTip: 'Combine per-pod singleflight with a short Redis mutex lock across pods for cross-node hot keys.',
        },
      },
      {
        id: 'redis',
        label: 'Redis Cluster',
        sublabel: 'RAM · 0.9ms LFU',
        icon: 'redis',
        pos: { x: 585, y: 145 },
        reelPos: { x: 140, y: 350 },
        inspector: {
          role: 'Serves hot reads in sub-millisecond memory and buffers fast Write-Through or Write-Back updates.',
          examples: ['Redis 7', 'Valkey', 'Dragonfly'],
          bottleneck: 'Mass identical TTLs cause a cache avalanche, while LRU can evict popular items during scans.',
          scalingTip: 'Add 10-20% random TTL jitter and prefer allkeys-lfu for skewed hot-key workloads.',
        },
      },
      {
        id: 'queue',
        label: 'Write Queue',
        sublabel: 'Async Flush',
        icon: 'queue',
        pos: { x: 585, y: 355 },
        reelPos: { x: 400, y: 350 },
        inspector: {
          role: 'Buffers dirty writes in Write-Back mode and batches updates asynchronously to PostgreSQL.',
          examples: ['Kafka Stream', 'Redis Streams', 'SQS Batch'],
          bottleneck: 'Unflushed cache memory is lost if a Redis node crashes before workers persist the batch.',
          scalingTip: 'Reserve Write-Back for counters, likes, or telemetry; never use it for payments or ledgers.',
        },
      },
      {
        id: 'db',
        label: 'PostgreSQL DB',
        sublabel: 'Primary · 18ms',
        icon: 'postgresql',
        pos: { x: 825, y: 250 },
        reelPos: { x: 270, y: 516 },
        inspector: {
          role: 'Durable ACID source of truth updated on Cache-Aside misses, Write-Through, and Write-Back flushes.',
          examples: ['PostgreSQL', 'MySQL', 'DynamoDB'],
          bottleneck: 'SSD random reads and row locks collapse fast once miss traffic crosses connection pool limits.',
          scalingTip: 'Keep DB QPS steady at <30% capacity using cache hit ratios above 95% and PgBouncer pooling.',
        },
      },
    ],
    edges: [
      { id: 'clients-app', from: 'clients', to: 'app', label: 'GET / PUT', curve: 0, reelCurve: 0 },
      { id: 'burst-guard', from: 'burst', to: 'guard', label: '8K Burst', curve: 0, reelCurve: 0 },
      { id: 'app-guard', from: 'app', to: 'guard', label: 'Coalesce', style: 'dashed', curve: 0, reelCurve: 0 },
      { id: 'app-redis', from: 'app', to: 'redis', label: 'GET / SET', curve: -14, reelCurve: 0 },
      { id: 'redis-db', from: 'redis', to: 'db', label: 'Sync DB', curve: -12, reelCurve: 0 },
      { id: 'guard-db', from: 'guard', to: 'db', label: 'Fallback SQL', style: 'dashed', curve: -45, reelCurve: -22 },
      { id: 'redis-queue', from: 'redis', to: 'queue', label: 'Write-Back', style: 'dashed', curve: 0, reelCurve: 0 },
      { id: 'queue-db', from: 'queue', to: 'db', label: 'Batch', curve: 12, reelCurve: 0 },
    ],
  },
  steps: [
    {
      id: 'cs-thundering-herd',
      stepNumber: 1,
      title: '1. Expired hot key triggers a thundering herd and penetration flood',
      reelCaption: 'One expired Redis key triggers 8,000 simultaneous DB misses and crashes Postgres.',
      reelDurationSec: 5,
      explanation:
        'A viral flash-sale SKU expires in Redis at 8,000 RPS while bots also request fake IDs that never exist. Without single-flight locking or a Bloom filter, all 8,000 cache misses slam PostgreSQL together in a thundering herd (cache stampede), spiking p99 to 6.2 seconds.',
      takeaway: 'When a hot key expires at peak traffic, naive Cache-Aside turns one miss into thousands of duplicate SQL queries.',
      nodeStates: {
        clients: 'warning',
        burst: 'error',
        app: 'warning',
        guard: 'error',
        redis: 'warning',
        queue: 'dimmed',
        db: 'error',
      },
      nodeBadges: {
        burst: { text: '8K MISSES/S', tone: 'rose' },
        guard: { text: 'NO GUARD', tone: 'rose' },
        redis: { text: 'TTL EXPIRED', tone: 'amber' },
        db: { text: 'CPU 99% · 503', tone: 'rose' },
      },
      activeEdges: ['burst-guard', 'guard-db', 'clients-app'],
      packets: [
        { id: 'p-th1', edgeId: 'burst-guard', label: '8K Misses!', tone: 'rose', durationSec: 1.1 },
        { id: 'p-th2', edgeId: 'guard-db', label: '8K SQL Flood', tone: 'rose', durationSec: 1.2, delaySec: 0.3 },
        { id: 'p-th3', edgeId: 'clients-app', label: '503 Timeout', tone: 'amber', durationSec: 1.4, delaySec: 0.6 },
      ],
      metrics: [
        { label: 'DB Read QPS', value: '8,000/s', delta: '20x Spike', trend: 'bad' },
        { label: 'Read p99', value: '6,200 ms', delta: 'Pool Saturated', trend: 'bad' },
        { label: 'Cache Hit Rate', value: '12%', delta: 'Cold + Nulls', trend: 'bad' },
        { label: 'Error Rate', value: '54%', delta: 'Stampede', trend: 'bad' },
      ],
    },
    {
      id: 'cs-cache-aside',
      stepNumber: 2,
      title: '2. Cache-Aside (lazy loading) serves 96% of reads in 0.9ms',
      reelCaption: 'Cache-Aside checks Redis first and answers 96% of reads in 0.9ms.',
      reelDurationSec: 5,
      explanation:
        'In Cache-Aside (lazy loading), Catalog API queries Redis first. On a hit, Redis replies from RAM in 0.9ms and PostgreSQL stays idle. On a miss, the app reads Postgres, writes the key back with a TTL, and returns. Read-Through moves that miss loader inside the cache layer itself.',
      takeaway: 'Cache-Aside keeps only actually requested data in RAM and keeps your app running even if Redis restarts.',
      nodeStates: {
        clients: 'healthy',
        burst: 'dimmed',
        app: 'active',
        guard: 'idle',
        redis: 'cached',
        queue: 'dimmed',
        db: 'dimmed',
      },
      nodeBadges: {
        app: { text: 'CACHE-ASIDE', tone: 'blue' },
        redis: { text: 'HIT · 0.9ms', tone: 'emerald' },
        db: { text: 'IDLE · 4% LOAD', tone: 'zinc' },
      },
      activeEdges: ['clients-app', 'app-redis'],
      packets: [
        { id: 'p-ca1', edgeId: 'clients-app', label: 'GET sku-42', tone: 'emerald', durationSec: 1.3 },
        { id: 'p-ca2', edgeId: 'app-redis', label: 'GET sku-42', tone: 'blue', durationSec: 1.1, delaySec: 0.4 },
        { id: 'p-ca3', edgeId: 'app-redis', reverse: true, label: 'HIT 0.9ms', tone: 'emerald', durationSec: 1.1, delaySec: 1.0 },
      ],
      metrics: [
        { label: 'Redis Hit p99', value: '0.9 ms', delta: '20x vs SSD', trend: 'good' },
        { label: 'Cache Hit Rate', value: '96.2%', delta: 'Lazy Loaded', trend: 'good' },
        { label: 'DB Read QPS', value: '380/s', delta: 'Quiet', trend: 'good' },
        { label: 'App Pattern', value: 'Cache-Aside', delta: 'Default Read', trend: 'good' },
      ],
    },
    {
      id: 'cs-write-strategies',
      stepNumber: 3,
      title: '3. Write-Through vs Write-Back vs Write-Around on mutations',
      reelCaption: 'Write-Through syncs DB immediately; Write-Back batches via queue for 10x speed.',
      reelDurationSec: 5.5,
      explanation:
        'Write-Through updates Redis and PostgreSQL synchronously in one flow, keeping cache fresh at the cost of extra write latency. Write-Back (write-behind) acks Redis immediately and flushes batches via Write Queue asynchronously for 10x write throughput. Write-Around writes straight to DB so bulk imports do not pollute RAM.',
      takeaway: 'Use Write-Through for strict consistency, Write-Back for high-volume counters, and Write-Around for cold bulk writes.',
      nodeStates: {
        clients: 'active',
        burst: 'dimmed',
        app: 'active',
        guard: 'dimmed',
        redis: 'active',
        queue: 'active',
        db: 'healthy',
      },
      nodeBadges: {
        redis: { text: 'WRITE-THROUGH', tone: 'blue' },
        queue: { text: 'WRITE-BACK', tone: 'amber' },
        db: { text: 'SYNC / BATCH', tone: 'emerald' },
      },
      activeEdges: ['clients-app', 'app-redis', 'redis-db', 'redis-queue', 'queue-db'],
      packets: [
        { id: 'p-wt1', edgeId: 'app-redis', label: 'PUT sync', tone: 'blue', durationSec: 1.4 },
        { id: 'p-wt2', edgeId: 'redis-db', label: 'Write-Through', tone: 'blue', durationSec: 1.5, delaySec: 0.5 },
        { id: 'p-wb1', edgeId: 'redis-queue', label: 'Async Dirty', tone: 'amber', durationSec: 1.4, delaySec: 0.4 },
        { id: 'p-wb2', edgeId: 'queue-db', label: 'Batch 100x', tone: 'emerald', durationSec: 1.5, delaySec: 1.0 },
      ],
      metrics: [
        { label: 'Write-Through', value: '19 ms', delta: 'Strong Sync', trend: 'neutral' },
        { label: 'Write-Back Ack', value: '1.1 ms', delta: '10x Throughput', trend: 'good' },
        { label: 'Write-Back Risk', value: 'Window Loss', delta: 'Async Queue', trend: 'warn' },
        { label: 'Write-Around', value: 'Zero Churn', delta: 'Skips RAM', trend: 'good' },
      ],
    },
    {
      id: 'cs-avalanche-eviction',
      stepNumber: 4,
      title: '4. Cache avalanche and LRU vs LFU eviction storms',
      reelCaption: 'Fixed TTLs cause a cache avalanche, while LRU can evict hot keys.',
      reelDurationSec: 5,
      explanation:
        'Warming 50,000 keys with an identical 3600s TTL causes mass expiration at once: a cache avalanche that spikes DB load 15x. Under Redis allkeys-lru eviction policy, one batch scan can also evict long-lived hot keys, whereas allkeys-lfu tracks access frequency and keeps hot items pinned.',
      takeaway: 'Identical TTLs synchronize failures into an avalanche, and LFU beats LRU when one-off scans touch cold keys.',
      nodeStates: {
        clients: 'warning',
        burst: 'warning',
        app: 'warning',
        guard: 'idle',
        redis: 'error',
        queue: 'dimmed',
        db: 'warning',
      },
      nodeBadges: {
        redis: { text: 'AVALANCHE · LRU', tone: 'rose' },
        db: { text: '15X READ SURGE', tone: 'amber' },
      },
      activeEdges: ['app-redis', 'guard-db'],
      packets: [
        { id: 'p-av1', edgeId: 'app-redis', label: '50K Expired!', tone: 'rose', durationSec: 1.3 },
        { id: 'p-av2', edgeId: 'guard-db', label: 'Avalanche SQL', tone: 'amber', durationSec: 1.5, delaySec: 0.4 },
      ],
      metrics: [
        { label: 'Simultaneous Exp', value: '50,000 keys', delta: 'Fixed 1h TTL', trend: 'bad' },
        { label: 'DB Read Surge', value: '15x', delta: 'Avalanche', trend: 'warn' },
        { label: 'LRU Weakness', value: 'Scan Thrash', delta: 'Evicts Hot Keys', trend: 'warn' },
        { label: 'LFU Advantage', value: 'Frequency', delta: 'Pins Hot SKUs', trend: 'good' },
      ],
    },
    {
      id: 'cs-singleflight-bloom',
      stepNumber: 5,
      title: '5. Single-Flight coalescing and Bloom filter stop stampedes and probes',
      reelCaption: 'Single-Flight sends 1 DB query while Bloom filters block fake IDs in RAM.',
      reelDurationSec: 5,
      explanation:
        'Two lightweight guards block 99.9% of miss storms. A Bloom filter rejects impossible IDs (plus short-TTL null caching) before hitting SQL, eliminating cache penetration. Single-Flight coalesces 8,000 concurrent misses for an expired key into 1 Postgres query and shares the result.',
      takeaway: 'Bloom filters eliminate cache penetration for missing keys; Single-Flight collapses 8,000 duplicate hot misses into 1.',
      nodeStates: {
        clients: 'healthy',
        burst: 'active',
        app: 'healthy',
        guard: 'active',
        redis: 'active',
        queue: 'dimmed',
        db: 'healthy',
      },
      nodeBadges: {
        burst: { text: 'BLOCKED BY BLOOM', tone: 'amber' },
        guard: { text: '1 QUERY / 8K', tone: 'emerald' },
        db: { text: '1 SAFE QUERY', tone: 'emerald' },
      },
      activeEdges: ['burst-guard', 'app-guard', 'guard-db', 'app-redis'],
      packets: [
        { id: 'p-sf1', edgeId: 'burst-guard', label: '8K Miss + Nulls', tone: 'amber', durationSec: 1.3 },
        { id: 'p-sf2', edgeId: 'guard-db', label: '1 Leader Query', tone: 'emerald', durationSec: 1.5, delaySec: 0.4 },
        { id: 'p-sf3', edgeId: 'app-redis', label: 'Refill 1x', tone: 'emerald', durationSec: 1.3, delaySec: 0.9 },
      ],
      metrics: [
        { label: 'DB Stampede QPS', value: '1 / key', delta: 'vs 8,000/s', trend: 'good' },
        { label: 'Fake IDs Blocked', value: '99.2%', delta: 'Bloom Filter', trend: 'good' },
        { label: 'DB CPU Load', value: '24%', delta: 'Flat Under Spike', trend: 'good' },
        { label: 'Tail Latency p99', value: '21 ms', delta: 'Coalesced', trend: 'good' },
      ],
    },
    {
      id: 'cs-invalidation-steady',
      stepNumber: 6,
      title: '6. Safe cache invalidation, TTL jitter, and L1 hot-key steady state',
      reelCaption: 'Update Postgres then DEL Redis, plus TTL jitter, keeps uptime at 99.99%.',
      reelDurationSec: 4.5,
      explanation:
        'To prevent stale data races during cache invalidation, update PostgreSQL first and then issue DEL on Redis (never write-to-cache blindly under concurrent updates). Pair randomized TTL jitter (300s + random 0-60s), allkeys-lfu eviction, and an L1 LRU cache for 99.99% steady-state uptime.',
      takeaway: 'Write to DB first, delete the cache key second, add TTL jitter, and watch DB CPU drop below 25%.',
      nodeStates: {
        clients: 'healthy',
        burst: 'idle',
        app: 'healthy',
        guard: 'healthy',
        redis: 'healthy',
        queue: 'idle',
        db: 'healthy',
      },
      nodeBadges: {
        app: { text: 'L1 + DB→DEL', tone: 'emerald' },
        redis: { text: 'TTL + JITTER', tone: 'emerald' },
        db: { text: 'SAFE · 24% CPU', tone: 'emerald' },
      },
      activeEdges: ['clients-app', 'app-redis', 'redis-db'],
      packets: [
        { id: 'p-ss1', edgeId: 'clients-app', label: '200 OK · 3ms', tone: 'emerald', durationSec: 1.3 },
        { id: 'p-ss2', edgeId: 'app-redis', label: 'DEL + Jitter', tone: 'blue', durationSec: 1.3, delaySec: 0.4 },
        { id: 'p-ss3', edgeId: 'redis-db', label: 'Commit First', tone: 'emerald', durationSec: 1.4, delaySec: 0.8 },
      ],
      metrics: [
        { label: 'Warm E2E p99', value: '4.2 ms', delta: 'L1 + Redis', trend: 'good' },
        { label: 'Cache Hit Rate', value: '98.4%', delta: 'allkeys-lfu', trend: 'good' },
        { label: 'Stale Window', value: '<50 ms', delta: 'DB then DEL', trend: 'good' },
        { label: 'Availability', value: '99.99%', delta: 'Jittered TTL', trend: 'good' },
      ],
    },
  ],
  deepDive: [
    {
      id: 'read-and-write-patterns',
      heading: 'Read and Write Caching Strategies in Production',
      paragraphs: [
        'Choosing among caching strategies depends on read-to-write ratio, staleness tolerance, and durability risk. Most services default to Cache-Aside (lazy loading) because only requested keys take RAM and traffic still works if Redis restarts.',
        'For writes, Write-Through updates cache and SQL together synchronously. Write-Back (write-behind) absorbs bursts in RAM and flushes asynchronously via queue. Write-Around bypasses cache on bulk writes so cold rows never evict hot keys.',
      ],
      bulletPoints: [
        {
          title: 'Cache-Aside & Read-Through (Read-Heavy Catalogs)',
          detail:
            'Cache-Aside reads Redis, falls back to SQL on misses, and writes with a TTL. Read-Through delegates that SQL fetch to the cache layer (like DynamoDB DAX).',
        },
        {
          title: 'Write-Through (Sessions & Strict Reads)',
          detail:
            'Updates Redis and PostgreSQL in one request path for zero stale reads, adding ~18ms write latency.',
        },
        {
          title: 'Write-Back & Write-Around (Counters vs Bulk Loads)',
          detail:
            'Write-Back acks in 1ms and batches SQL async, risking RAM loss on crash. Write-Around skips RAM on bulk imports.',
        },
      ],
    },
    {
      id: 'three-cache-disasters',
      heading: 'Cache Penetration, Thundering Herd, and Cache Avalanche',
      paragraphs: [
        'Outages rarely come from normal misses; they happen when misses synchronize or bypass Redis. Separate these three failure modes clearly because each requires a specific defense.',
        'For thundering herds (cache stampede or cache breakdown), Single-Flight coalesces concurrent misses for an expired key into one SQL query. Pair it with probabilistic early expiration on ultra-hot keys.',
      ],
      bulletPoints: [
        {
          title: 'Cache Penetration (Missing Keys)',
          detail:
            'Queries for fake IDs (sku=-99) miss Redis and SQL repeatedly. Stop them with an in-memory Bloom filter and 30s null caching.',
        },
        {
          title: 'Thundering Herd / Breakdown (Hot Key Expires)',
          detail:
            'Thousands of concurrent misses slam Postgres at once. Single-Flight lets 1 caller query SQL while others await its result.',
        },
        {
          title: 'Cache Avalanche (Mass Expiration)',
          detail:
            'Bulk keys sharing one 3600s TTL expire together. Add 10-20% TTL jitter (3600 + rand(0..600)) and run multi-AZ replicas.',
        },
      ],
      codeSnippet: {
        language: 'go',
        title: 'Single-Flight Cache-Aside with Jittered TTL in Go',
        code: `func (s *Catalog) GetSKU(ctx context.Context, skuID string) (SKU, error) {
    if !s.bloom.MayContain(skuID) {
        return SKU{}, ErrNotFound // blocks cache penetration
    }
    if cached, ok := s.redis.Get(ctx, "sku:"+skuID); ok {
        return cached, nil
    }
    // Single-Flight turns 8,000 misses into 1 SQL query
    val, err, _ := s.sfGroup.Do(skuID, func() (any, error) {
        row, err := s.db.QuerySKU(ctx, skuID)
        if errors.Is(err, sql.ErrNoRows) {
            _ = s.redis.SetNull(ctx, "sku:"+skuID, 30*time.Second)
            return SKU{}, ErrNotFound
        }
        jitter := time.Duration(rand.Intn(60)) * time.Second
        _ = s.redis.Set(ctx, "sku:"+skuID, row, 5*time.Minute+jitter)
        return row, nil
    })
    return val.(SKU), err
}`,
      },
    },
    {
      id: 'invalidation-and-eviction',
      heading: 'Cache Invalidation Races and Redis Eviction (LRU vs LFU)',
      paragraphs: [
        'Concurrent reads and writes create stale data if you overwrite Redis on writes. Write to PostgreSQL first, then issue DEL on Redis second. For strict freshness, add a 200ms delayed double-delete or stream Postgres WAL changes via Debezium CDC.',
        'At maxmemory, Redis approximates LRU (Least Recently Used) across maxmemory-samples 5 random keys, where table scans can evict hot items. Switch skewed workloads to allkeys-lfu (Least Frequently Used), which uses a 24-bit frequency counter to keep hot keys pinned.',
      ],
    },
  ],
  capacityMath: {
    heading: 'Redis & Bloom Filter Sizing (120K RPM API)',
    scenario:
      'Catalog API handles 120,000 RPM (8,000 peak RPS) over 10M SKUs with a 96% Redis hit rate and 5,000 fake-ID probes/sec.',
    assumptions: [
      'Hot working set: top 20% = 2M SKUs (2 KB + metadata each)',
      'Cache hit ratio: 96% (4% misses hit Postgres)',
      'Bloom filter covers 10M valid IDs at 1% FP (~9.6 bits/item)',
      '1 Redis shard serves 80,000 GET/SET ops/sec',
    ],
    calculations: [
      {
        label: 'Redis Working Set RAM',
        formula: '2M SKUs × 2 KB × 1.25 overhead',
        result: '~5.0 GB RAM (+ replica = 10 GB)',
      },
      {
        label: 'Bloom Filter Memory',
        formula: '10M IDs × 9.6 bits ÷ 8',
        result: '~12 MB per API pod',
      },
      {
        label: 'DB QPS After Cache',
        formula: '8,000 peak RPS × 4% miss rate',
        result: '320 DB QPS (down from 8,000)',
      },
      {
        label: 'Stampede SQL Saved',
        formula: '8,000 misses → 1 single-flight call',
        result: '99.98% reduction on expiry',
      },
    ],
    conclusion:
      'A 12 MB Bloom filter and ~5 GB Redis working set cut PostgreSQL read QPS by 25x under 1ms latency.',
  },
  comparison: {
    heading: 'Core Caching Strategies Compared',
    summary:
      'Pick the read and write path based on staleness budget, write throughput, and crash durability.',
    columns: [
      'Strategy',
      'Read / Write Flow',
      'Consistency',
      'Write Speed',
      'Best Fit',
    ],
    rows: [
      [
        'Cache-Aside (Lazy Loading)',
        'App checks Redis, loads SQL on miss',
        'Eventual (TTL)',
        'Fast (DB + DEL)',
        'Read-heavy APIs, SKUs',
      ],
      [
        'Read-Through',
        'Cache loads SQL on miss',
        'Eventual (TTL)',
        'Separate path',
        'Managed caches (DAX)',
      ],
      [
        'Write-Through',
        'Sync write to Redis then SQL',
        'Strong',
        'Slower (2 hops)',
        'Sessions, strict config',
      ],
      [
        'Write-Back (Write-Behind)',
        'Ack Redis, flush batch async',
        'Eventual (lag)',
        'Sub-ms (fastest)',
        'Likes, view counters',
      ],
      [
        'Write-Around',
        'Write SQL only, skip cache',
        'Eventual',
        '1 DB hop',
        'Bulk loads, audit logs',
      ],
    ],
  },
  cheatSheet: {
    whenToUse: [
      'Default to Cache-Aside + DEL invalidation when reads outnumber writes 10x+.',
      'Add Single-Flight + 10-20% TTL jitter whenever hot keys exceed 500 RPS.',
      'Put a Bloom filter (or 30s null cache) in front of user-supplied IDs.',
    ],
    whenToAvoid: [
      'Never use Write-Back (write-behind) for payments, wallets, or stock locks.',
      'Avoid allkeys-lru when periodic scans touch cold keys; prefer allkeys-lfu.',
    ],
    keyNumbers: [
      { label: 'Redis RAM read', value: '0.5 - 1.5 ms' },
      { label: 'Indexed SSD SQL', value: '10 - 25 ms' },
      { label: 'TTL jitter band', value: '10% - 20% random' },
      { label: 'Bloom 1% FP RAM', value: '~1.2 bytes / item' },
      { label: 'Redis LRU sample', value: 'maxmemory-samples 5' },
      { label: 'Null cache TTL', value: '30 - 60 seconds' },
    ],
    commonMistakes: [
      'Updating Redis instead of DEL on writes, causing race conditions.',
      'Deleting Redis before committing SQL, letting readers cache stale rows.',
      'Using one identical TTL across thousands of keys (cache avalanche).',
    ],
  },
  quiz: [
    {
      id: 'q1-stampede-fix',
      prompt:
        'A flash-sale SKU expires in Redis at 6,000 RPS across 10 Go pods. What stops PostgreSQL from receiving 6,000 duplicate SQL queries?',
      options: [
        'Switch Redis eviction policy to volatile-ttl',
        'Wrap the miss path in Single-Flight coalescing so 1 leader request per pod queries Postgres',
        'Use Write-Around on read endpoints',
        'Raise Postgres max_connections to 6,000',
      ],
      correctIndex: 1,
      explanation:
        'Single-Flight coalesces concurrent misses for the same key into one SQL query and shares the response with waiting callers, preventing database CPU saturation.',
    },
    {
      id: 'q2-invalidation-order',
      prompt:
        'In Cache-Aside, what is the safest sequence when updating a product price in PostgreSQL?',
      options: [
        'Delete the Redis key first, then update PostgreSQL',
        'Update Redis first, then update PostgreSQL asynchronously',
        'Update PostgreSQL first, then issue DEL on the Redis key',
        'Overwrite Redis before PostgreSQL commits',
      ],
      correctIndex: 2,
      explanation:
        'Updating PostgreSQL first and calling DEL second shrinks the stale-data race window because DEL is fast and the next miss reloads committed SQL state.',
    },
  ],
  faqs: [
    {
      question: 'When should you use Cache-Aside vs Write-Through vs Write-Back?',
      answer:
        'Use Cache-Aside for read-heavy APIs because it only caches requested keys and tolerates Redis restarts. Pick Write-Through for immediate read consistency after writes. Reserve Write-Back for counters or telemetry that tolerate slight async data loss.',
    },
    {
      question: 'How do you prevent a thundering herd when a hot cache key expires?',
      answer:
        'Use Single-Flight request coalescing so only one caller queries SQL while concurrent readers await that result. For extreme traffic, pair Single-Flight with probabilistic early expiration before TTL hits zero.',
    },
    {
      question: 'What is the difference between cache penetration, breakdown, and avalanche?',
      answer:
        'Cache penetration queries missing IDs that bypass Redis repeatedly. Cache breakdown (thundering herd) hits when one hot key expires under burst load. Cache avalanche happens when thousands of keys expire together or a cache shard fails.',
    },
    {
      question: 'How do LRU and LFU eviction policies behave in Redis?',
      answer:
        'Redis allkeys-lru approximates Least Recently Used across sampled keys, which lets rare batch scans evict hot items. Redis allkeys-lfu tracks access frequency with a logarithmic counter, keeping frequently read keys pinned in RAM.',
    },
    {
      question: 'How do you avoid race conditions during cache invalidation?',
      answer:
        'Update PostgreSQL first and delete (DEL) the Redis key second rather than overwriting cached values directly. For strict freshness, combine DB-first writes with a 200ms delayed double-delete or Debezium CDC invalidation.',
    },
  ],
  relatedSlugs: [
    'consistent-hashing',
    'what-happens-when-you-type-a-url',
    'design-a-rate-limiter',
  ],
};
