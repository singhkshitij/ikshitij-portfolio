import type { HldLesson } from '../types';

export const databaseReplicationLagLesson: HldLesson = {
  slug: 'database-replication-lag',
  lessonNumber: 9,
  moduleId: 'storage',
  title: 'Primary-Replica Replication & Read-Your-Writes',
  subtitle:
    'Compare sync vs async WAL streaming, fix read-your-writes and monotonic reads from replica lag, and stop split brain during failover.',
  difficulty: 'Intermediate',
  summary:
    'Trace how leader-follower replication streams WAL records from a Primary DB to read replicas and why database replication lag breaks user sessions. Compare synchronous, semi-synchronous, and asynchronous replication trade-offs, implement sticky primary routing and LSN watermarks for read-your-writes and monotonic reads, and prevent split brain during failover.',
  seo: {
    metaTitle: 'Database Replication Lag: Read-Your-Writes HLD | Kshitij',
    metaDescription:
      'Animated visual guide to database replication lag: compare sync vs async WAL streaming, fix read-your-writes and monotonic reads, and stop split brain.',
    primaryKeyword: 'database replication lag',
    secondaryKeywords: [
      'database replication system design',
      'leader follower replication sync vs async',
      'read your writes consistency',
      'monotonic reads replication lag',
      'primary replica failover split brain',
    ],
    publishedAt: '2026-12-09',
    updatedAt: '2026-12-09',
    readingTimeMinutes: 8,
  },
  infographic: {
    src: '/assets/hld/database-replication-lag-infographic.png',
    alt: 'Database replication lag architecture infographic comparing semi-synchronous WAL replication (+3ms, zero lost writes) against async WAL lag (450ms stale read), with sticky primary read-your-writes, pinned monotonic reads, and Patroni epoch fencing against split brain',
    caption:
      'Leader-follower WAL streaming vs. async replication lag, paired with sticky primary reads, replica pinning, and STONITH failover fencing.',
    width: 1344,
    height: 756,
  },
  reel: {
    hook: "Why Users Can't See Posts They Just Saved",
    tag: 'HLD VISUAL · 09',
    cta: 'Interactive replication flow at ikshitij.com/hld',
    accent: 'amber',
  },
  diagram: {
    ariaTitle: 'Animated primary-replica database replication lag and failover diagram',
    ariaDescription:
      'Pictorial system architecture diagram tracing writes and reads through a DB router across a Primary DB leader, semi-sync and async read replicas, and Patroni/Raft failover fencing.',
    zones: [
      {
        id: 'client-zone',
        label: 'CLIENT TRAFFIC',
        x: 24,
        y: 34,
        width: 185,
        height: 432,
        reel: { x: 24, y: 18, width: 492, height: 112 },
        tone: 'zinc',
      },
      {
        id: 'proxy-zone',
        label: 'ROUTING TIER',
        x: 245,
        y: 34,
        width: 200,
        height: 432,
        reel: { x: 24, y: 142, width: 492, height: 112 },
        tone: 'blue',
      },
      {
        id: 'primary-zone',
        label: 'LEADER & HA',
        x: 485,
        y: 34,
        width: 200,
        height: 432,
        reel: { x: 24, y: 276, width: 492, height: 136 },
        tone: 'amber',
      },
      {
        id: 'replica-zone',
        label: 'READ REPLICAS',
        x: 725,
        y: 34,
        width: 210,
        height: 432,
        reel: { x: 24, y: 434, width: 492, height: 158 },
        tone: 'emerald',
      },
    ],
    nodes: [
      {
        id: 'writer',
        label: 'Writer App',
        sublabel: 'POST · Commit',
        icon: 'mobile',
        pos: { x: 115, y: 155 },
        reelPos: { x: 140, y: 74 },
        inspector: {
          role: 'Users creating posts, updating profiles, or placing orders that mutate primary state and expect immediate feedback.',
          examples: ['Checkout API', 'Profile Service', 'Comment Post'],
          bottleneck: 'Reading immediately after a write hits stale replicas unless the router honors LSN watermarks or sticky windows.',
          scalingTip: 'Return the commit WAL LSN in a short-lived cookie or Redis key to enforce read-your-writes.',
        },
      },
      {
        id: 'reader',
        label: 'Reader Apps',
        sublabel: '20K Reads/sec',
        icon: 'browser',
        pos: { x: 115, y: 345 },
        reelPos: { x: 400, y: 74 },
        inspector: {
          role: 'Browsers and feed consumers generating 90%+ of database traffic as read-only SELECT queries.',
          examples: ['Feed Readers', 'Product Catalog', 'Analytics UI'],
          bottleneck: 'Round-robin across unevenly lagging replicas lets users see new data on request 1 and lose it on request 2.',
          scalingTip: 'Hash each user_id to a consistent replica so every session sees monotonically forward WAL progress.',
        },
      },
      {
        id: 'router',
        label: 'DB Router',
        sublabel: 'PgBouncer Proxy',
        icon: 'load-balancer',
        pos: { x: 345, y: 250 },
        reelPos: { x: 270, y: 196 },
        inspector: {
          role: 'Splits writes to the leader, enforces sticky primary windows, pins user sessions, and drops lagging replicas.',
          examples: ['ProxySQL', 'PgBouncer + Envoy', 'RDS Proxy'],
          bottleneck: 'Routing blind to replica replay delay exposes stale reads and routes traffic onto overloaded followers.',
          scalingTip: 'Poll replica replay lag every 500ms and shed reads above a 200ms threshold.',
        },
      },
      {
        id: 'primary',
        label: 'Primary DB',
        sublabel: 'Leader · WAL',
        icon: 'postgresql',
        pos: { x: 585, y: 145 },
        reelPos: { x: 140, y: 350 },
        inspector: {
          role: 'Single leader node accepting all INSERT, UPDATE, and DELETE transactions and appending to the write-ahead log (WAL).',
          examples: ['PostgreSQL Primary', 'MySQL InnoDB Primary', 'Aurora Writer'],
          bottleneck: 'Synchronous replication to slow cross-AZ followers adds RTT to every commit; unpooled writes exhaust CPU.',
          scalingTip: 'Offload 80-90% of SELECT reads to replicas while keeping write transactions short and indexed.',
        },
      },
      {
        id: 'patroni',
        label: 'Patroni HA',
        sublabel: 'Raft + STONITH',
        icon: 'monitor',
        pos: { x: 585, y: 355 },
        reelPos: { x: 400, y: 350 },
        inspector: {
          role: 'Distributed consensus controller managing leader leases, health checks, automated failover, and epoch fencing.',
          examples: ['Patroni + etcd', 'MySQL Orchestrator', 'Cloud SQL HA'],
          bottleneck: 'Promoting a replica without fencing the old leader causes split brain when the partitioned node resumes.',
          scalingTip: 'Require quorum lease renewal plus STONITH or storage epoch tokens before promoting a new primary.',
        },
      },
      {
        id: 'replica-a',
        label: 'Replica A',
        sublabel: 'Semi-Sync 12ms',
        icon: 'replica',
        pos: { x: 825, y: 145 },
        reelPos: { x: 140, y: 516 },
        inspector: {
          role: 'Same-region follower receiving WAL records via semi-synchronous replication to guarantee one durable copy.',
          examples: ['Same-Region Standby', 'Semi-Sync Follower'],
          bottleneck: 'Heavy analytical queries on Replica A trigger vacuum conflicts or delay WAL replay.',
          scalingTip: 'Keep Replica A dedicated as the hot failover candidate with minimal lag (<20ms).',
        },
      },
      {
        id: 'replica-b',
        label: 'Replica B',
        sublabel: 'Async Lagging',
        icon: 'replica',
        pos: { x: 825, y: 355 },
        reelPos: { x: 400, y: 516 },
        inspector: {
          role: 'Asynchronous read replica scaling bulk read traffic across zones or distant regions with eventual consistency.',
          examples: ['Cross-Region Replica', 'BI / Reporting Standby'],
          bottleneck: 'Bulk writes, network hiccups, or long report queries push replica lag from 40ms to several seconds.',
          scalingTip: 'Isolate batch reporting onto a separate analytics replica so user-facing reads stay fresh.',
        },
      },
    ],
    edges: [
      { id: 'writer-router', from: 'writer', to: 'router', label: 'POST Write', curve: -10, reelCurve: -8 },
      { id: 'reader-router', from: 'reader', to: 'router', label: 'GET Read', curve: 10, reelCurve: 8 },
      { id: 'router-primary', from: 'router', to: 'primary', label: 'Write / Sticky', curve: -14, reelCurve: -10 },
      { id: 'router-rep-a', from: 'router', to: 'replica-a', label: 'Read Rep A', curve: 54, reelCurve: -54 },
      { id: 'router-rep-b', from: 'router', to: 'replica-b', label: 'Read Rep B', curve: -50, reelCurve: 54 },
      { id: 'pri-rep-a', from: 'primary', to: 'replica-a', label: 'Sync WAL', curve: 0, reelCurve: 0 },
      { id: 'pri-rep-b', from: 'primary', to: 'replica-b', label: 'Async WAL', style: 'dashed', curve: 55, reelCurve: 0 },
      { id: 'patroni-pri', from: 'patroni', to: 'primary', label: 'HA Lease', style: 'dashed', curve: -115, reelCurve: -34 },
      { id: 'patroni-rep-a', from: 'patroni', to: 'replica-a', label: 'Promote', style: 'dashed', curve: -55, reelCurve: 0 },
    ],
  },
  steps: [
    {
      id: 'rep-read-your-writes-bug',
      stepNumber: 1,
      title: '1. Async replica lag hides a post the user just saved',
      reelCaption: 'User saves a post on Primary, refreshes on a lagging replica, and sees nothing.',
      reelDurationSec: 5,
      explanation:
        'A user submits POST /posts and Primary DB commits LSN 1042 in 8ms. Next, the browser refreshes GET /posts, and DB Router sends the read to Read Replica B. Because asynchronous replication is 450ms behind at LSN 1018, the user gets a stale read and thinks their post failed.',
      takeaway: 'Immediate reads against an async replica violate read-your-writes whenever lag exceeds the client round trip.',
      nodeStates: {
        writer: 'active',
        reader: 'error',
        router: 'warning',
        primary: 'healthy',
        patroni: 'dimmed',
        'replica-a': 'dimmed',
        'replica-b': 'warning',
      },
      nodeBadges: {
        primary: { text: 'LSN 1042 SAVED', tone: 'emerald' },
        'replica-b': { text: 'LAG 450ms · 1018', tone: 'rose' },
        reader: { text: 'MISSING POST!', tone: 'rose' },
      },
      activeEdges: ['writer-router', 'router-primary', 'pri-rep-b', 'router-rep-b'],
      packets: [
        { id: 'p-ryw1', edgeId: 'writer-router', label: 'POST /post', tone: 'emerald', durationSec: 1.3 },
        { id: 'p-ryw2', edgeId: 'router-primary', label: 'Commit 1042', tone: 'emerald', durationSec: 1.3, delaySec: 0.3 },
        { id: 'p-ryw3', edgeId: 'router-rep-b', label: 'GET Stale 1018', tone: 'rose', durationSec: 1.5, delaySec: 0.7 },
      ],
      metrics: [
        { label: 'Replica B Lag', value: '450 ms', delta: '24 LSNs Behind', trend: 'bad' },
        { label: 'Read-Your-Writes', value: 'Broken', delta: 'Missing Post', trend: 'bad' },
        { label: 'Write Latency', value: '8 ms', delta: 'Primary OK', trend: 'good' },
        { label: 'User Retries', value: '3x Surge', delta: 'Duplicate Risk', trend: 'warn' },
      ],
    },
    {
      id: 'rep-sync-vs-async-wal',
      stepNumber: 2,
      title: '2. Primary streams WAL via semi-sync and async replication',
      reelCaption: 'Primary ships WAL records synchronously to Replica A and async to Replica B.',
      reelDurationSec: 5,
      explanation:
        'In leader-follower replication, Primary DB appends every change to its write-ahead log (WAL or MySQL binlog). Replica A uses semi-synchronous replication, acking WAL flush before Primary returns OK (+3ms). Replica B pulls async WAL in the background so heavy batch writes never stall user traffic.',
      takeaway: 'Semi-sync guarantees one durable standby copy; async keeps writes fast while absorbing multi-region read load.',
      nodeStates: {
        writer: 'active',
        reader: 'dimmed',
        router: 'active',
        primary: 'active',
        patroni: 'idle',
        'replica-a': 'healthy',
        'replica-b': 'cached',
      },
      nodeBadges: {
        primary: { text: 'WAL LSN 1042', tone: 'blue' },
        'replica-a': { text: 'SEMI-SYNC ACK', tone: 'emerald' },
        'replica-b': { text: 'ASYNC STREAM', tone: 'amber' },
      },
      activeEdges: ['writer-router', 'router-primary', 'pri-rep-a', 'pri-rep-b'],
      packets: [
        { id: 'p-wal1', edgeId: 'router-primary', label: 'TX Commit', tone: 'blue', durationSec: 1.2 },
        { id: 'p-wal2', edgeId: 'pri-rep-a', label: 'Sync WAL +3ms', tone: 'emerald', durationSec: 1.3, delaySec: 0.4 },
        { id: 'p-wal3', edgeId: 'pri-rep-b', label: 'Async WAL', tone: 'amber', durationSec: 1.7, delaySec: 0.6 },
      ],
      metrics: [
        { label: 'Sync Write Tax', value: '+3.0 ms', delta: '1 Follower Ack', trend: 'neutral' },
        { label: 'Async Write Tax', value: '0 ms', delta: 'Zero Wait', trend: 'good' },
        { label: 'Replica A RPO', value: '0 rows', delta: 'Zero Data Loss', trend: 'good' },
        { label: 'Replica B Lag', value: '35 - 120 ms', delta: 'Eventual', trend: 'warn' },
      ],
    },
    {
      id: 'rep-sticky-primary',
      stepNumber: 3,
      title: '3. Sticky primary routing and LSN checks fix read-your-writes',
      reelCaption: 'Route a writer back to Primary for 5 seconds so they always see new edits.',
      reelDurationSec: 5,
      explanation:
        'You do not need slow global synchronous replication to fix read-your-writes. Set a 5-second sticky primary cookie (or store last_write_lsn) after each mutation. DB Router sends that author’s immediate reads to Primary DB or an LSN-caught-up replica, while 92% of public traffic stays on read replicas.',
      takeaway: 'Sticky primary windows and LSN watermarks fix self-reads without sacrificing replica read scalability.',
      nodeStates: {
        writer: 'healthy',
        reader: 'healthy',
        router: 'active',
        primary: 'healthy',
        patroni: 'dimmed',
        'replica-a': 'healthy',
        'replica-b': 'idle',
      },
      nodeBadges: {
        router: { text: 'STICKY 5S · LSN', tone: 'emerald' },
        primary: { text: 'AUTHOR READS', tone: 'emerald' },
        'replica-a': { text: 'PUBLIC 92%', tone: 'blue' },
      },
      activeEdges: ['writer-router', 'reader-router', 'router-primary', 'router-rep-a'],
      packets: [
        { id: 'p-st1', edgeId: 'writer-router', label: 'GET (cookie=5s)', tone: 'emerald', durationSec: 1.3 },
        { id: 'p-st2', edgeId: 'router-primary', label: 'Fresh LSN 1042', tone: 'emerald', durationSec: 1.3, delaySec: 0.4 },
        { id: 'p-st3', edgeId: 'router-rep-a', label: 'Public Reads', tone: 'blue', durationSec: 1.4, delaySec: 0.5 },
      ],
      metrics: [
        { label: 'Author Freshness', value: '100%', delta: 'Read-Your-Writes', trend: 'good' },
        { label: 'Primary Read Share', value: '8%', delta: '5s Sticky Only', trend: 'good' },
        { label: 'Replica Offload', value: '92%', delta: '20K RPS Scaled', trend: 'good' },
        { label: 'Read Latency p99', value: '14 ms', delta: 'No Lock Stall', trend: 'good' },
      ],
    },
    {
      id: 'rep-monotonic-reads',
      stepNumber: 4,
      title: '4. Pinning user sessions to one replica guarantees monotonic reads',
      reelCaption: 'Hashing user_id to one replica stops users from moving backward in time.',
      reelDurationSec: 4.5,
      explanation:
        'A reader hits Replica A (LSN 1042) and sees a new comment, then refreshes and hits lagging Replica B (LSN 1018). The comment disappears, violating monotonic reads. Hashing user_id or session_id to one pinned replica ensures time only moves forward even if that follower lags slightly behind.',
      takeaway: 'Sticky replica routing per user_id prevents time-traveling reads caused by uneven replica lag.',
      nodeStates: {
        writer: 'dimmed',
        reader: 'healthy',
        router: 'active',
        primary: 'idle',
        patroni: 'dimmed',
        'replica-a': 'active',
        'replica-b': 'warning',
      },
      nodeBadges: {
        router: { text: 'HASH(user_id)', tone: 'blue' },
        'replica-a': { text: 'PINNED · 1042', tone: 'emerald' },
        'replica-b': { text: 'BEHIND · 1018', tone: 'amber' },
      },
      activeEdges: ['reader-router', 'router-rep-a'],
      packets: [
        { id: 'p-mr1', edgeId: 'reader-router', label: 'uid:884 Refresh', tone: 'blue', durationSec: 1.3 },
        { id: 'p-mr2', edgeId: 'router-rep-a', label: 'Pinned → Rep A', tone: 'emerald', durationSec: 1.4, delaySec: 0.4 },
      ],
      metrics: [
        { label: 'Monotonic Reads', value: 'Guaranteed', delta: 'No Jump Back', trend: 'good' },
        { label: 'Routing Key', value: 'hash(user_id)', delta: 'Consistent Pin', trend: 'good' },
        { label: 'Replica A LSN', value: '1042 → 1045', delta: 'Forward Only', trend: 'good' },
        { label: 'Cache Locality', value: 'Warm Buffer', delta: 'Higher Hit Ratio', trend: 'good' },
      ],
    },
    {
      id: 'rep-failover-split-brain',
      stepNumber: 5,
      title: '5. Primary crash risks lost async writes and split brain on failover',
      reelCaption: 'When Primary crashes, promoting a lagging replica loses writes or splits the brain.',
      reelDurationSec: 5.5,
      explanation:
        'Primary DB crashes abruptly at LSN 1050. Promoting lagging Replica B (LSN 1039) would lose 11 committed writes permanently. Instead, Patroni / Raft promotes up-to-date semi-sync Replica A. If the partitioned old primary wakes up still accepting writes, two leaders cause split brain and silent data corruption.',
      takeaway: 'Never promote an unverified lagging replica, and always fence the old leader before accepting new writes.',
      nodeStates: {
        writer: 'warning',
        reader: 'healthy',
        router: 'warning',
        primary: 'error',
        patroni: 'active',
        'replica-a': 'active',
        'replica-b': 'warning',
      },
      nodeBadges: {
        primary: { text: 'CRASHED · FENCED', tone: 'rose' },
        patroni: { text: 'QUORUM ELECT', tone: 'amber' },
        'replica-a': { text: 'PROMOTED · 1050', tone: 'emerald' },
      },
      activeEdges: ['patroni-pri', 'patroni-rep-a'],
      packets: [
        { id: 'p-sb1', edgeId: 'patroni-pri', label: 'Fence / STONITH', tone: 'rose', durationSec: 1.2 },
        { id: 'p-sb2', edgeId: 'patroni-rep-a', label: 'Promote Leader', tone: 'emerald', durationSec: 1.4, delaySec: 0.5 },
      ],
      metrics: [
        { label: 'Failover Time', value: '12 sec', delta: 'Lease TTL Expire', trend: 'warn' },
        { label: 'Lost Commits', value: '0 rows', delta: 'Semi-Sync Safe', trend: 'good' },
        { label: 'Split Brain Risk', value: 'Blocked', delta: 'Epoch Fencing', trend: 'good' },
        { label: 'Write Pause', value: '8 - 15s', delta: 'Election Window', trend: 'warn' },
      ],
    },
    {
      id: 'rep-lag-aware-steady',
      stepNumber: 6,
      title: '6. Epoch fencing and lag-aware routing sustain 99.99% uptime',
      reelCaption: 'Epoch fencing blocks zombie writes while lag-aware routers eject slow replicas.',
      reelDurationSec: 5,
      explanation:
        'In steady production, Patroni leases and STONITH fencing stop zombie leaders from writing stale epochs. DB Router tracks replica lag every 500ms, ejecting any replica lagging past 200ms while serving 20K read RPS cleanly at 11ms p99 with zero split-brain anomalies.',
      takeaway: 'Pair quorum failover with fencing tokens and automated lag thresholds so stale replicas self-heal quietly.',
      nodeStates: {
        writer: 'healthy',
        reader: 'healthy',
        router: 'healthy',
        primary: 'healthy',
        patroni: 'healthy',
        'replica-a': 'healthy',
        'replica-b': 'healthy',
      },
      nodeBadges: {
        router: { text: 'LAG < 200ms CAP', tone: 'emerald' },
        patroni: { text: 'LEASE VALID', tone: 'emerald' },
        'replica-a': { text: 'NEW PRIMARY OK', tone: 'emerald' },
      },
      activeEdges: ['writer-router', 'reader-router', 'router-primary', 'router-rep-b', 'pri-rep-a'],
      packets: [
        { id: 'p-ok1', edgeId: 'writer-router', label: 'Write OK', tone: 'emerald', durationSec: 1.3 },
        { id: 'p-ok2', edgeId: 'reader-router', label: '20K RPS', tone: 'blue', durationSec: 1.3, delaySec: 0.3 },
        { id: 'p-ok3', edgeId: 'router-rep-b', label: 'Lag 24ms OK', tone: 'emerald', durationSec: 1.4, delaySec: 0.7 },
      ],
      metrics: [
        { label: 'Steady Lag p99', value: '24 ms', delta: '<200ms SLA', trend: 'good' },
        { label: 'Read Latency p99', value: '11 ms', delta: '5 Replicas', trend: 'good' },
        { label: 'Zombie Writes', value: '0', delta: 'Fenced Epoch', trend: 'good' },
        { label: 'Availability', value: '99.99%', delta: 'Multi-AZ HA', trend: 'good' },
      ],
    },
  ],
  deepDive: [
    {
      id: 'sync-semi-sync-async-wal',
      heading: 'Synchronous, Semi-Synchronous, and Asynchronous Replication',
      paragraphs: [
        'Relational databases use leader-follower replication by shipping sequential WAL (write-ahead log in PostgreSQL) or binlog (MySQL) streams from primary to read replicas. The core trade-off is when the primary returns COMMIT.',
        'Synchronous replication waits for replicas to flush WAL to disk before acknowledging COMMIT, trading availability and write latency (1-5ms same-AZ, 120ms+ cross-region) for zero data loss. Asynchronous replication commits in 0ms extra, risking tail transactions if the primary crashes.',
      ],
      bulletPoints: [
        {
          title: 'Semi-Synchronous Replication (Sweet Spot)',
          detail:
            'Primary waits for 1 same-region replica to receive WAL (not disk replay) before COMMIT, adding only 1-3ms write latency.',
        },
        {
          title: 'Primary Crash Under Async Replication',
          detail:
            'Committed writes still buffered on the primary that never reached a replica are lost on failover or conflict on recovery.',
        },
        {
          title: 'Why Replication Lag Spikes',
          detail:
            'Bulk UPDATEs, single-threaded apply bottlenecks, network jitter, or long analytics queries blocking vacuum stall replica replay.',
        },
      ],
    },
    {
      id: 'read-your-writes-and-monotonic',
      heading: 'Fixing Read-Your-Writes and Monotonic Reads in Routers',
      paragraphs: [
        'Even 150ms of database replication lag breaks user trust when an author refreshes and hits a stale follower. Guarantee read-your-writes by routing a user to Primary DB for 5 seconds after writes, or comparing the replica WAL LSN.',
        'A second bug violates monotonic reads: hitting fresh Replica A then lagging Replica B makes comments vanish backward in time. Hash user_id or session_id to pin each reader to one consistent replica.',
      ],
      codeSnippet: {
        language: 'go',
        title: 'LSN Watermark Check for Read-Your-Writes in Go + PostgreSQL',
        code: `// 1. After commit on Primary, capture current WAL LSN
var commitLSN string
err := primaryDB.QueryRowContext(ctx, "SELECT pg_current_wal_lsn()::text").Scan(&commitLSN)
setStickyCookie(w, "min_lsn", commitLSN, 5*time.Second)

// 2. On subsequent GET, check if chosen replica caught up to min_lsn
var caughtUp bool
err = replicaDB.QueryRowContext(ctx,
    "SELECT pg_last_wal_replay_lsn() >= $1::pg_lsn", minLSN,
).Scan(&caughtUp)

if !caughtUp || err != nil {
    return queryPrimary(ctx, userID) // Safe fallback for read-your-writes
}
return queryReplica(ctx, replicaDB, userID)`,
      },
    },
    {
      id: 'automated-failover-and-fencing',
      heading: 'Automated Failover, Leader Election, and Split-Brain Fencing',
      paragraphs: [
        'Automated failover replaces a dead primary in 10-30 seconds using etcd or Raft via Patroni. Replicas compete for a timed leader lease after verifying which follower holds the highest WAL LSN.',
        'The deadliest failover bug is split brain: a partitioned old primary wakes up and accepts writes alongside the new leader. Stop split brain with epoch fencing tokens, watchdog timers, and STONITH port revocation.',
      ],
    },
  ],
  capacityMath: {
    heading: 'Replica Fleet & WAL Bandwidth Sizing (20K Read RPS)',
    scenario:
      'Size Primary WAL egress and read replicas for 2,000 write TPS (4 KB WAL/tx) and 20,000 read QPS.',
    assumptions: [
      'Write rate: 2,000 TPS × 4 KB WAL per transaction',
      '1 PostgreSQL read replica serves 5,000 SELECT QPS under 60% CPU',
      'Same-region AZ RTT: 0.8 ms; max replica lag SLA: 100 ms',
      'N+1 spare replica for rolling restarts or node crashes',
    ],
    calculations: [
      {
        label: 'WAL Stream / Replica',
        formula: '2,000 TPS × 4 KB × 8 bits',
        result: '64 Mbps (~8 MB/s)',
      },
      {
        label: 'Total Primary WAL Egress',
        formula: '64 Mbps × 5 read replicas',
        result: '320 Mbps (~40 MB/s)',
      },
      {
        label: 'Read Replicas Needed',
        formula: 'ceil(20,000 ÷ 5,000) + 1',
        result: '5 replicas (4 + 1 spare)',
      },
      {
        label: 'Semi-Sync Commit Tax',
        formula: '0.8 ms RTT + 1.2 ms flush',
        result: '+2.0 ms latency',
      },
    ],
    conclusion:
      'Five read replicas use 320 Mbps of WAL bandwidth while offloading 20,000 SELECT QPS with N+1 failover headroom.',
  },
  comparison: {
    heading: 'Replication Modes & Topologies Compared',
    summary:
      'Choose replication mode by commit latency budget, crash RPO, and read scaling needs.',
    columns: [
      'Mode',
      'Commit Latency',
      'Crash Data Loss',
      'Read Scale',
      'Best Fit',
    ],
    rows: [
      [
        'Async Leader-Follower',
        '0 ms wait',
        'Tail WAL seconds',
        'High (10+)',
        'Feeds, catalogs, analytics',
      ],
      [
        'Semi-Sync (1 Follower)',
        '+1-3 ms AZ',
        'Zero (1 node loss)',
        'High',
        'Orders, auth, SaaS APIs',
      ],
      [
        'Sync Quorum (2-of-3)',
        '+2-8 ms multi-AZ',
        'Zero (RPO = 0)',
        'Moderate',
        'Ledgers, Raft/Paxos stores',
      ],
      [
        'Multi-Leader',
        'Local region',
        'Write conflicts',
        'Regional local',
        'Multi-region CRDT apps',
      ],
      [
        'Leaderless (W+R>N)',
        'Fastest W nodes',
        'Read-repair lag',
        'Linear shards',
        'Dynamo / Cassandra KV',
      ],
    ],
  },
  cheatSheet: {
    whenToUse: [
      'Add read replicas when SELECTs pass 75% of Primary CPU.',
      'Pair 1 semi-sync standby with async read replicas for durability plus speed.',
      'Use 5s sticky primary or LSN checks on read-your-writes endpoints.',
    ],
    whenToAvoid: [
      'Skip cross-continent sync replication (150ms+ RTT crushes write TPS).',
      'Avoid multi-leader SQL unless your schema handles write conflicts cleanly.',
    ],
    keyNumbers: [
      { label: 'In-region lag', value: '5 – 40 ms' },
      { label: 'Lag eject cap', value: '150 – 250 ms' },
      { label: 'Sticky primary TTL', value: '3 – 10 seconds' },
      { label: 'Semi-sync AZ tax', value: '1 – 3 ms' },
      { label: 'Auto-failover time', value: '10 – 30 seconds' },
      { label: 'Cross-region RTT', value: '80 – 180 ms' },
    ],
    commonMistakes: [
      'Routing author reads to async replicas right after POST/PUT writes.',
      'Running heavy BI queries on user-facing read replicas.',
      'Skipping STONITH or epoch fencing during auto-failover (split brain).',
    ],
  },
  quiz: [
    {
      id: 'q1-ryw-fix',
      prompt:
        'Users edit their bio, get 200 OK, and refresh to see stale text for 2 seconds across 4 async replicas. What fixes this cleanly?',
      options: [
        'Enable full synchronous replication across all 4 replicas',
        'Route 100% of app SELECT queries to Primary DB',
        'Route that user’s own reads to Primary (or an LSN-caught-up replica) for 5s post-write',
        'Disable connection pooling on read replicas',
      ],
      correctIndex: 2,
      explanation:
        'A 5-second sticky primary window or pg_last_wal_replay_lsn check guarantees read-your-writes for authors while keeping 90%+ of general reads on replicas.',
    },
    {
      id: 'q2-split-brain',
      prompt:
        'Patroni promotes Replica A during a network split. Later the old Primary recovers and accepts 50 writes. What prevents this split brain?',
      options: [
        'Poll replica lag every 60 seconds instead of 500ms',
        'Enforce quorum leases plus epoch fencing / STONITH so the old primary cannot write',
        'Run both primaries and reconcile conflicts manually',
        'Replace WAL streaming with nightly CSV backups',
      ],
      correctIndex: 1,
      explanation:
        'Consensus leases paired with epoch fencing tokens or STONITH immediately revoke the old leader’s write rights before promoting Replica A, preventing split brain.',
    },
  ],
  faqs: [
    {
      question: 'What is the trade-off between synchronous and asynchronous database replication?',
      answer:
        'Synchronous replication waits for replica WAL confirmation before committing, ensuring zero data loss at the cost of higher write latency and lower availability. Asynchronous replication commits with 0ms wait for maximum throughput, risking recent tail writes on primary crash.',
    },
    {
      question: 'What causes read-your-writes anomalies and how do you fix them?',
      answer:
        'Read-your-writes breaks when a client writes to the primary and immediately reads a lagging async replica. Fix it by routing that user to the primary for 5 seconds post-write or verifying the replica WAL LSN caught up.',
    },
    {
      question: 'What are monotonic reads and how do you prevent time-traveling reads across replicas?',
      answer:
        'Monotonic reads ensure users never see older state after already reading newer state. Prevent moving backward in time across unevenly lagging read replicas by hashing user_id to pin each reader to one consistent replica.',
    },
    {
      question: 'What happens to uncommitted writes if the primary crashes during async replication?',
      answer:
        'Uncommitted transactions roll back during crash recovery. However, committed transactions on an async primary not yet shipped in the WAL before a crash are lost once a lagging replica gets promoted.',
    },
    {
      question: 'How do you prevent split-brain during automated failover?',
      answer:
        'Use etcd or Raft via Patroni for timed leader leases, paired with STONITH or epoch fencing tokens. Any partitioned old primary loses its lease and cannot commit stale writes.',
    },
  ],
  relatedSlugs: [
    'caching-strategies-explained',
    'l4-vs-l7-load-balancing',
    'consistent-hashing',
  ],
};
