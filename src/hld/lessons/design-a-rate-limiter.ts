import type { HldLesson } from '../types';

export const designARateLimiterLesson: HldLesson = {
  slug: 'design-a-rate-limiter',
  lessonNumber: 13,
  moduleId: 'reliability',
  track: 'system-design-workflow',
  systemDesignCategory: 'distributed-storage',
  title: 'Design a Distributed Rate Limiter (100K+ RPM)',
  subtitle:
    'Trace distributed rate limiting across CDN, WAF, API Gateway, L1 local caches, sharded Redis Lua token buckets, etcd rules, and Kafka abuse feedback.',
  difficulty: 'Intermediate',
  summary:
    'Learn how to design a rate limiter for 1M+ req/s systems using a causal end-to-end architecture. Follow request ingress (Q1–Q5), two-tier L1 and atomic Redis Lua limit checks (L1–L4), HTTP 429 rejections (D1), live etcd rule pushes (C1–C3), and Kafka/Flink adaptive throttling (A1–A4) while comparing Token Bucket, Leaky Bucket, Fixed Window, and Sliding Window Counter.',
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
    updatedAt: '2026-12-14',
    readingTimeMinutes: 9,
  },
  infographic: {
    src: '/assets/hld/design-a-rate-limiter-infographic.webp',
    alt: 'Distributed rate limiter causal HLD flow infographic showing CDN, WAF, Load Balancer, API Gateway, L1 local token cache, sharded Redis Lua token buckets, Postgres and etcd rules plane, and Kafka Flink abuse detection',
    caption:
      'End-to-end distributed rate limiter workflow: edge ingress (Q1–Q5), L1 + atomic Redis Lua checks (L1–L4), HTTP 429 fast-reject (D1), etcd rule push (C1–C3), and Flink adaptive feedback (A1–A4).',
    width: 1376,
    height: 768,
  },
  reel: {
    hook: 'How One Bot Script Takes Down a 100K RPM API',
    tag: 'HLD WORKFLOW · 13',
    cta: 'Interactive Redis Token Bucket at ikshitij.com/hld',
    accent: 'rose',
  },
  diagram: {
    layout: 'workflow',
    ariaTitle: 'Interactive causal HLD flow diagram for distributed rate limiter system design',
    ariaDescription:
      'Causal left-to-right flow diagram tracing client requests through CDN, WAF, Load Balancer, and API Gateway into L1 Local Limiter and sharded Redis Lua Token Buckets with replica failover, PostgreSQL and etcd Rules Control Plane, and Kafka, Flink, Prometheus, and Grafana telemetry.',
    zones: [
      {
        id: 'flow-request',
        label: 'REQUEST HOT PATH & 429 FAST REJECT (Q1–Q5 · D1)',
        x: 24,
        y: 16,
        width: 1072,
        height: 222,
        reel: { x: 24, y: 18, width: 492, height: 150 },
        tone: 'emerald',
      },
      {
        id: 'flow-limit',
        label: 'RULES CONTROL PLANE (C1–C3) & TWO-TIER REDIS LUA ENGINE (L1–L4)',
        x: 24,
        y: 256,
        width: 1072,
        height: 254,
        reel: { x: 24, y: 182, width: 492, height: 220 },
        tone: 'blue',
      },
      {
        id: 'flow-analytics',
        label: 'ASYNC TELEMETRY & ADAPTIVE ABUSE FEEDBACK (A1–A4)',
        x: 24,
        y: 528,
        width: 1072,
        height: 214,
        reel: { x: 24, y: 416, width: 492, height: 184 },
        tone: 'amber',
      },
    ],
    nodes: [
      {
        id: 'clients',
        label: 'Clients',
        sublabel: 'Users · Bots · API',
        icon: 'users',
        pos: { x: 105, y: 134 },
        reelPos: { x: 270, y: 68 },
        inspector: {
          role: 'Legitimate mobile/web users alongside scrapers, flash-sale bots, and runaway retry loops.',
          examples: ['iOS / Android Apps', 'Partner API SDKs', 'Scraper Bots'],
          bottleneck: 'Without per-user and per-route limits, one abusive client starves shared worker pools for everyone.',
          scalingTip: 'Key limits by user_id or API key rather than shared IPv4 addresses behind carrier NAT.',
        },
      },
      {
        id: 'cdn',
        label: 'CDN Edge',
        sublabel: 'L3/L4 Edge Shield',
        icon: 'cdn',
        pos: { x: 315, y: 84 },
        reelPos: { x: 115, y: 140 },
        inspector: {
          role: 'Absorbs volumetric L3/L4 DDoS floods and caches static responses at global edge PoPs.',
          examples: ['Cloudflare', 'CloudFront', 'Fastly'],
          bottleneck: 'Dynamic authenticated APIs bypass static cache and still hit origin rate limits.',
          scalingTip: 'Drop malformed volumetric traffic at the CDN before TLS and origin compute spend CPU.',
        },
      },
      {
        id: 'waf',
        label: 'WAF',
        sublabel: 'L7 Bot Rules',
        icon: 'firewall',
        pos: { x: 535, y: 84 },
        reelPos: { x: 270, y: 140 },
        inspector: {
          role: 'Blocks known credential-stuffing signatures, bad ASNs, and coarse IP floods at L7.',
          examples: ['AWS WAF', 'Cloudflare Bot Guard', 'Fastly Signal'],
          bottleneck: 'Coarse IP blocks cannot enforce per-tenant API plans or fine-grained endpoint quotas.',
          scalingTip: 'Use WAF for coarse abuse hygiene and leave exact tenant quotas to the API Gateway.',
        },
      },
      {
        id: 'lb',
        label: 'Load Balancer',
        sublabel: 'L7 TLS Split',
        icon: 'load-balancer',
        pos: { x: 755, y: 84 },
        reelPos: { x: 425, y: 140 },
        inspector: {
          role: 'Terminates TLS, runs active health checks, and spreads clean requests across API Gateway pods.',
          examples: ['Envoy', 'AWS ALB', 'NGINX'],
          bottleneck: 'Uneven routing skews local L1 token cache hit ratios across gateway replicas.',
          scalingTip: 'Use least-request balancing with optional consistent-hash affinity for ultra-hot API keys.',
        },
      },
      {
        id: 'api-gw',
        label: 'API Gateway',
        sublabel: 'Envoy / Kong Edge',
        icon: 'api-gateway',
        pos: { x: 755, y: 192 },
        reelPos: { x: 270, y: 230 },
        note: 'Enforces quotas before traffic enters backend VPC; returns HTTP 429 with Retry-After and X-RateLimit-Remaining headers.',
        inspector: {
          role: 'Extracts rate-limit keys (user_id, api_key, route), invokes the limiter, and forwards allowed traffic or rejects with HTTP 429.',
          examples: ['Envoy RateLimit', 'Kong', 'NGINX / Go Middleware'],
          bottleneck: 'Synchronous remote checks without strict timeouts turn Redis hiccups into full gateway stalls.',
          scalingTip: 'Enforce a hard 2–3ms timeout on Redis calls and define per-route fail-open vs fail-closed policies.',
        },
      },
      {
        id: 'backend',
        label: 'Backend Services',
        sublabel: 'Protected API Pool',
        icon: 'server',
        pos: { x: 990, y: 192 },
        reelPos: { x: 410, y: 230 },
        inspector: {
          role: 'Protected order, checkout, OTP, and database-backed microservices receiving only quota-approved traffic.',
          examples: ['Checkout API', 'Auth / OTP Service', 'LLM Inference'],
          bottleneck: 'Unthrottled 20x spikes exhaust DB connection pools and paid SMS/GPU budgets in seconds.',
          scalingTip: 'Pair edge rate limits with inner adaptive concurrency shedding for defense in depth.',
        },
      },
      {
        id: 'rules-admin',
        label: 'Rules Admin API',
        sublabel: 'Quotas · Tiers UI',
        icon: 'microservice',
        pos: { x: 115, y: 326 },
        reelPos: { x: 120, y: 318 },
        inspector: {
          role: 'Control-plane API where product engineers and automated abuse jobs define per-tier and per-route limits.',
          examples: ['Internal Admin Portal', 'GitOps Quota Config', 'Abuse Auto-Throttle'],
          bottleneck: 'Slow manual deployments take 20 minutes during an active scraping attack.',
          scalingTip: 'Support instant hot-reload emergency rules pushed to all gateway pods in under 5 seconds.',
        },
      },
      {
        id: 'rules-db',
        label: 'Rules DB',
        sublabel: 'PostgreSQL · Rules',
        icon: 'postgresql',
        pos: { x: 340, y: 444 },
        reelPos: { x: 120, y: 392 },
        note: 'Durable source of truth for plan limits, route overrides, and audit history; never queried on the hot request path.',
        inspector: {
          role: 'Stores versioned quota definitions (route, algorithm, burst capacity, refill rate, fail mode) with ACID auditability.',
          examples: ['PostgreSQL Primary + Standby', 'Aurora Postgres'],
          bottleneck: 'Querying Postgres per API request adds 15ms latency and melts the database under spikes.',
          scalingTip: 'Publish committed rule diffs out-of-band to etcd so hot-path lookups read only local RAM.',
        },
      },
      {
        id: 'config-push',
        label: 'Config Push',
        sublabel: 'etcd Watch · <5s',
        icon: 'etcd',
        pos: { x: 340, y: 326 },
        reelPos: { x: 270, y: 318 },
        note: 'Streams versioned rule updates via long-lived watch streams so every gateway pod refreshes rules in <5s with zero restarts.',
        inspector: {
          role: 'Distributes immutable rate-limit rule snapshots to every API Gateway and Rate-Limit Client in RAM.',
          examples: ['etcd Watch', 'Consul KV', 'ZooKeeper'],
          bottleneck: 'Polling config stores aggressively from 500 gateway pods creates control-plane storms.',
          scalingTip: 'Use watch streams with jittered resyncs and keep the last known-good snapshot in local memory.',
        },
      },
      {
        id: 'l1-limiter',
        label: 'Local Limiter L1',
        sublabel: 'In-Pod Batch Cache',
        icon: 'token-bucket',
        pos: { x: 545, y: 326 },
        reelPos: { x: 270, y: 392 },
        note: 'Leases small token batches locally in pod RAM, cutting hot-key Redis calls by ~90% and serving as fail-open fallback.',
        inspector: {
          role: 'In-process token bucket that caches leased token blocks and already-exhausted hot keys in nanoseconds.',
          examples: ['Go sync.Map + Token Lease', 'Envoy Local RateLimit'],
          bottleneck: 'Purely local limits drift by N× pods if traffic is spread evenly without Redis batch syncing.',
          scalingTip: 'Lease 10–50 tokens per Redis round trip for hot keys and enforce a coarse local cap if Redis trips.',
        },
      },
      {
        id: 'rl-client',
        label: 'Rate-Limit Client',
        sublabel: 'Key Extract · 3ms',
        icon: 'rate-limiter',
        pos: { x: 755, y: 326 },
        reelPos: { x: 410, y: 318 },
        inspector: {
          role: 'Evaluates local L1 cache first, hashes keys to the owning Redis shard, executes EVALSHA, and emits decision telemetry.',
          examples: ['Go RateLimit SDK', 'Envoy gRPC Filter', 'Rust Middleware'],
          bottleneck: 'Separate GET and SET calls across concurrent gateway pods create TOCTOU race conditions.',
          scalingTip: 'Use single-round-trip Lua EVALSHA with a 2–3ms circuit breaker timeout.',
        },
      },
      {
        id: 'redis',
        label: 'Redis Cluster',
        sublabel: 'Sharded Lua · 0.6ms',
        icon: 'redis',
        pos: { x: 755, y: 444 },
        reelPos: { x: 270, y: 472 },
        note: '10–20 shards keyed by hash(key) handle 1M req/s in <1–2ms p99; atomic Lua reads Redis server TIME to prevent clock skew.',
        inspector: {
          role: 'Sharded in-memory store executing atomic Token Bucket and Sliding Window Counter Lua scripts across all pods.',
          examples: ['Redis 7 Cluster', 'Valkey', 'Dragonfly'],
          bottleneck: 'A single viral tenant key hashes to one shard and can peg its single-threaded event loop.',
          scalingTip: 'Absorb hot keys in L1 local leases and use Redis server TIME inside Lua to eliminate pod clock skew.',
        },
      },
      {
        id: 'redis-replica',
        label: 'Redis Replicas',
        sublabel: 'AZ Standby Failover',
        icon: 'replica',
        pos: { x: 990, y: 444 },
        reelPos: { x: 425, y: 472 },
        inspector: {
          role: 'Cross-AZ asynchronous replicas that promote automatically via Redis Cluster consensus if a shard primary dies.',
          examples: ['Redis Cluster Standby', 'AWS ElastiCache Multi-AZ'],
          bottleneck: 'Brief 5–15s election windows can drop in-flight counter writes during primary failover.',
          scalingTip: 'Fail-open with L1 local safety caps on revenue APIs and fail-closed on OTP/login endpoints during elections.',
        },
      },
      {
        id: 'flink',
        label: 'Flink',
        sublabel: 'Abuse Detection',
        icon: 'flink',
        pos: { x: 330, y: 636 },
        reelPos: { x: 120, y: 552 },
        note: 'Detects distributed credential stuffing and slow-drip scrapers across IPs in 1-minute windows and pushes tighter rules.',
        inspector: {
          role: 'Aggregates real-time allow/429 streams to detect coordinated botnets and trigger automated temporary throttles.',
          examples: ['Apache Flink', 'Kafka Streams'],
          bottleneck: 'Tracking per-IP state across millions of bots can bloat checkpoint memory.',
          scalingTip: 'Use Count-Min Sketch or Heavy-Hitter sketches over 60s tumbling windows.',
        },
      },
      {
        id: 'kafka',
        label: 'Kafka',
        sublabel: 'Allow / 429 Stream',
        icon: 'kafka',
        pos: { x: 545, y: 636 },
        reelPos: { x: 270, y: 552 },
        inspector: {
          role: 'Asynchronously buffers sampled rate-limit allow/deny decisions off the <2ms request critical path.',
          examples: ['Apache Kafka', 'Redpanda', 'AWS Kinesis'],
          bottleneck: 'Synchronous logging of every 429 during a 1M RPS DDoS flood saturates gateway NICs.',
          scalingTip: 'Sample allowed traffic (1%) and batch 429 summaries asynchronously with local drop-on-full buffers.',
        },
      },
      {
        id: 'prometheus',
        label: 'Prometheus',
        sublabel: 'p99 · 429% · Redis',
        icon: 'prometheus',
        pos: { x: 755, y: 636 },
        reelPos: { x: 410, y: 552 },
        inspector: {
          role: 'Scrapes per-route 429 ratios, Redis Lua latency p99, L1 cache hit rate, and fail-open activations.',
          examples: ['Prometheus', 'VictoriaMetrics', 'Mimir'],
          bottleneck: 'Labeling metrics with raw user_id explodes time-series cardinality.',
          scalingTip: 'Bound metric labels strictly to route, plan_tier, decision (allow/deny/fail_open), and region.',
        },
      },
      {
        id: 'grafana',
        label: 'Grafana',
        sublabel: 'Quota & SLO Boards',
        icon: 'grafana',
        pos: { x: 990, y: 636 },
        reelPos: { x: 425, y: 575 },
        inspector: {
          role: 'Visualizes live throttle spikes, Redis shard CPU saturation, and fail-open alerts for on-call SREs.',
          examples: ['Grafana', 'PagerDuty Alerts', 'Datadog UI'],
          bottleneck: 'Global 429 rate averages mask one misconfigured rule locking out an enterprise tenant.',
          scalingTip: 'Alert on sudden >5x 429 surges per route and any Redis timeout crossing 0.5%.',
        },
      },
    ],
    edges: [
      // Request hot path (Q1–Q5) — solid emerald
      { id: 'e-q1', from: 'clients', to: 'cdn', label: 'Q1 HTTPS', flowId: 'request', tone: 'emerald', style: 'solid', curve: -12 },
      { id: 'e-q2', from: 'cdn', to: 'waf', label: 'Q2 Edge', flowId: 'request', tone: 'emerald', style: 'solid', curve: 0 },
      { id: 'e-q3', from: 'waf', to: 'lb', label: 'Q3 Clean', flowId: 'request', tone: 'emerald', style: 'solid', curve: 0 },
      { id: 'e-q4', from: 'lb', to: 'api-gw', label: 'Q4 Route', flowId: 'request', tone: 'emerald', style: 'solid', curve: 0 },
      { id: 'e-q5', from: 'api-gw', to: 'backend', label: 'Q5 Allow', flowId: 'request', tone: 'emerald', style: 'solid', curve: 0 },

      // Rejected 429 path (D1) — dashed rose
      { id: 'e-d1', from: 'api-gw', to: 'clients', label: 'D1 HTTP 429', flowId: 'reject', tone: 'rose', style: 'dashed', curve: 28 },

      // Limit check path (L1–L4) — solid/dotted blue
      { id: 'e-l1', from: 'api-gw', to: 'rl-client', label: 'L1 Check', flowId: 'limit', tone: 'blue', style: 'solid', curve: 0 },
      { id: 'e-l2', from: 'rl-client', to: 'l1-limiter', label: 'L2 L1 Hit', flowId: 'limit', tone: 'blue', style: 'solid', curve: 0 },
      { id: 'e-l3', from: 'rl-client', to: 'redis', label: 'L3 EVALSHA', flowId: 'limit', tone: 'blue', style: 'solid', curve: 0 },
      { id: 'e-l4', from: 'redis', to: 'redis-replica', label: 'L4 Sync', flowId: 'limit', tone: 'blue', style: 'dotted', curve: 0 },

      // Rules / config control plane (C1–C3) — dotted zinc
      { id: 'e-c1', from: 'rules-admin', to: 'rules-db', label: 'C1 Save', flowId: 'config', tone: 'zinc', style: 'dotted', curve: 0 },
      { id: 'e-c2', from: 'rules-db', to: 'config-push', label: 'C2 Watch', flowId: 'config', tone: 'zinc', style: 'dotted', curve: 0 },
      { id: 'e-c3', from: 'config-push', to: 'l1-limiter', label: 'C3 Push', flowId: 'config', tone: 'zinc', style: 'dotted', curve: 0 },

      // Async telemetry & adaptive feedback (A1–A4) — dashed amber
      { id: 'e-a1', from: 'rl-client', to: 'kafka', label: 'A1 Emit', flowId: 'analytics', tone: 'amber', style: 'dashed', curve: -18 },
      { id: 'e-a2', from: 'kafka', to: 'flink', label: 'A2 Stream', flowId: 'analytics', tone: 'amber', style: 'dashed', curve: 0 },
      { id: 'e-a3', from: 'flink', to: 'rules-admin', label: 'A3 Adapt', flowId: 'analytics', tone: 'amber', style: 'dashed', curve: -22 },
      { id: 'e-a4', from: 'kafka', to: 'prometheus', label: 'A4 Metrics', flowId: 'analytics', tone: 'amber', style: 'dashed', curve: 0 },
      { id: 'e-obs', from: 'prometheus', to: 'grafana', label: 'SLOs', flowId: 'analytics', tone: 'amber', style: 'dashed', curve: 0 },
    ],
  },
  workflowFlows: [
    {
      id: 'request',
      label: 'Allowed request path (Q1–Q5)',
      shortLabel: 'Request (Q1–Q5)',
      tone: 'emerald',
      lineStyle: 'solid',
      stepNumbers: [1, 2],
      items: [
        {
          code: 'Q1–Q3',
          summary: 'Traffic passes CDN DDoS shield, WAF bot signatures, and L7 Load Balancer TLS termination.',
          stepNumber: 1,
          highlightNodes: ['clients', 'cdn', 'waf', 'lb'],
          highlightEdges: ['e-q1', 'e-q2', 'e-q3'],
        },
        {
          code: 'Q4–Q5',
          summary: 'API Gateway validates key quota and forwards allowed calls with X-RateLimit-Remaining headers to Backend Services.',
          stepNumber: 2,
          highlightNodes: ['lb', 'api-gw', 'backend'],
          highlightEdges: ['e-q4', 'e-q5'],
        },
      ],
    },
    {
      id: 'limit',
      label: 'Two-tier limit check (L1–L4)',
      shortLabel: 'Limit Check (L1–L4)',
      tone: 'blue',
      lineStyle: 'solid',
      stepNumbers: [2, 5],
      items: [
        {
          code: 'L1–L2',
          summary: 'Rate-Limit Client checks pod-local L1 leased tokens first, absorbing ~90% of hot-key calls in nanoseconds.',
          stepNumber: 2,
          highlightNodes: ['api-gw', 'rl-client', 'l1-limiter'],
          highlightEdges: ['e-l1', 'e-l2'],
        },
        {
          code: 'L3–L4',
          summary: 'On L1 miss or batch refill, executes atomic Redis Lua EVALSHA (<1ms) backed by cross-AZ standby replicas.',
          stepNumber: 2,
          highlightNodes: ['rl-client', 'redis', 'redis-replica'],
          highlightEdges: ['e-l3', 'e-l4'],
        },
      ],
    },
    {
      id: 'reject',
      label: 'Rejected 429 fast-path (D1)',
      shortLabel: 'Reject 429 (D1)',
      tone: 'rose',
      lineStyle: 'dashed',
      stepNumbers: [3],
      items: [
        {
          code: 'D1',
          summary: 'Exhausted keys receive instant HTTP 429 Too Many Requests with Retry-After before touching backend pods.',
          stepNumber: 3,
          highlightNodes: ['api-gw', 'clients'],
          highlightEdges: ['e-d1'],
        },
      ],
    },
    {
      id: 'config',
      label: 'Live rules control plane (C1–C3)',
      shortLabel: 'Rules Push (C1–C3)',
      tone: 'zinc',
      lineStyle: 'dotted',
      stepNumbers: [4],
      items: [
        {
          code: 'C1–C3',
          summary: 'Quota edits commit to Postgres, stream via etcd Watch, and hot-reload inside gateway pod RAM in under 5 seconds.',
          stepNumber: 4,
          highlightNodes: ['rules-admin', 'rules-db', 'config-push', 'l1-limiter'],
          highlightEdges: ['e-c1', 'e-c2', 'e-c3'],
        },
      ],
    },
    {
      id: 'analytics',
      label: 'Telemetry & adaptive feedback (A1–A4)',
      shortLabel: 'Feedback (A1–A4)',
      tone: 'amber',
      lineStyle: 'dashed',
      stepNumbers: [6],
      items: [
        {
          code: 'A1–A3',
          summary: 'Allow/429 events stream asynchronously to Kafka and Flink to detect botnets and push tighter rules to Rules Admin.',
          stepNumber: 6,
          highlightNodes: ['rl-client', 'kafka', 'flink', 'rules-admin'],
          highlightEdges: ['e-a1', 'e-a2', 'e-a3'],
        },
        {
          code: 'A4',
          summary: 'Prometheus and Grafana track per-route 429 ratios, Redis Lua p99 latency, and fail-open alerts.',
          stepNumber: 6,
          highlightNodes: ['kafka', 'prometheus', 'grafana'],
          highlightEdges: ['e-a4', 'e-obs'],
        },
      ],
    },
  ],
  failureModes: [
    {
      component: 'Redis shard down or slow (>3ms)',
      mitigation: 'Circuit breaker trips: fail-open with local L1 pod safety cap on browsing/checkout, fail-closed on OTP/login while replica promotes.',
    },
    {
      component: 'Hot tenant key saturates 1 shard',
      mitigation: 'Local L1 limiter leases 50-token batches per Lua call, cutting Redis traffic ~90% and shielding the shard event loop.',
    },
    {
      component: 'Gateway pod clock skew',
      mitigation: 'Never pass pod wall-clock timestamps; invoke redis.call("TIME") inside the Lua script for a single authoritative clock.',
    },
    {
      component: 'etcd config plane unreachable',
      mitigation: 'Gateways keep the last known-good rule snapshot in local RAM and continue enforcing quotas with zero downtime.',
    },
    {
      component: 'Kafka telemetry pipeline backed up',
      mitigation: 'Async ring buffer drops non-critical sampled logs so analytics lag never slows the <2ms gateway path.',
    },
  ],
  steps: [
    {
      id: 'step-ingress',
      stepNumber: 1,
      flowId: 'request',
      title: 'Edge Shield & API Gateway Ingress (Q1–Q4)',
      reelCaption: 'CDN and WAF strip volumetric floods before requests hit the API Gateway.',
      reelDurationSec: 5.5,
      explanation:
        'Requests enter through CDN and WAF (Q1–Q2) where volumetric DDoS and known bot signatures drop early. Clean L7 traffic crosses the Load Balancer into the API Gateway (Q3–Q4), which extracts the tenant key (user_id or api_key) and route before touching backend services.',
      takeaway: 'Enforce rate limits at the edge and gateway before abusive load consumes backend threads or DB pools.',
      nodeStates: {
        clients: 'active',
        cdn: 'active',
        waf: 'active',
        lb: 'active',
        'api-gw': 'active',
        backend: 'idle',
        'rules-admin': 'dimmed',
        'rules-db': 'dimmed',
        'config-push': 'dimmed',
        'l1-limiter': 'dimmed',
        'rl-client': 'dimmed',
        redis: 'dimmed',
        'redis-replica': 'dimmed',
        kafka: 'dimmed',
        flink: 'dimmed',
        prometheus: 'dimmed',
        grafana: 'dimmed',
      },
      nodeBadges: {
        waf: { text: 'BOT FILTER', tone: 'emerald' },
        'api-gw': { text: 'EXTRACT KEY', tone: 'blue' },
      },
      activeEdges: ['e-q1', 'e-q2', 'e-q3', 'e-q4'],
      packets: [
        { id: 'p-q1', edgeId: 'e-q1', label: 'GET /orders', tone: 'emerald', durationSec: 1.1 },
        { id: 'p-q2', edgeId: 'e-q2', label: 'Clean L7', tone: 'emerald', durationSec: 1.1, delaySec: 0.35 },
        { id: 'p-q4', edgeId: 'e-q4', label: 'Key: u4821', tone: 'blue', durationSec: 1.1, delaySec: 0.7 },
      ],
      metrics: [
        { label: 'Inbound Peak', value: '1M req/s', delta: 'Edge Filtered', trend: 'good' },
        { label: 'WAF Drops', value: '38K/s', delta: 'Bad ASNs', trend: 'good' },
        { label: 'Gateway Overhead', value: '0.4 ms', delta: 'Key Extract', trend: 'good' },
        { label: 'Backend CPU', value: '34%', delta: 'Protected', trend: 'good' },
      ],
    },
    {
      id: 'step-lua-check',
      stepNumber: 2,
      flowId: 'limit',
      title: 'Two-Tier L1 Cache & Atomic Redis Lua (L1–L4, Q5)',
      reelCaption: 'L1 cuts hot-key Redis hits 90%, and atomic Lua stops race conditions.',
      reelDurationSec: 6.5,
      explanation:
        'Rate-Limit Client checks pod-local L1 leased tokens first (L1–L2). On miss or batch refill, it runs one atomic Redis Lua Token Bucket script via EVALSHA (L3) using Redis server TIME to prevent race conditions and clock skew. Allowed requests pass immediately to Backend Services (Q5).',
      takeaway: 'One atomic Redis Lua EVALSHA call eliminates TOCTOU race conditions and pod clock skew in under 1ms.',
      nodeStates: {
        clients: 'dimmed',
        cdn: 'dimmed',
        waf: 'dimmed',
        lb: 'dimmed',
        'api-gw': 'active',
        backend: 'healthy',
        'rules-admin': 'dimmed',
        'rules-db': 'dimmed',
        'config-push': 'dimmed',
        'l1-limiter': 'active',
        'rl-client': 'active',
        redis: 'active',
        'redis-replica': 'healthy',
        kafka: 'dimmed',
        flink: 'dimmed',
        prometheus: 'dimmed',
        grafana: 'dimmed',
      },
      nodeBadges: {
        'l1-limiter': { text: '90% HOT HIT', tone: 'blue' },
        redis: { text: 'LUA 0.6ms', tone: 'emerald' },
        backend: { text: '200 OK', tone: 'emerald' },
      },
      activeEdges: ['e-l1', 'e-l2', 'e-l3', 'e-l4', 'e-q5'],
      packets: [
        { id: 'p-l1', edgeId: 'e-l1', label: 'Check u4821', tone: 'blue', durationSec: 1.0 },
        { id: 'p-l3', edgeId: 'e-l3', label: 'EVALSHA -1', tone: 'blue', durationSec: 1.0, delaySec: 0.35 },
        { id: 'p-q5', edgeId: 'e-q5', label: '200 Allowed', tone: 'emerald', durationSec: 1.1, delaySec: 0.7 },
      ],
      metrics: [
        { label: 'Redis Lua p99', value: '1.1 ms', delta: '10-20 Shards', trend: 'good' },
        { label: 'L1 Hot-Key Cut', value: '~90%', delta: 'Batch Lease', trend: 'good' },
        { label: 'Race Leaks', value: '0%', delta: 'Atomic Lua', trend: 'good' },
        { label: 'Active Keys RAM', value: '~1.0 GB', delta: '10M Keys', trend: 'good' },
      ],
    },
    {
      id: 'step-reject-429',
      stepNumber: 3,
      flowId: 'reject',
      title: 'Bot Surge Blocked With HTTP 429 Fast-Reject (D1)',
      reelCaption: '40K bot requests hit zero tokens and get instant HTTP 429 at the edge.',
      reelDurationSec: 5.5,
      explanation:
        'A scraper bursts 40K req/s against checkout. Redis returns tokens = 0 and the exact refill wait. API Gateway short-circuits immediately with HTTP 429 Too Many Requests plus Retry-After and X-RateLimit-Remaining headers (D1). Backend Services stay calm at 35% CPU.',
      takeaway: 'Returning HTTP 429 with Retry-After at the gateway lets honest SDKs back off while starving bots.',
      nodeStates: {
        clients: 'warning',
        cdn: 'healthy',
        waf: 'healthy',
        lb: 'healthy',
        'api-gw': 'error',
        backend: 'healthy',
        'rules-admin': 'dimmed',
        'rules-db': 'dimmed',
        'config-push': 'dimmed',
        'l1-limiter': 'warning',
        'rl-client': 'error',
        redis: 'warning',
        'redis-replica': 'dimmed',
        kafka: 'dimmed',
        flink: 'dimmed',
        prometheus: 'dimmed',
        grafana: 'dimmed',
      },
      nodeBadges: {
        clients: { text: '40K BOT SPIKE', tone: 'rose' },
        'api-gw': { text: 'HTTP 429', tone: 'rose' },
        backend: { text: 'SAFE · 35%', tone: 'emerald' },
      },
      activeEdges: ['e-l1', 'e-l3', 'e-d1'],
      packets: [
        { id: 'p-bot1', edgeId: 'e-l3', label: 'Tokens: 0', tone: 'rose', durationSec: 1.0 },
        { id: 'p-bot2', edgeId: 'e-d1', label: '429 Retry-After', tone: 'rose', durationSec: 1.2, delaySec: 0.4 },
      ],
      metrics: [
        { label: 'Bot Flood', value: '40K req/s', delta: '100% Blocked', trend: 'warn' },
        { label: '429 Reply Time', value: '0.9 ms', delta: 'Zero Origin Hit', trend: 'good' },
        { label: 'Legit Users p99', value: '38 ms', delta: 'Unaffected', trend: 'good' },
        { label: 'Backend CPU', value: '35%', delta: 'Protected', trend: 'good' },
      ],
    },
    {
      id: 'step-rules-push',
      stepNumber: 4,
      flowId: 'config',
      title: 'Live Quota Updates via Postgres & etcd Watch (C1–C3)',
      reelCaption: 'Emergency quota edits save to Postgres and push to all gateways in 5 seconds.',
      reelDurationSec: 5.0,
      explanation:
        'Engineers tighten /send-otp from 10/min to 3/min in Rules Admin API. The rule commits durably to PostgreSQL (C1), publishes to etcd (C2), and streams over persistent watches straight into every gateway L1 memory table (C3) in under 5 seconds without pod restarts.',
      takeaway: 'Decouple durable rule storage (Postgres) from hot-path delivery (etcd watch into pod RAM).',
      nodeStates: {
        clients: 'dimmed',
        cdn: 'dimmed',
        waf: 'dimmed',
        lb: 'dimmed',
        'api-gw': 'healthy',
        backend: 'dimmed',
        'rules-admin': 'active',
        'rules-db': 'active',
        'config-push': 'active',
        'l1-limiter': 'active',
        'rl-client': 'healthy',
        redis: 'dimmed',
        'redis-replica': 'dimmed',
        kafka: 'dimmed',
        flink: 'dimmed',
        prometheus: 'dimmed',
        grafana: 'dimmed',
      },
      nodeBadges: {
        'rules-db': { text: 'RULE v42', tone: 'blue' },
        'config-push': { text: 'PUSH <5s', tone: 'emerald' },
      },
      activeEdges: ['e-c1', 'e-c2', 'e-c3'],
      packets: [
        { id: 'p-c1', edgeId: 'e-c1', label: 'OTP 3/min', tone: 'blue', durationSec: 1.0 },
        { id: 'p-c2', edgeId: 'e-c2', label: 'etcd Watch', tone: 'blue', durationSec: 1.0, delaySec: 0.35 },
        { id: 'p-c3', edgeId: 'e-c3', label: 'Hot Reload', tone: 'emerald', durationSec: 1.0, delaySec: 0.7 },
      ],
      metrics: [
        { label: 'Rule Propagation', value: '2.4 sec', delta: 'Zero Restart', trend: 'good' },
        { label: 'Hot-Path DB Hits', value: '0 QPS', delta: 'RAM Cached', trend: 'good' },
        { label: 'Active Rules', value: '4,200', delta: '~2 MB RAM', trend: 'good' },
        { label: 'Audit Trail', value: '100%', delta: 'Postgres ACID', trend: 'good' },
      ],
    },
    {
      id: 'step-failover',
      stepNumber: 5,
      flowId: 'limit',
      title: 'Redis Failover: Fail-Open vs Fail-Closed Safeguards',
      reelCaption: 'If a Redis shard drops, checkout fails open with L1 caps while OTP fails closed.',
      reelDurationSec: 5.5,
      explanation:
        'A Redis primary shard drops for 8 seconds while a cross-AZ replica promotes (L4). After a strict 3ms timeout, Rate-Limit Client switches cleanly: revenue routes like /checkout fail-open behind a coarse L1 pod cap (L2), while abuse-sensitive /send-otp fails closed to prevent SMS pumping.',
      takeaway: 'Fail-open with local L1 caps on revenue paths; fail-closed on security and paid-cost endpoints.',
      nodeStates: {
        clients: 'dimmed',
        cdn: 'dimmed',
        waf: 'dimmed',
        lb: 'dimmed',
        'api-gw': 'warning',
        backend: 'healthy',
        'rules-admin': 'dimmed',
        'rules-db': 'dimmed',
        'config-push': 'dimmed',
        'l1-limiter': 'active',
        'rl-client': 'warning',
        redis: 'error',
        'redis-replica': 'active',
        kafka: 'dimmed',
        flink: 'dimmed',
        prometheus: 'dimmed',
        grafana: 'dimmed',
      },
      nodeBadges: {
        redis: { text: 'SHARD DOWN', tone: 'rose' },
        'redis-replica': { text: 'PROMOTING', tone: 'amber' },
        'l1-limiter': { text: 'FAIL-OPEN L1', tone: 'emerald' },
      },
      activeEdges: ['e-l1', 'e-l2', 'e-l4', 'e-q5'],
      packets: [
        { id: 'p-f1', edgeId: 'e-l2', label: 'L1 Fallback', tone: 'amber', durationSec: 1.1 },
        { id: 'p-f2', edgeId: 'e-l4', label: 'AZ Promote', tone: 'blue', durationSec: 1.2, delaySec: 0.35 },
        { id: 'p-f3', edgeId: 'e-q5', label: 'Checkout OK', tone: 'emerald', durationSec: 1.1, delaySec: 0.7 },
      ],
      metrics: [
        { label: 'Redis Timeout', value: '3.0 ms', delta: 'Hard Cap', trend: 'good' },
        { label: 'Checkout Avail', value: '99.99%', delta: 'Fail-Open L1', trend: 'good' },
        { label: 'OTP Abuse Loss', value: '$0', delta: 'Fail-Closed', trend: 'good' },
        { label: 'Failover Time', value: '8 sec', delta: 'Multi-AZ', trend: 'warn' },
      ],
    },
    {
      id: 'step-adaptive',
      stepNumber: 6,
      flowId: 'analytics',
      title: 'Kafka & Flink Adaptive Abuse Feedback Loop (A1–A4)',
      reelCaption: 'Kafka and Flink spot distributed botnets and tighten quotas automatically.',
      reelDurationSec: 5.5,
      explanation:
        'Rate-Limit Client streams sampled allow/429 events asynchronously to Kafka (A1). Flink analyzes 1-minute windows (A2) to spot low-and-slow distributed scrapers across 10K IPs and posts emergency tighten rules to Rules Admin (A3), while Prometheus and Grafana monitor SLOs (A4).',
      takeaway: 'Async Kafka and Flink streams turn static per-key counters into a self-defending adaptive rate limiter.',
      nodeStates: {
        clients: 'dimmed',
        cdn: 'dimmed',
        waf: 'dimmed',
        lb: 'dimmed',
        'api-gw': 'healthy',
        backend: 'healthy',
        'rules-admin': 'active',
        'rules-db': 'dimmed',
        'config-push': 'healthy',
        'l1-limiter': 'healthy',
        'rl-client': 'active',
        redis: 'healthy',
        'redis-replica': 'dimmed',
        kafka: 'active',
        flink: 'active',
        prometheus: 'active',
        grafana: 'active',
      },
      nodeBadges: {
        flink: { text: 'BOTNET FOUND', tone: 'amber' },
        grafana: { text: 'SLO 99.99%', tone: 'emerald' },
      },
      activeEdges: ['e-a1', 'e-a2', 'e-a3', 'e-a4', 'e-obs'],
      packets: [
        { id: 'p-a1', edgeId: 'e-a1', label: '429 Events', tone: 'amber', durationSec: 1.1 },
        { id: 'p-a2', edgeId: 'e-a2', label: '1m Window', tone: 'amber', durationSec: 1.1, delaySec: 0.35 },
        { id: 'p-a3', edgeId: 'e-a3', label: 'Auto-Throttle', tone: 'rose', durationSec: 1.2, delaySec: 0.7 },
      ],
      metrics: [
        { label: 'Hot-Path Impact', value: '0 ms', delta: 'Async Kafka', trend: 'good' },
        { label: 'Botnet Detect', value: '<60 sec', delta: 'Flink Sketch', trend: 'good' },
        { label: 'Cluster Cap', value: '1M req/s', delta: '10-20 Shards', trend: 'good' },
        { label: 'p99 Overhead', value: '<1.5 ms', delta: 'L1 + Lua', trend: 'good' },
      ],
    },
  ],
  deepDive: [
    {
      id: 'atomic-redis-lua',
      heading: 'Why Atomic Redis Lua & Server TIME Are Mandatory',
      paragraphs: [
        'If multiple API Gateway pods read a counter with GET, check tokens in app code, and write back with SET, concurrent bursts trigger classic TOCTOU race conditions that leak 2x to 5x past the quota.',
        'Executing the entire refill-and-decrement logic inside one Redis Lua script (EVALSHA) makes the check atomic in a single network round trip (~0.6ms). Reading redis.call("TIME") inside Lua removes clock skew across gateway hosts.',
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
      heading: 'Multi-Region, L1 Batch Leasing & 1M+ RPS Scale',
      paragraphs: [
        'Never make a Mumbai gateway wait on a US-East Redis cluster (180ms RTT breaks your latency SLA). Run a regional Redis cluster with GeoDNS sticky routing, or sync coarse global quotas asynchronously every 1–2 seconds.',
        'At 1M req/s, hot tenant keys can peg one Redis shard. Add a pod-local L1 limiter that leases 20–50 tokens per Redis call so ~90% of hot checks execute locally in nanoseconds.',
      ],
    },
  ],
  capacityMath: {
    heading: 'Redis Sizing for 1M req/s (10M Active Keys)',
    scenario:
      'Protect a global API doing 1,000,000 req/s across 10M active user/API keys with L1 local batch leasing and sharded Redis Lua Token Buckets.',
    assumptions: [
      'Peak inbound checks: 1,000,000 req/s (~90% hot-key reduction via L1 leases)',
      'Active keys within TTL window: 10,000,000 keys',
      'Redis Hash overhead per key: ~100–160 bytes',
      'Single Redis shard handles ~60K–100K atomic Lua ops/sec',
    ],
    calculations: [
      {
        label: 'Active Redis RAM',
        formula: '10,000,000 keys × ~100–160 bytes',
        result: '~1.0 – 1.6 GB total RAM',
      },
      {
        label: 'Redis Shards Needed',
        formula: '1M req/s ÷ ~80K ops/shard (with headroom)',
        result: '10 – 20 shards (+ cross-AZ replicas)',
      },
      {
        label: 'End-to-End Check p99',
        formula: 'L1 RAM (0.01ms) / Redis Lua (0.6–1.2ms)',
        result: '<1 – 2 ms gateway overhead',
      },
    ],
    conclusion:
      'Token Bucket state is tiny (~1 GB for 10M keys). Ten to twenty Redis shards paired with L1 local batch leasing handle 1M req/s under 2ms p99.',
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
      { label: 'Gateway Redis timeout', value: '2 – 3 ms cap' },
      { label: '10M active keys RAM', value: '~1.0 – 1.6 GB' },
      { label: 'L1 hot-key reduction', value: '~90% fewer Redis ops' },
      { label: '1M req/s cluster', value: '10 – 20 Redis shards' },
      { label: 'Rule push via etcd', value: '<5 seconds live' },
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
  relatedSlugs: ['design-url-shortener', 'consistent-hashing', 'circuit-breaker-and-bulkhead'],
};
