import type { HldModule, PlannedLessonStub } from './types';

export const hldModules: HldModule[] = [
  {
    id: 'fundamentals',
    order: 1,
    title: 'Core Fundamentals & Networking',
    shortTitle: 'Fundamentals',
    description:
      'Trace how bytes actually move across DNS, TLS, CDNs, reverse proxies, and APIs before scaling a single server.',
    accent: 'emerald',
  },
  {
    id: 'scaling',
    order: 2,
    title: 'Traffic Routing, Caching & Scaling',
    shortTitle: 'Traffic & Scaling',
    description:
      'Absorb 100K+ RPM with load balancing, consistent hashing, multi-tier caching, and horizontal compute fleets.',
    accent: 'blue',
  },
  {
    id: 'storage',
    order: 3,
    title: 'Databases, Replication & Sharding',
    shortTitle: 'Data & Storage',
    description:
      'Understand primary-replica lag, write-ahead logs, B-Trees vs LSM-Trees, database sharding, and distributed indexing.',
    accent: 'amber',
  },
  {
    id: 'reliability',
    order: 4,
    title: 'Reliability, Rate Limiting & Resilience',
    shortTitle: 'Reliability',
    description:
      'Protect production from traffic tsunamis using distributed rate limiters, circuit breakers, bulkheads, and idempotency.',
    accent: 'rose',
  },
  {
    id: 'messaging',
    order: 5,
    title: 'Async Queues & Event Streaming',
    shortTitle: 'Messaging & Async',
    description:
      'Decouple slow work with Kafka partitions, consumer groups, dead-letter queues, backpressure, and outbox patterns.',
    accent: 'cyan',
  },
  {
    id: 'case-studies',
    order: 6,
    title: 'End-to-End System Design Case Studies',
    shortTitle: 'Case Studies',
    description:
      'Combine every building block into full architectures: URL shortener, quick-commerce catalog, chat, and news feed.',
    accent: 'zinc',
  },
];

/**
 * Planned curriculum stubs shown on /hld/ as non-linked roadmap previews.
 * Once a lesson is published in src/hld/lessons/index.ts, remove its slug here
 * (or the UI automatically suppresses duplicates by slug).
 */
