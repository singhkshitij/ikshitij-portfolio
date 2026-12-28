import type { HldLesson } from '../types';

export const designWebhookDeliveryLesson: HldLesson = {
  slug: 'design-webhook-delivery',
  lessonNumber: 29,
  moduleId: 'case-studies',
  track: 'system-design-workflow',
  systemDesignCategory: 'event-driven-systems',
  title: 'Design a Webhook Delivery System (Stripe / GitHub)',
  subtitle:
    'Trace webhook delivery end to end across Outbox CDC, fair-share queues, HMAC signing, SSRF-pinned egress, circuit breakers, DLQ replay, and ClickHouse.',
  difficulty: 'Intermediate',
  summary:
    'Trace webhook delivery system design in a causal HLD flow diagram. Follow atomic DB and Outbox commits tailed by Debezium CDC into Cassandra and Kafka (E1–E3), plus dual-secret subscription setup (S1–S3). See Dispatcher fan out into per-endpoint fair-share queues behind Redis circuit breakers, HMAC signing, SSRF-pinned egress, and Static NAT IPs (D1–D5c). Finally, trace jittered retries, SQS DLQ replay, and ClickHouse audit logs (X1–X3, Q1–Q2c, O1–O2).',
  seo: {
    metaTitle: 'Webhook Delivery System Design: Outbox & SSRF | Kshitij',
    metaDescription:
      'Interactive webhook delivery system design: Outbox CDC, fair-share queues, HMAC rotation, SSRF DNS pinning, backoff, DLQ replay, and capacity math.',
    primaryKeyword: 'webhook delivery system design',
    secondaryKeywords: [
      'design a webhook delivery system interview',
      'transactional outbox pattern debezium cdc',
      'webhook hmac sha256 signature rotation',
      'ssrf protection dns rebinding webhooks',
      'exponential backoff jitter dead letter queue',
    ],
    publishedAt: '2026-12-28',
    updatedAt: '2026-12-28',
    readingTimeMinutes: 10,
  },
  infographic: {
    src: '/assets/hld/design-webhook-delivery-infographic.png',
    alt: 'Webhook delivery system design infographic showing transactional outbox with Debezium CDC writing to Cassandra Event Store and Kafka, subscription API Gateway with Postgres Config DB and KMS dual secrets, fair-share queues, delivery workers with Redis circuit breaker, SSRF-safe egress proxy, Static NAT IPs, backoff retries, SQS DLQ replay, and ClickHouse audit log',
    caption:
      'End-to-end Stripe/GitHub-style webhook delivery architecture: Outbox CDC capture (100K events/s), per-endpoint fair-share queues, SSRF-pinned egress, and ClickHouse audit logs.',
    width: 1344,
    height: 756,
  },
  reel: {
    hook: 'How 1 Slow Customer Breaks Every Webhook in Production',
    tag: 'HLD WORKFLOW · 29',
    cta: 'Interactive webhook HLD at ikshitij.com/hld',
    accent: 'blue',
  },
  diagram: {
    layout: 'workflow',
    ariaTitle: 'Interactive causal HLD flow diagram for webhook delivery system design',
    ariaDescription:
      'Causal left-to-right system architecture diagram tracing Subscription Control Plane (Customer Devs, API Gateway, Postgres Config DB, KMS Secrets), Transactional Event Capture (Product Services, Debezium CDC, Kafka, Cassandra Event Store), Fair-Share Delivery and SSRF Egress (Dispatcher, Fair Queues, Delivery Workers, Redis Control Plane, SSRF Egress Proxy, Static NAT IPs, Customer Hooks), and Backoff, DLQ Replay and Audit Trail (Retry Scheduler, DLQ & Replay, ClickHouse Audit Log).',
    zones: [
      {
        id: 'flow-capture',
        label: 'TRANSACTIONAL CAPTURE & CONTROL PLANE (E1–E3 · S1–S3)',
        x: 24,
        y: 16,
        width: 1072,
        height: 236,
        reel: { x: 24, y: 18, width: 492, height: 170 },
        tone: 'blue',
      },
      {
        id: 'flow-delivery',
        label: 'FAIR-SHARE DELIVERY, HMAC & SSRF EGRESS (D1–D5c)',
        x: 24,
        y: 298,
        width: 1072,
        height: 226,
        reel: { x: 24, y: 204, width: 492, height: 220 },
        tone: 'emerald',
      },
      {
        id: 'flow-ops',
        label: 'BACKOFF, DLQ REPLAY & AUDIT TRAIL (X1–X3 · Q1–Q2c · O1–O2)',
        x: 24,
        y: 556,
        width: 1072,
        height: 186,
        reel: { x: 24, y: 440, width: 492, height: 162 },
        tone: 'amber',
      },
    ],
    nodes: [
      {
        id: 'product-svcs',
        label: 'Product Services',
        sublabel: 'DB + Outbox Txn',
        icon: 'microservice',
        pos: { x: 140, y: 96 },
        reelPos: { x: 135, y: 68 },
        note: 'Writes business state (payment, order, push) and an outbox row inside one ACID transaction. Never dual-writes directly to Kafka.',
        inspector: {
          role: 'Core domain services producing webhook-worthy events atomically alongside their own database commits.',
          examples: ['Payments Service', 'Orders Service', 'Repos Service'],
          bottleneck: 'Direct dual-writes (commit DB then publish Kafka) silently drop events whenever a process crashes in between.',
          scalingTip: 'Insert compact outbox rows in the same local transaction and purge relayed rows via scheduled partitions.',
        },
      },
      {
        id: 'cdc-relay',
        label: 'Debezium CDC',
        sublabel: 'WAL · event_id',
        icon: 'worker',
        pos: { x: 410, y: 96 },
        reelPos: { x: 405, y: 68 },
        note: 'Tails the database WAL, validates event schemas, enforces idempotency keys, and mints a deterministic event_id before fanning out.',
        inspector: {
          role: 'Change-data-capture relay that converts committed outbox rows into durable Cassandra payloads and Kafka events.',
          examples: ['Debezium Connect', 'Postgres WAL Tailer'],
          bottleneck: 'Single-threaded WAL connectors fall behind during bulk backfills or large schema migrations.',
          scalingTip: 'Partition outbox tables by service domain and assign dedicated CDC replication slots per cluster.',
        },
      },
      {
        id: 'kafka',
        label: 'Kafka',
        sublabel: 'events · RF=3',
        icon: 'kafka',
        pos: { x: 680, y: 96 },
        reelPos: { x: 270, y: 145 },
        note: 'events topic partitioned by account_id with RF=3. Absorbs bursty producer traffic and isolates internal services from slow external endpoints.',
        inspector: {
          role: 'Durable commit log decoupling internal event capture from fan-out dispatchers and downstream consumers.',
          examples: ['Apache Kafka', 'Redpanda'],
          bottleneck: 'Enterprise mega-tenants concentrated on one account_id key can skew a single partition.',
          scalingTip: 'Key hot enterprise tenants by endpoint_id or salted account bucket and autoscale Dispatcher on lag.',
        },
      },
      {
        id: 'event-store',
        label: 'Event Store',
        sublabel: 'Cassandra · 30d',
        icon: 'cassandra',
        pos: { x: 960, y: 96 },
        reelPos: { x: 405, y: 145 },
        note: 'Immutable map of event_id to JSON payload with 30-day TTL (~1.3 PB raw at 100K events/s × 5 KB). Powers one-click developer replays.',
        inspector: {
          role: 'Write-heavy wide-column store persisting canonical event payloads for 30 days so failed deliveries can replay anytime.',
          examples: ['Apache Cassandra', 'ScyllaDB'],
          bottleneck: 'Storing 5 KB payloads directly inside Kafka or Postgres balloons broker disk and ruins vacuum latency.',
          scalingTip: 'Keep Kafka messages slim (ID + routing metadata) and fetch full payloads from Cassandra only on dispatch or replay.',
        },
      },
      {
        id: 'developers',
        label: 'Customer Devs',
        sublabel: 'Subs · Logs · Replay',
        icon: 'users',
        pos: { x: 118, y: 198 },
        reelPos: { x: 135, y: 225 },
        inspector: {
          role: 'Tenant engineers registering HTTPS callback URLs, selecting event filters, rotating signing secrets, and inspecting delivery logs.',
          examples: ['Developer Dashboard', 'REST Management API', 'CLI'],
          bottleneck: 'Repeatedly clicking replay during an incident multiplies outbound traffic onto an already-struggling endpoint.',
          scalingTip: 'Rate-limit replay requests per endpoint and route replays strictly through fair-share queues.',
        },
      },
      {
        id: 'api-gw',
        label: 'API Gateway',
        sublabel: 'Auth · Sub CRUD',
        icon: 'api-gateway',
        pos: { x: 326, y: 198 },
        reelPos: { x: 270, y: 225 },
        inspector: {
          role: 'Authenticates tenant API keys, enforces CRUD rate limits, validates HTTPS URLs, and serves delivery-log queries from ClickHouse.',
          examples: ['Envoy Gateway', 'Kong', 'WAF'],
          bottleneck: 'Accepting http://, loopback, or internal hostnames during registration seeds persistent SSRF attacks.',
          scalingTip: 'Validate URL scheme and host syntax at write time AND re-validate resolved IPs at egress time.',
        },
      },
      {
        id: 'config-db',
        label: 'Config DB',
        sublabel: 'Postgres · Rules',
        icon: 'postgresql',
        pos: { x: 616, y: 198 },
        reelPos: { x: 405, y: 225 },
        note: 'Stores endpoint URLs, event-type filters, and status (ACTIVE / DISABLED). Dispatcher caches rules in memory with short TTL and invalidation.',
        inspector: {
          role: 'Strongly consistent OLTP store holding tenant endpoints, filter subscriptions, and auto-disable flags.',
          examples: ['PostgreSQL', 'PgBouncer', 'Read Replicas'],
          bottleneck: 'Querying Postgres on every event at 100K events/s saturates connections immediately.',
          scalingTip: 'Push rule changes over pub/sub to local Dispatcher caches so hot lookups stay strictly in RAM.',
        },
      },
      {
        id: 'kms',
        label: 'KMS Secrets',
        sublabel: 'Dual Key · 24h',
        icon: 'rate-limiter',
        pos: { x: 866, y: 198 },
        reelPos: { x: 405, y: 295 },
        note: 'Holds both active and previous HMAC signing secrets for a 24h overlap window so customers rotate keys with zero dropped webhooks.',
        inspector: {
          role: 'Envelope-encrypted secret store issuing per-endpoint HMAC-SHA256 keys and orchestrating zero-downtime dual-secret rotation.',
          examples: ['AWS KMS', 'HashiCorp Vault'],
          bottleneck: 'Calling KMS remotely on every single HTTP POST at 300K deliveries/s adds latency and hits KMS API quotas.',
          scalingTip: 'Decrypt data keys once into short-lived worker RAM caches (TTL 5 min) and purge immediately on revoke.',
        },
      },
      {
        id: 'dispatcher',
        label: 'Dispatcher',
        sublabel: 'Fan-Out · Cache',
        icon: 'microservice',
        pos: { x: 118, y: 368 },
        reelPos: { x: 135, y: 365 },
        note: 'Consumes Kafka events, matches subscribed ACTIVE endpoints from cached Postgres rules, and enqueues one delivery task per endpoint.',
        inspector: {
          role: 'Stateless fan-out service turning one ingested event into N isolated per-endpoint delivery tasks.',
          examples: ['Go Consumer Pool', 'Rule Matcher'],
          bottleneck: 'Fan-out spikes (1 event to 10K subscribers) stall subsequent events if dispatchers run synchronous DB calls.',
          scalingTip: 'Keep subscription indexes in memory and autoscale Dispatcher replicas directly on Kafka consumer lag.',
        },
      },
      {
        id: 'fair-queues',
        label: 'Fair Queues',
        sublabel: 'Per-Endpoint Lane',
        icon: 'queue',
        pos: { x: 350, y: 368 },
        reelPos: { x: 270, y: 365 },
        note: 'Fast-lane vs slow/failing endpoint isolation. Prevents a single degraded customer from starving healthy tenants (zero noisy-neighbor head-of-line blocking).',
        inspector: {
          role: 'Per-endpoint fair-share queues and isolated retry lanes ensuring weighted scheduling across all tenants.',
          examples: ['Sharded Redis/SQS Lanes', 'Weighted Fair Queue'],
          bottleneck: 'A single shared FIFO queue lets one timing-out tenant occupy every worker thread in seconds.',
          scalingTip: 'Promote healthy endpoints into fast lanes and demote flapping or high-latency endpoints into isolated slow lanes.',
        },
      },
      {
        id: 'delivery-workers',
        label: 'Delivery Workers',
        sublabel: 'HMAC · 5-10s TO',
        icon: 'worker',
        pos: { x: 558, y: 368 },
        reelPos: { x: 405, y: 365 },
        note: 'Attaches X-Signature: t=<unix>,v1=HMAC-SHA256(secret, t.body) (plus v1_old during rotation). Enforces strict 5–10s HTTP timeouts; only 2xx counts as delivered.',
        inspector: {
          role: 'Stateless outbound HTTP workers that check Redis breakers, sign raw payloads, enforce strict timeouts, and classify responses.',
          examples: ['Go Worker Fleet', 'Connection-Pooled HTTP/2'],
          bottleneck: 'Missing connect/read timeouts lets stalled customer sockets pin worker memory until the whole fleet freezes.',
          scalingTip: 'Cap in-flight requests per endpoint (~50), set 5–10s hard timeouts, and buffer raw bytes before signing.',
        },
      },
      {
        id: 'egress-proxy',
        label: 'SSRF Proxy',
        sublabel: 'Pin IP · Deny VPC',
        icon: 'firewall',
        pos: { x: 756, y: 368 },
        reelPos: { x: 270, y: 440 },
        note: 'Resolves DNS once, blocks RFC1918, loopback, link-local, and 169.254.169.254 metadata IPs, disables 3xx redirects, and pins the resolved socket IP against DNS rebinding.',
        inspector: {
          role: 'Hardened outbound proxy isolating delivery workers from internal VPC networks and cloud instance metadata.',
          examples: ['Smokescreen (Stripe)', 'Custom Go Dialer Proxy'],
          bottleneck: 'Validating a hostname before calling curl lets an attacker flip DNS TTL=0 to 169.254.169.254 on connect.',
          scalingTip: 'Validate the exact IP returned by DNS and dial that IP directly while passing Host/SNI headers for TLS.',
        },
      },
      {
        id: 'nat-gw',
        label: 'Static NAT IPs',
        sublabel: 'Allow-List · TLS',
        icon: 'load-balancer',
        pos: { x: 944, y: 368 },
        reelPos: { x: 405, y: 440 },
        note: 'Egresses through fixed, published Elastic NAT IPs so enterprise customers can firewall allow-list webhook sources with TLS 1.2+ verification.',
        inspector: {
          role: 'Managed outbound NAT pool giving every webhook POST predictable source IP addresses and strict TLS verification.',
          examples: ['AWS NAT Gateway', 'Published Elastic IP Pool'],
          bottleneck: 'Exhausting ephemeral source ports (65K per IP) when sending 300K concurrent HTTPS POSTs.',
          scalingTip: 'Attach multiple static Elastic IPs per AZ and reuse keep-alive TLS connections safely per tenant.',
        },
      },
      {
        id: 'redis-cp',
        label: 'Redis Control',
        sublabel: 'Breaker · Cap 50',
        icon: 'redis',
        pos: { x: 756, y: 492 },
        reelPos: { x: 135, y: 440 },
        note: 'Tracks per-endpoint concurrency caps (~50 in-flight), token buckets for post-outage drain, and circuit breaker state (auto-disables after ~3d continuous failure).',
        inspector: {
          role: 'Low-latency control plane enforcing per-endpoint concurrency limits, failure counters, and circuit breaker state.',
          examples: ['Redis Cluster', 'Valkey', 'Lua Scripts'],
          bottleneck: 'Losing Redis state briefly can reopen tripped breakers onto dead customer endpoints.',
          scalingTip: 'Fail safe to conservative local concurrency caps and persist final DISABLED status in Postgres Config DB.',
        },
      },
      {
        id: 'customer-endpoints',
        label: 'Customer Hooks',
        sublabel: 'POST · Idempotent',
        icon: 'server',
        pos: { x: 944, y: 492 },
        reelPos: { x: 405, y: 515 },
        note: 'Receivers must verify HMAC over raw bytes, reject timestamps older than 5 min, return 2xx quickly, and deduplicate by event_id.',
        inspector: {
          role: 'External untrusted HTTP POST endpoints owned by tenants, varying wildly in uptime, latency, and TLS hygiene.',
          examples: ['Merchant Checkout API', 'CI/CD Runner', 'Slack Bot'],
          bottleneck: 'Performing slow DB work synchronously before sending 200 OK triggers timeouts and duplicate retries.',
          scalingTip: 'Document best practices: verify signature, enqueue locally, return 200 OK within 2 seconds, dedup by event_id.',
        },
      },
      {
        id: 'clickhouse',
        label: 'Audit Log',
        sublabel: 'ClickHouse · 30d',
        icon: 'clickhouse',
        pos: { x: 234, y: 658 },
        reelPos: { x: 135, y: 575 },
        note: 'Batches 300K delivery-attempt rows/sec (HTTP status, latency, truncated body excerpt, attempt #) with 30-day TTL without touching OLTP Postgres.',
        inspector: {
          role: 'Columnar OLAP audit trail powering the developer debugging console, latency charts, and failure diagnostics.',
          examples: ['ClickHouse', 'ReplacingMergeTree'],
          bottleneck: 'Inserting individual rows per attempt or storing full multi-megabyte HTML error pages exhausts disk IOPS.',
          scalingTip: 'Batch inserts every 1–2 seconds, cap response excerpts to 4 KB, and partition by account_id and day.',
        },
      },
      {
        id: 'retry-scheduler',
        label: 'Retry Scheduler',
        sublabel: 'Backoff + Jitter',
        icon: 'worker',
        pos: { x: 558, y: 658 },
        reelPos: { x: 270, y: 575 },
        note: 'Schedules exponential backoff + full jitter (1m, 5m, 30m up to 3d) while honoring HTTP Retry-After headers. Increments Redis failure counts.',
        inspector: {
          role: 'Delayed-execution scheduler storing next_attempt_at buckets so transient customer outages drain smoothly without retry storms.',
          examples: ['Time-Bucketed Delay Q', 'Redis ZSET / Kafka Retry'],
          bottleneck: 'Fixed retry intervals synchronize thousands of failing deliveries into thundering-herd spikes at recovery.',
          scalingTip: 'Apply full jitter (random(0, cap)) and smooth post-outage backlog drains with per-endpoint token buckets.',
        },
      },
      {
        id: 'dlq-replay',
        label: 'DLQ & Replay',
        sublabel: 'SQS DLQ · Resend',
        icon: 'queue',
        pos: { x: 855, y: 658 },
        reelPos: { x: 405, y: 575 },
        note: 'After ~3d of failures, marks endpoint DISABLED in Postgres, alerts the owner, and parks exhausted tasks in SQS DLQ for one-click replay from Cassandra.',
        inspector: {
          role: 'Dead-letter storage and replay orchestrator recovering exhausted webhooks once a customer fixes their endpoint.',
          examples: ['Amazon SQS DLQ', 'Replay API Worker'],
          bottleneck: 'Dropping dead-letter metadata or overwriting immutable payloads destroys forensic replay ability.',
          scalingTip: 'Store event_id + endpoint_id references in DLQ and re-hydrate payloads directly from 30-day Cassandra storage.',
        },
      },
    ],
    edges: [
      // Transactional Capture (E1–E3) — solid blue
      { id: 'e-e1', from: 'product-svcs', to: 'cdc-relay', label: 'E1 WAL', flowId: 'capture', tone: 'blue', style: 'solid', curve: 0 },
      { id: 'e-e3', from: 'cdc-relay', to: 'kafka', label: 'E3 Event', flowId: 'capture', tone: 'blue', style: 'solid', curve: 0 },
      { id: 'e-e2', from: 'cdc-relay', to: 'event-store', label: 'E2 Store', flowId: 'capture', tone: 'blue', style: 'solid', curve: -102 },

      // Subscription Control Plane (S1–S3) — solid blue
      { id: 'e-s1', from: 'developers', to: 'api-gw', label: 'S1 Sub', flowId: 'capture', tone: 'blue', style: 'solid', curve: 0 },
      { id: 'e-s2', from: 'api-gw', to: 'config-db', label: 'S2 Rules', flowId: 'capture', tone: 'blue', style: 'solid', curve: 0 },
      { id: 'e-s3', from: 'api-gw', to: 'kms', label: 'S3 Keys', flowId: 'capture', tone: 'blue', style: 'solid', curve: 102 },

      // Fair-Share Delivery, HMAC & SSRF Egress (D1–D5c) — solid emerald
      { id: 'e-d1', from: 'kafka', to: 'dispatcher', label: 'D1 Event', flowId: 'delivery', tone: 'emerald', style: 'solid', curve: 0 },
      { id: 'e-d2', from: 'config-db', to: 'dispatcher', label: 'D2 Cache', flowId: 'delivery', tone: 'emerald', style: 'solid', curve: -36 },
      { id: 'e-d3', from: 'dispatcher', to: 'fair-queues', label: 'D3 Lane', flowId: 'delivery', tone: 'emerald', style: 'solid', curve: 0 },
      { id: 'e-d4', from: 'fair-queues', to: 'delivery-workers', label: 'D4 Pull', flowId: 'delivery', tone: 'emerald', style: 'solid', curve: 0 },
      { id: 'e-d4b', from: 'delivery-workers', to: 'redis-cp', label: 'D4b Cap', flowId: 'delivery', tone: 'emerald', style: 'solid', curve: 0 },
      { id: 'e-d4c', from: 'kms', to: 'delivery-workers', label: 'D4c Key', flowId: 'delivery', tone: 'emerald', style: 'solid', curve: 0 },
      { id: 'e-d5', from: 'delivery-workers', to: 'egress-proxy', label: 'D5 Sign', flowId: 'delivery', tone: 'emerald', style: 'solid', curve: 0 },
      { id: 'e-d5b', from: 'egress-proxy', to: 'nat-gw', label: 'D5b Pin', flowId: 'delivery', tone: 'emerald', style: 'solid', curve: 0 },
      { id: 'e-d5c', from: 'nat-gw', to: 'customer-endpoints', label: 'D5c POST', flowId: 'delivery', tone: 'emerald', style: 'solid', curve: 0 },

      // Retry & Circuit Breaker (X1–X3) — dashed amber
      { id: 'e-x1', from: 'delivery-workers', to: 'retry-scheduler', label: 'X1 Retry', flowId: 'retries', tone: 'amber', style: 'dashed', curve: 0 },
      { id: 'e-x2', from: 'retry-scheduler', to: 'redis-cp', label: 'X2 Trip', flowId: 'retries', tone: 'amber', style: 'dashed', curve: 0 },
      { id: 'e-x3', from: 'retry-scheduler', to: 'fair-queues', label: 'X3 Queue', flowId: 'retries', tone: 'amber', style: 'dashed', curve: 0 },

      // DLQ, Replay & Audit Log (Q1–Q2c, O1–O2) — dotted rose / zinc
      { id: 'e-q1', from: 'retry-scheduler', to: 'dlq-replay', label: 'Q1 DLQ', flowId: 'dlq-audit', tone: 'rose', style: 'dotted', curve: 0 },
      { id: 'e-q2b', from: 'dlq-replay', to: 'event-store', label: 'Q2b Read', flowId: 'dlq-audit', tone: 'rose', style: 'dotted', curve: 356 },
      { id: 'e-q2c', from: 'dlq-replay', to: 'fair-queues', label: 'Q2c Send', flowId: 'dlq-audit', tone: 'rose', style: 'dotted', curve: 0 },
      { id: 'e-o1', from: 'delivery-workers', to: 'clickhouse', label: 'O1 Log', flowId: 'dlq-audit', tone: 'zinc', style: 'dotted', curve: 0 },
      { id: 'e-o2', from: 'api-gw', to: 'clickhouse', label: 'O2 Query', flowId: 'dlq-audit', tone: 'zinc', style: 'dotted', curve: 88 },
    ],
  },
  workflowFlows: [
    {
      id: 'capture',
      label: 'Capture & control plane (E1–E3 · S1–S3)',
      shortLabel: 'Capture & Subs',
      tone: 'blue',
      lineStyle: 'solid',
      stepNumbers: [2],
      items: [
        {
          code: 'E1–E3',
          summary: 'Atomic state + outbox commit; Debezium tails WAL into Cassandra (30d) and Kafka.',
          stepNumber: 2,
          highlightNodes: ['product-svcs', 'cdc-relay', 'event-store', 'kafka'],
          highlightEdges: ['e-e1', 'e-e2', 'e-e3'],
        },
        {
          code: 'S1–S3',
          summary: 'Developers manage endpoints and 24h KMS dual-secret rotations via API Gateway and Postgres.',
          stepNumber: 2,
          highlightNodes: ['developers', 'api-gw', 'config-db', 'kms'],
          highlightEdges: ['e-s1', 'e-s2', 'e-s3'],
        },
      ],
    },
    {
      id: 'delivery',
      label: 'Fair-share delivery & SSRF egress (D1–D5c)',
      shortLabel: 'Delivery Path',
      tone: 'emerald',
      lineStyle: 'solid',
      stepNumbers: [1, 3],
      items: [
        {
          code: 'D1–D3',
          summary: 'Dispatcher matches cached Postgres rules and enqueues tasks into per-endpoint fair-share queues.',
          stepNumber: 3,
          highlightNodes: ['kafka', 'config-db', 'dispatcher', 'fair-queues'],
          highlightEdges: ['e-d1', 'e-d2', 'e-d3'],
        },
        {
          code: 'D4–D4c',
          summary: 'Workers enforce Redis breaker/cap (~50) and sign raw bytes with KMS HMAC-SHA256 keys.',
          stepNumber: 3,
          highlightNodes: ['fair-queues', 'delivery-workers', 'redis-cp', 'kms'],
          highlightEdges: ['e-d4', 'e-d4b', 'e-d4c'],
        },
        {
          code: 'D5–D5c',
          summary: 'SSRF proxy blocks RFC1918/169.254.169.254, pins DNS IP, and POSTs via Static NAT.',
          stepNumber: 3,
          highlightNodes: ['delivery-workers', 'egress-proxy', 'nat-gw', 'customer-endpoints'],
          highlightEdges: ['e-d5', 'e-d5b', 'e-d5c'],
        },
      ],
    },
    {
      id: 'retries',
      label: 'Backoff & circuit breakers (X1–X3)',
      shortLabel: 'Retries',
      tone: 'amber',
      lineStyle: 'dashed',
      stepNumbers: [4, 5],
      items: [
        {
          code: 'X1–X2',
          summary: 'Non-2xx/timeouts enter exp backoff + full jitter (1m–3d, Retry-After) and update Redis breakers.',
          stepNumber: 5,
          highlightNodes: ['delivery-workers', 'retry-scheduler', 'redis-cp'],
          highlightEdges: ['e-x1', 'e-x2'],
        },
        {
          code: 'X3',
          summary: 'Due retries enter isolated retry lanes inside Fair Queues, sparing healthy tenants.',
          stepNumber: 5,
          highlightNodes: ['retry-scheduler', 'fair-queues'],
          highlightEdges: ['e-x3'],
        },
      ],
    },
    {
      id: 'dlq-audit',
      label: 'DLQ replay & ClickHouse audit (Q1–Q2c · O1–O2)',
      shortLabel: 'DLQ & Audit',
      tone: 'rose',
      lineStyle: 'dotted',
      stepNumbers: [6],
      items: [
        {
          code: 'Q1–Q2c',
          summary: 'After ~3d failures, tasks hit SQS DLQ (auto-disable); replay re-reads Cassandra payloads.',
          stepNumber: 6,
          highlightNodes: ['retry-scheduler', 'dlq-replay', 'event-store', 'fair-queues'],
          highlightEdges: ['e-q1', 'e-q2b', 'e-q2c'],
        },
        {
          code: 'O1–O2',
          summary: 'Workers batch 300K logs/s into ClickHouse (30d TTL) for API Gateway debugging.',
          stepNumber: 6,
          highlightNodes: ['delivery-workers', 'clickhouse', 'api-gw'],
          highlightEdges: ['e-o1', 'e-o2'],
        },
      ],
    },
  ],
  failureModes: [
    {
      component: 'Customer endpoint down',
      mitigation: 'Redis breaker opens after N fails; backoff up to 3d, then auto-disable, alert, and SQS DLQ.',
    },
    {
      component: 'Delivery worker crash',
      mitigation: 'Unacked queue tasks redeliver to another worker; receivers deduplicate via event_id.',
    },
    {
      component: 'Retry storm after outage',
      mitigation: 'Full jitter plus per-endpoint Redis token buckets smooth post-outage backlog drains.',
    },
    {
      component: 'SSRF / DNS rebinding',
      mitigation: 'Resolve DNS once, block RFC1918 and 169.254.169.254, drop 3xx redirects, pin socket IP.',
    },
    {
      component: 'Signing secret leaked',
      mitigation: 'Rotate KMS dual secrets (24h active + previous overlap); revoke old key after cutover.',
    },
    {
      component: 'Kafka cluster hiccup',
      mitigation: 'Events stay durable in Postgres outbox and Cassandra Event Store; Debezium resumes WAL.',
    },
  ],
  steps: [
    {
      id: 'wh-naive-failure',
      stepNumber: 1,
      flowId: 'delivery',
      title: '1. Why naive webhook delivery fails at scale',
      reelCaption: 'One stalled customer endpoint can freeze every shared webhook worker in seconds.',
      reelDurationSec: 5,
      explanation:
        'A naive webhook service commits business state, dual-writes to Kafka, and pushes every customer callback through one shared FIFO queue. One stalled endpoint hangs worker sockets, causing head-of-line blocking for healthy tenants. Unchecked URLs also expose internal cloud metadata endpoints like 169.254.169.254 to SSRF probes.',
      takeaway: 'Never trust external URLs or share one queue across fast and failing tenants.',
      nodeStates: {
        'product-svcs': 'warning',
        'cdc-relay': 'dimmed',
        kafka: 'warning',
        'event-store': 'dimmed',
        developers: 'dimmed',
        'api-gw': 'dimmed',
        'config-db': 'dimmed',
        kms: 'dimmed',
        dispatcher: 'warning',
        'fair-queues': 'error',
        'delivery-workers': 'error',
        'egress-proxy': 'dimmed',
        'nat-gw': 'dimmed',
        'redis-cp': 'dimmed',
        'customer-endpoints': 'error',
        clickhouse: 'dimmed',
        'retry-scheduler': 'dimmed',
        'dlq-replay': 'dimmed',
      },
      nodeBadges: {
        'fair-queues': { text: 'HEAD-OF-LINE', tone: 'rose' },
        'delivery-workers': { text: 'SOCKETS FULL', tone: 'rose' },
        'customer-endpoints': { text: 'TIMEOUT 30S', tone: 'rose' },
      },
      activeEdges: ['e-d3', 'e-d4', 'e-d5'],
      packets: [
        { id: 'p-naive-1', edgeId: 'e-d3', label: 'Slow Tenant', tone: 'rose', durationSec: 1.4 },
        { id: 'p-naive-2', edgeId: 'e-d4', label: 'Queue Blocked', tone: 'rose', durationSec: 1.2, delaySec: 0.5 },
      ],
      metrics: [
        { label: 'Healthy p95', value: '18.4 s', delta: 'Starved', trend: 'bad' },
        { label: 'Dropped Events', value: '0.8%', delta: 'Dual-Write Gap', trend: 'bad' },
        { label: 'Worker Pool', value: '99% Busy', delta: 'Socket Exhaust', trend: 'bad' },
        { label: 'SSRF Defense', value: 'None', delta: 'VPC Exposed', trend: 'bad' },
      ],
    },
    {
      id: 'wh-outbox-control',
      stepNumber: 2,
      flowId: 'capture',
      title: '2. Transactional Outbox CDC & dual-secret control (E1–E3, S1–S3)',
      reelCaption: 'Commit state plus an outbox row together so zero webhook events vanish.',
      reelDurationSec: 5,
      explanation:
        'Product Services write business state and an outbox row inside one ACID transaction. Debezium CDC tails the WAL (E1), assigns a deterministic event_id, writes the immutable payload to Cassandra with a 30-day TTL (E2), and publishes slim events to Kafka (E3). Developers manage filters and 24h KMS dual-secret rotations via API Gateway (S1–S3).',
      takeaway: 'Transactional Outbox guarantees zero lost events while Cassandra preserves 30-day replay payloads.',
      nodeStates: {
        'product-svcs': 'active',
        'cdc-relay': 'active',
        kafka: 'active',
        'event-store': 'active',
        developers: 'active',
        'api-gw': 'active',
        'config-db': 'active',
        kms: 'active',
        dispatcher: 'dimmed',
        'fair-queues': 'dimmed',
        'delivery-workers': 'dimmed',
        'egress-proxy': 'dimmed',
        'nat-gw': 'dimmed',
        'redis-cp': 'dimmed',
        'customer-endpoints': 'dimmed',
        clickhouse: 'dimmed',
        'retry-scheduler': 'dimmed',
        'dlq-replay': 'dimmed',
      },
      nodeBadges: {
        'cdc-relay': { text: 'WAL · ZERO LOSS', tone: 'blue' },
        'event-store': { text: '30D TTL REPLAY', tone: 'blue' },
        kms: { text: '24H DUAL KEY', tone: 'blue' },
      },
      activeEdges: ['e-e1', 'e-e2', 'e-e3', 'e-s1', 'e-s2', 'e-s3'],
      packets: [
        { id: 'p-e1', edgeId: 'e-e1', label: 'E1 Outbox WAL', tone: 'blue', durationSec: 1.1 },
        { id: 'p-e2', edgeId: 'e-e2', label: 'E2 5KB Payload', tone: 'blue', durationSec: 1.3, delaySec: 0.4 },
        { id: 'p-e3', edgeId: 'e-e3', label: 'E3 event_id', tone: 'blue', durationSec: 1.0, delaySec: 0.8 },
        { id: 'p-s3', edgeId: 'e-s3', label: 'S3 Rotate Key', tone: 'blue', durationSec: 1.2, delaySec: 1.1 },
      ],
      metrics: [
        { label: 'Event Loss', value: '0%', delta: 'ACID Outbox', trend: 'good' },
        { label: 'Ingest Rate', value: '100K/s', delta: '500 MB/s Raw', trend: 'neutral' },
        { label: 'Replay Window', value: '30 Days', delta: 'Cassandra TTL', trend: 'good' },
        { label: 'Key Rotation', value: '24h Overlap', delta: 'Zero Drops', trend: 'good' },
      ],
    },
    {
      id: 'wh-fair-signed-delivery',
      stepNumber: 3,
      flowId: 'delivery',
      title: '3. Fair-share fan-out, HMAC signing & SSRF-pinned egress (D1–D5c)',
      reelCaption: 'Isolate endpoints in fair queues, sign with HMAC, and pin every DNS IP.',
      reelDurationSec: 5,
      explanation:
        'Dispatcher reads Kafka (D1), matches ACTIVE subscriptions from cached Postgres rules (D2), and pushes tasks into per-endpoint fair-share queues (D3). Workers check Redis concurrency caps (~50) and breakers (D4b), sign raw bytes with KMS HMAC-SHA256 keys (D4c), and POST through an SSRF-safe proxy and Static NAT IPs (D5–D5c).',
      takeaway: 'Per-endpoint lanes stop noisy neighbors while DNS-pinned egress defeats SSRF and rebinding.',
      nodeStates: {
        'product-svcs': 'dimmed',
        'cdc-relay': 'dimmed',
        kafka: 'idle',
        'event-store': 'dimmed',
        developers: 'dimmed',
        'api-gw': 'dimmed',
        'config-db': 'idle',
        kms: 'idle',
        dispatcher: 'active',
        'fair-queues': 'active',
        'delivery-workers': 'active',
        'egress-proxy': 'active',
        'nat-gw': 'active',
        'redis-cp': 'active',
        'customer-endpoints': 'healthy',
        clickhouse: 'dimmed',
        'retry-scheduler': 'dimmed',
        'dlq-replay': 'dimmed',
      },
      nodeBadges: {
        'fair-queues': { text: 'FAIR-SHARE OK', tone: 'emerald' },
        'egress-proxy': { text: 'PIN SOCKET IP', tone: 'emerald' },
        'customer-endpoints': { text: '200 OK < 1S', tone: 'emerald' },
      },
      activeEdges: ['e-d1', 'e-d2', 'e-d3', 'e-d4', 'e-d4b', 'e-d4c', 'e-d5', 'e-d5b', 'e-d5c'],
      packets: [
        { id: 'p-d1', edgeId: 'e-d1', label: 'D1 Consume', tone: 'emerald', durationSec: 1.1 },
        { id: 'p-d3', edgeId: 'e-d3', label: 'D3 Lane Task', tone: 'emerald', durationSec: 0.9, delaySec: 0.35 },
        { id: 'p-d5', edgeId: 'e-d5', label: 'D5 HMAC POST', tone: 'emerald', durationSec: 1.0, delaySec: 0.7 },
        { id: 'p-d5c', edgeId: 'e-d5c', label: 'D5c TLS 1.2+', tone: 'emerald', durationSec: 0.9, delaySec: 1.05 },
      ],
      metrics: [
        { label: 'Delivery p95', value: '< 1.0 s', delta: 'Fast Lane', trend: 'good' },
        { label: 'Throughput', value: '300K/s', delta: '3× Avg Fan-Out', trend: 'good' },
        { label: 'In-Flight Cap', value: '50 / Endpoint', delta: 'Redis Guard', trend: 'good' },
        { label: 'POST Timeout', value: '5–10 s', delta: 'Strict Cap', trend: 'good' },
      ],
    },
    {
      id: 'wh-ssrf-outage-stress',
      stepNumber: 4,
      flowId: 'retries',
      title: '4. Stress test: customer outage & SSRF rebinding probe',
      reelCaption: 'A failing endpoint times out and an attacker tries DNS rebinding to metadata.',
      reelDurationSec: 5,
      explanation:
        'Two attacks hit at once. First, a tenant endpoint hangs and returns 503s, exhausting its 50-request cap. Because fair-share queues isolate it, healthy tenants stay below 1s p95. Second, a malicious URL returns TTL=0 DNS pointing to 169.254.169.254; the SSRF Egress Proxy checks the resolved IP once and blocks the socket immediately.',
      takeaway: 'Isolate slow tenants and inspect resolved IPs directly at dial time, never only at registration.',
      nodeStates: {
        'product-svcs': 'dimmed',
        'cdc-relay': 'dimmed',
        kafka: 'dimmed',
        'event-store': 'dimmed',
        developers: 'dimmed',
        'api-gw': 'dimmed',
        'config-db': 'dimmed',
        kms: 'dimmed',
        dispatcher: 'idle',
        'fair-queues': 'healthy',
        'delivery-workers': 'warning',
        'egress-proxy': 'active',
        'nat-gw': 'dimmed',
        'redis-cp': 'warning',
        'customer-endpoints': 'error',
        clickhouse: 'dimmed',
        'retry-scheduler': 'warning',
        'dlq-replay': 'dimmed',
      },
      nodeBadges: {
        'egress-proxy': { text: 'SSRF BLOCKED', tone: 'rose' },
        'customer-endpoints': { text: '503 · TIMEOUT', tone: 'rose' },
        'redis-cp': { text: 'FAIL COUNT ↑', tone: 'amber' },
      },
      activeEdges: ['e-d4b', 'e-d5', 'e-x1'],
      packets: [
        { id: 'p-ssrf', edgeId: 'e-d5', label: '169.254 BLOCK', tone: 'rose', durationSec: 1.0 },
        { id: 'p-fail', edgeId: 'e-x1', label: '503 -> Retry', tone: 'amber', durationSec: 1.1, delaySec: 0.45 },
      ],
      metrics: [
        { label: 'Healthy p95', value: '420 ms', delta: 'Isolated OK', trend: 'good' },
        { label: 'SSRF Probes', value: '0 Leaked', delta: 'IP Pinned', trend: 'good' },
        { label: 'Failing Tenant', value: '503 Spike', delta: 'Slow Lane', trend: 'warn' },
        { label: 'Breaker State', value: 'Counting', delta: 'Half/Open', trend: 'warn' },
      ],
    },
    {
      id: 'wh-backoff-breaker',
      stepNumber: 5,
      flowId: 'retries',
      title: '5. Exponential backoff, full jitter & circuit breaker (X1–X3)',
      reelCaption: 'Full jitter and token buckets prevent retry storms when customers recover.',
      reelDurationSec: 5,
      explanation:
        'Non-2xx responses and 5–10s timeouts move to Retry Scheduler (X1). Delays grow exponentially with full jitter from 1 minute up to 3 days (1m, 5m, 30m, 2h, 3d), honoring HTTP Retry-After headers. Redis trips the endpoint circuit breaker (X2), and due tasks enter isolated retry lanes (X3) drained via token buckets.',
      takeaway: 'Add full jitter and honor Retry-After so recovery never triggers a synchronized retry storm.',
      nodeStates: {
        'product-svcs': 'dimmed',
        'cdc-relay': 'dimmed',
        kafka: 'dimmed',
        'event-store': 'dimmed',
        developers: 'dimmed',
        'api-gw': 'dimmed',
        'config-db': 'dimmed',
        kms: 'dimmed',
        dispatcher: 'dimmed',
        'fair-queues': 'active',
        'delivery-workers': 'warning',
        'egress-proxy': 'dimmed',
        'nat-gw': 'dimmed',
        'redis-cp': 'error',
        'customer-endpoints': 'dimmed',
        clickhouse: 'dimmed',
        'retry-scheduler': 'active',
        'dlq-replay': 'dimmed',
      },
      nodeBadges: {
        'retry-scheduler': { text: 'JITTER 1M–3D', tone: 'amber' },
        'redis-cp': { text: 'BREAKER OPEN', tone: 'rose' },
        'fair-queues': { text: 'RETRY LANE', tone: 'amber' },
      },
      activeEdges: ['e-x1', 'e-x2', 'e-x3'],
      packets: [
        { id: 'p-x1', edgeId: 'e-x1', label: 'X1 Backoff', tone: 'amber', durationSec: 1.0 },
        { id: 'p-x2', edgeId: 'e-x2', label: 'X2 Open Trip', tone: 'rose', durationSec: 0.9, delaySec: 0.4 },
        { id: 'p-x3', edgeId: 'e-x3', label: 'X3 Requeue', tone: 'amber', durationSec: 1.0, delaySec: 0.8 },
      ],
      metrics: [
        { label: 'Retry Window', value: '1m to 3d', delta: 'Full Jitter', trend: 'good' },
        { label: 'Retry-After', value: 'Honored', delta: '429 / 503 Safe', trend: 'good' },
        { label: 'Breaker State', value: 'Open (3d Cap)', delta: 'Protects Fleet', trend: 'warn' },
        { label: 'Drain Rate', value: 'Token Bucket', delta: 'No Spike', trend: 'good' },
      ],
    },
    {
      id: 'wh-dlq-replay-audit',
      stepNumber: 6,
      flowId: 'dlq-audit',
      title: '6. SQS DLQ, one-click replay & ClickHouse audit log (Q1–Q2c, O1–O2)',
      reelCaption: 'Auto-disable dead hooks, log 300K rows/sec, and replay cleanly from Cassandra.',
      reelDurationSec: 5,
      explanation:
        'After roughly 3 days of failure, Retry Scheduler parks tasks in SQS DLQ (Q1), sets endpoint status DISABLED in Postgres, and alerts the owner. Once fixed, one-click replay reads immutable payloads from Cassandra (Q2b) and re-injects into Fair Queues (Q2c). Meanwhile workers batch 300K audit rows/s into ClickHouse for developer debugging (O1–O2).',
      takeaway: 'Immutable 30-day event storage plus columnar audit logs turn outages into self-serve replays.',
      nodeStates: {
        'product-svcs': 'healthy',
        'cdc-relay': 'healthy',
        kafka: 'healthy',
        'event-store': 'active',
        developers: 'healthy',
        'api-gw': 'active',
        'config-db': 'healthy',
        kms: 'healthy',
        dispatcher: 'healthy',
        'fair-queues': 'active',
        'delivery-workers': 'active',
        'egress-proxy': 'healthy',
        'nat-gw': 'healthy',
        'redis-cp': 'healthy',
        'customer-endpoints': 'healthy',
        clickhouse: 'active',
        'retry-scheduler': 'healthy',
        'dlq-replay': 'active',
      },
      nodeBadges: {
        'dlq-replay': { text: '1-CLICK REPLAY', tone: 'emerald' },
        clickhouse: { text: '300K LOGS/S', tone: 'blue' },
        'event-store': { text: 'FETCH PAYLOAD', tone: 'blue' },
      },
      activeEdges: ['e-q1', 'e-q2b', 'e-q2c', 'e-o1', 'e-o2'],
      packets: [
        { id: 'p-q1', edgeId: 'e-q1', label: 'Q1 Max 3d DLQ', tone: 'rose', durationSec: 1.0 },
        { id: 'p-q2b', edgeId: 'e-q2b', label: 'Q2b Fetch 5KB', tone: 'rose', durationSec: 1.2, delaySec: 0.35 },
        { id: 'p-q2c', edgeId: 'e-q2c', label: 'Q2c Re-Inject', tone: 'emerald', durationSec: 1.0, delaySec: 0.7 },
        { id: 'p-o1', edgeId: 'e-o1', label: 'O1 Batch Log', tone: 'zinc', durationSec: 1.0, delaySec: 1.05 },
      ],
      metrics: [
        { label: 'Audit Ingest', value: '300K rows/s', delta: 'ClickHouse 30d', trend: 'good' },
        { label: 'Auto-Disable', value: '~3 Days Fail', delta: 'Owner Alerted', trend: 'good' },
        { label: 'Replay Source', value: 'Cassandra', delta: 'Zero Data Loss', trend: 'good' },
        { label: 'Delivery Model', value: 'At-Least-Once', delta: 'event_id Dedup', trend: 'good' },
      ],
    },
  ],
  deepDive: [
    {
      id: 'outbox-hmac-ssrf',
      heading: 'Transactional Outbox, HMAC-SHA256 Rotation & SSRF Defense',
      paragraphs: [
        'In webhook delivery system design, calling a DB commit followed by Kafka publish creates a dual-write window where crashes lose paid events forever. Writing business rows and an outbox row inside one ACID transaction closes that gap. Debezium CDC tails the WAL, writes immutable 5 KB payloads to Cassandra (30-day TTL), and publishes slim notifications to Kafka.',
        'Security hinges on two independent controls: authentic payloads and locked-down egress. Workers compute HMAC-SHA256 over timestamp plus raw JSON bytes and attach X-Signature: t=<unix>,v1=<hex>. During 24-hour KMS dual-secret rotations, workers emit both v1 and v1_old so customers swap secrets with zero verification failures.',
        'On outbound connections, checking DNS before calling HTTP fails against TTL=0 DNS-rebinding attacks. An SSRF-safe proxy resolves DNS once, blocks RFC1918, loopback, link-local, and 169.254.169.254 metadata ranges, disables HTTP 3xx redirects, and pins the resolved IP directly inside the TCP dialer.',
      ],
      bulletPoints: [
        {
          title: 'Replay Window & Timing-Safe Compare',
          detail:
            'Receivers must verify against raw request bytes using constant-time comparison and reject signatures where |now - t| exceeds 5 minutes.',
        },
        {
          title: 'Enterprise Mega-Tenants',
          detail:
            'Partition Kafka and fair-share queues by endpoint_id rather than account_id whenever one tenant receives millions of webhooks per hour.',
        },
      ],
      codeSnippet: {
        language: 'go',
        title: 'SSRF-Safe DNS-Pinned Dialer & Dual-Secret HMAC Header Signing (Go)',
        code: `func signWebhook(body []byte, active, prev string, now int64) string {
    msg := fmt.Sprintf("%d.%s", now, body)
    mac := func(secret string) string {
        h := hmac.New(sha256.New, []byte(secret))
        h.Write([]byte(msg))
        return hex.EncodeToString(h.Sum(nil))
    }
    if prev != "" {
        return fmt.Sprintf("t=%d,v1=%s,v1_old=%s", now, mac(active), mac(prev))
    }
    return fmt.Sprintf("t=%d,v1=%s", now, mac(active))
}

func safeDialContext(ctx context.Context, netw, addr string) (net.Conn, error) {
    host, port, err := net.SplitHostPort(addr)
    if err != nil {
        return nil, err
    }
    ips, err := net.DefaultResolver.LookupIPAddr(ctx, host)
    if err != nil || len(ips) == 0 {
        return nil, fmt.Errorf("dns lookup failed")
    }
    for _, ip := range ips {
        if isBlockedIP(ip.IP) { // RFC1918, loopback, link-local, 169.254.169.254
            return nil, fmt.Errorf("blocked private/metadata IP: %s", ip.IP)
        }
    }
    var d net.Dialer
    return d.DialContext(ctx, netw, net.JoinHostPort(ips[0].String(), port)) // Pin IP!
}`,
      },
      infographic: {
        src: '/assets/hld/design-webhook-delivery-security-infographic.png',
        alt: 'Webhook reliability and security deep-dive infographic comparing transactional outbox versus dual-write event loss, HMAC-SHA256 dual-secret rotation with 5-minute replay guard, SSRF DNS-rebinding defense pinning socket IP and blocking 169.254.169.254, and exponential backoff timeline from 1 minute to 3 days into SQS DLQ and Cassandra replay',
        caption:
          'Deep dive: ACID transactional outbox vs dual-write, 24h dual-secret HMAC rotation, single-lookup DNS pinning against SSRF, and 1m to 3d backoff into SQS DLQ.',
        width: 1344,
        height: 756,
      },
    },
    {
      id: 'fair-share-isolation-and-retries',
      heading: 'Fair-Share Queues, Circuit Breakers & Post-Outage Jitter',
      paragraphs: [
        'One shared FIFO queue fails fast in multi-tenant webhook platforms. If one customer endpoint stalls for 10 seconds per request, it quickly consumes every outbound socket and starves healthy subscribers. Per-endpoint fair-share queues separate fast lanes from slow or failing endpoints, enforcing a Redis concurrency cap around 50 in-flight requests per destination.',
        'Any response outside 2xx triggers exponential backoff with full jitter from 1 minute up to 3 days, respecting HTTP Retry-After headers on 429 or 503 responses. Full jitter prevents synchronized thundering-herd retries when a customer recovers from downtime.',
      ],
      bulletPoints: [
        {
          title: 'Disable by Time, Not Raw Count',
          detail:
            'A burst of 5 timeouts during a brief deploy should not disable an active integration. Open breakers and auto-disable only after sustained failure windows (~3 days) with owner alerts.',
        },
        {
          title: 'At-Least-Once Is the Honest Contract',
          detail:
            'Because TCP drops can occur after a receiver commits a payment but before 200 OK arrives, exactly-once over HTTP is impossible. Receivers deduplicate using event_id.',
        },
      ],
    },
    {
      id: 'dlq-replay-and-clickhouse-audit',
      heading: 'ClickHouse Delivery Audit Logs & One-Click Cassandra Replay',
      paragraphs: [
        'At 300K deliveries per second, writing attempt logs synchronously into Postgres Config DB destroys OLTP performance. Workers batch attempts every 1 to 2 seconds into ClickHouse with a 30-day TTL, capturing HTTP status, latency, attempt number, and a truncated 4 KB response body excerpt.',
        'When a disabled endpoint comes back online, developers trigger one-click replay through API Gateway. Replay workers read event_id references from SQS DLQ, hydrate immutable payloads from Cassandra Event Store, and feed tasks back through fair-share queues so bulk replays never crowd out live events.',
      ],
    },
  ],
  capacityMath: {
    heading: 'Capacity Estimates (100K Events/s · 300K Deliveries/s)',
    scenario:
      'Size event ingestion, Cassandra 30-day replay storage, worker socket pools, and ClickHouse delivery audit volume.',
    assumptions: [
      '100K events/s ingested with average 3 subscribers = 300K deliveries/s',
      'Average event payload 5 KB; healthy endpoint latency target p95 < 1 s',
      'Strict 5–10 s HTTP timeout; max ~50 in-flight requests per endpoint',
      '30-day TTL for both Cassandra Event Store and ClickHouse audit logs',
    ],
    calculations: [
      {
        label: 'Event Write Bandwidth',
        formula: '100K events/s × 5 KB',
        result: '500 MB/s write',
      },
      {
        label: '30d Event Store (Raw)',
        formula: '500 MB/s × 86.4K s × 30d',
        result: '~1.3 PB raw',
      },
      {
        label: 'Delivery Fan-Out Rate',
        formula: '100K events/s × 3 avg subs',
        result: '300K deliveries/s',
      },
      {
        label: 'ClickHouse Audit (30d)',
        formula: '300K/s × 86.4K × 30d × 150B',
        result: '~117 TB compressed',
      },
    ],
    conclusion:
      'Note ~1.3 PB is raw uncompressed payload (compression cuts disk, while RF=3 triples raw bytes). Batching ClickHouse rows keeps OLTP Postgres completely off the hot delivery path.',
  },
  comparison: {
    heading: 'Trade-Offs: What We Chose and Why',
    summary:
      'Key reliability, isolation, and ordering trade-offs behind Stripe and GitHub style webhook delivery platforms.',
    columns: ['Decision', 'Chosen', 'Over', 'Why'],
    rows: [
      [
        'Delivery guarantee',
        'At-least-once HTTP',
        'Exactly-once delivery',
        'Exactly-once over untrusted HTTP is impossible; idempotent receivers using event_id stay simple.',
      ],
      [
        'Queue isolation',
        'Per-endpoint fair queues',
        'Single shared FIFO queue',
        'Zero noisy-neighbor starvation; trades extra queue shards and scheduling logic.',
      ],
      [
        'Event durability',
        'Outbox + Cassandra Store',
        'Direct fire-and-forget',
        'Zero dual-write loss plus 30-day replayable payloads; adds one storage write per event.',
      ],
      [
        'Failure window',
        '3-day exp backoff + jitter',
        'Fast fail (3 retries)',
        'Survives weekend customer outages; older deliveries can arrive out of order.',
      ],
      [
        'Event ordering',
        'Best-effort ordering',
        'Strict per-endpoint FIFO',
        'Retrying failed events never blocks fresh events; receivers compare event timestamps.',
      ],
    ],
  },
  cheatSheet: {
    whenToUse: [
      'Outbound push notifications to untrusted external customer HTTP servers.',
      'Multi-tenant SaaS platforms (payments, CI/CD, e-commerce) needing audit logs and replay.',
      'Asynchronous event fan-out where endpoints have wildly different latency and uptime.',
    ],
    whenToAvoid: [
      'Internal service-to-service RPC needing strict sub-10ms synchronous responses.',
      'Strict financial ledgers requiring guaranteed global ordering without consumer dedup.',
    ],
    keyNumbers: [
      { label: 'Event ingest', value: '100K/s (500 MB/s)' },
      { label: 'Delivery rate', value: '300K/s (3× fan-out)' },
      { label: '30d Event Store', value: '~1.3 PB raw' },
      { label: 'Healthy latency', value: 'p95 < 1 second' },
      { label: 'Timeout & cap', value: '5–10 s · 50 in-flight' },
      { label: 'Retry & TTL', value: '1m–3d · 30d audit' },
    ],
    commonMistakes: [
      'Dual-writing to Postgres and Kafka directly instead of using a transactional outbox.',
      'Validating webhook DNS at registration time without pinning the resolved socket IP.',
      'Putting all tenants in one shared retry queue, letting one slow endpoint stall everyone.',
    ],
  },
  quiz: [
    {
      id: 'q1-dns-rebinding',
      prompt:
        'You validate that a customer webhook URL resolves to a public IP when they register it. How can an attacker still reach 169.254.169.254 during delivery?',
      options: [
        'By adding a valid X-Signature header to their registration request',
        'By returning a short TTL DNS record that flips to 169.254.169.254 on connect (DNS rebinding) or using a 3xx redirect',
        'By enabling HTTP/2 multiplexing on their receiver TLS certificate',
        'By increasing their Retry-After header above 3 days',
      ],
      correctIndex: 1,
      explanation:
        'Registration-time checks are stale at delivery time. Resolving DNS once inside the egress proxy, rejecting private/metadata CIDRs, disabling 3xx redirects, and dialing the pinned IP closes both holes.',
    },
    {
      id: 'q2-outbox-why',
      prompt:
        'Why do Stripe-style webhook platforms write an outbox row in the product DB instead of publishing directly to Kafka after committing?',
      options: [
        'Kafka cannot accept JSON payloads larger than 1 KB without Debezium',
        'Direct dual-writes silently drop events if the service crashes between DB commit and Kafka ack',
        'Outbox tables replace the need for per-endpoint fair-share queues',
        'Debezium encrypts payloads with HMAC-SHA256 automatically inside the WAL',
      ],
      correctIndex: 1,
      explanation:
        'Committing business state and an outbox row in one ACID transaction eliminates the dual-write crash window. Debezium CDC then replays committed WAL entries durably into Kafka and Cassandra.',
    },
    {
      id: 'q3-noisy-neighbor',
      prompt:
        'One enterprise tenant endpoint starts timing out after 10 seconds on every POST. What keeps healthy customers below 1s p95?',
      options: [
        'Increasing HTTP client timeouts from 10 seconds to 60 seconds',
        'Per-endpoint fair-share queues, isolated retry lanes, ~50 in-flight caps, and Redis circuit breakers',
        'Switching from at-least-once HTTP to strict per-account FIFO queues',
        'Moving ClickHouse audit log writes onto Postgres Config DB',
      ],
      correctIndex: 1,
      explanation:
        'Isolating slow or failing endpoints in separate lanes with bounded concurrency caps and Redis circuit breakers prevents a single degraded customer from exhausting shared worker sockets.',
    },
  ],
  faqs: [
    {
      question: 'How does the transactional outbox pattern prevent lost webhook events?',
      answer:
        'Product services write business state and an outbox row in one ACID database transaction. Debezium CDC tails the WAL, persists the payload to Cassandra, and publishes to Kafka, eliminating the crash window of direct dual-writes.',
    },
    {
      question: 'Why do webhook platforms use per-endpoint fair-share queues instead of one shared queue?',
      answer:
        'A single shared queue suffers head-of-line blocking when one slow customer times out and ties up worker sockets. Per-endpoint fair-share queues and isolated retry lanes cap concurrency (~50) so healthy tenants stay fast.',
    },
    {
      question: 'How do HMAC-SHA256 signatures, replay windows, and dual-secret rotation work together?',
      answer:
        'Workers sign timestamp plus raw body as X-Signature: t=<unix>,v1=HMAC-SHA256(secret, t.body), letting receivers reject payloads older than 5 minutes. During a 24h KMS rotation window, both active and previous signatures attach for zero-downtime cutover.',
    },
    {
      question: 'How do you block SSRF and DNS-rebinding attacks in webhook delivery workers?',
      answer:
        'Route outbound POSTs through an SSRF-safe egress proxy that resolves DNS once, blocks RFC1918, loopback, link-local, and 169.254.169.254 metadata IPs, disables HTTP 3xx redirects, and pins the validated IP inside the TCP dialer.',
    },
    {
      question: 'Why is at-least-once delivery used over HTTP instead of exactly-once?',
      answer:
        'A network drop after a receiver commits an event but before 200 OK reaches the worker looks identical to a failed request. Exactly-once over untrusted HTTP is impossible, so workers retry and receivers deduplicate by event_id.',
    },
    {
      question: 'How do exponential backoff, circuit breakers, DLQs, and replay handle customer outages?',
      answer:
        'Non-2xx responses enter Retry Scheduler with exponential backoff and full jitter from 1 minute to 3 days, honoring Retry-After. Redis breakers curb bursts, exhausted tasks land in SQS DLQ (~3d auto-disable), and one-click replay reads Cassandra.',
    },
  ],
  relatedSlugs: [
    'kafka-architecture-partitions',
    'circuit-breaker-and-bulkhead',
    'design-a-rate-limiter',
  ],
};
