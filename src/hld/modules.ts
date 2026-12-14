import type {
  HldModule,
  PlannedLessonStub,
  PlannedWorkflowStub,
  SystemDesignCategory,
} from './types';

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
      'Combine every building block into full production architectures across read-heavy, real-time, and high-throughput domains.',
    accent: 'zinc',
  },
];

/**
 * 9 System Design Workflow Categories (all published under /hld/<slug> with
 * track: 'system-design-workflow' so workflows and core lessons share one clean prefix
 * with distinct filtering and zero duplicate topics across the site).
 */
export const systemDesignCategories: SystemDesignCategory[] = [
  {
    id: 'read-heavy-systems',
    order: 1,
    title: 'Read-Heavy Systems',
    shortTitle: 'Read-Heavy',
    description:
      'Edge caching, multi-tier Redis read paths, pre-computed fan-out feeds, and low-latency ranking at 100:1+ read ratios.',
    accent: 'blue',
  },
  {
    id: 'event-driven-systems',
    order: 2,
    title: 'Event-Driven Systems',
    shortTitle: 'Event-Driven',
    description:
      'Partitioned logs, reliable webhook delivery with backoff, and decoupled order state machines.',
    accent: 'amber',
  },
  {
    id: 'async-jobs-workers',
    order: 3,
    title: 'Async Jobs & Workers',
    shortTitle: 'Async Workers',
    description:
      'Distributed crawlers, durable cron/delay schedulers, and long-running user export pipelines.',
    accent: 'emerald',
  },
  {
    id: 'distributed-storage',
    order: 4,
    title: 'Distributed Data Storage & Partitioning',
    shortTitle: 'Distributed Storage',
    description:
      'Quorum key-value stores, distributed rate limiters, LRU caches, cloud file sync, and object storage.',
    accent: 'cyan',
  },
  {
    id: 'transactional-systems',
    order: 5,
    title: 'Transactional Systems',
    shortTitle: 'Transactional',
    description:
      'Seat locking, double-booking prevention, inventory holds, and strict ACID reservation workflows.',
    accent: 'rose',
  },
  {
    id: 'batch-data-pipelines',
    order: 6,
    title: 'Batch Processing & Data Pipelines',
    shortTitle: 'Data Pipelines',
    description:
      'High-volume observability ingestion, APM tracing, document extraction pipelines, and geospatial ingestion.',
    accent: 'amber',
  },
  {
    id: 'realtime-collaborative',
    order: 7,
    title: 'Real-Time & Collaborative Systems',
    shortTitle: 'Real-Time',
    description:
      'Persistent WebSockets, offline mailboxes, live game matchmaking, workspace chat, and CRDT/OT editing.',
    accent: 'emerald',
  },
  {
    id: 'media-streaming',
    order: 8,
    title: 'Media Streaming & Content Delivery',
    shortTitle: 'Media & CDN',
    description:
      'Adaptive bitrate transcoding (HLS/DASH), global CDN edge delivery, live ingest, and short-video ranking.',
    accent: 'blue',
  },
  {
    id: 'agentic-ai-systems',
    order: 9,
    title: 'Agentic AI Systems',
    shortTitle: 'Agentic AI',
    description:
      'RAG pipelines, streaming LLM inference, dynamic query batching, file ingestion, voice agents, and tool-using workflows.',
    accent: 'zinc',
  },
];