export const plannedLessons: PlannedLessonStub[] = [
  // Module 1: Fundamentals
  {
    slug: 'dns-resolution-and-anycast',
    lessonNumber: 2,
    moduleId: 'fundamentals',
    title: 'How DNS Resolution & Anycast Routing Work',
    difficulty: 'Beginner',
    teaser: 'Recursive resolvers, root/TLD/authoritative hops, TTL caching, and GeoDNS failover.',
  },
  {
    slug: 'http-rest-grpc-websockets',
    lessonNumber: 3,
    moduleId: 'fundamentals',
    title: 'REST vs gRPC vs WebSockets vs SSE',
    difficulty: 'Beginner',
    teaser: 'Pick the right transport protocol by tracing framing, multiplexing, and connection overhead.',
  },
  {
    slug: 'cdn-edge-caching',
    lessonNumber: 4,
    moduleId: 'fundamentals',
    title: 'How a CDN Cuts Global Latency by 80%',
    difficulty: 'Beginner',
    teaser: 'Pull vs push CDNs, origin shielding, cache invalidation, and stale-while-revalidate.',
  },
  // Module 2: Traffic & Scaling
  {
    slug: 'l4-vs-l7-load-balancing',
    lessonNumber: 5,
    moduleId: 'scaling',
    title: 'L4 vs L7 Load Balancing & Health Checks',
    difficulty: 'Intermediate',
    teaser: 'NAT packet forwarding vs TLS termination, least-connections routing, and zero-downtime drains.',
  },
  {
    slug: 'caching-strategies-explained',
    lessonNumber: 7,
    moduleId: 'scaling',
    title: 'Cache-Aside, Write-Through & Thundering Herds',
    difficulty: 'Intermediate',
    teaser: 'Cache invalidation bugs, single-flight coalescing, probabilistic early expiry, and hot-key mitigation.',
  },
  {
    slug: 'api-gateway-bff-pattern',
    lessonNumber: 8,
    moduleId: 'scaling',
    title: 'API Gateway & Backend-for-Frontend (BFF)',
    difficulty: 'Intermediate',
    teaser: 'Centralized auth, TLS termination, request aggregation, and preventing gateway bottlenecks.',
  },
  // Module 3: Data & Storage
  {
    slug: 'database-replication-lag',
    lessonNumber: 9,
    moduleId: 'storage',
    title: 'Primary-Replica Replication & Read-Your-Writes',
    difficulty: 'Intermediate',
    teaser: 'WAL streaming, synchronous vs async replicas, stale read anomalies, and sticky routing fixes.',
  },
  {
    slug: 'database-sharding-architectures',
    lessonNumber: 10,
    moduleId: 'storage',
    title: 'Database Sharding: Range, Hash & Directory',
    difficulty: 'Advanced',
    teaser: 'Shard key selection, cross-shard joins, celebrity hot partitions, and online resharding.',
  },
  {
    slug: 'btree-vs-lsm-tree',
    lessonNumber: 11,
    moduleId: 'storage',
    title: 'B-Tree vs LSM-Tree Storage Engines',
    difficulty: 'Advanced',
    teaser: 'Why PostgreSQL favors random reads while Cassandra and RocksDB crush write-heavy workloads.',
  },
  {
    slug: 'bloom-filters-in-production',
    lessonNumber: 12,
    moduleId: 'storage',
    title: 'How Bloom Filters Eliminate Disk Lookups',
    difficulty: 'Intermediate',
    teaser: 'Bit arrays, k hash functions, false-positive math, and guarding databases from cache penetration.',
  },
  // Module 4: Reliability
  {
    slug: 'circuit-breaker-and-bulkhead',
    lessonNumber: 14,
    moduleId: 'reliability',
    title: 'Circuit Breakers, Retries & Jitter Backoff',
    difficulty: 'Intermediate',
    teaser: 'Stopping cascading failures and retry storms with Closed, Open, and Half-Open state machines.',
  },
  {
    slug: 'idempotency-keys-payments',
    lessonNumber: 15,
    moduleId: 'reliability',
    title: 'Idempotency Keys: Never Double-Charge a User',
    difficulty: 'Intermediate',
    teaser: 'Handling network timeouts, safe retries, atomic lock states, and payment ledger guarantees.',
  },
  {
    slug: 'distributed-locking-redlock',
    lessonNumber: 16,
    moduleId: 'reliability',
    title: 'Distributed Locks & Fencing Tokens',
    difficulty: 'Advanced',
    teaser: 'Why SET NX PX alone fails under GC pauses and how monotonic fencing tokens protect storage.',
  },
  // Module 5: Messaging & Async
  {
    slug: 'kafka-architecture-partitions',
    lessonNumber: 17,
    moduleId: 'messaging',
    title: 'How Apache Kafka Handles Millions of Events/Sec',
    difficulty: 'Intermediate',
    teaser: 'Append-only commit logs, zero-copy sendfile, partition leaders, and consumer group rebalancing.',
  },
  {
    slug: 'transactional-outbox-cdc',
    lessonNumber: 18,
    moduleId: 'messaging',
    title: 'Transactional Outbox & Change Data Capture (CDC)',
    difficulty: 'Advanced',
    teaser: 'Eliminating dual-write bugs between PostgreSQL and Kafka using Debezium log tailing.',
  },
  {
    slug: 'backpressure-and-dlq',
    lessonNumber: 19,
    moduleId: 'messaging',
    title: 'Queue Backpressure & Dead-Letter Queues',
    difficulty: 'Intermediate',
    teaser: 'Preventing poison-pill messages from stalling worker pools with bounded queues and replay pipelines.',
  },
  // Module 6: End-to-End Case Studies
  {
    slug: 'design-url-shortener',
    lessonNumber: 20,
    moduleId: 'case-studies',
    title: 'Design a URL Shortener (TinyURL / Bitly)',
    difficulty: 'Intermediate',
    teaser: 'Base62 ID generation, 301 vs 302 redirects, read-heavy Redis caching, and click analytics.',
  },
  {
    slug: 'design-realtime-chat-system',
    lessonNumber: 21,
    moduleId: 'case-studies',
    title: 'Design a Real-Time Chat System (WhatsApp)',
    difficulty: 'Advanced',
    teaser: 'Stateful WebSocket gateways, presence heartbeats, offline sync cursors, and fan-out groups.',
  },
  {
    slug: 'design-news-feed-fanout',
    lessonNumber: 22,
    moduleId: 'case-studies',
    title: 'Design a News Feed (Hybrid Fan-Out)',
    difficulty: 'Advanced',
    teaser: 'Fan-out-on-write vs fan-out-on-read and how platforms handle celebrity accounts with 50M followers.',
  },
  {
    slug: 'design-flash-sale-inventory',
    lessonNumber: 23,
    moduleId: 'case-studies',
    title: 'Design 10-Minute Quick Commerce Inventory',
    difficulty: 'Advanced',
    teaser: 'Dark-store geo-partitioning, atomic stock reservation, cart expiry, and 100K+ RPM surge handling.',
  },
];

export function getModuleById(id: string): HldModule | undefined {
  return hldModules.find((m) => m.id === id);
}
