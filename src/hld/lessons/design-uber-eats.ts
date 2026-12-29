import type { HldLesson } from '../types';

export const designUberEatsLesson: HldLesson = {
  slug: 'design-uber-eats',
  lessonNumber: 30,
  moduleId: 'case-studies',
  track: 'system-design-workflow',
  systemDesignCategory: 'event-driven-systems',
  title: 'Design Uber Eats (Food Delivery Platform HLD)',
  subtitle:
    'Trace a 3-sided food delivery marketplace across H3 geo discovery, Temporal order sagas, batched bipartite dispatch, 250K GPS/s tracking, and Flink surge.',
  difficulty: 'Advanced',
  summary:
    'Trace Uber Eats system design end to end. Eaters browse city-sharded Elasticsearch menus indexed by Uber H3 res-9 cells (B1–B4). Checkout runs through Temporal Order Saga, Stripe auth holds, MySQL double-entry ledgers, and 5-minute kitchen timers (O1–O5, S1–S2). Watch JIT 5s bipartite dispatch, 250K GPS/s Redis H3 tracking, Cassandra history, and Flink surge plus Spark ML (D1–D4, L1–L6, A1–A4).',
  seo: {
    metaTitle: 'Uber Eats System Design: H3, Saga & Dispatch | Kshitij',
    metaDescription:
      'Interactive uber eats system design: H3 geo discovery, Temporal order saga, batched bipartite dispatch, 250K GPS/s Redis H3, Flink surge, and capacity math.',
    primaryKeyword: 'uber eats system design',
    secondaryKeywords: [
      'design food delivery app system design',
      'uber h3 geospatial indexing redis',
      'temporal order saga food delivery',
      'batched bipartite matching courier dispatch',
      'doordash uber eats live gps tracking',
    ],
    publishedAt: '2026-12-28',
    updatedAt: '2026-12-28',
    readingTimeMinutes: 10,
  },
  infographic: {
    src: '/assets/hld/design-uber-eats-infographic.png',
    alt: 'Uber Eats system design infographic showing Eater App through GeoDNS API Gateway, Discovery Service, Elasticsearch H3 res-9 index, CloudFront CDN, Temporal Order Saga with 5-minute timer, Stripe auth hold, city-sharded MySQL double-entry ledger, Kafka event bus, Restaurant Tablet, WS/SSE Gateway, 250K GPS/s Location Service, Redis H3 30s TTL, batched bipartite Dispatch, Cassandra history, Flink surge engine, S3 data lake, and Spark SageMaker ML retraining',
    caption:
      'End-to-end Uber Eats architecture: city-sharded H3 discovery (100K QPS), Temporal Order Saga, 5s JIT bipartite dispatch, 250K GPS/s Redis H3 pipeline, and Flink surge.',
    width: 1344,
    height: 756,
  },
  reel: {
    hook: 'How Uber Eats Dispatches Hot Food at 250K GPS/Sec',
    tag: 'HLD WORKFLOW · 30',
    cta: 'Interactive Uber Eats HLD at ikshitij.com/hld',
    accent: 'emerald',
  },
  diagram: {
    layout: 'workflow',
    ariaTitle: 'Interactive causal HLD flow diagram for Uber Eats system design',
    ariaDescription:
      'Causal left-to-right architecture diagram tracing Discovery and Menu Browse (Eater App, GeoDNS API Gateway, Discovery Service, CloudFront CDN, Elasticsearch H3), Order Saga and Restaurant Flow (Restaurant Tablet, Temporal Order Saga, Stripe Payments, MySQL Order DB, Kafka), JIT Batched Dispatch and Live GPS (WS/SSE Gateway, Dispatch Engine, Redis H3 Geo, Courier App, Location and ML ETA Service, Cassandra), and Real-Time Surge and ML Retraining (Flink, S3 Data Lake, Spark and SageMaker).',
    zones: [
      {
        id: 'flow-discovery-saga',
        label: 'DISCOVERY, CHECKOUT & ORDER SAGA (B1–B4 · O1–O5 · S1–S2)',
        x: 24,
        y: 12,
        width: 1072,
        height: 256,
        reel: { x: 24, y: 18, width: 492, height: 180 },
        tone: 'blue',
      },
      {
        id: 'flow-dispatch-gps',
        label: 'DISPATCH & LIVE GPS (D1–D4 · L1–L6)',
        x: 24,
        y: 292,
        width: 1072,
        height: 252,
        reel: { x: 24, y: 210, width: 492, height: 222 },
        tone: 'emerald',
      },
      {
        id: 'flow-surge-ml',
        label: 'SURGE, BUSY-MODE & ML RETRAINING (A1–A4)',
        x: 24,
        y: 564,
        width: 1072,
        height: 174,
        reel: { x: 24, y: 444, width: 492, height: 158 },
        tone: 'cyan',
      },
    ],
    nodes: [
      {
        id: 'eater-app',
        label: 'Eater App',
        sublabel: 'Browse · Cart · Map',
        icon: 'mobile',
        pos: { x: 118, y: 94 },
        reelPos: { x: 135, y: 66 },
        inspector: {
          role: 'Consumer client for menu browsing, idempotent checkout, and live courier tracking.',
          examples: ['iOS App', 'Android App', 'Web Checkout'],
          bottleneck: 'REST polling every 2 seconds multiplies idle traffic during dinner rushes.',
          scalingTip: 'Use one WS/SSE stream per active order; fall back to APNs/FCM in background.',
        },
      },
      {
        id: 'api-gw',
        label: 'GeoDNS + API GW',
        sublabel: 'City Cell · Rate Limit',
        icon: 'api-gateway',
        pos: { x: 338, y: 94 },
        reelPos: { x: 270, y: 66 },
        note: 'Routes each request to the city-local cell so dinner spikes and regional outages stay isolated.',
        inspector: {
          role: 'Edge routing, TLS, JWT auth, rate limiting, and city-cell affinity.',
          examples: ['GeoDNS', 'Envoy L7 Proxy', 'API Gateway'],
          bottleneck: 'One global cluster amplifies cross-region latency and outage scope.',
          scalingTip: 'Shard cells by metro and autoscale gateways ahead of 6–8 PM peaks.',
        },
      },
      {
        id: 'discovery-svc',
        label: 'Discovery & Menu',
        sublabel: 'H3 Stores · Live 86',
        icon: 'microservice',
        pos: { x: 558, y: 94 },
        reelPos: { x: 405, y: 66 },
        inspector: {
          role: 'Returns deliverable stores, live 86ed items, and prep plus travel ETAs.',
          examples: ['Menu Catalog Service', 'Ranking Aggregator'],
          bottleneck: 'Live menu joins and ETA fetches saturate DBs at 100K QPS.',
          scalingTip: 'Cache popular H3-cell store lists at edge and Redis.',
        },
      },
      {
        id: 'cloudfront',
        label: 'CloudFront CDN',
        sublabel: 'Menu Photos · Static',
        icon: 'cdn',
        pos: { x: 778, y: 94 },
        reelPos: { x: 405, y: 146 },
        inspector: {
          role: 'Serves compressed dish photos, banners, and static bundles from edge PoPs.',
          examples: ['Amazon CloudFront', 'WebP/AVIF Transforms'],
          bottleneck: 'Proxying photos through API servers wastes compute and egress.',
          scalingTip: 'Serve immutable hashed photo URLs with long CDN TTLs.',
        },
      },
      {
        id: 'elasticsearch',
        label: 'Elasticsearch',
        sublabel: 'H3 res-9 · ~0.1 km²',
        icon: 'elasticsearch',
        pos: { x: 990, y: 94 },
        reelPos: { x: 270, y: 146 },
        note: 'Indexes stores by Uber H3 res-9 (~0.1 km²) for O(1) k-ring lookups, live 86ed flags, and busy-mode.',
        inspector: {
          role: 'Geo-indexed catalog serving nearby stores, dish search, and busy-mode flags.',
          examples: ['Elasticsearch', 'OpenSearch', 'H3 Cell Index'],
          bottleneck: 'SQL radius scans across 500K kitchens collapse at 100K QPS.',
          scalingTip: 'Store H3 res-9/res-7 hex tokens as keyword terms for RAM k-rings.',
        },
      },
      {
        id: 'restaurant-tablet',
        label: 'Restaurant Tablet',
        sublabel: 'Accept · Prep · 86',
        icon: 'mobile',
        pos: { x: 268, y: 208 },
        reelPos: { x: 135, y: 146 },
        inspector: {
          role: 'Kitchen POS device accepting orders, setting prep times, and 86ing items.',
          examples: ['Merchant Tablet', 'POS Webhook Bridge'],
          bottleneck: 'Missed tickets trap eater funds and delay cooking during rushes.',
          scalingTip: 'Backstop WS alerts with SMS or voice before the 5-minute timeout.',
        },
      },
      {
        id: 'order-saga',
        label: 'Order Saga',
        sublabel: 'Temporal · 5m Timer',
        icon: 'microservice',
        pos: { x: 508, y: 208 },
        reelPos: { x: 135, y: 248 },
        note: 'FSM: PLACED->ACCEPTED->PREP->READY->PICKED->DONE. Arms a 5-min timer; auto-cancels and voids auth if ignored.',
        inspector: {
          role: 'Temporal workflow orchestrating 30–60 minute orders with timers and compensations.',
          examples: ['Temporal.io', 'Idempotent State Machine'],
          bottleneck: 'Hand-rolled DB cron jobs drop timers during deploys and double-refund.',
          scalingTip: 'Key workflows by client idempotency_key so retries stay safe.',
        },
      },
      {
        id: 'stripe',
        label: 'Payments (Stripe)',
        sublabel: 'Auth Hold · Split Pay',
        icon: 'rate-limiter',
        pos: { x: 748, y: 208 },
        reelPos: { x: 270, y: 248 },
        note: 'Authorizes estimated total at checkout and captures on DELIVERED for clean cancels, edits, and tips.',
        inspector: {
          role: 'Card processor executing auth holds, voids, captures, and 3-way split payouts.',
          examples: ['Stripe Connect', 'Adyen Marketplace'],
          bottleneck: 'Immediate charges force slow refunds on 86ed items or cancels.',
          scalingTip: 'Pass order idempotency keys on every auth, void, and capture.',
        },
      },
      {
        id: 'order-db',
        label: 'Order DB (MySQL)',
        sublabel: 'City-Shard · Ledger',
        icon: 'mysql',
        pos: { x: 990, y: 208 },
        reelPos: { x: 405, y: 248 },
        note: 'Stores order state and an append-only double-entry ledger splitting merchant, courier, and platform payouts.',
        inspector: {
          role: 'City-sharded OLTP database guaranteeing ACID order and financial ledger writes.',
          examples: ['MySQL 8 / Vitess', 'Double-Entry Ledger'],
          bottleneck: 'Mixing 250K GPS/s writes with orders ruins InnoDB buffer pools.',
          scalingTip: 'Keep telemetry off MySQL; shard by city_id and order_id.',
        },
      },
      {
        id: 'ws-gw',
        label: 'WS / SSE Gateway',
        sublabel: 'Live Pins · APNs/FCM',
        icon: 'server',
        pos: { x: 118, y: 364 },
        reelPos: { x: 135, y: 326 },
        note: 'Stateful sockets for GPS ingest, offers, tablet alerts, and <2s eater pins. APNs/FCM backstop background apps.',
        inspector: {
          role: 'Connection tier terminating WebSockets and SSE streams across all three actors.',
          examples: ['Go WS Cluster', 'Envoy', 'APNs / FCM'],
          bottleneck: 'A crashed gateway node drops tens of thousands of open sockets.',
          scalingTip: 'Track socket routes in Redis shards and reconnect with jitter.',
        },
      },
      {
        id: 'dispatch',
        label: 'Dispatch Engine',
        sublabel: '5s Bipartite · Stack',
        icon: 'microservice',
        pos: { x: 405, y: 364 },
        reelPos: { x: 270, y: 326 },
        note: 'Batches orders every ~5s and runs bipartite matching for global ETA and multi-order stacking. Runs JIT.',
        inspector: {
          role: 'Matcher pairing READY-soon orders with nearby couriers inside H3 k-rings.',
          examples: ['Bipartite Solver', 'OR-Tools / Min-Cost Flow'],
          bottleneck: 'Greedy nearest assignment idles drivers early and strands far orders.',
          scalingTip: 'Partition mega-cities by H3 sub-regions to solve in under 500 ms.',
        },
      },
      {
        id: 'redis-h3',
        label: 'Redis H3 Geo',
        sublabel: 'res-9 · TTL 30 s',
        icon: 'redis',
        pos: { x: 675, y: 364 },
        reelPos: { x: 405, y: 326 },
        note: 'RAM H3 res-9 map absorbing 250K GPS/s with 30 s TTL so offline couriers expire automatically.',
        inspector: {
          role: 'In-memory geospatial store keyed by H3 cell for fast k-ring dispatch scans.',
          examples: ['Redis Cluster', 'Valkey', 'H3 Index Keys'],
          bottleneck: 'One Redis node saturates CPU well below 250K updates/s globally.',
          scalingTip: 'Shard Redis by city and H3 res-6 prefix with 30 s TTL.',
        },
      },
      {
        id: 'kafka',
        label: 'Kafka Event Bus',
        sublabel: 'orders · locs · menu',
        icon: 'kafka',
        pos: { x: 945, y: 364 },
        reelPos: { x: 405, y: 404 },
        inspector: {
          role: 'Partitioned log carrying order-events, courier-locations, and menu updates.',
          examples: ['Apache Kafka', 'Redpanda'],
          bottleneck: 'Unkeyed partitions break ordering and skew dense downtown traffic.',
          scalingTip: 'Key orders by order_id and locations by H3 prefix.',
        },
      },
      {
        id: 'courier-app',
        label: 'Courier App',
        sublabel: '4s GPS · Offer · Drop',
        icon: 'mobile',
        pos: { x: 118, y: 488 },
        reelPos: { x: 135, y: 404 },
        inspector: {
          role: 'Driver app emitting 4s GPS pings, accepting offers, and confirming drop-offs.',
          examples: ['iOS Courier', 'Android Courier'],
          bottleneck: 'Tunnels drop pings and interrupt mid-delivery offer accepts.',
          scalingTip: 'Buffer GPS locally for replay; use idempotent accept tokens.',
        },
      },
      {
        id: 'location-eta',
        label: 'Location & ETA',
        sublabel: '250K/s · Prep+Drive',
        icon: 'microservice',
        pos: { x: 405, y: 488 },
        reelPos: { x: 270, y: 404 },
        inspector: {
          role: 'Map-matches 250K GPS/s, updates Redis H3, and scores prep + drive + handoff ETA.',
          examples: ['Location Ingestor', 'Routing + ML ETA Service'],
          bottleneck: 'Full road-graph routing per pair stalls 5-second batches.',
          scalingTip: 'Prefilter via H3 k-rings, then score top 15–20 couriers.',
        },
      },
      {
        id: 'cassandra',
        label: 'Cassandra GPS',
        sublabel: 'Cold History · Async',
        icon: 'cassandra',
        pos: { x: 675, y: 488 },
        reelPos: { x: 270, y: 486 },
        note: 'Keyed by (courier_id, ts) for append writes. Strictly off the hot tracking/dispatch path.',
        inspector: {
          role: 'Wide-column store archiving courier trails for audits, playback, and pay disputes.',
          examples: ['Apache Cassandra', 'ScyllaDB'],
          bottleneck: 'Reading Cassandra on live maps adds disk seeks and tail spikes.',
          scalingTip: 'Sink micro-batches keyed by (courier_id, day_bucket, ts).',
        },
      },
      {
        id: 'spark-ml',
        label: 'Spark + SageMaker',
        sublabel: 'Prep · ETA · Ranking',
        icon: 'spark',
        pos: { x: 260, y: 654 },
        reelPos: { x: 135, y: 544 },
        inspector: {
          role: 'Offline training pipeline updating prep-time, ETA, and store-ranking models.',
          examples: ['Apache Spark', 'AWS SageMaker', 'Feature Store'],
          bottleneck: 'Stale prep models send drivers 12 minutes early on Fridays.',
          scalingTip: 'Retrain nightly and sync per-store prep priors to Location & ETA.',
        },
      },
      {
        id: 's3-lake',
        label: 'S3 Data Lake',
        sublabel: 'Orders · GPS Archive',
        icon: 's3',
        pos: { x: 595, y: 654 },
        reelPos: { x: 270, y: 544 },
        inspector: {
          role: 'Parquet lake retaining order lifecycles and GPS traces for ML and BI.',
          examples: ['Amazon S3', 'Apache Iceberg / Parquet'],
          bottleneck: 'Tiny Kafka sink files cause listing storms in Spark jobs.',
          scalingTip: 'Flush hourly city-partitioned Parquet and compact asynchronously.',
        },
      },
      {
        id: 'flink',
        label: 'Flink Surge',
        sublabel: 'H3 Supply/Demand',
        icon: 'flink',
        pos: { x: 945, y: 654 },
        reelPos: { x: 405, y: 544 },
        note: 'Sliding-window H3 supply/demand processor emitting surge fees and kitchen busy-mode throttling.',
        inspector: {
          role: 'Stream engine balancing live demand against couriers and kitchen load.',
          examples: ['Apache Flink', 'Sliding Windows'],
          bottleneck: 'Back-pressure during 5x surges delays busy-mode throttling.',
          scalingTip: 'Shard by H3 parent cell and push flags straight to Elasticsearch.',
        },
      },
    ],
    edges: [
      { id: 'e-b1', from: 'eater-app', to: 'api-gw', label: 'B1 Open', flowId: 'discovery', tone: 'emerald', style: 'solid', curve: 0 },
      { id: 'e-b3', from: 'api-gw', to: 'discovery-svc', label: 'B3 Menu', flowId: 'discovery', tone: 'emerald', style: 'solid', curve: 0 },
      { id: 'e-b2', from: 'discovery-svc', to: 'cloudfront', label: 'B2 Photos', flowId: 'discovery', tone: 'emerald', style: 'dotted', curve: 0 },
      { id: 'e-b4', from: 'discovery-svc', to: 'elasticsearch', label: 'B4 H3 Ring', flowId: 'discovery', tone: 'emerald', style: 'solid', curve: -88 },
      { id: 'e-o1', from: 'api-gw', to: 'order-saga', label: 'O1 Check', flowId: 'orders', tone: 'blue', style: 'solid', curve: 0 },
      { id: 'e-o2', from: 'order-saga', to: 'stripe', label: 'O2 Auth', flowId: 'orders', tone: 'blue', style: 'solid', curve: 0 },
      { id: 'e-o3', from: 'stripe', to: 'order-db', label: 'O3 Ledger', flowId: 'orders', tone: 'blue', style: 'solid', curve: 0 },
      { id: 'e-o4', from: 'order-saga', to: 'order-db', label: 'O4 PLACED', flowId: 'orders', tone: 'blue', style: 'solid', curve: -92 },
      { id: 'e-o5', from: 'order-db', to: 'kafka', label: 'O5 Events', flowId: 'orders', tone: 'blue', style: 'solid', curve: 0 },
      { id: 'e-s1', from: 'ws-gw', to: 'restaurant-tablet', label: 'S1 Alert', flowId: 'kitchen', tone: 'amber', style: 'dashed', curve: 0 },
      { id: 'e-s2', from: 'restaurant-tablet', to: 'order-saga', label: 'S2 Accept', flowId: 'kitchen', tone: 'amber', style: 'dashed', curve: 0 },
      { id: 'e-d1', from: 'order-saga', to: 'dispatch', label: 'D1 JIT', flowId: 'dispatch', tone: 'rose', style: 'solid', curve: 0 },
      { id: 'e-d2', from: 'dispatch', to: 'redis-h3', label: 'D2 k-ring', flowId: 'dispatch', tone: 'rose', style: 'solid', curve: 0 },
      { id: 'e-d3', from: 'dispatch', to: 'location-eta', label: 'D3 ETAs', flowId: 'dispatch', tone: 'rose', style: 'solid', curve: 0 },
      { id: 'e-d4', from: 'dispatch', to: 'ws-gw', label: 'D4 Offer', flowId: 'dispatch', tone: 'rose', style: 'solid', curve: 0 },
      { id: 'e-l1', from: 'courier-app', to: 'ws-gw', label: 'L1 4s GPS', flowId: 'gps', tone: 'zinc', style: 'dashed', curve: 0 },
      { id: 'e-l2', from: 'ws-gw', to: 'location-eta', label: 'L2 Ingest', flowId: 'gps', tone: 'zinc', style: 'dashed', curve: 0 },
      { id: 'e-l3', from: 'location-eta', to: 'redis-h3', label: 'L3 30s TTL', flowId: 'gps', tone: 'zinc', style: 'dashed', curve: 0 },
      { id: 'e-l4', from: 'location-eta', to: 'cassandra', label: 'L4 History', flowId: 'gps', tone: 'zinc', style: 'dashed', curve: 0 },
      { id: 'e-l5', from: 'location-eta', to: 'kafka', label: 'L5 Locs', flowId: 'gps', tone: 'zinc', style: 'dashed', curve: 255 },
      { id: 'e-l6', from: 'ws-gw', to: 'eater-app', label: 'L6 Pin <2s', flowId: 'gps', tone: 'emerald', style: 'solid', curve: 0 },
      { id: 'e-a1', from: 'kafka', to: 'flink', label: 'A1 Surge', flowId: 'analytics', tone: 'amber', style: 'dotted', curve: 0 },
      { id: 'e-a2', from: 'flink', to: 'elasticsearch', label: 'A2 Busy', flowId: 'analytics', tone: 'amber', style: 'dotted', curve: 215 },
      { id: 'e-a3', from: 'kafka', to: 's3-lake', label: 'A3 Archive', flowId: 'analytics', tone: 'blue', style: 'dotted', curve: -105 },
      { id: 'e-a4', from: 's3-lake', to: 'spark-ml', label: 'A4 Train', flowId: 'analytics', tone: 'blue', style: 'dotted', curve: 0 },
    ],
  },
  workflowFlows: [
    {
      id: 'discovery',
      label: 'Discovery & menu browse (B1–B4)',
      shortLabel: 'Browse (B1–B4)',
      tone: 'emerald',
      lineStyle: 'solid',
      stepNumbers: [1],
      items: [
        { code: 'B1', summary: 'GeoDNS + API Gateway routes Eater App to the local city-sharded cell.', stepNumber: 1, highlightNodes: ['eater-app', 'api-gw'], highlightEdges: ['e-b1'] },
        { code: 'B2–B3', summary: 'Discovery returns menus, live 86ed items, and CloudFront CDN photo URLs.', stepNumber: 1, highlightNodes: ['discovery-svc', 'cloudfront'], highlightEdges: ['e-b3', 'e-b2'] },
        { code: 'B4', summary: 'Elasticsearch queries Uber H3 res-9 (~0.1 km²) k-rings for deliverable stores.', stepNumber: 1, highlightNodes: ['discovery-svc', 'elasticsearch'], highlightEdges: ['e-b4'] },
      ],
    },
    {
      id: 'orders',
      label: 'Checkout & payment auth (O1–O5)',
      shortLabel: 'Order (O1–O5)',
      tone: 'blue',
      lineStyle: 'solid',
      stepNumbers: [2],
      items: [
        { code: 'O1', summary: 'Checkout hits Temporal Order Saga with a client idempotency key.', stepNumber: 2, highlightNodes: ['api-gw', 'order-saga'], highlightEdges: ['e-o1'] },
        { code: 'O2–O3', summary: 'Stripe authorizes (not captures) the card; double-entry split ledger records the hold.', stepNumber: 2, highlightNodes: ['order-saga', 'stripe', 'order-db'], highlightEdges: ['e-o2', 'e-o3'] },
        { code: 'O4–O5', summary: 'City-sharded MySQL persists PLACED state and emits order-events to Kafka.', stepNumber: 2, highlightNodes: ['order-saga', 'order-db', 'kafka'], highlightEdges: ['e-o4', 'e-o5'] },
      ],
    },
    {
      id: 'kitchen',
      label: 'Restaurant saga & 5-min timer (S1–S2)',
      shortLabel: 'Kitchen (S1–S2)',
      tone: 'amber',
      lineStyle: 'dashed',
      stepNumbers: [3],
      items: [
        { code: 'S1', summary: 'WS/SSE Gateway rings Restaurant Tablet; Temporal arms a durable 5-min timer.', stepNumber: 3, highlightNodes: ['ws-gw', 'restaurant-tablet'], highlightEdges: ['e-s1'] },
        { code: 'S2', summary: 'Kitchen accepts with prep time or marks 86ed items; ignored tickets auto-cancel and void auth.', stepNumber: 3, highlightNodes: ['restaurant-tablet', 'order-saga'], highlightEdges: ['e-s2'] },
      ],
    },
    {
      id: 'dispatch',
      label: 'JIT batched dispatch (D1–D4)',
      shortLabel: 'Dispatch (D1–D4)',
      tone: 'rose',
      lineStyle: 'solid',
      stepNumbers: [4],
      items: [
        { code: 'D1–D2', summary: 'Near prep-ready time, Saga signals Dispatch to query Redis H3 k-ring couriers.', stepNumber: 4, highlightNodes: ['order-saga', 'dispatch', 'redis-h3'], highlightEdges: ['e-d1', 'e-d2'] },
        { code: 'D3–D4', summary: 'Batched (~5s) bipartite match scores pickup ETAs and pushes offers via WS/SSE.', stepNumber: 4, highlightNodes: ['dispatch', 'location-eta', 'ws-gw'], highlightEdges: ['e-d3', 'e-d4'] },
      ],
    },
    {
      id: 'gps',
      label: '250K GPS/s & live tracking (L1–L6)',
      shortLabel: 'GPS (L1–L6)',
      tone: 'zinc',
      lineStyle: 'dashed',
      stepNumbers: [5],
      items: [
        { code: 'L1–L2', summary: '1M couriers send GPS pings every 4s (~250K/s) through WS/SSE to Location Service.', stepNumber: 5, highlightNodes: ['courier-app', 'ws-gw', 'location-eta'], highlightEdges: ['e-l1', 'e-l2'] },
        { code: 'L3–L5', summary: 'Updates Redis H3 (30s TTL) in RAM and sinks cold history async to Cassandra and Kafka.', stepNumber: 5, highlightNodes: ['location-eta', 'redis-h3', 'cassandra', 'kafka'], highlightEdges: ['e-l3', 'e-l4', 'e-l5'] },
        { code: 'L6', summary: 'WS/SSE streams live courier pins to Eater App in under 2 seconds.', stepNumber: 5, highlightNodes: ['ws-gw', 'eater-app'], highlightEdges: ['e-l6'] },
      ],
    },
    {
      id: 'analytics',
      label: 'Surge, busy-mode & ML (A1–A4)',
      shortLabel: 'Surge & ML (A1–A4)',
      tone: 'amber',
      lineStyle: 'dotted',
      stepNumbers: [6],
      items: [
        { code: 'A1–A2', summary: 'Flink computes H3 supply/demand ratios and pushes surge fees and busy-mode to Elasticsearch.', stepNumber: 6, highlightNodes: ['kafka', 'flink', 'elasticsearch'], highlightEdges: ['e-a1', 'e-a2'] },
        { code: 'A3–A4', summary: 'Raw streams archive to S3 Data Lake so Spark + SageMaker retrain prep and ETA models.', stepNumber: 6, highlightNodes: ['kafka', 's3-lake', 'spark-ml'], highlightEdges: ['e-a3', 'e-a4'] },
      ],
    },
  ],
  failureModes: [
    {
      component: 'Restaurant ignores ticket (5 min)',
      mitigation: 'Temporal durable 5-minute timer auto-cancels the order, voids the Stripe auth hold, and alerts the eater.',
    },
    {
      component: 'Courier drops or cancels mid-order',
      mitigation: 'Order Saga returns the ticket to the Dispatch pool for immediate re-matching and recalculates eater ETA.',
    },
    {
      component: 'GPS / Location stream lag',
      mitigation: 'Couriers keep their last H3 cell until the 30 s Redis TTL expires; phones buffer pings and replay on reconnect.',
    },
    {
      component: 'Payment gateway timeout / outage',
      mitigation: 'Retry with the identical client idempotency key; fail checkout cleanly instead of risking double charges.',
    },
    {
      component: 'WebSocket gateway crash',
      mitigation: 'Clients reconnect to a healthy WS pod with jitter; APNs/FCM push notifications backstop state transitions.',
    },
    {
      component: 'Dinner-peak city overload (5x)',
      mitigation: 'Flink enables busy-mode throttling on slow kitchens plus surge fees; mega-city solvers shard by H3 sub-regions.',
    },
  ],
  steps: [
    {
      id: 'ue-browse-discovery',
      stepNumber: 1,
      flowId: 'discovery',
      title: '1. City-sharded H3 geo discovery & live menus (B1–B4)',
      reelCaption: 'GeoDNS picks your city cell while H3 res-9 indexes nearby kitchens.',
      reelDurationSec: 5,
      explanation:
        'A hungry eater opens the app at 7 PM peak (B1). GeoDNS and API Gateway pin traffic to the city-local cell so regional spikes stay isolated. Discovery queries Elasticsearch indexed by Uber H3 res-9 hexagonal cells (~0.1 km²) for deliverable kitchens and 86ed sold-out items (B3–B4). Heavy dish photography offloads straight to CloudFront CDN (B2), holding browse latency below 200 ms at 100K QPS.',
      takeaway: 'Index stores by H3 hex tokens in Elasticsearch so radius discovery runs in O(1) prefix lookups.',
      nodeStates: {
        'eater-app': 'active',
        'api-gw': 'active',
        'discovery-svc': 'active',
        cloudfront: 'healthy',
        elasticsearch: 'healthy',
        'restaurant-tablet': 'dimmed',
        'order-saga': 'dimmed',
        stripe: 'dimmed',
        'order-db': 'dimmed',
        'ws-gw': 'dimmed',
        dispatch: 'dimmed',
        'redis-h3': 'dimmed',
        kafka: 'dimmed',
        'courier-app': 'dimmed',
        'location-eta': 'dimmed',
        cassandra: 'dimmed',
        'spark-ml': 'dimmed',
        's3-lake': 'dimmed',
        flink: 'dimmed',
      },
      nodeBadges: {
        elasticsearch: { text: 'H3 RES-9 K-RING', tone: 'emerald' },
        cloudfront: { text: 'CDN PHOTOS', tone: 'emerald' },
      },
      activeEdges: ['e-b1', 'e-b3', 'e-b2', 'e-b4'],
      packets: [
        { id: 'p-b1', edgeId: 'e-b1', label: 'B1 lat/lng', tone: 'emerald', durationSec: 0.9 },
        { id: 'p-b3', edgeId: 'e-b3', label: 'B3 Menu', tone: 'emerald', durationSec: 0.9, delaySec: 0.3 },
        { id: 'p-b4', edgeId: 'e-b4', label: 'B4 H3 Ring', tone: 'emerald', durationSec: 1.0, delaySec: 0.6 },
        { id: 'p-b2', edgeId: 'e-b2', label: 'B2 WebP Img', tone: 'blue', durationSec: 1.0, delaySec: 0.9 },
      ],
      metrics: [
        { label: 'Browse QPS', value: '~100K/s', delta: 'CDN + ES + Redis', trend: 'good' },
        { label: 'H3 Cell Area', value: '~0.1 km²', delta: 'Resolution 9', trend: 'neutral' },
        { label: 'Search p99', value: '< 180 ms', delta: 'City-Local Cell', trend: 'good' },
        { label: '86ed Sync', value: 'Near Live', delta: 'ES Flag Filter', trend: 'good' },
      ],
    },
    {
      id: 'ue-order-saga-auth',
      stepNumber: 2,
      flowId: 'orders',
      title: '2. Durable Order Saga, Stripe auth & MySQL ledger (O1–O5)',
      reelCaption: 'Temporal authorizes the card now and captures only after delivery.',
      reelDurationSec: 5.5,
      explanation:
        'Checkout sends a client idempotency key to Temporal Order Saga (O1). Rather than capturing funds immediately, Temporal places a Stripe authorization hold (O2). It records an immutable double-entry ledger split for merchant, courier, and platform fee plus PLACED state in city-sharded MySQL (O3–O4). Finally, order-events publish to Kafka (O5) so downstream analytics and surge workers stay decoupled from checkout p99 (<500 ms).',
      takeaway: 'Authorize at checkout and capture on delivery so cancellations, item edits, and tips stay clean.',
      nodeStates: {
        'eater-app': 'healthy',
        'api-gw': 'active',
        'discovery-svc': 'dimmed',
        cloudfront: 'dimmed',
        elasticsearch: 'dimmed',
        'restaurant-tablet': 'dimmed',
        'order-saga': 'active',
        stripe: 'active',
        'order-db': 'active',
        'ws-gw': 'dimmed',
        dispatch: 'dimmed',
        'redis-h3': 'dimmed',
        kafka: 'active',
        'courier-app': 'dimmed',
        'location-eta': 'dimmed',
        cassandra: 'dimmed',
        'spark-ml': 'dimmed',
        's3-lake': 'dimmed',
        flink: 'dimmed',
      },
      nodeBadges: {
        'order-saga': { text: 'IDEMPOTENT SAGA', tone: 'blue' },
        stripe: { text: 'AUTH HOLD ONLY', tone: 'blue' },
        'order-db': { text: 'DOUBLE-ENTRY', tone: 'emerald' },
      },
      activeEdges: ['e-o1', 'e-o2', 'e-o3', 'e-o4', 'e-o5'],
      packets: [
        { id: 'p-o1', edgeId: 'e-o1', label: 'O1 Idem Key', tone: 'blue', durationSec: 0.9 },
        { id: 'p-o2', edgeId: 'e-o2', label: 'O2 Auth Hold', tone: 'blue', durationSec: 0.9, delaySec: 0.3 },
        { id: 'p-o3', edgeId: 'e-o3', label: 'O3 Split Row', tone: 'emerald', durationSec: 0.9, delaySec: 0.6 },
        { id: 'p-o5', edgeId: 'e-o5', label: 'O5 order-evts', tone: 'blue', durationSec: 1.0, delaySec: 0.9 },
      ],
      metrics: [
        { label: 'Order Peak', value: '~600/s', delta: '5x Dinner Rush', trend: 'warn' },
        { label: 'Checkout p99', value: '< 500 ms', delta: 'City-Sharded DB', trend: 'good' },
        { label: 'Charge Mode', value: 'Auth -> Cap', delta: 'Voidable Hold', trend: 'good' },
        { label: 'Ledger State', value: 'Balanced', delta: 'Double-Entry', trend: 'good' },
      ],
    },
    {
      id: 'ue-kitchen-timeout',
      stepNumber: 3,
      flowId: 'kitchen',
      title: '3. Restaurant tablet alert & 5-minute acceptance timer (S1–S2)',
      reelCaption: 'If a kitchen misses the ticket for 5 minutes, Temporal auto-cancels.',
      reelDurationSec: 5,
      explanation:
        'Temporal pushes the ticket alert to the Restaurant Tablet over WS/SSE Gateway (S1) and arms a durable 5-minute acceptance timer. During a Friday rush, a stalled kitchen risks trapping eater funds forever. If the timer fires before acknowledgment, Temporal auto-cancels, voids the Stripe auth hold, and alerts the eater. When the kitchen accepts (S2), it returns a prep-time estimate or flags 86ed menu items.',
      takeaway: 'Durable workflow timers guarantee no order stays stuck or holds customer funds after a kitchen timeout.',
      nodeStates: {
        'eater-app': 'dimmed',
        'api-gw': 'dimmed',
        'discovery-svc': 'dimmed',
        cloudfront: 'dimmed',
        elasticsearch: 'dimmed',
        'restaurant-tablet': 'warning',
        'order-saga': 'active',
        stripe: 'warning',
        'order-db': 'healthy',
        'ws-gw': 'active',
        dispatch: 'dimmed',
        'redis-h3': 'dimmed',
        kafka: 'dimmed',
        'courier-app': 'dimmed',
        'location-eta': 'dimmed',
        cassandra: 'dimmed',
        'spark-ml': 'dimmed',
        's3-lake': 'dimmed',
        flink: 'dimmed',
      },
      nodeBadges: {
        'restaurant-tablet': { text: '5M TIMER ARMED', tone: 'amber' },
        'order-saga': { text: 'AUTO-CANCEL FSM', tone: 'amber' },
        stripe: { text: 'VOID ON EXPIRE', tone: 'amber' },
      },
      activeEdges: ['e-s1', 'e-s2'],
      packets: [
        { id: 'p-s1', edgeId: 'e-s1', label: 'S1 New Ticket', tone: 'amber', durationSec: 1.0 },
        { id: 'p-s2', edgeId: 'e-s2', label: 'S2 Accept/18m', tone: 'emerald', durationSec: 1.0, delaySec: 0.5 },
      ],
      metrics: [
        { label: 'Accept Timer', value: '5 min max', delta: 'Temporal Durable', trend: 'warn' },
        { label: 'Order FSM', value: 'PLACED->PREP', delta: 'Explicit States', trend: 'good' },
        { label: 'Timeout Risk', value: 'Auto-Void', delta: 'Zero Stuck Funds', trend: 'good' },
        { label: 'Push Backup', value: 'APNs / FCM', delta: 'Tablet Fallback', trend: 'neutral' },
      ],
    },
    {
      id: 'ue-jit-dispatch',
      stepNumber: 4,
      flowId: 'dispatch',
      title: '4. Just-In-Time batched bipartite dispatch (D1–D4)',
      reelCaption: 'Wait until food is nearly ready, then batch-match couriers every 5s.',
      reelDurationSec: 5.5,
      explanation:
        'Dispatching at checkout forces couriers to idle at the counter while food cools. Near predicted prep-ready time, Temporal triggers Dispatch (D1). Every 5 seconds, Dispatch pulls free couriers inside H3 k-rings from Redis H3 Geo (D2), asks Location & ML ETA for pickup and drop times (D3), and solves a bipartite matching graph. Batched assignment minimizes global ETA and stacks aligned orders before pushing offers (D4).',
      takeaway: 'Just-In-Time 5-second bipartite matching beats greedy nearest-courier assignment on food warmth and fleet efficiency.',
      nodeStates: {
        'eater-app': 'dimmed',
        'api-gw': 'dimmed',
        'discovery-svc': 'dimmed',
        cloudfront: 'dimmed',
        elasticsearch: 'dimmed',
        'restaurant-tablet': 'healthy',
        'order-saga': 'healthy',
        stripe: 'dimmed',
        'order-db': 'dimmed',
        'ws-gw': 'active',
        dispatch: 'active',
        'redis-h3': 'active',
        kafka: 'dimmed',
        'courier-app': 'warning',
        'location-eta': 'active',
        cassandra: 'dimmed',
        'spark-ml': 'dimmed',
        's3-lake': 'dimmed',
        flink: 'dimmed',
      },
      nodeBadges: {
        dispatch: { text: '5S BIPARTITE', tone: 'rose' },
        'redis-h3': { text: 'K-RING CANDIDATES', tone: 'emerald' },
        'location-eta': { text: 'PREP+DRIVE ETA', tone: 'blue' },
      },
      activeEdges: ['e-d1', 'e-d2', 'e-d3', 'e-d4'],
      packets: [
        { id: 'p-d1', edgeId: 'e-d1', label: 'D1 JIT Ready', tone: 'rose', durationSec: 0.9 },
        { id: 'p-d2', edgeId: 'e-d2', label: 'D2 H3 Scan', tone: 'rose', durationSec: 0.9, delaySec: 0.3 },
        { id: 'p-d3', edgeId: 'e-d3', label: 'D3 Top-20 ETA', tone: 'blue', durationSec: 0.9, delaySec: 0.6 },
        { id: 'p-d4', edgeId: 'e-d4', label: 'D4 Push Offer', tone: 'rose', durationSec: 1.0, delaySec: 0.9 },
      ],
      metrics: [
        { label: 'Batch Window', value: '~5 sec', delta: 'Global Min ETA', trend: 'good' },
        { label: 'Algorithm', value: 'Bipartite', delta: 'Order Stacking', trend: 'good' },
        { label: 'Dispatch Mode', value: 'JIT Arrival', delta: 'Less Counter Wait', trend: 'good' },
        { label: 'Courier Drop', value: 'Re-Matched', delta: 'Saga Fallback', trend: 'neutral' },
      ],
    },
    {
      id: 'ue-live-gps-pipeline',
      stepNumber: 5,
      flowId: 'gps',
      title: '5. 250K GPS/s firehose & <2s live eater pins (L1–L6)',
      reelCaption: 'Redis absorbs 250K GPS writes a second while Cassandra keeps cold history.',
      reelDurationSec: 5,
      explanation:
        'One million online couriers ping GPS every 4 seconds, generating 250K writes/s (L1). Writing those pings into MySQL would crush OLTP transactions immediately. Instead, WS/SSE forwards pings to Location Service (L2), which overwrites Redis H3 cells in RAM with a 30-second TTL so offline couriers vanish automatically (L3). Live pins stream to Eater App in under 2 seconds (L6), while cold trails sink async to Cassandra and Kafka (L4–L5).',
      takeaway: 'Separate hot RAM state (Redis H3, 30s TTL) from cold telemetry (Cassandra) so GPS never touches MySQL.',
      nodeStates: {
        'eater-app': 'active',
        'api-gw': 'dimmed',
        'discovery-svc': 'dimmed',
        cloudfront: 'dimmed',
        elasticsearch: 'dimmed',
        'restaurant-tablet': 'dimmed',
        'order-saga': 'dimmed',
        stripe: 'dimmed',
        'order-db': 'dimmed',
        'ws-gw': 'active',
        dispatch: 'dimmed',
        'redis-h3': 'active',
        kafka: 'healthy',
        'courier-app': 'active',
        'location-eta': 'active',
        cassandra: 'healthy',
        'spark-ml': 'dimmed',
        's3-lake': 'dimmed',
        flink: 'dimmed',
      },
      nodeBadges: {
        'location-eta': { text: '250K WRITES/S', tone: 'rose' },
        'redis-h3': { text: 'TTL 30S RAM', tone: 'emerald' },
        'eater-app': { text: 'LIVE PIN <2S', tone: 'emerald' },
      },
      activeEdges: ['e-l1', 'e-l2', 'e-l3', 'e-l4', 'e-l5', 'e-l6'],
      packets: [
        { id: 'p-l1', edgeId: 'e-l1', label: 'L1 GPS / 4s', tone: 'zinc', durationSec: 0.9 },
        { id: 'p-l2', edgeId: 'e-l2', label: 'L2 Map-Match', tone: 'zinc', durationSec: 0.9, delaySec: 0.25 },
        { id: 'p-l3', edgeId: 'e-l3', label: 'L3 30s TTL', tone: 'emerald', durationSec: 0.9, delaySec: 0.5 },
        { id: 'p-l6', edgeId: 'e-l6', label: 'L6 Pin <2s', tone: 'emerald', durationSec: 1.0, delaySec: 0.75 },
      ],
      metrics: [
        { label: 'GPS Ingest', value: '250K/s', delta: '1M Couriers / 4s', trend: 'warn' },
        { label: 'Redis TTL', value: '30 sec', delta: 'Auto-Expire', trend: 'good' },
        { label: 'Map Latency', value: '< 2 sec', delta: 'WS/SSE Stream', trend: 'good' },
        { label: 'Cold Store', value: 'Cassandra', delta: 'Off Hot Path', trend: 'good' },
      ],
    },
    {
      id: 'ue-surge-ml-resilience',
      stepNumber: 6,
      flowId: 'analytics',
      title: '6. Flink surge, busy-mode & Spark ML retraining (A1–A4)',
      reelCaption: 'Flink throttles overloaded kitchens while Spark retrains ETA models.',
      reelDurationSec: 5,
      explanation:
        'During a 5x rainy dinner surge, demand outstrips couriers and slow kitchens queue 40 tickets. Flink consumes order-events and courier-locations per H3 cell (A1) in sliding windows, pushing dynamic surge fees and busy-mode kitchen throttling directly into Elasticsearch (A2). Meanwhile, Kafka archives raw streams to S3 Data Lake (A3) so Spark + SageMaker retrain prep-time, travel ETA, and ranking models (A4).',
      takeaway: 'Real-time Flink busy-mode sheds dinner-peak overload before kitchens miss SLAs or bipartite solvers stall.',
      nodeStates: {
        'eater-app': 'healthy',
        'api-gw': 'healthy',
        'discovery-svc': 'healthy',
        cloudfront: 'healthy',
        elasticsearch: 'active',
        'restaurant-tablet': 'healthy',
        'order-saga': 'healthy',
        stripe: 'healthy',
        'order-db': 'healthy',
        'ws-gw': 'healthy',
        dispatch: 'healthy',
        'redis-h3': 'healthy',
        kafka: 'active',
        'courier-app': 'healthy',
        'location-eta': 'healthy',
        cassandra: 'healthy',
        'spark-ml': 'active',
        's3-lake': 'active',
        flink: 'active',
      },
      nodeBadges: {
        flink: { text: 'BUSY-MODE + SURGE', tone: 'amber' },
        's3-lake': { text: 'PARQUET LAKE', tone: 'blue' },
        'spark-ml': { text: 'ETA RETRAIN', tone: 'blue' },
      },
      activeEdges: ['e-a1', 'e-a2', 'e-a3', 'e-a4'],
      packets: [
        { id: 'p-a1', edgeId: 'e-a1', label: 'A1 H3 Ratios', tone: 'amber', durationSec: 1.0 },
        { id: 'p-a2', edgeId: 'e-a2', label: 'A2 Surge/Busy', tone: 'amber', durationSec: 1.1, delaySec: 0.35 },
        { id: 'p-a3', edgeId: 'e-a3', label: 'A3 Archive', tone: 'blue', durationSec: 1.0, delaySec: 0.65 },
        { id: 'p-a4', edgeId: 'e-a4', label: 'A4 Train ETA', tone: 'blue', durationSec: 1.0, delaySec: 0.95 },
      ],
      metrics: [
        { label: 'Surge Scale', value: '5x Peak', delta: 'City-Cell Isolated', trend: 'good' },
        { label: 'Load Shed', value: 'Busy-Mode', delta: 'Throttle Kitchens', trend: 'good' },
        { label: 'Lake Sink', value: 'S3 Parquet', delta: 'Hourly Batches', trend: 'good' },
        { label: 'ML Loop', value: 'Prep + ETA', delta: 'Spark + SageMaker', trend: 'good' },
      ],
    },
  ],
  deepDive: [
    {
      id: 'h3-saga-bipartite',
      heading: 'Uber H3 Indexing, Temporal Order Saga & Bipartite Dispatch',
      paragraphs: [
        'Geohashes distort cell area by latitude and break near boundaries. Uber H3 res-9 (~0.1 km²) tiles cities into uniform hexagons with six equidistant neighbors. Indexing kitchens in Elasticsearch and couriers in Redis H3 turns radius scans into O(1) k-ring lookups.',
        'Deliveries span 30 to 60 minutes across three actors. Temporal Order Saga tracks an explicit FSM (PLACED through DONE) with durable timers. If a kitchen misses the 5-minute accept window, Temporal auto-cancels, voids the Stripe auth hold, and alerts the eater.',
        'Greedy nearest assignment dispatches drivers too early, leaving them idle while food cools. Waiting near prep-ready time and batching every 5 seconds turns dispatch into bipartite matching, lowering global ETA and enabling order stacking.',
      ],
      bulletPoints: [
        {
          title: 'Auth Now, Capture Later',
          detail: 'Stripe pre-auth avoids refund delays on 86ed edits, cancels, or tips. Final capture runs on DELIVERED.',
        },
        {
          title: 'Mega-City Sharding',
          detail: 'Partition 5x peaks by H3 res-6 sub-regions so every 5-second bipartite solve finishes under 500 ms.',
        },
      ],
      codeSnippet: {
        language: 'go',
        title: 'Temporal Order Saga: Auth Hold, 5-Min Kitchen Timer & Capture (Go)',
        code: `func OrderSagaWorkflow(ctx workflow.Context, req OrderReq) error {
    // 1. Pre-authorize card using client idempotency key (never capture yet)
    authID, err := authorizeStripe(ctx, req.IdempotencyKey, req.EstimatedCents)
    if err != nil {
        return err
    }
    if err := persistOrderAndLedger(ctx, req.OrderID, "PLACED", authID); err != nil {
        return voidStripeAuth(ctx, authID, req.IdempotencyKey+":void")
    }

    // 2. Push ticket alert & wait up to 5 minutes for Restaurant Tablet acceptance
    acceptCh := workflow.GetSignalChannel(ctx, "restaurant-accepted")
    timerCtx, cancelTimer := workflow.WithCancel(ctx)
    timer := workflow.NewTimer(timerCtx, 5*time.Minute)
    var accepted AcceptSignal
    timedOut := false

    sel := workflow.NewSelector(ctx)
    sel.AddReceive(acceptCh, func(c workflow.ReceiveChannel, _ bool) {
        c.Receive(ctx, &accepted)
        cancelTimer()
    })
    sel.AddFuture(timer, func(workflow.Future) { timedOut = true })
    sel.Select(ctx)

    if timedOut {
        _ = voidStripeAuth(ctx, authID, req.IdempotencyKey+":timeout-void")
        return updateOrderState(ctx, req.OrderID, "AUTO_CANCELLED")
    }

    // 3. Sleep until JIT window near predicted prep-ready time, then signal Dispatch
    _ = workflow.Sleep(ctx, jitLeadDuration(accepted.PrepMinutes))
    _ = signalBipartiteDispatch(ctx, req.OrderID, req.PickupH3)
    awaitDeliverySignal(ctx)

    // 4. Capture final total (edits + tip) & settle 3-way double-entry ledger
    return captureAndSplitLedger(ctx, req.OrderID, authID)
}`,
      },
      infographic: {
        src: '/assets/hld/design-uber-eats-dispatch-infographic.png',
        alt: 'Uber Eats deep-dive infographic illustrating Uber H3 res-9 hexagonal k-ring grid with uniform neighbors, Temporal Order Saga finite state machine from PLACED to DONE with 5-minute auto-cancel and Stripe auth-then-capture, greedy nearest versus 5-second batched bipartite matching, and 250K GPS/s dual-path storage splitting Redis H3 30s TTL hot RAM from Cassandra and S3 cold history',
        caption:
          'Deep dive: H3 res-9 uniform hex k-rings, Temporal FSM + 5-min auto-cancel timer, batched bipartite matching vs greedy, and hot/cold 250K GPS/s routing.',
        width: 1344,
        height: 756,
      },
    },
    {
      id: 'gps-firehose-dual-path',
      heading: 'Handling 250K GPS Writes/s Without Melting MySQL',
      paragraphs: [
        'One million couriers pinging every 4 seconds create 250K writes/s, over 400x peak order volume (~600/s). Sending GPS to MySQL exhausts buffer pools and locks checkout transactions.',
        'Location Service writes hot positions to city-sharded Redis H3 with a 30 s TTL so offline couriers expire automatically. WS/SSE pushes <2s pins to eaters while Kafka sinks cold trails async to Cassandra.',
      ],
      bulletPoints: [
        {
          title: 'Tunnel Gaps',
          detail: 'Redis keeps the last H3 cell until 30 s TTL expiry while phones buffer and replay missed pings.',
        },
        {
          title: 'Atomic Courier Locks',
          detail: 'Dispatch takes a short Redis lease on courier_id so parallel solvers never double-book.',
        },
      ],
    },
    {
      id: 'flink-surge-and-ml',
      heading: 'City-Sharded Cells, Flink Busy-Mode & ML ETA Loop',
      paragraphs: [
        'City-sharded cells isolate 5x local dinner peaks. Flink sliding windows compare orders to online couriers per H3 cell, pushing surge fees and busy-mode kitchen throttling into Elasticsearch.',
        'Kafka archives order-events and courier-locations to S3 Data Lake Parquet files. Spark and SageMaker retrain prep-time, travel ETA, and ranking models continuously.',
      ],
    },
  ],
  capacityMath: {
    heading: 'Capacity Estimates (10M Orders/Day · 250K GPS/s)',
    scenario: 'Size peak orders, live GPS writes, browse QPS, and latency SLAs.',
    assumptions: [
      '10M orders/day globally with a 5x dinner-peak multiplier',
      '1M active couriers sending 1 GPS update every 4 seconds',
      '~100K browse QPS behind CloudFront CDN, Redis, and Elasticsearch',
      'SLAs: order p99 < 500 ms, dispatch ~5 s, live pin < 2 s',
    ],
    calculations: [
      {
        label: 'Average Order Rate',
        formula: '10M / 86,400 s',
        result: '~115 orders/s',
      },
      {
        label: 'Dinner-Peak Orders',
        formula: '115 × 5x surge',
        result: '~600 orders/s',
      },
      {
        label: 'Live GPS Write Load',
        formula: '1M couriers / 4 s',
        result: '~250K writes/s',
      },
      {
        label: 'Redis Live RAM (Est.)',
        formula: '1M × ~250 B entry',
        result: '~250 MB / cluster',
      },
    ],
    conclusion:
      'GPS writes exceed peak orders by 400x, requiring Redis H3 RAM separation with sub-millisecond k-ring lookups.',
  },
  comparison: {
    heading: 'Trade-Offs: What We Chose and Why',
    summary: 'Five trade-offs behind resilient 3-sided delivery platforms.',
    columns: ['Decision', 'Chosen', 'Over', 'Why'],
    rows: [
      [
        'Dispatch algorithm',
        'Batched bipartite (~5s)',
        'Greedy nearest courier',
        'Lowers global ETA and enables order stacking; adds ~5 s batching latency.',
      ],
      [
        'Live GPS storage',
        'Redis H3 geo index',
        'Write GPS to SQL DB',
        'Absorbs 250K writes/s in RAM with 30 s TTL; cold history lives in Cassandra.',
      ],
      [
        'Order orchestration',
        'Temporal Saga engine',
        'Hand-rolled DB state',
        'Built-in durable 5-min timers, retries, and compensations; extra infra to operate.',
      ],
      [
        'Payment timing',
        'Auth now, capture later',
        'Immediate charge',
        'Clean cancellations, 86ed edits, and tip adjustments; auth holds can expire.',
      ],
      [
        'Fault isolation',
        'City-sharded cells',
        'Single global cluster',
        'Low latency and blast-radius containment; cross-region BI requires S3 data lake.',
      ],
    ],
  },
  cheatSheet: {
    whenToUse: [
      '3-sided physical marketplaces balancing real-time actors with kitchen/travel delays.',
      'High-frequency moving-entity workloads needing O(1) k-ring proximity queries.',
      'Multi-step orders spanning 30–60 minutes with timers, voids, and split payouts.',
    ],
    whenToAvoid: [
      'Simple CRUD storefronts with scheduled next-day shipping and no live dispatch.',
      'Single-region tools where city-cell sharding and Temporal add needless complexity.',
    ],
    keyNumbers: [
      { label: 'Order volume', value: '10M/day (~600/s peak)' },
      { label: 'GPS firehose', value: '250K writes/s (4s)' },
      { label: 'Discovery QPS', value: '~100K QPS (CDN+ES)' },
      { label: 'H3 res-9 cell', value: '~0.1 km² hex' },
      { label: 'Dispatch batch', value: '~5 s bipartite' },
      { label: 'SLAs', value: '500ms order · <2s pin' },
    ],
    commonMistakes: [
      'Writing 250K GPS pings/s into MySQL alongside order commits and ledger rows.',
      'Dispatching couriers immediately on checkout instead of Just-In-Time before food finishes.',
      'Charging cards immediately at checkout rather than auth hold plus delivery capture.',
    ],
  },
  quiz: [
    {
      id: 'q1-h3-vs-geohash',
      prompt:
        'Why do platforms like Uber Eats favor Uber H3 res-9 hexagons over rectangular geohashes for courier k-ring search and surge pricing?',
      options: [
        'H3 encrypts GPS coordinates automatically before storing them in Cassandra',
        'Hexagons give uniform neighbor distances without corner distortion or edge jumps',
        'Geohashes cannot be stored as string keys inside Elasticsearch or Redis',
        'H3 removes the need to track courier TTL expiry inside Redis memory',
      ],
      correctIndex: 1,
      explanation:
        'Every H3 hexagon shares an edge with six equidistant neighbors, eliminating the diagonal corner distortion of rectangular geohash cells and keeping k-ring queries and surge heatmaps spatially fair.',
    },
    {
      id: 'q2-jit-bipartite',
      prompt:
        'Why does Uber Eats wait near predicted prep-ready time and solve a 5-second bipartite matching batch instead of assigning the nearest courier at checkout?',
      options: [
        'Bipartite matching lets MySQL store GPS coordinates without using Redis',
        'Stripe prohibits pre-authorizing cards until a courier reaches the kitchen',
        'It cuts courier counter wait time, keeps food warm, lowers global ETA, and allows stacking',
        'Kafka drops order-events if a courier accepts before the 5-minute timer',
      ],
      correctIndex: 2,
      explanation:
        'Greedy checkout dispatch makes drivers idle while food cooks. JIT 5-second bipartite matching minimizes global pickup ETA across all pending orders and unlocks multi-order route stacking.',
    },
    {
      id: 'q3-auth-capture',
      prompt:
        'What is the main operational reason Uber Eats uses Stripe pre-authorization at checkout and captures payment on DELIVERED?',
      options: [
        'It eliminates the need for a client idempotency key during checkout',
        'Cancellations, 86ed item edits, and post-delivery tips settle cleanly via void or final capture',
        'Pre-authorization completely removes the 5-minute restaurant acceptance timer',
        'It allows Flink to calculate surge fees directly inside Stripe Connect',
      ],
      correctIndex: 1,
      explanation:
        'Authorizing first lets Temporal void holds cleanly on 5-minute kitchen timeouts or adjust totals for sold-out items and tips before executing one final capture and double-entry split.',
    },
  ],
  faqs: [
    {
      question: 'How does Uber H3 hexagonal indexing outperform geohash and SQL radius scans?',
      answer:
        'Uber H3 res-9 (~0.1 km²) tiles cities into hexagons with six equidistant neighbors, avoiding the corner distortion of rectangular geohashes. Storing H3 cell IDs in Elasticsearch and Redis turns expensive SQL radius scans into O(1) k-ring lookups.',
    },
    {
      question: 'Why does Uber Eats use Just-In-Time batched bipartite matching instead of greedy nearest-courier dispatch?',
      answer:
        'Greedy checkout matching makes drivers idle at counters and creates suboptimal global routes. Waiting until near prep-ready time and solving a 5-second bipartite batch cuts food wait, lowers global ETA, and enables multi-order stacking.',
    },
    {
      question: 'How does Temporal coordinate the order saga, 5-minute restaurant timer, and split-settlement ledger?',
      answer:
        'Temporal runs each order as a durable FSM (PLACED to DONE) keyed by idempotency key. It arms a 5-minute timer for kitchen acceptance, auto-cancels and voids auth if ignored, triggers JIT dispatch, and settles the MySQL double-entry ledger on delivery.',
    },
    {
      question: 'Why authorize payment at checkout and capture on delivery instead of charging immediately?',
      answer:
        'An authorization hold reserves estimated funds without settling immediately. If a restaurant cancels, an item is 86ed, or the eater adds a post-delivery tip, Uber Eats voids or captures the exact final amount without messy refund delays.',
    },
    {
      question: 'How do you ingest 250K courier GPS pings per second without melting MySQL?',
      answer:
        'Route 4-second GPS pings through WS/SSE into Location Service, overwriting city-sharded Redis H3 hashes with a 30-second TTL for hot tracking (<2s live pin). Sink cold trails asynchronously via Kafka to Cassandra, keeping MySQL strictly for orders and ledger rows.',
    },
    {
      question: 'How do Flink busy-mode throttling and dynamic surge protect cities during 5x dinner peaks?',
      answer:
        'Flink consumes order-events and courier-locations from Kafka per H3 cell in sliding windows. When demand spikes past courier supply or kitchen capacity, it pushes dynamic surge fees and busy-mode flags to Elasticsearch while S3 archives data for Spark + SageMaker retraining.',
    },
  ],
  relatedSlugs: [
    'kafka-architecture-partitions',
    'design-realtime-chat-system',
    'design-webhook-delivery',
  ],
};
