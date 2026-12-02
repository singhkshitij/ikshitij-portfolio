import type { HldLesson } from '../types';

export const consistentHashingLesson: HldLesson = {
  slug: 'consistent-hashing',
  lessonNumber: 6,
  moduleId: 'scaling',
  title: 'Consistent Hashing Explained Visually',
  subtitle:
    'Why hash(key) % N collapses when a cache server dies — and how hash rings with virtual nodes keep key movement minimal.',
  difficulty: 'Intermediate',
  summary:
    'Master consistent hashing through an animated hash ring walkthrough. Compare naive modulo hashing against a 360-degree hash ring, observe what happens when a Redis shard crashes, and see how virtual nodes eliminate hot partitions in systems like DynamoDB, Cassandra, and Envoy.',
  seo: {
    metaTitle: 'Consistent Hashing Explained Visually: Animated HLD | Kshitij',
    metaDescription:
      'Step-by-step animated visual guide to Consistent Hashing, Hash Rings, and Virtual Nodes. Learn why hash(key) % N fails and how Redis, DynamoDB, and Cassandra scale.',
    primaryKeyword: 'consistent hashing explained',
    secondaryKeywords: [
      'consistent hashing virtual nodes',
      'hash ring system design',
      'modulo hashing cache invalidation',
      'distributed caching consistent hashing',
      'consistent hashing diagram animation',
    ],
    publishedAt: '2026-12-03',
    updatedAt: '2026-12-03',
    readingTimeMinutes: 10,
  },
  reel: {
    hook: 'Why One Dead Redis Node Crashes Your Entire DB',
    tag: 'HLD VISUAL · 06',
    cta: 'Explore the interactive Hash Ring at ikshitij.com/hld',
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
          role: 'Computes a deterministic hash (e.g., MurmurHash3 / xxHash / SHA-1) of the partition key and selects the target shard.',
          examples: ['Envoy Ring Hash', 'Redis Cluster Client', 'Memcached Ketama'],
          bottleneck: 'Stale cluster topology maps across routers cause split-brain cache misses during node transitions.',
          scalingTip: 'Propagate ring membership updates via gossip protocol or etcd/ZooKeeper watch streams.',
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
          role: 'Stateless backend services requesting user sessions, catalog items, or feature flags by key.',
          examples: ['Catalog Service', 'Session Service', 'Pricing Engine'],
          bottleneck: 'Skewed key access (celebrity items) can overwhelm a single partition regardless of hashing.',
          scalingTip: 'Pair consistent hashing with local L1 LRU caching or key-salting for top 0.1% hot keys.',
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
          role: 'Stores keys whose hash values fall in the counter-clockwise arc immediately preceding Node A (and its virtual nodes).',
          examples: ['Redis Shard 01', 'Memcached Node A'],
          bottleneck: 'RAM eviction spikes if an adjacent node dies and doubles this node’s assigned arc.',
          scalingTip: 'Provision 30–40% memory headroom per node so failover absorption never triggers OOM evictions.',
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
          role: 'Handles keys mapped between Node A and Node B on the hash ring.',
          examples: ['Redis Shard 02', 'Memcached Node B'],
          bottleneck: 'When Node B crashes, its keys immediately walk clockwise to the next live node.',
          scalingTip: 'With virtual nodes, Node B’s failed keys spread evenly across ALL surviving nodes instead of overloading one neighbor.',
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
          role: 'Source of truth queried whenever a cache key is remapped to a new server that has not warmed that key yet.',
          examples: ['PostgreSQL', 'MySQL', 'DynamoDB'],
          bottleneck: 'If 75%+ of keys remap simultaneously (modulo hashing), the sudden cache-miss flood can knock the DB offline.',
          scalingTip: 'Consistent hashing bounds remapping to K/N keys, turning a catastrophic stampede into a small manageable ripple.',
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
      title: 'Step 1: Why Naive Modulo Hashing (hash % N) Breaks',
      reelCaption: 'With hash(key) % 4, losing 1 server remaps ~75% of all keys.',
      reelDurationSec: 5,
      explanation:
        'Suppose you distribute 10 million cached keys across 4 servers using server = hash(key) % 4. Everything works smoothly until Server B crashes and N drops from 4 to 3. Now almost every key computes a completely different remainder under % 3 (~75% of keys move!). Millions of cache lookups suddenly miss and stampede your Primary Database all at once.',
      takeaway: 'Modulo hashing ties every single key’s location directly to the server count N — changing N breaks the whole map.',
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
      title: 'Step 2: Map Both Servers & Keys Onto a Circular Hash Ring',
      reelCaption: 'Consistent hashing places both servers and keys on a 0–2³² circle.',
      reelDurationSec: 5,
      explanation:
        'Consistent hashing decouples key placement from server count N. Imagine the full 32-bit hash space (0 to 2³² - 1) bent into a circle (the Hash Ring). Using the same hash function, we hash each Server’s IP/ID onto positions around the ring (S0 at 30°, S1 at 120°, S2 at 210°, S3 at 300°), then hash every incoming data key onto the exact same circle.',
      takeaway: 'When servers and keys share the same circular hash space, routing becomes a simple geometric lookup.',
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
      title: 'Step 3: Walk Clockwise to Find the Owning Server',
      reelCaption: 'To locate any key, simply walk clockwise to the first server.',
      reelDurationSec: 4.5,
      explanation:
        'To read or write key K1 (which hashes to 75°), the router walks clockwise along the ring until it hits the very first server: S1 at 120°. Likewise, key K2 at 255° walks clockwise to S3 at 300°. In code, servers are stored in a sorted array or balanced BST so finding the first server ≥ hash(key) takes fast O(log N) binary search.',
      takeaway: 'Every key belongs exclusively to the first server encountered moving clockwise around the ring.',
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
        { label: 'Routing Time', value: '<0.05 ms', delta: 'In-memory BST', trend: 'good' },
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
      title: 'Step 4: Server S1 Crashes — Only 1/N (25%) of Keys Move',
      reelCaption: 'When S1 dies, ONLY S1’s keys shift clockwise to S2. 75% stay cached!',
      reelDurationSec: 5,
      explanation:
        'Now watch what happens when Server S1 at 120° crashes. Key K1 (at 75°) continues walking clockwise past the dead spot and lands cleanly on S2 at 210°. Meanwhile, keys owned by S0, S2, and S3 do NOT move at all! Instead of a 75% global cache wipeout, only K/N (25%) of keys remap — keeping the Primary Database completely healthy.',
      takeaway: 'Adding or removing a server in consistent hashing relocates only ~K/N keys on average — the theoretical minimum.',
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
      title: 'Step 5: Virtual Nodes Fix Non-Uniform Skew & Hot Neighbors',
      reelCaption: 'Virtual nodes place 100+ points per server for near-perfect balance.',
      reelDurationSec: 5.5,
      explanation:
        'A basic ring still has two flaws: (1) With only 4 physical points, random hashes create uneven arcs — one server might get 45% of the ring! (2) When S1 dies, 100% of S1’s traffic dumps onto a single neighbor (S2), risking a domino crash. Virtual Nodes (vNodes) solve both: each physical machine gets 100–200 hashed positions interleaved around the ring (S0#1, S0#2, S1#1...). Standard deviation drops below 5%, and a dead node’s load spreads evenly across every surviving server.',
      takeaway: 'Virtual nodes also let you weight heterogeneous hardware: give a 64GB box 200 vNodes and a 32GB box 100 vNodes.',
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
        { label: 'vNodes / Server', value: '150', delta: 'Production sweet spot', trend: 'good' },
        { label: 'Failover Spread', value: 'All Nodes', delta: 'No Domino Crash', trend: 'good' },
        { label: 'Hardware Weight', value: 'Supported', delta: 'Proportional vNodes', trend: 'good' },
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
      id: 'how-consistent-hashing-works-under-the-hood',
      heading: 'How Consistent Hashing Actually Works in Production Code',
      paragraphs: [
        'Despite sounding abstract in textbooks, a production consistent hashing ring is remarkably compact to implement: a sorted array of 32-bit unsigned integers (uint32) paired with a map from hash point to physical server ID. Each server registers V virtual replicas by hashing strings like "redis-01#0" through "redis-01#149" using a fast, uniform, non-cryptographic hash such as MurmurHash3, xxHash64, or CRC32.',
        'At request time, routing a key takes one hash computation plus a binary search (sort.Search in Go or TreeMap.ceilingEntry in Java) over the sorted ring slice. If the key’s hash exceeds the largest point on the ring, the lookup wraps around to index 0 — completing the circle cleanly in nanoseconds.',
      ],
      codeSnippet: {
        language: 'go',
        title: 'Minimal Production Consistent Hash Ring Lookup in Go',
        code: `func (r *HashRing) GetNode(key string) string {
    h := crc32.ChecksumIEEE([]byte(key))
    // Binary search for the first vNode hash >= h
    idx := sort.Search(len(r.sortedHashes), func(i int) bool {
        return r.sortedHashes[i] >= h
    })
    // Wrap around the 2^32 ring boundary to index 0
    if idx == len(r.sortedHashes) {
        idx = 0
    }
    return r.vnodeToServer[r.sortedHashes[idx]]
}`,
      },
    },
    {
      id: 'where-real-systems-use-it',
      heading: 'Where Real Distributed Systems Use Consistent Hashing (and Variations)',
      paragraphs: [
        'Consistent hashing is one of the highest-leverage building blocks in modern infrastructure. Understanding the subtle variations used by major databases and proxies will elevate your system design answers far beyond textbook theory.',
      ],
      bulletPoints: [
        {
          title: 'Amazon DynamoDB & Apache Cassandra (Token Rings + Replication)',
          detail:
            'Both store data across a consistent hash ring and achieve durability by replicating each key to the next R distinct physical nodes clockwise (skipping duplicate virtual nodes belonging to the same machine or availability zone).',
        },
        {
          title: 'Redis Cluster (16,384 Fixed Hash Slots)',
          detail:
            'Instead of dynamic 2³² ring coordinates, Redis Cluster hashes keys using CRC16(key) % 16384 into fixed hash slots and assigns ranges of slots to shards. Rebalancing migrates individual slots online without changing the hashing function.',
        },
        {
          title: 'Envoy & NGINX (Maglev & Ring Hash Load Balancing)',
          detail:
            'Edge proxies use consistent hashing when routing to stateful backends (such as local-cache web servers or WebSocket gateways) so a given user_id sticks to the same backend pod with minimal churn during rolling deploys.',
        },
      ],
    },
    {
      id: 'hot-key-caveat',
      heading: 'The One Problem Consistent Hashing Does NOT Solve: Hot Keys',
      paragraphs: [
        'A classic senior-level follow-up question in interviews is: "If we add 500 virtual nodes per server, are we safe from traffic hotspots?" The honest answer is no. Virtual nodes balance the NUMBER of keys per server, not the REQUEST VOLUME per key.',
        'If a single celebrity profile or flash-sale SKU receives 50,000 RPS, all 50,000 requests hash to the exact same point on the ring and hammer one shard. Production systems fix hot keys by combining consistent hashing with either a tiny in-process L1 LRU cache (2–5 second TTL on app servers) or key-salting (splitting hot_sku into hot_sku#0..#9 across 10 shards for reads).',
      ],
    },
  ],
  capacityMath: {
    heading: 'Virtual Nodes vs. Ring Memory & Load Variance Math',
    scenario:
      'You operate a 20-node distributed Memcached/Redis cluster serving 10 million cached catalog objects. You want to pick the optimal number of virtual nodes (V) per physical server.',
    assumptions: [
      'Physical cache servers (N): 20',
      'Total cached keys (K): 10,000,000',
      'Standard deviation of load on a uniform ring scales roughly as 1 / sqrt(V)',
      'Each ring entry in Go/C++ memory consumes ~16 bytes (uint32 hash + pointer/index)',
    ],
    calculations: [
      {
        label: 'Keys Remapped on 1 Node Failure',
        formula: 'K / N = 10,000,000 / 20',
        result: '500,000 keys (5% instead of 95% with modulo!)',
      },
      {
        label: 'Load Standard Deviation at V = 150 vNodes',
        formula: '1 / sqrt(150) ≈ 0.081 (empirical ~5–8%)',
        result: '~5–8% variance across all 20 nodes',
      },
      {
        label: 'Total Ring Table Size in Router RAM',
        formula: '20 servers × 150 vNodes × 16 bytes',
        result: '48 KB (fits effortlessly inside CPU L1/L2 cache!)',
      },
      {
        label: 'Binary Search Comparisons per Request',
        formula: 'log2(20 × 150) = log2(3,000)',
        result: '~12 integer comparisons (<50 nanoseconds)',
      },
    ],
    conclusion:
      'Setting V between 100 and 200 virtual nodes per physical server hits the engineering sweet spot: sub-10% load variance, tiny <50KB memory footprint inside CPU L2 cache, and ~12-step binary search latency.',
  },
  comparison: {
    heading: 'Partitioning Strategies Compared: Modulo vs Consistent Ring vs Jump Hash',
    summary:
      'Different distributed systems choose different hashing algorithms depending on whether nodes are named arbitrarily or numbered sequentially.',
    columns: [
      'Algorithm',
      'Keys Moved on Resize',
      'Lookup Speed',
      'Memory Needed',
      'Best Production Fit',
    ],
    rows: [
      [
        'Modulo Hashing (hash % N)',
        '~((N-1)/N) — up to 95%',
        'O(1)',
        'O(1)',
        'Fixed static shard counts that never resize',
      ],
      [
        'Consistent Hashing + vNodes',
        '~K / N (Minimal)',
        'O(log(N × V))',
        'O(N × V) (~50KB)',
        'Dynamic caches (Memcached, Cassandra, Envoy)',
      ],
      [
        'Hash Slots (Redis Cluster)',
        'Only migrated slots',
        'O(1) slot lookup',
        '16,384 slot table',
        'Managed cluster control plane with explicit slot moves',
      ],
      [
        'Jump Consistent Hash',
        '~K / N (Exact)',
        'O(ln N)',
        'Zero (stateless)',
        'Numbered storage buckets 0..N-1 (no arbitrary removals)',
      ],
    ],
  },
  cheatSheet: {
    whenToUse: [
      'Distributed caches (Redis/Memcached) where scaling nodes up/down must not trigger database cache-miss storms.',
      'Partitioned NoSQL stores (Cassandra, DynamoDB) needing decentralized horizontal sharding and clockwise replication.',
      'Stateful L7 load balancing (WebSockets, sticky in-memory session caches) in Envoy or NGINX.',
    ],
    whenToAvoid: [
      'When you only need stateless round-robin load balancing across identical HTTP pods — simple least-connections is better.',
      'When you rely on consistent hashing alone to fix a single ultra-hot celebrity key — use L1 caching or key salting instead.',
    ],
    keyNumbers: [
      { label: 'Optimal vNodes / server', value: '100 – 200' },
      { label: 'Modulo remap on 4→3 nodes', value: '~75% keys moved' },
      { label: 'Consistent remap on N nodes', value: '~1/N keys moved' },
      { label: 'Hash ring space', value: '0 to 2³² - 1' },
      { label: 'Lookup complexity', value: 'O(log(N × V))' },
      { label: 'Redis Cluster hash slots', value: '16,384 slots' },
    ],
    commonMistakes: [
      'Forgetting to explain Virtual Nodes — interviewers specifically wait for how you handle uneven ring arcs and neighbor overload on failure.',
      'Claiming consistent hashing solves hot-key skew (it balances key count, not per-key QPS).',
      'Using slow cryptographic hashes like SHA-256 instead of fast uniform hashes like MurmurHash3, xxHash, or CRC32.',
    ],
  },
  quiz: [
    {
      id: 'q1-vnodes-failure',
      prompt:
        'You run a 10-node consistent hashing cache cluster WITHOUT virtual nodes. One node crashes during peak traffic. What happens to the surviving 9 nodes?',
      options: [
        'The failed node’s load splits evenly across all 9 surviving nodes (~11% each)',
        'All 100% of the failed node’s keys shift to a single clockwise neighbor, doubling its load',
        'All 90% of keys in the cluster invalidate immediately',
        'Keys automatically route counter-clockwise to balance both neighbors',
      ],
      correctIndex: 1,
      explanation:
        'Without virtual nodes, a physical node owns one contiguous arc on the ring. When it dies, its entire arc merges into the single next clockwise neighbor — risking a cascading overload. Virtual nodes interleave ownership so failure load disperses across all 9 survivors.',
    },
    {
      id: 'q2-hotkey',
      prompt:
        'A flash sale item "iphone-17-pro" hits 80,000 RPS on your 16-node consistent hashing Redis cluster with 200 virtual nodes per shard. One shard CPU pegs at 100%. Why?',
      options: [
        '200 virtual nodes is too few; increasing to 2,000 virtual nodes will split "iphone-17-pro" across all 16 shards',
        'Consistent hashing always maps a single identical key to one deterministic point on the ring',
        'CRC32 produces collisions for strings containing hyphens',
        'The binary search in the router is O(N) instead of O(log N)',
      ],
      correctIndex: 1,
      explanation:
        'No matter how many virtual nodes exist, hash("iphone-17-pro") maps to one exact point on the ring, owned by one shard. To spread a single hot key’s read traffic, add a short-TTL in-process L1 cache on app servers or read-replicate across salted keys.',
    },
  ],
  faqs: [
    {
      question: 'Why is consistent hashing better than modulo hashing (hash(key) % N)?',
      answer:
        'In modulo hashing, adding or removing a single server changes the divisor N, remapping nearly every key (roughly (N-1)/N of the dataset) and causing a massive cache-miss storm against the database. Consistent hashing bounds key movement to roughly K/N keys, keeping the remaining (N-1)/N keys cached and intact.',
    },
    {
      question: 'What are virtual nodes in consistent hashing and how many should I use?',
      answer:
        'Virtual nodes (vNodes) map each physical server to multiple positions around the hash ring (for example, S1#0 through S1#149). They dramatically reduce uneven key distribution and prevent a single neighbor from absorbing 100% of a failed node’s traffic. Most production clusters use 100 to 200 virtual nodes per physical server.',
    },
    {
      question: 'How does consistent hashing handle servers with different hardware capacities?',
      answer:
        'You assign virtual nodes proportionally to hardware capacity. For instance, a server with 64 GB RAM can be assigned 200 virtual nodes on the ring while a 32 GB server receives 100 virtual nodes, naturally routing twice as many keys to the larger machine.',
    },
    {
      question: 'Does Redis Cluster use consistent hashing?',
      answer:
        'Redis Cluster uses a closely related concept called Hash Slots. It divides the hash space into 16,384 fixed slots using CRC16(key) % 16384 and assigns subsets of slots to master nodes. Moving a shard only migrates its assigned slots without recalculating slots for untouched keys.',
    },
    {
      question: 'Can consistent hashing prevent hot partitions caused by viral keys?',
      answer:
        'No. Consistent hashing evenly distributes distinct keys, not skewed traffic to one viral key. To handle celebrity hot keys, combine consistent hashing with local L1 in-memory caching on app servers, read replicas, or explicit key salting.',
    },
  ],
  relatedSlugs: ['how-a-request-travels', 'rate-limiter-architecture'],
};