/**
 * Planned core concept stubs shown on /hld/ as non-linked roadmap previews.
 * Deduplicated against published lessons and system design workflows.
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
    slug: 'api-gateway-bff-pattern',
    lessonNumber: 8,
    moduleId: 'scaling',
    title: 'API Gateway & Backend-for-Frontend (BFF)',
    difficulty: 'Intermediate',
    teaser: 'Centralized auth, TLS termination, request aggregation, and preventing gateway bottlenecks.',
  },
  // Module 3: Data & Storage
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
  // Module 6: Unique Case Study (non-overlapping with Notion workflows)
  {
    slug: 'design-flash-sale-inventory',
    lessonNumber: 23,
    moduleId: 'case-studies',
    title: 'Design 10-Minute Quick Commerce Inventory',
    difficulty: 'Advanced',
    teaser: 'Dark-store geo-partitioning, atomic stock reservation, cart expiry, and 100K+ RPM surge handling.',
  },
];

/**
 * Planned System Design Workflow stubs (from the 9-category HLD workflow roadmap).
 * Once a workflow is published (or upgraded in-place on its canonical slug), the UI
 * automatically suppresses any duplicate stub by matching slug or replacesExistingSlug.
 */
export const plannedWorkflows: PlannedWorkflowStub[] = [
  // 1. Read-Heavy Systems (URL Shortener is already published & upgraded on design-url-shortener)
  {
    slug: 'design-search-typeahead',
    lessonNumber: 24,
    categoryId: 'read-heavy-systems',
    title: 'Design Search Typeahead (Autocomplete)',
    difficulty: 'Intermediate',
    teaser: 'Trie sharding, top-k prefix caching, async frequency aggregation, and sub-50ms keystroke budgets.',
  },
  {
    slug: 'design-instagram',
    lessonNumber: 25,
    categoryId: 'read-heavy-systems',
    title: 'Design Instagram (Photo Feed & CDN)',
    difficulty: 'Intermediate',
    teaser: 'Pre-signed media uploads, hybrid fan-out feeds, sharded social graphs, and global image CDN tiers.',
  },
  {
    slug: 'design-twitter',
    lessonNumber: 26,
    categoryId: 'read-heavy-systems',
    title: 'Design Twitter / X (Hybrid Fan-Out Feed)',
    difficulty: 'Advanced',
    teaser: 'Fan-out-on-write vs fan-out-on-read for celebrity accounts, Redis timeline caches, and real-time trends.',
  },
  {
    slug: 'design-reddit-homepage',
    lessonNumber: 27,
    categoryId: 'read-heavy-systems',
    title: 'Design Reddit Homepage & Vote Ranking',
    difficulty: 'Intermediate',
    teaser: 'Hot-ranking score decay, async vote aggregation, subreddit feed caching, and comment tree storage.',
  },
  // 2. Event-Driven Systems
  {
    slug: 'design-distributed-message-queue',
    lessonNumber: 28,
    categoryId: 'event-driven-systems',
    title: 'Design a Distributed Message Queue',
    difficulty: 'Advanced',
    teaser: 'Append-only partitioned logs, consumer group rebalancing, ISR replication, and delivery semantics.',
    replacesExistingSlug: 'kafka-architecture-partitions',
  },
  {
    slug: 'design-webhook-delivery',
    lessonNumber: 29,
    categoryId: 'event-driven-systems',
    title: 'Design a Reliable Webhook Delivery System',
    difficulty: 'Intermediate',
    teaser: 'HMAC signatures, per-tenant circuit breakers, exponential retry queues, and dead-letter replay.',
  },
  {
    slug: 'design-uber-eats',
    lessonNumber: 30,
    categoryId: 'event-driven-systems',
    title: 'Design Uber Eats (Food Delivery Platform)',
    difficulty: 'Advanced',
    teaser: 'Geospatial courier matching, order state machines, ETA prediction, and live location streaming.',
  },
  // 3. Async Jobs & Workers
  {
    slug: 'design-web-crawler',
    lessonNumber: 31,
    categoryId: 'async-jobs-workers',
    title: 'Design a Distributed Web Crawler',
    difficulty: 'Intermediate',
    teaser: 'Politeness queues, URL frontier prioritization, DNS caching, robots.txt, and SimHash deduplication.',
  },
  {
    slug: 'design-job-scheduler',
    lessonNumber: 32,
    categoryId: 'async-jobs-workers',
    title: 'Design a Distributed Job Scheduler',
    difficulty: 'Advanced',
    teaser: 'Leased worker pools, time-partitioned execution buckets, heartbeats, and at-least-once idempotent retries.',
  },
  {
    slug: 'design-user-data-export',
    lessonNumber: 33,
    categoryId: 'async-jobs-workers',
    title: 'Design an Async User Data Export System',
    difficulty: 'Intermediate',
    teaser: 'Fan-out extraction across microservices, resumable zip assembly in S3, and expiring signed downloads.',
  },
  // 4. Distributed Data Storage & Partitioning
  {
    slug: 'design-key-value-store',
    lessonNumber: 34,
    categoryId: 'distributed-storage',
    title: 'Design a Distributed Key-Value Store',
    difficulty: 'Advanced',
    teaser: 'Consistent hashing, tunable R+W>N quorums, sloppy quorums, Merkle trees, and LSM-tree storage.',
  },
  {
    slug: 'design-a-rate-limiter',
    lessonNumber: 13,
    categoryId: 'distributed-storage',
    title: 'Design a Distributed Rate Limiter',
    difficulty: 'Intermediate',
    teaser: 'Token bucket & sliding window counters in Redis Lua, edge enforcement, and fail-open safeguards.',
    replacesExistingSlug: 'design-a-rate-limiter',
  },
  {
    slug: 'design-distributed-lru-cache',
    lessonNumber: 35,
    categoryId: 'distributed-storage',
    title: 'Design a Distributed LRU Cache',
    difficulty: 'Intermediate',
    teaser: 'Hash map + doubly linked list per shard, consistent hashing ring, hot-key replication, and eviction policies.',
  },
  {
    slug: 'design-dropbox',
    lessonNumber: 36,
    categoryId: 'distributed-storage',
    title: 'Design Dropbox (Cloud File Sync)',
    difficulty: 'Advanced',
    teaser: '4MB content-addressed chunking, delta sync, metadata versioning, and multi-device conflict resolution.',
  },
  {
    slug: 'design-distributed-storage-s3',
    lessonNumber: 37,
    categoryId: 'distributed-storage',
    title: 'Design Distributed Object Storage (S3)',
    difficulty: 'Advanced',
    teaser: 'Metadata vs data-plane separation, erasure coding (11 nines durability), multipart upload, and GC.',
  },
  // 5. Transactional Systems
  {
    slug: 'design-ticketmaster',
    lessonNumber: 38,
    categoryId: 'transactional-systems',
    title: 'Design Ticketmaster (High-Demand Seat Booking)',
    difficulty: 'Advanced',
    teaser: 'Virtual waiting rooms, Redis/DB distributed seat holds with TTL, and atomic checkout transitions.',
  },
  {
    slug: 'design-hotel-booking-system',
    lessonNumber: 39,
    categoryId: 'transactional-systems',
    title: 'Design a Hotel Booking System',
    difficulty: 'Intermediate',
    teaser: 'Room-type inventory allocation, optimistic concurrency control, idempotent payments, and overbooking guards.',
  },
  {
    slug: 'design-parking-garage',
    lessonNumber: 40,
    categoryId: 'transactional-systems',
    title: 'Design a Smart Parking Garage System',
    difficulty: 'Beginner',
    teaser: 'Real-time spot telemetry, gate ticketing workflow, dynamic pricing, and edge-offline resilience.',
  },
  // 6. Batch Processing & Data Pipelines
  {
    slug: 'design-metrics-logging-service',
    lessonNumber: 41,
    categoryId: 'batch-data-pipelines',
    title: 'Design a Metrics & Logging Service',
    difficulty: 'Advanced',
    teaser: 'Agent buffering, Kafka ingestion, time-series rollups, inverted log indexes, and alert evaluation.',
  },
  {
    slug: 'design-apm-system',
    lessonNumber: 42,
    categoryId: 'batch-data-pipelines',
    title: 'Design an APM & Distributed Tracing System',
    difficulty: 'Advanced',
    teaser: 'Tail-based trace sampling, OpenTelemetry collectors, span assembly, and p99 latency anomaly alerts.',
  },
  {
    slug: 'design-document-processing-pipeline',
    lessonNumber: 43,
    categoryId: 'batch-data-pipelines',
    title: 'Design a Document Processing Pipeline',
    difficulty: 'Intermediate',
    teaser: 'DAG stage orchestration, OCR/parsing worker pools, idempotent checkpoints, and structured indexing.',
  },
  {
    slug: 'design-zillow',
    lessonNumber: 44,
    categoryId: 'batch-data-pipelines',
    title: 'Design Zillow (Real Estate Search & Zestimate)',
    difficulty: 'Advanced',
    teaser: 'MLS feed ingestion pipelines, geospatial bounding-box search, and batch ML valuation updates.',
  },
  {
    slug: 'design-weather-app',
    lessonNumber: 45,
    categoryId: 'batch-data-pipelines',
    title: 'Design a Global Weather App',
    difficulty: 'Intermediate',
    teaser: 'Satellite/radar batch ingest, H3 geo-grid caching at CDN edge, and severe-weather push fan-out.',
  },
  // 7. Real-Time & Collaborative Systems
  {
    slug: 'design-facebook-messenger',
    lessonNumber: 46,
    categoryId: 'realtime-collaborative',
    title: 'Design Facebook Messenger',
    difficulty: 'Advanced',
    teaser: 'Multi-device cloud sync, HBase/Cassandra inbox partitioning, WebSocket gateways, and presence heartbeats.',
  },
  {
    slug: 'design-realtime-chat-system',
    lessonNumber: 21,
    categoryId: 'realtime-collaborative',
    title: 'Design WhatsApp (Real-Time Chat System)',
    difficulty: 'Advanced',
    teaser: 'Persistent WebSocket routing, Redis connection registry, offline mailboxes, and E2EE delivery receipts.',
    replacesExistingSlug: 'design-realtime-chat-system',
  },
  {
    slug: 'design-chess-com',
    lessonNumber: 47,
    categoryId: 'realtime-collaborative',
    title: 'Design Chess.com (Real-Time Multiplayer)',
    difficulty: 'Advanced',
    teaser: 'Elo matchmaking queues, sticky authoritative game servers, server-side clock sync, and spectator fan-out.',
  },
  {
    slug: 'design-slack',
    lessonNumber: 48,
    categoryId: 'realtime-collaborative',
    title: 'Design Slack (Real-Time Workspace Chat)',
    difficulty: 'Advanced',
    teaser: 'Channel servers, gateway fan-out, workspace-sharded search indexing, and reconnect catch-up streams.',
  },
  {
    slug: 'design-google-docs',
    lessonNumber: 49,
    categoryId: 'realtime-collaborative',
    title: 'Design Google Docs (Collaborative Editor)',
    difficulty: 'Advanced',
    teaser: 'OT vs CRDT conflict resolution, append-only operation logs, periodic snapshots, and live cursor presence.',
  },
  // 8. Media Streaming & Content Delivery
  {
    slug: 'design-youtube',
    lessonNumber: 50,
    categoryId: 'media-streaming',
    title: 'Design YouTube (Video Upload & Streaming)',
    difficulty: 'Advanced',
    teaser: 'Chunked resumable uploads, DAG transcoding into HLS/DASH bitrates, CDN edge tiers, and view counting.',
  },
  {
    slug: 'design-netflix',
    lessonNumber: 51,
    categoryId: 'media-streaming',
    title: 'Design Netflix (Global Video Streaming)',
    difficulty: 'Advanced',
    teaser: 'Open Connect ISP edge appliances, off-peak pre-positioning, control vs data plane, and ABR playback.',
  },
  {
    slug: 'design-tiktok',
    lessonNumber: 52,
    categoryId: 'media-streaming',
    title: 'Design TikTok (Short Video Feed & Ranking)',
    difficulty: 'Advanced',
    teaser: 'Instant-start video prefetching, real-time engagement feature stores, and two-stage recommendation ranking.',
  },
  {
    slug: 'design-twitch',
    lessonNumber: 53,
    categoryId: 'media-streaming',
    title: 'Design Twitch (Ultra-Low-Latency Live Streaming)',
    difficulty: 'Advanced',
    teaser: 'RTMP/SRT ingest PoPs, real-time LL-HLS transcoding, edge fan-out, and high-throughput live chat.',
  },
  // 9. Agentic AI Systems
  {
    slug: 'design-ai-customer-support',
    lessonNumber: 54,
    categoryId: 'agentic-ai-systems',
    title: 'Design an AI-Powered Customer Support System',
    difficulty: 'Advanced',
    teaser: 'Hybrid RAG retrieval, guardrailed tool execution, confidence-based human handoff, and eval tracing.',
  },
  {
    slug: 'design-chatgpt',
    lessonNumber: 55,
    categoryId: 'agentic-ai-systems',
    title: 'Design ChatGPT (Streaming LLM Platform)',
    difficulty: 'Advanced',
    teaser: 'SSE token streaming, KV-cache-aware GPU routing, conversation state stores, and token rate limiting.',
  },
  {
    slug: 'design-ai-chat-file-uploader-part-1',
    lessonNumber: 56,
    categoryId: 'agentic-ai-systems',
    title: 'Design File Uploader for AI Chat App (Part 1)',
    difficulty: 'Intermediate',
    teaser: 'Pre-signed S3 uploads, malware scanning, multi-format parsing, and durable upload state tracking.',
  },
  {
    slug: 'design-ai-chat-file-uploader-part-2',
    lessonNumber: 57,
    categoryId: 'agentic-ai-systems',
    title: 'Design File Uploader for AI Chat App (Part 2)',
    difficulty: 'Advanced',
    teaser: 'Semantic chunking, embedding queues, tenant-isolated vector indexes, and hybrid citation retrieval.',
  },
  {
    slug: 'design-llm-query-batching',
    lessonNumber: 58,
    categoryId: 'agentic-ai-systems',
    title: 'Design an LLM Query Batching System',
    difficulty: 'Advanced',
    teaser: 'Continuous iteration-level batching, PagedAttention memory pools, priority queues, and TTFT/TPOT SLAs.',
  },
  {
    slug: 'design-claude-code',
    lessonNumber: 59,
    categoryId: 'agentic-ai-systems',
    title: 'Design Claude Code (Agentic Coding System)',
    difficulty: 'Advanced',
    teaser: 'Sandboxed tool loop, prompt caching, repo context indexing, permission gates, and streaming diff apply.',
  },
  {
    slug: 'design-realtime-voice-ai',
    lessonNumber: 60,
    categoryId: 'agentic-ai-systems',
    title: 'Design a Real-Time Voice AI System',
    difficulty: 'Advanced',
    teaser: 'WebRTC audio transport, streaming VAD + STT + LLM + TTS pipeline, and sub-500ms barge-in interruption.',
  },
  {
    slug: 'design-insurance-claims-agent',
    lessonNumber: 61,
    categoryId: 'agentic-ai-systems',
    title: 'Design an Insurance Claims AI Agent',
    difficulty: 'Advanced',
    teaser: 'Durable multi-step agent state, policy verification tools, fraud checks, audit logs, and human approval.',
  },
];

export function getModuleById(id: string): HldModule | undefined {
  return hldModules.find((m) => m.id === id);
}

export function getSystemDesignCategoryById(id?: string): SystemDesignCategory | undefined {
  if (!id) return undefined;
  return systemDesignCategories.find((c) => c.id === id);
}
