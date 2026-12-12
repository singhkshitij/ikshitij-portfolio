import type { HldLesson } from '../types';

export const kafkaArchitecturePartitionsLesson: HldLesson = {
  slug: 'kafka-architecture-partitions',
  lessonNumber: 17,
  moduleId: 'messaging',
  title: 'How Apache Kafka Handles Millions of Events/Sec',
  subtitle:
    'Scale to 1M+ events/sec using partitioned append-only logs, OS page cache zero-copy sendfile(), ISR acks=all durability, and consumer groups.',
  difficulty: 'Intermediate',
  summary:
    'Trace how Apache Kafka architecture sustains millions of events per second while writing every byte to disk. Follow producers hashing partition keys into append-only commit logs, Linux OS page cache and zero-copy sendfile() transfers, Consumer Group parallelism and backpressure with dead-letter queues, and In-Sync Replicas (ISR) with acks=all and KRaft quorum failover.',
  seo: {
    metaTitle: 'Apache Kafka Architecture: Partitions & HLD | Kshitij',
    metaDescription:
      'Animated visual guide to Apache Kafka architecture: trace partitions, zero-copy sendfile, consumer groups, ISR acks=all durability, and Kafka vs RabbitMQ math.',
    primaryKeyword: 'apache kafka architecture',
    secondaryKeywords: [
      'kafka architecture system design',
      'kafka partitions and consumer groups',
      'why is kafka so fast zero copy',
      'kafka in-sync replicas ISR acks',
      'kafka vs rabbitmq system design',
    ],
    publishedAt: '2026-12-11',
    updatedAt: '2026-12-11',
    readingTimeMinutes: 8,
  },
  infographic: {
    src: '/assets/hld/kafka-architecture-partitions-infographic.png',
    alt: 'Apache Kafka architecture infographic showing keyed partitioning into append-only commit logs (P0-P2), OS page cache with zero-copy sendfile() to NIC sockets, Consumer Group 1:1 worker parallelism with DLQ backpressure, and ISR replication with KRaft quorum failover (acks=all)',
    caption:
      'Keyed topic partitioning, OS page cache zero-copy sendfile(), 1:1 consumer group parallelism with DLQ, and ISR replication under KRaft.',
    width: 1344,
    height: 756,
  },
  reel: {
    hook: 'How Kafka Moves 1M Messages/Sec Using Disk',
    tag: 'HLD VISUAL · 17',
    cta: 'Interactive Kafka flow at ikshitij.com/hld',
    accent: 'emerald',
  },
  diagram: {
    ariaTitle: 'Animated Apache Kafka partitions, zero-copy, consumer group, and ISR diagram',
    ariaDescription:
      'Pictorial system architecture diagram tracing events from Order Apps through a partitioned Leader Broker, OS Page Cache zero-copy sendfile(), ISR and KRaft replication, into Consumer Group workers and DLQ storage.',
    zones: [
      {
        id: 'producer-zone',
        label: 'PRODUCERS & INGEST',
        x: 24,
        y: 34,
        width: 185,
        height: 432,
        reel: { x: 24, y: 18, width: 492, height: 112 },
        tone: 'zinc',
      },
      {
        id: 'broker-zone',
        label: 'LEADER BROKER & LOG',
        x: 245,
        y: 34,
        width: 200,
        height: 432,
        reel: { x: 24, y: 142, width: 492, height: 112 },
        tone: 'blue',
      },
      {
        id: 'storage-zone',
        label: 'PAGE CACHE & ISR',
        x: 485,
        y: 34,
        width: 200,
        height: 432,
        reel: { x: 24, y: 276, width: 492, height: 136 },
        tone: 'emerald',
      },
      {
        id: 'consumer-zone',
        label: 'CONSUMERS & DLQ',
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
        id: 'producers',
        label: 'Order Apps',
        sublabel: 'hash(key) % P',
        icon: 'microservice',
        pos: { x: 115, y: 155 },
        reelPos: { x: 140, y: 74 },
        inspector: {
          role: 'Microservices hashing domain keys like order_id or user_id so related events land in the same partition in order.',
          examples: ['Checkout Service', 'Payment Events', 'segmentio/kafka-go'],
          bottleneck: 'Sending one synchronous message per call caps throughput; hot partition keys skew one broker.',
          scalingTip: 'Batch writes with linger.ms=5, enable zstd compression, and salt ultra-hot keys when strict order is optional.',
        },
      },
      {
        id: 'burst',
        label: 'Event Stream',
        sublabel: '1M Events/sec',
        icon: 'server',
        pos: { x: 115, y: 345 },
        reelPos: { x: 400, y: 74 },
        inspector: {
          role: 'High-volume telemetry, clickstream, and inventory feeds round-robined across partitions in compressed batches.',
          examples: ['Clickstream', 'Rider GPS Pings', 'Inventory CDC'],
          bottleneck: 'Unbatched tiny payloads burn broker network IOPS and TLS CPU overhead before disk writes start.',
          scalingTip: 'Keep batch.size at 64-128 KB with lz4 or zstd so network frames carry hundreds of events together.',
        },
      },
      {
        id: 'broker',
        label: 'Leader Broker',
        sublabel: '6 Partitions',
        icon: 'queue',
        pos: { x: 345, y: 250 },
        reelPos: { x: 270, y: 196 },
        inspector: {
          role: 'Partition leader assigning sequential monotonic offsets inside an append-only commit log per topic partition.',
          examples: ['Kafka 3.x KRaft', 'Redpanda', 'Confluent Server'],
          bottleneck: 'Too few partitions cap consumer parallelism; over-partitioning (>4,000/broker) slows recovery and disk seek.',
          scalingTip: 'Pick initial partition count from target throughput divided by single-consumer processing rate.',
        },
      },
      {
        id: 'pagecache',
        label: 'OS Page Cache',
        sublabel: 'Log + sendfile',
        icon: 'storage',
        pos: { x: 585, y: 145 },
        reelPos: { x: 140, y: 350 },
        inspector: {
          role: 'Kernel memory buffer serving sequential reads and streaming bytes straight to the NIC via sendfile() zero-copy.',
          examples: ['Linux Page Cache', 'Zero-Copy sendfile()', 'NVMe Sequential I/O'],
          bottleneck: 'Reading old uncached offsets forces cold disk seeks that evict live tail pages from RAM.',
          scalingTip: 'Leave 50-65% of broker RAM for the OS page cache instead of bloating the JVM heap.',
        },
      },
      {
        id: 'isr',
        label: 'ISR + KRaft',
        sublabel: '2 Replicas',
        icon: 'replica',
        pos: { x: 585, y: 355 },
        reelPos: { x: 400, y: 350 },
        inspector: {
          role: 'In-Sync Replicas mirroring leader segments for acks=all durability while KRaft Raft quorum coordinates metadata.',
          examples: ['RF=3 + min.insync=2', 'KRaft Controller', 'Rack Awareness'],
          bottleneck: 'Slow or GC-paused followers drop out of ISR, blocking acks=all writes if min.insync.replicas fails.',
          scalingTip: 'Run Replication Factor 3 with min.insync.replicas=2 across 3 availability zones for zero-loss HA.',
        },
      },
      {
        id: 'consumers',
        label: 'Consumer Grp',
        sublabel: '6 Workers',
        icon: 'worker',
        pos: { x: 825, y: 145 },
        reelPos: { x: 140, y: 516 },
        inspector: {
          role: 'Pool of stateful consumers where each partition is read by at most one worker in the group, committing offsets.',
          examples: ['Billing Workers', 'Search Indexer', 'Flink Consumers'],
          bottleneck: 'Stop-the-world rebalancing pauses all partitions; adding more consumers than partitions leaves extras idle.',
          scalingTip: 'Use CooperativeStickyAssignor and commit offsets only after durable downstream writes finish.',
        },
      },
      {
        id: 'dlq',
        label: 'DLQ & Sink DB',
        sublabel: 'Poison / Sink',
        icon: 'database',
        pos: { x: 825, y: 355 },
        reelPos: { x: 400, y: 516 },
        inspector: {
          role: 'Durable storage sinks and dead-letter queue topics isolating malformed poison pills so healthy offsets advance.',
          examples: ['DLQ Topic', 'PostgreSQL / ClickHouse', 'S3 Archival'],
          bottleneck: 'Blocking one partition on infinite poison-pill retries creates unbounded consumer lag across that shard.',
          scalingTip: 'Apply backpressure with max.poll.records, retry 3 times, then route bad payloads to a DLQ topic.',
        },
      },
    ],
    edges: [
      { id: 'prod-broker', from: 'producers', to: 'broker', label: 'Key -> P0..P5', curve: -10, reelCurve: -8 },
      { id: 'burst-broker', from: 'burst', to: 'broker', label: 'zstd Batch', curve: 10, reelCurve: 8 },
      { id: 'broker-cache', from: 'broker', to: 'pagecache', label: 'Append Log', curve: -12, reelCurve: -10 },
      { id: 'broker-isr', from: 'broker', to: 'isr', label: 'ISR + acks', curve: 12, reelCurve: 10 },
      { id: 'cache-consumers', from: 'pagecache', to: 'consumers', label: 'Zero-Copy', curve: 0, reelCurve: 0 },
      { id: 'consumers-dlq', from: 'consumers', to: 'dlq', label: 'Sink / DLQ', curve: 0, reelCurve: 0 },
      { id: 'isr-cache', from: 'isr', to: 'pagecache', label: 'Failover', style: 'dashed', curve: 0, reelCurve: 0 },
    ],
  },
  steps: [
    {
      id: 'kafka-single-queue-bottleneck',
      stepNumber: 1,
      title: '1. Unpartitioned queues and random disk I/O choke at 1M events/sec',
      reelCaption: 'Single queues and random disk seeks stall under 1M events/sec.',
      reelDurationSec: 5,
      explanation:
        'A traditional single-queue broker pushes 1,000,000 events/sec through one ordered head, forcing random disk I/O and four user-space memory copies per read. Consumer lag climbs past 8 seconds, JVM garbage collection stalls, and downstream sinks drop packets.',
      takeaway: 'Random disk seeks and single-threaded queues cannot keep up once ingestion passes 50K events/sec.',
      nodeStates: {
        producers: 'warning',
        burst: 'error',
        broker: 'error',
        pagecache: 'dimmed',
        isr: 'dimmed',
        consumers: 'error',
        dlq: 'warning',
      },
      nodeBadges: {
        burst: { text: '1M EVENTS/S', tone: 'rose' },
        broker: { text: 'SINGLE QUEUE', tone: 'rose' },
        consumers: { text: '8.4S BEHIND', tone: 'rose' },
      },
      activeEdges: ['prod-broker', 'burst-broker', 'broker-cache', 'cache-consumers'],
      packets: [
        { id: 'p-k1a', edgeId: 'burst-broker', label: '1M/s Flood', tone: 'rose', durationSec: 1.1 },
        { id: 'p-k1b', edgeId: 'broker-cache', label: 'Random Seek!', tone: 'rose', durationSec: 1.4, delaySec: 0.3 },
        { id: 'p-k1c', edgeId: 'cache-consumers', label: '4x Heap Copy', tone: 'amber', durationSec: 1.6, delaySec: 0.7 },
      ],
      metrics: [
        { label: 'Consumer Lag', value: '8,400 ms', delta: 'Backlog Growing', trend: 'bad' },
        { label: 'Disk Pattern', value: 'Random Seek', delta: '~15 MB/s Cap', trend: 'bad' },
        { label: 'Data Copies', value: '4 Copies', delta: 'JVM GC Stall', trend: 'bad' },
        { label: 'Throughput', value: '45K msg/s', delta: '95% Blocked', trend: 'bad' },
      ],
    },
    {
      id: 'kafka-partitioned-commit-log',
      stepNumber: 2,
      title: '2. Topic partitions split load with keyed append-only offsets',
      reelCaption: 'Partition keys route related events into parallel append-only logs.',
      reelDurationSec: 5,
      explanation:
        'Kafka splits each topic into independent partitions across brokers. Order Apps hash order_id (murmur2 % 6) so every event for one order enters the same partition strictly in order. Leader Broker appends batches sequentially in O(1) time with a monotonic offset.',
      takeaway: 'Kafka guarantees strict message ordering per partition, never globally across an entire topic.',
      nodeStates: {
        producers: 'active',
        burst: 'active',
        broker: 'active',
        pagecache: 'idle',
        isr: 'idle',
        consumers: 'dimmed',
        dlq: 'dimmed',
      },
      nodeBadges: {
        producers: { text: 'ORDER PRESERVED', tone: 'emerald' },
        broker: { text: 'O(1) APPEND LOG', tone: 'blue' },
      },
      activeEdges: ['prod-broker', 'burst-broker', 'broker-cache'],
      packets: [
        { id: 'p-k2a', edgeId: 'prod-broker', label: 'ord-42 -> P2', tone: 'emerald', durationSec: 1.3 },
        { id: 'p-k2b', edgeId: 'burst-broker', label: 'zstd Batch', tone: 'blue', durationSec: 1.3, delaySec: 0.3 },
        { id: 'p-k2c', edgeId: 'broker-cache', label: 'Offset +1 O(1)', tone: 'emerald', durationSec: 1.2, delaySec: 0.7 },
      ],
      metrics: [
        { label: 'Topic Partitions', value: '6 Shards', delta: 'Parallel Log', trend: 'good' },
        { label: 'Write Complexity', value: 'O(1) Append', delta: 'Offset Tail', trend: 'good' },
        { label: 'Order Guarantee', value: 'Per Partition', delta: 'hash(key) % P', trend: 'good' },
        { label: 'Batch Ratio', value: '3.2x Smaller', delta: 'zstd Packed', trend: 'good' },
      ],
    },
    {
      id: 'kafka-page-cache-zerocopy',
      stepNumber: 3,
      title: '3. OS Page Cache and zero-copy sendfile() reach 1M+ msg/sec',
      reelCaption: 'OS Page Cache and Linux sendfile() bypass JVM heap for zero-copy speed.',
      reelDurationSec: 5,
      explanation:
        'Sequential disk appends match RAM speeds at 600+ MB/s while writes land directly in the Linux OS page cache. When consumers read live offsets, Kafka calls Linux sendfile() for zero-copy transfer straight from page cache to the NIC socket in two context switches instead of four.',
      takeaway: 'Leave most broker memory to the Linux OS page cache so reads skip user-space copies and JVM GC.',
      nodeStates: {
        producers: 'healthy',
        burst: 'healthy',
        broker: 'healthy',
        pagecache: 'active',
        isr: 'idle',
        consumers: 'active',
        dlq: 'idle',
      },
      nodeBadges: {
        pagecache: { text: 'SENDFILE 0-COPY', tone: 'emerald' },
        consumers: { text: '1M MSG/SEC', tone: 'emerald' },
      },
      activeEdges: ['broker-cache', 'cache-consumers'],
      packets: [
        { id: 'p-k3a', edgeId: 'broker-cache', label: 'Seq 600 MB/s', tone: 'emerald', durationSec: 1.2 },
        { id: 'p-k3b', edgeId: 'cache-consumers', label: 'DMA Zero-Copy', tone: 'emerald', durationSec: 1.1, delaySec: 0.4 },
      ],
      metrics: [
        { label: 'Cluster Speed', value: '1.1M msg/s', delta: 'Sequential I/O', trend: 'good' },
        { label: 'Context Switches', value: '4 -> 2', delta: 'sendfile() DMA', trend: 'good' },
        { label: 'Page Cache Hit', value: '99.4%', delta: 'Zero Disk Read', trend: 'good' },
        { label: 'Produce p99', value: '2.4 ms', delta: 'Kernel Flush', trend: 'good' },
      ],
    },
    {
      id: 'kafka-consumer-groups-backpressure',
      stepNumber: 4,
      title: '4. Consumer groups scale 1:1 while DLQ stops poison-pill backpressure',
      reelCaption: 'Six workers match six partitions 1:1; poison pills move to a DLQ.',
      reelDurationSec: 5,
      explanation:
        'One consumer group assigns its 6 workers 1:1 across 6 partitions; adding a 7th consumer leaves it idle. When Worker #2 hits a malformed poison pill and consumer lag grows, pull-based backpressure bounds max.poll.records and routes bad payloads after 3 retries to a dead-letter queue (DLQ).',
      takeaway: 'Max parallelism inside one consumer group equals partition count; isolate bad events in a DLQ.',
      nodeStates: {
        producers: 'healthy',
        burst: 'healthy',
        broker: 'healthy',
        pagecache: 'healthy',
        isr: 'idle',
        consumers: 'warning',
        dlq: 'active',
      },
      nodeBadges: {
        consumers: { text: '6:6 MAX PARALLEL', tone: 'blue' },
        dlq: { text: 'POISON -> DLQ', tone: 'amber' },
      },
      activeEdges: ['cache-consumers', 'consumers-dlq'],
      packets: [
        { id: 'p-k4a', edgeId: 'cache-consumers', label: 'Poll 500 Max', tone: 'blue', durationSec: 1.3 },
        { id: 'p-k4b', edgeId: 'consumers-dlq', label: 'Poison -> DLQ', tone: 'amber', durationSec: 1.3, delaySec: 0.4 },
        { id: 'p-k4c', edgeId: 'consumers-dlq', label: 'Sink Commit', tone: 'emerald', durationSec: 1.3, delaySec: 0.8 },
      ],
      metrics: [
        { label: 'Worker Mapping', value: '1:1 (6/6)', delta: '7th Stays Idle', trend: 'neutral' },
        { label: 'Consumer Lag', value: '120 ms', delta: 'Backpressure Cap', trend: 'good' },
        { label: 'Poison Handling', value: '3 Retries + DLQ', delta: 'No Head Block', trend: 'good' },
        { label: 'Offset Commit', value: 'After Sink OK', delta: 'At-Least-Once', trend: 'good' },
      ],
    },
    {
      id: 'kafka-isr-acks-kraft-failover',
      stepNumber: 5,
      title: '5. Leader crash triggers fast KRaft failover with zero lost writes',
      reelCaption: 'Leader crashes, but acks=all and ISR keep RPO=0 under KRaft.',
      reelDurationSec: 5,
      explanation:
        'Leader Broker crashes mid-spike. Because producers set acks=all with min.insync.replicas=2 (RF=3), every acknowledged offset already lives on In-Sync Replicas (ISR). KRaft controller quorum detects the missed heartbeat and promotes an ISR follower in 2.4 seconds with zero data loss.',
      takeaway: 'Use acks=all with replication factor 3 and min.insync.replicas=2 so broker crashes lose zero committed events.',
      nodeStates: {
        producers: 'active',
        burst: 'healthy',
        broker: 'error',
        pagecache: 'active',
        isr: 'active',
        consumers: 'healthy',
        dlq: 'healthy',
      },
      nodeBadges: {
        broker: { text: 'BROKER CRASHED', tone: 'rose' },
        isr: { text: 'KRAFT PROMOTE', tone: 'emerald' },
        pagecache: { text: 'RPO = 0 SAFE', tone: 'emerald' },
      },
      activeEdges: ['broker-isr', 'isr-cache', 'cache-consumers'],
      packets: [
        { id: 'p-k5a', edgeId: 'broker-isr', label: 'acks=all Sync', tone: 'blue', durationSec: 1.2 },
        { id: 'p-k5b', edgeId: 'isr-cache', label: 'New Leader OK', tone: 'emerald', durationSec: 1.3, delaySec: 0.4 },
        { id: 'p-k5c', edgeId: 'cache-consumers', label: 'Resume Offset', tone: 'emerald', durationSec: 1.3, delaySec: 0.9 },
      ],
      metrics: [
        { label: 'Committed Loss', value: '0 events', delta: 'acks=all + ISR', trend: 'good' },
        { label: 'KRaft Failover', value: '2.4 sec', delta: 'vs 30s ZK Lag', trend: 'good' },
        { label: 'ISR Health', value: '2 / 3 Sync', delta: 'min.insync=2', trend: 'warn' },
        { label: 'Rebalance Mode', value: 'Cooperative', delta: 'Partial Shift', trend: 'good' },
      ],
    },
    {
      id: 'kafka-production-steady-state',
      stepNumber: 6,
      title: '6. Batching, 12 partitions, and lag alerts sustain 99.99% uptime',
      reelCaption: 'Batched writes, KRaft quorum, and lag monitors hold 1M+ msg/s at 4ms.',
      reelDurationSec: 4.5,
      explanation:
        'In steady production, producers batch compressed records (linger.ms=5), KRaft coordinates 12 topic partitions cleanly across racks, ISR keeps replicas in sync, and independent consumer groups fan out the same immutable log to billing, analytics, and search at 99.99% uptime.',
      takeaway: 'An append-only partitioned log lets multiple independent consumer groups replay streams without duplicating broker storage.',
      nodeStates: {
        producers: 'healthy',
        burst: 'healthy',
        broker: 'healthy',
        pagecache: 'healthy',
        isr: 'healthy',
        consumers: 'healthy',
        dlq: 'healthy',
      },
      nodeBadges: {
        broker: { text: '12 PARTITIONS OK', tone: 'emerald' },
        isr: { text: 'ISR 3/3 · KRAFT', tone: 'emerald' },
        consumers: { text: 'LAG < 25ms', tone: 'emerald' },
      },
      activeEdges: ['prod-broker', 'burst-broker', 'broker-cache', 'broker-isr', 'cache-consumers', 'consumers-dlq'],
      packets: [
        { id: 'p-k6a', edgeId: 'prod-broker', label: '1.2M msg/s', tone: 'emerald', durationSec: 1.2 },
        { id: 'p-k6b', edgeId: 'broker-cache', label: 'Append + Page', tone: 'emerald', durationSec: 1.2, delaySec: 0.3 },
        { id: 'p-k6c', edgeId: 'cache-consumers', label: 'sendfile() OK', tone: 'blue', durationSec: 1.2, delaySec: 0.6 },
        { id: 'p-k6d', edgeId: 'consumers-dlq', label: 'Commit Offset', tone: 'emerald', durationSec: 1.2, delaySec: 0.9 },
      ],
      metrics: [
        { label: 'Sustained Rate', value: '1.2M msg/s', delta: 'Multi-Group', trend: 'good' },
        { label: 'Produce p99', value: '4.1 ms', delta: 'acks=all Safe', trend: 'good' },
        { label: 'Consumer Lag', value: '< 25 ms', delta: '12 Workers', trend: 'good' },
        { label: 'Availability', value: '99.99%', delta: '3-AZ KRaft', trend: 'good' },
      ],
    },
  ],
  deepDive: [
    {
      id: 'why-kafka-is-fast-on-disk',
      heading: 'Why Apache Kafka Is So Fast Even Though It Writes to Disk',
      paragraphs: [
        'In Apache Kafka architecture, every partition is an immutable append-only log written in sequential disk segments. Modern NVMe and SAS drives sustain 600+ MB/s sequentially, beating random B-Tree disk seeks by orders of magnitude.',
        'Kafka pairs sequential appends with the Linux OS page cache and zero-copy sendfile(). Producers write into kernel page memory without bloated JVM heaps, and consumers stream bytes from page cache to the NIC socket via DMA in two context switches instead of four.',
      ],
      bulletPoints: [
        {
          title: 'OS Page Cache Beats JVM Heap',
          detail:
            'Allocating 50-65% of broker RAM to OS page cache avoids GC pauses and serves 99% of live tail reads from RAM.',
        },
        {
          title: 'Batching + zstd Compression',
          detail:
            'Using linger.ms=5 and batch.size=65536 lets producers pack hundreds of events per frame, cutting disk and NIC traffic 3x.',
        },
      ],
    },
    {
      id: 'partitions-consumer-groups-backpressure',
      heading: 'Partitions, Consumer Groups, Ordering & DLQ Backpressure',
      paragraphs: [
        'A Kafka topic splits into P partitions. Producers hash a partition key (order_id or user_id) so events for one entity stay strictly FIFO inside one partition while writes scale across brokers.',
        'Each consumer group assigns one partition to at most one active consumer. Extra workers beyond P sit idle. Slow workers create pull-based backpressure tracked via consumer lag, while repeated poison pills route to a dead-letter queue (DLQ).',
      ],
      codeSnippet: {
        language: 'go',
        title: 'Keyed Kafka Producer (acks=all) & Manual Offset Commit Consumer in Go',
        code: `writer := &kafka.Writer{
    Addr:         kafka.TCP("broker-1:9092", "broker-2:9092"),
    Topic:        "orders.events",
    Balancer:     &kafka.Hash{},          // Keeps order_id ordered in 1 partition
    RequiredAcks: kafka.RequireAll,       // Wait for all ISR replicas (acks=all)
    BatchSize:    200,
    BatchTimeout: 5 * time.Millisecond,   // linger.ms=5 for high throughput
    Compression:  kafka.Zstd,
}

for {
    msg, err := reader.FetchMessage(ctx) // Explicit fetch for manual offset commit
    if err != nil {
        break
    }
    if err := processWithRetries(ctx, msg, 3); err != nil {
        _ = dlqWriter.WriteMessages(ctx, toDlqMsg(msg, err)) // Isolate poison pill
    }
    _ = reader.CommitMessages(ctx, msg)  // Commit offset only after sink/DLQ succeeds
}`,
      },
    },
    {
      id: 'isr-acks-and-kraft',
      heading: 'Durability With acks=all, ISR, and KRaft Quorum',
      paragraphs: [
        'acks=0 skips broker replies (lossy). acks=1 waits only for the partition leader, risking data loss if that broker crashes before replication. Payment and order topics enforce acks=all with replication factor 3 and min.insync.replicas=2.',
        'Under acks=all, the leader waits for every In-Sync Replicas (ISR) follower before confirming. Kafka 3.x+ replaces ZooKeeper with KRaft, an internal Raft controller quorum that cuts broker failover from 30s to under 3s.',
      ],
      bulletPoints: [
        {
          title: 'Consumer Group Rebalancing',
          detail:
            'Use CooperativeStickyAssignor instead of stop-the-world rebalancing so scaling a consumer pod reassigns only affected partitions.',
        },
        {
          title: 'Log Retention vs Log Compaction',
          detail:
            'Use time retention (7 days) for stream replay, or log compaction to retain only the latest key state for CDC.',
        },
      ],
    },
  ],
  capacityMath: {
    heading: 'Kafka Cluster Sizing (1M Events/Sec · 7-Day Retention)',
    scenario:
      'Size bandwidth, partitions, storage, and brokers for 1,000,000 events/sec (500 B raw JSON compressed 2.5x with zstd).',
    assumptions: [
      'Peak ingest: 1,000,000 events/sec (200 bytes compressed)',
      'Replication factor (RF): 3 across 3 AZs (min.insync.replicas=2)',
      'Retention: 7 days (604,800 seconds) for replay & audit',
      '1 worker handles ~25K events/sec; 1 NVMe broker writes ~150 MB/s',
    ],
    calculations: [
      {
        label: 'Compressed Ingress Bandwidth',
        formula: '1,000,000/s × 200 B',
        result: '200 MB/s (~1.6 Gbps leader)',
      },
      {
        label: 'Total Write Load (RF=3)',
        formula: '200 MB/s × 3 replicas',
        result: '600 MB/s cluster writes',
      },
      {
        label: '7-Day Cluster Disk Storage',
        formula: '200 MB/s × 604,800s × 3 RF',
        result: '~363 TB usable disk',
      },
      {
        label: 'Partitions & Brokers Needed',
        formula: 'ceil(1M / 25K) = 40; ceil(600 / 150) + 2',
        result: '48 partitions · 6 brokers',
      },
    ],
    conclusion:
      'Six NVMe brokers running 48 partitions sustain 1M events/sec with RF=3 durability and 7-day replay storage.',
  },
  comparison: {
    heading: 'Apache Kafka vs. RabbitMQ vs. Amazon SQS vs. Redis Streams',
    summary:
      'Pick a partitioned commit log for replay and multi-group fan-out; pick a task queue for routing and worker jobs.',
    columns: [
      'System',
      'Storage Model',
      'Throughput',
      'Replay & Fan-Out',
      'Best Fit',
    ],
    rows: [
      [
        'Apache Kafka',
        'Partitioned append log',
        '1M+ msg/sec',
        'Full time/offset replay',
        'Event streaming, CDC, telemetry',
      ],
      [
        'RabbitMQ',
        'Smart broker queues',
        '30K-100K msg/sec',
        'Deleted after ACK',
        'Complex routing, work queues',
      ],
      [
        'Amazon SQS',
        'Managed queue (Std/FIFO)',
        'Unlimited / 3K FIFO',
        'Deleted after delete',
        'Zero-ops serverless decoupling',
      ],
      [
        'Redis Streams',
        'In-memory radix stream',
        '100K-500K msg/sec',
        'RAM-bounded history',
        'Sub-ms ephemeral streams',
      ],
    ],
  },
  cheatSheet: {
    whenToUse: [
      'High-throughput event streaming (100K-1M+ events/sec), telemetry, and CDC pipelines.',
      'Multiple consumer groups replaying the same event log independently by offset.',
      'Strict per-key ordering (order_id, user_id) without single-queue bottlenecks.',
    ],
    whenToAvoid: [
      'Background jobs needing per-message priorities or delays (use SQS or RabbitMQ).',
      'Small teams wanting zero broker ops for low-volume async tasks.',
    ],
    keyNumbers: [
      { label: 'Seq disk / NVMe write', value: '600+ MB/s' },
      { label: 'sendfile() switches', value: '4 down to 2' },
      { label: 'Prod replication', value: 'RF=3, min.isr=2' },
      { label: 'Batch linger window', value: '5 - 20 ms' },
      { label: 'KRaft failover time', value: '1 - 3 seconds' },
      { label: 'Max partitions/broker', value: '~4,000 limit' },
    ],
    commonMistakes: [
      'Running 12 consumer pods on a 4-partition topic, leaving 8 pods idle.',
      'Using acks=1 on payment topics and losing writes on leader crash.',
      'Auto-committing offsets before downstream DB writes finish.',
    ],
  },
  quiz: [
    {
      id: 'q1-extra-consumers',
      prompt:
        'Your order-events topic has 6 partitions, and lag is growing. You scale the Billing Consumer Group from 6 pods to 12 pods. What happens?',
      options: [
        'Throughput doubles as 2 workers share each partition',
        'Throughput stays flat because 6 pods read 1 partition each and 6 pods sit idle',
        'Kafka splits the 6 partitions into 12 automatically',
        'Events duplicate across the 6 new pods',
      ],
      correctIndex: 1,
      explanation:
        'Kafka assigns each partition to at most one consumer per group to preserve offset order. Pods exceeding partition count sit idle.',
    },
    {
      id: 'q2-acks-durability',
      prompt:
        'A producer uses acks=1 with RF=3. The leader acks an order and crashes 5ms later before followers fetch it. What happens?',
      options: [
        'Nothing is lost because KRaft stores message payloads',
        'The acknowledged order is permanently lost when an ISR follower becomes leader',
        'Kafka rolls back the last 1,000 offsets',
        'Consumers read the packet from the dead disk',
      ],
      correctIndex: 1,
      explanation:
        'With acks=1, the leader replies before followers replicate the write. Use acks=all and min.insync.replicas=2 to keep RPO=0.',
    },
  ],
  faqs: [
    {
      question: 'Why is Apache Kafka so fast even though it writes every message to disk?',
      answer:
        'Kafka avoids random seeks by appending sequentially to partition logs at O(1) cost. It relies on Linux OS page cache and zero-copy sendfile() to stream bytes straight from kernel RAM to NIC sockets.',
    },
    {
      question: 'How do Kafka partitions and consumer groups control ordering and parallelism?',
      answer:
        'Kafka guarantees strict FIFO ordering per partition via hashed partition keys, never globally across a topic. A consumer group assigns one active worker per partition, scaling parallelism up to partition count while committing offsets independently.',
    },
    {
      question: 'What happens if a consumer group has more consumers than partitions?',
      answer:
        'Extra consumers beyond the topic partition count sit completely idle. Because each partition belongs to only one worker per consumer group, adding workers past P adds zero throughput until you increase partition count.',
    },
    {
      question: 'How do acks=all and In-Sync Replicas (ISR) prevent data loss?',
      answer:
        'With acks=all and min.insync.replicas=2 on a 3-replica topic, the leader waits for caught-up ISR followers before acknowledging. If the leader crashes, KRaft promotes an ISR follower with zero lost committed writes.',
    },
    {
      question: 'When should you choose Kafka vs RabbitMQ or SQS?',
      answer:
        'Choose Apache Kafka for 100K-1M+ events/sec streaming, multi-group fan-out, and offset replay. Choose RabbitMQ or Amazon SQS for traditional work queues, complex routing keys, priority jobs, or zero-ops serverless tasks.',
    },
  ],
  relatedSlugs: [
    'circuit-breaker-and-bulkhead',
    'database-replication-lag',
    'caching-strategies-explained',
  ],
};
