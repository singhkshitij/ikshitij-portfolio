import type { HldLesson } from '../types';

export const consistentHashingLesson: HldLesson = {
  slug: 'consistent-hashing',
  lessonNumber: 6,
  moduleId: 'scaling',
  title: 'Consistent Hashing Explained Visually',
  subtitle:
    'Why modulo hashing collapses when a cache node dies, and how hash rings with virtual nodes bound rebalancing to 1/N.',
  difficulty: 'Intermediate',
  summary:
    'See how consistent hashing fixes modulo cache wipeouts. Trace clockwise hash ring lookups, watch rebalancing when a Redis shard crashes, and compare virtual nodes, Rendezvous Hashing, and Redis hash slots.',
  seo: {
    metaTitle: 'Consistent Hashing Explained Visually: HLD Lesson | Kshitij',
    metaDescription:
      'Animated visual guide to Consistent Hashing, Hash Rings, Virtual Nodes, and Rendezvous Hashing. See why modulo hashing fails and how Redis and DynamoDB scale.',
    primaryKeyword: 'consistent hashing',
    secondaryKeywords: [
      'consistent hashing system design',
      'consistent hashing virtual nodes',
      'hash ring system design',
      'consistent hashing vs rendezvous hashing',
      'consistent hashing hot key celebrity problem',
    ],
    publishedAt: '2026-12-03',
    updatedAt: '2026-12-03',
    readingTimeMinutes: 7,
  },
  infographic: {
    src: '/assets/hld/consistent-hashing-infographic.webp',
    alt: 'Consistent hashing architecture infographic comparing Modulo Hashing (75% keys remapped when node S1 fails) against a Consistent Hash Ring with virtual nodes where only 1/N (25%) of keys move clockwise to S2',
    caption: 'Modulo hashing vs. Consistent Hash Ring with virtual nodes when server S1 goes offline.',
    width: 1376,
    height: 768,
  },
  reel: {
    hook: 'Why One Dead Redis Node Crashes Your Entire DB',
    tag: 'HLD VISUAL · 06',
    cta: 'Interactive Hash Ring at ikshitij.com/hld',
    accent: 'blue',
  },
  diagram: {
    ariaTitle: 'Animated consistent hashing architecture and hash ring diagram',
    ariaDescription:
      'Visual diagram comparing modulo hashing across cache shards with a circular consistent hash ring, showing clockwise key routing, node removal impact, and virtual nodes.',
    zones: [
      {
        id: 'router-zone',
        label: 'REQUEST ROUTING',
        x: 24,
        y: 36,
        width: 246,
        height: 428,
        reel: { x: 24, y: 20, width: 492, height: 112 },
        tone: 'blue',
      },
      {
        id: 'ring-zone',
        label: 'HASH RING SPACE (0 → 2³²-1)',
        x: 300,
        y: 36,
        width: 390,
        height: 428,
        reel: { x: 24, y: 152, width: 492, height: 320 },
        tone: 'emerald',
      },
      {
        id: 'fallback-zone',
        label: 'ORIGIN FALLBACK',
        x: 718,
        y: 36,
        width: 218,
        height: 428,
        reel: { x: 24, y: 492, width: 492, height: 106 },
        tone: 'amber',
      },
    ],
    nodes: [
      {
        id: 'router',
        label: 'Hash Router',
        sublabel: 'App / Envoy Proxy',
        icon: 'load-balancer',
        pos: { x: 147, y: 165 },
        reelPos: { x: 145, y: 78 },
        inspector: {
          role: 'Hashes the key (MurmurHash3, xxHash, or CRC32) and picks the owning shard.',
          examples: ['Envoy Ring Hash', 'Redis Cluster Client', 'Memcached Ketama'],
          bottleneck: 'Stale cluster maps across routers cause split-brain misses during node changes.',
          scalingTip: 'Sync membership changes via gossip or etcd/ZooKeeper watch streams.',
        },
      },
      {
        id: 'clients',
        label: 'API Traffic',
        sublabel: '40K Key Lookups/s',
        icon: 'server',
        pos: { x: 147, y: 345 },
        reelPos: { x: 395, y: 78 },
        inspector: {
          role: 'Stateless backend services reading sessions, SKUs, or feature flags by key.',
          examples: ['Catalog Service', 'Session Service', 'Pricing API'],
          bottleneck: 'One viral key (celebrity problem) still saturates a single shard regardless of hash balance.',
          scalingTip: 'Combine consistent hashing with a tiny L1 in-process LRU cache for hot keys.',
        },
      },
      {
        id: 'shard-a',
        label: 'Cache Node A',
        sublabel: 'Ring @ 30°',
        icon: 'cache',
        pos: { x: 827, y: 125 },
        reelPos: { x: 120, y: 546 },
        inspector: {
          role: 'Holds keys whose hashes fall in the arc right before Node A (or its virtual nodes).',
          examples: ['Redis Shard 01', 'Memcached Node A'],
          bottleneck: 'Memory evictions spike if a neighbor crashes and dumps its keys here.',
          scalingTip: 'Keep 30–40% RAM headroom per node to absorb failover cleanly.',
        },
      },
      {
        id: 'shard-b',
        label: 'Cache Node B',
        sublabel: 'Ring @ 150°',
        icon: 'cache',
        pos: { x: 827, y: 255 },
        reelPos: { x: 270, y: 546 },
        inspector: {
          role: 'Serves keys mapped between Node A and Node B on the hash ring.',
          examples: ['Redis Shard 02', 'Memcached Node B'],
          bottleneck: 'If Node B dies, its keys walk clockwise to the next live server.',
          scalingTip: 'Virtual nodes spread Node B’s failed traffic across all survivors, not one neighbor.',
        },
      },
      {
        id: 'db',
        label: 'Primary DB',
        sublabel: 'Miss Fallback',
        icon: 'database',
        pos: { x: 827, y: 385 },
        reelPos: { x: 420, y: 546 },
        inspector: {
          role: 'Queried whenever a key moves to a cold cache shard and misses.',
          examples: ['PostgreSQL', 'MySQL', 'DynamoDB'],
          bottleneck: 'A 75% modulo remap floods the DB with misses all at once and knocks it offline.',
          scalingTip: 'Consistent hashing caps rebalancing to K/N keys so DB load stays manageable.',
        },
      },
    ],
    edges: [
      { id: 'clients-router', from: 'clients', to: 'router', label: 'hash(key)', curve: 0, reelCurve: 0 },
      { id: 'router-a', from: 'router', to: 'shard-a', label: 'Node A', style: 'dashed', curve: -95, reelCurve: -25 },
      { id: 'router-b', from: 'router', to: 'shard-b', label: 'Node B', style: 'dashed', curve: 0, reelCurve: 0 },
      { id: 'router-db', from: 'router', to: 'db', label: 'Miss Flood', style: 'dashed', curve: 95, reelCurve: 25 },
    ],
  },
  steps: [
    {
      id: 'ch-modulo-problem',
      stepNumber: 1,
      title: '1. Why modulo hashing (hash % N) breaks on node failure',
      reelCaption: 'With hash(key) % 4, losing 1 server remaps ~75% of all keys.',
      reelDurationSec: 5,
      explanation:
        'Say you split 10M keys across 4 cache nodes with modulo hashing: hash(key) % 4. Server S1 dies, so N drops from 4 to 3. Almost every key now computes a different remainder (~75% move). Millions of lookups miss at once and crush your Primary DB.',
      takeaway: 'Modulo hashing ties every key’s location directly to N. Change N by one and the whole map scrambles.',
      nodeStates: {
        clients: 'active',
        router: 'warning',
        'shard-a': 'warning',
        'shard-b': 'error',
        db: 'error',
      },
      nodeBadges: {
        router: { text: 'hash % 3 ❌', tone: 'rose' },
        'shard-b': { text: 'CRASHED', tone: 'rose' },
        db: { text: '75% MISS FLOOD', tone: 'rose' },
      },
      activeEdges: ['clients-router', 'router-db'],
      packets: [
        { id: 'p-m1', edgeId: 'clients-router', label: '40K req/s', tone: 'amber', durationSec: 1.4 },
        { id: 'p-m2', edgeId: 'router-db', label: '30K DB MISS/s', tone: 'rose', durationSec: 1.5, delaySec: 0.4 },
      ],
      metrics: [
        { label: 'Keys Remapped', value: '75.0%', delta: 'Catastrophic', trend: 'bad' },
        { label: 'Cache Hit Rate', value: '24.8%', delta: '-71% drop', trend: 'bad' },
        { label: 'DB CPU Load', value: '99%', delta: 'Outage Risk', trend: 'bad' },
        { label: 'Formula', value: 'hash % N', delta: 'N: 4 → 3', trend: 'bad' },
      ],
      ringOverlay: {
        centerX: 495,
        centerY: 255,
        radius: 122,
        reelCenterX: 270,
        reelCenterY: 316,
        reelRadius: 102,
        items: [
          { id: 'n-a', label: 'S0', angleDeg: 0, tone: 'amber', kind: 'server' },
          { id: 'n-b', label: 'S1 ✕', angleDeg: 90, tone: 'rose', isFailed: true, kind: 'server' },
          { id: 'n-c', label: 'S2', angleDeg: 180, tone: 'amber', kind: 'server' },
          { id: 'n-d', label: 'S3', angleDeg: 270, tone: 'amber', kind: 'server' },
          { id: 'k1', label: 'K1', angleDeg: 40, tone: 'rose', kind: 'key' },
          { id: 'k2', label: 'K2', angleDeg: 140, tone: 'rose', kind: 'key' },
          { id: 'k3', label: 'K3', angleDeg: 230, tone: 'rose', kind: 'key' },
          { id: 'k4', label: 'K4', angleDeg: 320, tone: 'rose', kind: 'key' },
        ],
      },
    },
    {
      id: 'ch-hash-ring',
      stepNumber: 2,
      title: '2. Place both servers and keys on a circular hash ring',
      reelCaption: 'Consistent hashing places servers and keys on a 0 to 2³² circle.',
      reelDurationSec: 5,
      explanation:
        'Consistent hashing bends the 32-bit hash space (0 to 2³² - 1) into a circular hash ring. You hash each server’s ID onto the ring (S0 at 30°, S1 at 120°, S2 at 210°, S3 at 300°), then hash every data key onto the same circle with the same hash function.',
      takeaway: 'Because server positions do not depend on N, adding or removing one node does not move unrelated servers.',
      nodeStates: {
        clients: 'active',
        router: 'active',
        'shard-a': 'healthy',
        'shard-b': 'healthy',
        db: 'dimmed',
      },
      nodeBadges: {
        router: { text: 'RING LOOKUP', tone: 'emerald' },
      },
      activeEdges: ['clients-router'],
      packets: [
        { id: 'p-r1', edgeId: 'clients-router', label: 'hash("sku-9")', tone: 'emerald', durationSec: 1.6 },
      ],
      metrics: [
        { label: 'Hash Space', value: '0 to 2³²-1', delta: 'Ring Topology', trend: 'good' },
        { label: 'Lookup Cost', value: 'O(log N)', delta: 'Binary Search', trend: 'good' },
        { label: 'Cache Hit Rate', value: '96.5%', delta: 'Stable', trend: 'good' },
        { label: 'DB Load', value: '12%', delta: 'Protected', trend: 'good' },
      ],
      ringOverlay: {
        centerX: 495,
        centerY: 255,
        radius: 122,
        reelCenterX: 270,
        reelCenterY: 316,
        reelRadius: 102,
        items: [
          { id: 'n-a', label: 'S0', angleDeg: 30, tone: 'emerald', kind: 'server' },
          { id: 'n-b', label: 'S1', angleDeg: 120, tone: 'blue', kind: 'server' },
          { id: 'n-c', label: 'S2', angleDeg: 210, tone: 'amber', kind: 'server' },
          { id: 'n-d', label: 'S3', angleDeg: 300, tone: 'emerald', kind: 'server' },
          { id: 'k1', label: 'K1', angleDeg: 75, tone: 'blue', kind: 'key' },
          { id: 'k2', label: 'K2', angleDeg: 255, tone: 'emerald', kind: 'key' },
        ],
      },
    },
    {
      id: 'ch-clockwise-walk',
      stepNumber: 3,
      title: '3. Walk clockwise from the key to its owning server',
      reelCaption: 'To locate any key, walk clockwise to the first server.',
      reelDurationSec: 4.5,
      explanation:
        'Key K1 hashes to 75°. Walking clockwise hits S1 at 120°, so S1 owns K1. Key K2 at 255° walks clockwise to S3 at 300°. In code, servers sit in a sorted array so finding the first point >= hash(key) is a fast O(log N) binary search.',
      takeaway: 'Every key belongs to the first server encountered clockwise around the hash ring.',
      nodeStates: {
        clients: 'healthy',
        router: 'active',
        'shard-a': 'idle',
        'shard-b': 'active',
        db: 'dimmed',
      },
      nodeBadges: {
        'shard-b': { text: 'OWNS K1', tone: 'blue' },
      },
      activeEdges: ['clients-router', 'router-b'],
      packets: [
        { id: 'p-cw1', edgeId: 'clients-router', label: 'K1 @ 75°', tone: 'blue', durationSec: 1.4 },
        { id: 'p-cw2', edgeId: 'router-b', label: 'Route → S1', tone: 'blue', durationSec: 1.5, delaySec: 0.5 },
      ],
      metrics: [
        { label: 'Key K1 Owner', value: 'Server S1', delta: '75° → 120° CW', trend: 'good' },
        { label: 'Key K2 Owner', value: 'Server S3', delta: '255° → 300° CW', trend: 'good' },
        { label: 'Routing Time', value: '<0.05 ms', delta: 'Binary Search', trend: 'good' },
        { label: 'Hit Rate', value: '96.8%', delta: 'Steady State', trend: 'good' },
      ],
      ringOverlay: {
        centerX: 495,
        centerY: 255,
        radius: 122,
        reelCenterX: 270,
        reelCenterY: 316,
        reelRadius: 102,
        items: [
          { id: 'n-a', label: 'S0', angleDeg: 30, tone: 'emerald', kind: 'server' },
          { id: 'n-b', label: 'S1', angleDeg: 120, tone: 'blue', kind: 'server' },
          { id: 'n-c', label: 'S2', angleDeg: 210, tone: 'amber', kind: 'server' },
          { id: 'n-d', label: 'S3', angleDeg: 300, tone: 'emerald', kind: 'server' },
          { id: 'k1', label: 'K1', angleDeg: 75, tone: 'blue', kind: 'key' },
          { id: 'k2', label: 'K2', angleDeg: 255, tone: 'emerald', kind: 'key' },
        ],
        activeArcs: [
          { fromDeg: 75, toDeg: 120, tone: 'blue', label: 'CW → S1' },
          { fromDeg: 255, toDeg: 300, tone: 'emerald', label: 'CW → S3' },
        ],
      },
    },
    {
      id: 'ch-node-failure',
      stepNumber: 4,
      title: '4. Server S1 crashes, and rebalancing moves only 1/N (25%) of keys',
      reelCaption: 'When S1 dies, only S1’s keys shift to S2. 75% stay cached.',
      reelDurationSec: 5,
      explanation:
        'When S1 at 120° goes down, K1 (at 75°) walks past the dead spot and lands on S2 at 210°. Keys on S0, S2, and S3 never move. Rebalancing affects only K/N (25%) of keys instead of 75%, keeping the Primary DB stable.',
      takeaway: 'Adding or losing a node moves roughly K/N keys on average, the theoretical minimum.',
      nodeStates: {
        clients: 'healthy',
        router: 'active',
        'shard-a': 'healthy',
        'shard-b': 'error',
        db: 'warning',
      },
      nodeBadges: {
        'shard-b': { text: 'OFFLINE', tone: 'rose' },
        db: { text: '25% WARMUP', tone: 'amber' },
      },
      activeEdges: ['clients-router', 'router-a'],
      packets: [
        { id: 'p-f1', edgeId: 'clients-router', label: 'K1 → S2', tone: 'amber', durationSec: 1.5 },
        { id: 'p-f2', edgeId: 'router-a', label: '75% UNAFFECTED', tone: 'emerald', durationSec: 1.5, delaySec: 0.4 },
      ],
      metrics: [
        { label: 'Keys Remapped', value: '25.0%', delta: 'vs 75% Modulo', trend: 'good' },
        { label: 'Cache Hit Rate', value: '72.4%', delta: 'Recovers Fast', trend: 'warn' },
        { label: 'DB CPU Load', value: '38%', delta: 'No Outage', trend: 'good' },
        { label: 'Failure Blast', value: '1/N Only', delta: 'Bounded', trend: 'good' },
      ],
      ringOverlay: {
        centerX: 495,
        centerY: 255,
        radius: 122,
        reelCenterX: 270,
        reelCenterY: 316,
        reelRadius: 102,
        items: [
          { id: 'n-a', label: 'S0', angleDeg: 30, tone: 'emerald', kind: 'server' },
          { id: 'n-b', label: 'S1 ✕', angleDeg: 120, tone: 'rose', isFailed: true, kind: 'server' },
          { id: 'n-c', label: 'S2', angleDeg: 210, tone: 'amber', kind: 'server' },
          { id: 'n-d', label: 'S3', angleDeg: 300, tone: 'emerald', kind: 'server' },
          { id: 'k1', label: 'K1', angleDeg: 75, tone: 'amber', kind: 'key' },
          { id: 'k2', label: 'K2', angleDeg: 255, tone: 'emerald', kind: 'key' },
        ],
        activeArcs: [
          { fromDeg: 75, toDeg: 210, tone: 'amber', label: 'Failover → S2' },
        ],
      },
    },
    {
      id: 'ch-virtual-nodes',
      stepNumber: 5,
      title: '5. Virtual nodes fix uneven arcs and hot-neighbor failover',
      reelCaption: 'Virtual nodes place 100+ points per server for even load.',
      reelDurationSec: 5.5,
      explanation:
        'A raw ring has two bugs: 4 random points create lopsided arcs, and when S1 dies, 100% of its load hits one neighbor (S2). Virtual nodes fix both. Each physical box gets 100–200 hashed points around the ring (A#1, A#2...), keeping standard deviation under 5% and spreading failure load across all survivors.',
      takeaway: 'Virtual nodes also handle mixed hardware: give a 64GB box 200 vNodes and a 32GB box 100.',
      nodeStates: {
        clients: 'healthy',
        router: 'healthy',
        'shard-a': 'healthy',
        'shard-b': 'healthy',
        db: 'dimmed',
      },
      nodeBadges: {
        router: { text: '150 vNodes/Srv', tone: 'emerald' },
        'shard-a': { text: '25.2% LOAD', tone: 'emerald' },
        'shard-b': { text: '24.8% LOAD', tone: 'emerald' },
      },
      activeEdges: ['clients-router', 'router-a', 'router-b'],
      packets: [
        { id: 'p-v1', edgeId: 'router-a', label: 'Balanced Arc', tone: 'emerald', durationSec: 1.5 },
        { id: 'p-v2', edgeId: 'router-b', label: 'Balanced Arc', tone: 'blue', durationSec: 1.5, delaySec: 0.5 },
      ],
      metrics: [
        { label: 'Load Std Dev', value: '±4.2%', delta: 'vs ±38% raw', trend: 'good' },
        { label: 'vNodes / Server', value: '150', delta: 'Sweet spot', trend: 'good' },
        { label: 'Failover Spread', value: 'All Nodes', delta: 'No Domino Crash', trend: 'good' },
        { label: 'Hardware Weight', value: 'Supported', delta: 'Proportional', trend: 'good' },
      ],
      ringOverlay: {
        centerX: 495,
        centerY: 255,
        radius: 122,
        reelCenterX: 270,
        reelCenterY: 316,
        reelRadius: 102,
        items: [
          { id: 'v-a1', label: 'A#1', angleDeg: 15, tone: 'emerald', isVirtual: true, kind: 'server' },
          { id: 'v-b1', label: 'B#1', angleDeg: 60, tone: 'blue', isVirtual: true, kind: 'server' },
          { id: 'v-c1', label: 'C#1', angleDeg: 105, tone: 'amber', isVirtual: true, kind: 'server' },
          { id: 'v-a2', label: 'A#2', angleDeg: 150, tone: 'emerald', isVirtual: true, kind: 'server' },
          { id: 'v-b2', label: 'B#2', angleDeg: 195, tone: 'blue', isVirtual: true, kind: 'server' },
          { id: 'v-c2', label: 'C#2', angleDeg: 240, tone: 'amber', isVirtual: true, kind: 'server' },
          { id: 'v-a3', label: 'A#3', angleDeg: 285, tone: 'emerald', isVirtual: true, kind: 'server' },
          { id: 'v-b3', label: 'B#3', angleDeg: 330, tone: 'blue', isVirtual: true, kind: 'server' },
        ],
      },
    },
  ],
  deepDive: [
    {
      id: 'how-it-works-in-code',
      heading: 'How a Consistent Hash Ring Looks in Real Code',
      paragraphs: [
        'Under the hood, a consistent hash ring is tiny: one sorted slice of uint32 hashes plus a map from each hash point back to a physical server name. Registering a server means hashing "redis-01#0" through "redis-01#149" with a fast, non-cryptographic hash like MurmurHash3, xxHash, or CRC32 (avoid slow SHA-1 or SHA-256).',
        'At request time, compute the key hash and binary-search the sorted slice. If the key hash is larger than the last entry, wrap around to index 0. The whole lookup runs in ~50 nanoseconds inside CPU cache.',
      ],
      codeSnippet: {
        language: 'go',
        title: 'Minimal Consistent Hash Ring Lookup in Go',
        code: `func (r *HashRing) GetNode(key string) string {
    h := crc32.ChecksumIEEE([]byte(key))
    idx := sort.Search(len(r.sortedHashes), func(i int) bool {
        return r.sortedHashes[i] >= h
    })
    if idx == len(r.sortedHashes) {
        idx = 0 // wrap around the ring
    }
    return r.vnodeToServer[r.sortedHashes[idx]]
}`,
      },
    },
    {
      id: 'real-world-variations',
      heading: 'How Production Systems Adapt Consistent Hashing',
      paragraphs: [
        'Most real infrastructure uses consistent hashing or a close cousin with practical tweaks:',
      ],
      bulletPoints: [
        {
          title: 'DynamoDB & Apache Cassandra (Clockwise Replication)',
          detail:
            'Each key is stored on the first R distinct physical servers clockwise, skipping repeated virtual nodes on the same machine or availability zone.',
        },
        {
          title: 'Redis Cluster (16,384 Hash Slots)',
          detail:
            'Redis maps keys via CRC16(key) % 16384 into fixed slots and assigns slot ranges to shards. Scaling migrates specific slots without rehashing untouched keys.',
        },
        {
          title: 'Envoy & NGINX (Sticky Sessions via Ring Hash / Maglev)',
          detail:
            'Edge proxies use consistent hashing for sticky sessions to stateful backends (WebSocket gateways or servers with warm local caches) with minimal churn during deploys.',
        },
        {
          title: 'Rendezvous Hashing (Highest Random Weight)',
          detail:
            'Scores every node using hash(key, node_id) and picks the highest score. Needs zero ring memory and handles weights cleanly, at O(N) lookup cost per request.',
        },
      ],
    },
    {
      id: 'hot-key-limit',
      heading: 'What Consistent Hashing Cannot Fix: The Celebrity / Hot-Key Problem',
      paragraphs: [
        'Virtual nodes balance the number of keys per shard, not requests per key. In the classic celebrity problem (or a flash-sale SKU getting 50,000 RPS), every request for that hot key hashes to the exact same point on the ring and melts one shard.',
        'Handle hot keys separately: put a 2–5 second in-process L1 LRU cache on your app servers, or salt hot read keys (sku#0..sku#9) across multiple shards.',
      ],
    },
  ],
  capacityMath: {
    heading: 'Virtual Nodes & Memory Sizing (20-Node Cache)',
    scenario:
      'You run a 20-node cache cluster storing 10 million objects and need to pick V (virtual nodes per server).',
    assumptions: [
      'Physical servers (N): 20',
      'Cached keys (K): 10,000,000',
      'Load standard deviation scales roughly as 1 / sqrt(V)',
      'Each ring entry uses ~16 bytes (uint32 hash + pointer)',
    ],
    calculations: [
      {
        label: 'Keys Moved on 1 Failure',
        formula: 'K / N = 10M / 20',
        result: '500K keys (5% vs 95% modulo)',
      },
      {
        label: 'Load Variance at V = 150',
        formula: '1 / sqrt(150) ≈ 0.08',
        result: '~5–8% spread across nodes',
      },
      {
        label: 'Router Ring RAM Footprint',
        formula: '20 × 150 × 16 bytes',
        result: '48 KB (fits in CPU L2 cache)',
      },
      {
        label: 'Lookup Comparisons',
        formula: 'log2(3,000)',
        result: '~12 comparisons (<50 ns)',
      },
    ],
    conclusion:
      '100–200 virtual nodes per server is the practical sweet spot: tight balance, <50KB table size, and sub-microsecond lookups.',
  },
  comparison: {
    heading: 'Modulo vs. Hash Ring vs. Rendezvous Hashing vs. Jump Hash',
    summary:
      'Pick the partitioning scheme based on cluster size, arbitrary node removal needs, and router memory.',
    columns: [
      'Strategy',
      'Keys Moved on Resize',
      'Lookup',
      'Memory',
      'Best Fit',
    ],
    rows: [
      [
        'Modulo (hash % N)',
        'Up to (N-1)/N (~95%)',
        'O(1)',
        'O(1)',
        'Fixed shard count that never changes',
      ],
      [
        'Consistent Ring + vNodes',
        '~K / N',
        'O(log(N × V))',
        'O(N × V) (~50KB)',
        'Memcached, Cassandra, Envoy routing',
      ],
      [
        'Rendezvous Hashing (HRW)',
        '~K / N (exact)',
        'O(N)',
        'Zero',
        'Small-to-medium clusters (<100 nodes) needing zero ring state',
      ],
      [
        'Hash Slots (Redis)',
        'Only migrated slots',
        'O(1) table lookup',
        '16,384 slots',
        'Managed cluster with explicit slot moves',
      ],
      [
        'Jump Consistent Hash',
        '~K / N (exact)',
        'O(ln N)',
        'Zero',
        'Numbered buckets 0..N-1 (no arbitrary removals)',
      ],
    ],
  },
  cheatSheet: {
    whenToUse: [
      'Distributed caches (Redis/Memcached) where scaling must not trigger DB miss storms.',
      'Partitioned NoSQL stores (Cassandra, DynamoDB) with clockwise replication.',
      'Sticky sessions in Envoy/NGINX for WebSocket gateways or servers with warm local caches.',
    ],
    whenToAvoid: [
      'Plain stateless HTTP pods where least-connections balancing is simpler and spreads load better.',
      'Trying to fix a single viral hot key or celebrity account (use L1 local cache or key salting instead).',
    ],
    keyNumbers: [
      { label: 'vNodes / server', value: '100 – 200' },
      { label: 'Modulo remap (4→3)', value: '~75% moved' },
      { label: 'Ring remap (N nodes)', value: '~1/N moved' },
      { label: 'Ring space', value: '0 to 2³² - 1' },
      { label: 'Lookup cost', value: 'O(log(N × V))' },
      { label: 'Redis Cluster slots', value: '16,384' },
    ],
    commonMistakes: [
      'Stopping at the basic ring and forgetting Virtual Nodes (uneven arcs + neighbor overload).',
      'Saying consistent hashing solves the celebrity hot-key problem.',
      'Using slow cryptographic hashes like SHA-256 instead of xxHash, MurmurHash3, or CRC32.',
    ],
  },
  quiz: [
    {
      id: 'q1-vnodes-failure',
      prompt:
        'A 10-node consistent hashing cache runs WITHOUT virtual nodes. One node crashes at peak traffic. What happens to the other 9?',
      options: [
        'Its keys split evenly across all 9 survivors (~11% each)',
        '100% of its keys dump onto one clockwise neighbor, doubling its load',
        '90% of cluster keys invalidate at once',
        'Keys split 50/50 between left and right neighbors',
      ],
      correctIndex: 1,
      explanation:
        'Without virtual nodes, each server owns one contiguous arc. When it dies, its entire arc merges into the single next clockwise server, risking a cascading crash. Virtual nodes spread that arc across all 9 survivors.',
    },
    {
      id: 'q2-hotkey',
      prompt:
        'One flash-sale key "iphone-17-pro" hits 80,000 RPS on a 16-node Redis cluster with 200 vNodes per shard. One shard CPU hits 100%. Why?',
      options: [
        '200 vNodes is too low; bumping to 2,000 will split that key across all shards',
        'A single key always hashes to one exact point on the ring, so one shard takes all 80K RPS',
        'CRC32 collides on keys containing hyphens',
        'Binary search in the router degraded to O(N)',
      ],
      correctIndex: 1,
      explanation:
        'Virtual nodes balance distinct keys, not traffic to one identical key. hash("iphone-17-pro") always lands on one point. Spread hot-key reads with an L1 in-process cache on app servers or salted read replicas.',
    },
  ],
  faqs: [
    {
      question: 'Why is consistent hashing better than modulo hashing (hash % N)?',
      answer:
        'With modulo hashing, losing or adding one server changes N and remaps up to (N-1)/N of all keys, flooding your database with cache misses. Consistent hashing limits rebalancing to roughly K/N keys.',
    },
    {
      question: 'What do virtual nodes do and how many should I pick?',
      answer:
        'Virtual nodes place each physical server at multiple points around the hash ring (like S1#0 to S1#149). This keeps key distribution even and spreads failover traffic across every survivor. 100 to 200 per server works well in production.',
    },
    {
      question: 'How does consistent hashing compare to Rendezvous Hashing?',
      answer:
        'Consistent hashing needs an O(N × V) ring table in memory and does O(log(N × V)) lookups. Rendezvous Hashing (Highest Random Weight) needs zero ring memory and computes hash(key, node) across all N nodes in O(N) time, making it great for smaller clusters.',
    },
    {
      question: 'Does Redis Cluster use consistent hashing?',
      answer:
        'Redis Cluster uses 16,384 fixed hash slots via CRC16(key) % 16384 and assigns slot ranges to master shards. Scaling migrates individual slots online without recalculating keys on untouched shards.',
    },
    {
      question: 'Does consistent hashing solve the celebrity or hot-key problem?',
      answer:
        'No. Every request for the same viral key hashes to the same shard regardless of virtual nodes. Handle hot keys with short-TTL local L1 caches on app servers or salted read copies.',
    },
  ],
  relatedSlugs: ['what-happens-when-you-type-a-url', 'design-a-rate-limiter'],
};
