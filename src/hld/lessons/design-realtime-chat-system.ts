import type { HldLesson } from '../types';

export const designRealtimeChatSystemLesson: HldLesson = {
  slug: 'design-realtime-chat-system',
  lessonNumber: 21,
  moduleId: 'case-studies',
  title: 'Design a Real-Time Chat System (WhatsApp)',
  subtitle:
    'Scale WhatsApp to 50M+ concurrent WebSockets using Redis session maps, Cassandra chat logs, offline mailboxes, APNs/FCM, and heartbeats.',
  difficulty: 'Advanced',
  summary:
    'Learn WhatsApp system design end to end for 50M+ concurrent users and 20B daily messages. Compare WebSocket, HTTP long polling, and SSE transport, trace Redis connection registry routing, enforce persist-before-ack durability in Cassandra with Snowflake IDs, queue offline messages with APNs/FCM wakeups, and scale presence heartbeats, delivery receipts, and bounded group fan-out.',
  seo: {
    metaTitle: 'WhatsApp System Design: WebSockets & Chat HLD | Kshitij',
    metaDescription:
      'Animated WhatsApp system design guide: persistent WebSockets, Redis connection registry, offline delivery mailboxes, Cassandra storage, presence, and E2EE math.',
    primaryKeyword: 'whatsapp system design',
    secondaryKeywords: [
      'design a real-time chat system',
      'chat application system design interview',
      'websocket vs long polling vs sse chat',
      'whatsapp offline message delivery queue',
      'whatsapp group chat fanout presence',
    ],
    publishedAt: '2026-12-14',
    updatedAt: '2026-12-14',
    readingTimeMinutes: 8,
  },
  infographic: {
    src: '/assets/hld/design-realtime-chat-system-infographic.png',
    alt: 'WhatsApp real-time chat system design infographic showing persistent WebSockets, Redis connection registry, Cassandra channel logs, offline mailbox queue with APNs and FCM push, delivery ticks, presence heartbeats, and Signal E2EE',
    caption:
      'Real-time WebSocket 1:1 delivery, presence heartbeats, offline per-user mailbox with APNs/FCM wake, bounded group fan-out, and Signal E2EE.',
    width: 1344,
    height: 756,
  },
  reel: {
    hook: 'How WhatsApp Delivers Messages When You Go Offline',
    tag: 'HLD VISUAL · 21',
    cta: 'Interactive WhatsApp HLD at ikshitij.com/hld',
    accent: 'emerald',
  },
  diagram: {
    ariaTitle: 'Animated WhatsApp real-time chat system design architecture diagram',
    ariaDescription:
      'Pictorial system architecture diagram tracing 1:1 and group messages from Sender Device through a stateful WebSocket Chat Gateway, Redis Presence and Connection Registry, Message Service, Cassandra channel log, and Offline Mailbox with APNs/FCM push notifications.',
    zones: [
      {
        id: 'client-zone',
        label: 'DEVICES & E2EE',
        x: 24,
        y: 34,
        width: 185,
        height: 432,
        reel: { x: 24, y: 18, width: 492, height: 112 },
        tone: 'zinc',
      },
      {
        id: 'gateway-zone',
        label: 'WS GATEWAY TIER',
        x: 245,
        y: 34,
        width: 200,
        height: 432,
        reel: { x: 24, y: 142, width: 492, height: 112 },
        tone: 'emerald',
      },
      {
        id: 'routing-zone',
        label: 'ROUTING & PRESENCE',
        x: 485,
        y: 34,
        width: 200,
        height: 432,
        reel: { x: 24, y: 276, width: 492, height: 136 },
        tone: 'blue',
      },
      {
        id: 'storage-zone',
        label: 'STORAGE & MAILBOX',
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
        id: 'sender',
        label: 'Sender Device',
        sublabel: 'E2EE · WebSocket',
        icon: 'mobile',
        pos: { x: 115, y: 155 },
        reelPos: { x: 140, y: 74 },
        inspector: {
          role: 'Encrypts text with Signal Protocol double ratchet, signs a client_msg_id, and pushes frames over a single persistent WSS socket.',
          examples: ['iOS / Android App', 'WhatsApp Web', 'Signal E2EE SDK'],
          bottleneck: 'Retrying after cellular drops without an idempotent client_msg_id duplicates chat bubbles on the server.',
          scalingTip: 'Upload media blobs directly to S3 via pre-signed URLs so WebSocket frames carry only tiny metadata.',
        },
      },
      {
        id: 'recipient',
        label: 'Recipient App',
        sublabel: 'Online / Offline',
        icon: 'mobile',
        pos: { x: 115, y: 345 },
        reelPos: { x: 400, y: 74 },
        inspector: {
          role: 'Receives live WebSocket pushes when online or wakes via APNs/FCM to drain pending mailbox messages by cursor.',
          examples: ['APNs (iOS)', 'FCM (Android)', 'SQLite Local Store'],
          bottleneck: 'Phones drop sockets inside elevators and subways constantly, requiring fast delta sync on reconnect.',
          scalingTip: 'Send delivery and read receipts asynchronously and jitter reconnect backoff after carrier outages.',
        },
      },
      {
        id: 'ws-gw',
        label: 'WS Chat Gateway',
        sublabel: '50M+ Open Conns',
        icon: 'api-gateway',
        pos: { x: 345, y: 250 },
        reelPos: { x: 270, y: 196 },
        inspector: {
          role: 'Stateful edge tier holding 100K+ persistent TCP/WebSocket connections per pod (~10 KB RAM each) with epoll/kqueue.',
          examples: ['Erlang / BEAM Nodes', 'Go epoll Gateways', 'Envoy WSS Tier'],
          bottleneck: 'Killing a pod during deploys severs 100K sockets at once, triggering a thundering reconnect storm.',
          scalingTip: 'Drain sockets gradually with GOAWAY hints over 5 minutes while new logins route via service discovery.',
        },
      },
      {
        id: 'msg-svc',
        label: 'Message Service',
        sublabel: 'Snowflake + Fanout',
        icon: 'microservice',
        pos: { x: 585, y: 145 },
        reelPos: { x: 140, y: 350 },
        inspector: {
          role: 'Assigns time-ordered Snowflake IDs, persists payloads to Cassandra before acking sender, and fans out 1:1 or group deliveries.',
          examples: ['Go Chat Router', 'Snowflake ID Gen', 'Group Fanout Worker'],
          bottleneck: 'Dispatching 1,024-member group broadcasts synchronously stalls the sender socket ack.',
          scalingTip: 'Persist once, ack the sender immediately, and fan out multi-recipient pushes via an async queue.',
        },
      },
      {
        id: 'presence',
        label: 'Presence & Map',
        sublabel: 'Redis · 5s Beat',
        icon: 'cache',
        pos: { x: 585, y: 355 },
        reelPos: { x: 400, y: 350 },
        inspector: {
          role: 'Maps user_id to active gateway node IDs in Redis and tracks online/last-seen state via 5s heartbeats with 30s TTLs.',
          examples: ['Redis Cluster', 'Pub/Sub Backplane', 'gRPC Gateway Mesh'],
          bottleneck: 'Broadcasting every online/offline flip to 500 friends creates massive presence fan-out storms.',
          scalingTip: 'Fetch friend presence lazily when opening a chat screen and debounce drops with a 30s grace window.',
        },
      },
      {
        id: 'cassandra',
        label: 'Cassandra Log',
        sublabel: 'key(channel_id)',
        icon: 'database',
        pos: { x: 825, y: 145 },
        reelPos: { x: 140, y: 516 },
        inspector: {
          role: 'Append-heavy wide-column store partitioning chat history by channel_id and clustering by descending Snowflake message_id.',
          examples: ['Apache Cassandra', 'ScyllaDB', 'HBase'],
          bottleneck: 'Using an unsharded SQL table or random UUID primary keys forces expensive disk seeks on history scrolls.',
          scalingTip: 'Cluster rows by (channel_id, message_id DESC) so recent 50-message page loads read sequentially.',
        },
      },
      {
        id: 'offline',
        label: 'Mailbox & Push',
        sublabel: 'Kafka + APNs/FCM',
        icon: 'queue',
        pos: { x: 825, y: 355 },
        reelPos: { x: 400, y: 516 },
        inspector: {
          role: 'Durable per-user offline queue storing undelivered ciphertext until the device reconnects and sends a delivery ack.',
          examples: ['Kafka + RocksDB', 'Per-User Inbox', 'APNs / FCM Gateway'],
          bottleneck: 'Retaining full multi-year plaintext on servers increases blast radius and breaks E2EE forward secrecy.',
          scalingTip: 'Prune mailbox entries right after device ack and trigger APNs/FCM wakeups only on offline sockets.',
        },
      },
    ],
    edges: [
      { id: 'sender-gw', from: 'sender', to: 'ws-gw', label: 'WSS Frame', curve: -10, reelCurve: -8 },
      { id: 'gw-recipient', from: 'ws-gw', to: 'recipient', label: 'WSS Push', curve: -14, reelCurve: 8 },
      { id: 'gw-msg', from: 'ws-gw', to: 'msg-svc', label: 'Route Msg', curve: -12, reelCurve: -10 },
      { id: 'gw-presence', from: 'ws-gw', to: 'presence', label: '5s Heartbeat', style: 'dashed', curve: 12, reelCurve: 10 },
      { id: 'msg-presence', from: 'msg-svc', to: 'presence', label: 'Find Socket', style: 'dashed', curve: 0, reelCurve: 0 },
      { id: 'msg-cassandra', from: 'msg-svc', to: 'cassandra', label: 'Append Msg', curve: 0, reelCurve: 0 },
      { id: 'msg-offline', from: 'msg-svc', to: 'offline', label: 'Offline Enq', style: 'dashed', curve: -55, reelCurve: 44 },
      { id: 'offline-recipient', from: 'offline', to: 'recipient', label: 'APNs / FCM', style: 'dashed', curve: -115, reelCurve: 110 },
    ],
  },
  steps: [
    {
      id: 'chat-polling-collapse',
      stepNumber: 1,
      title: '1. HTTP polling wastes 98% of requests and collapses at 50M users',
      reelCaption: 'HTTP polling sends 10M empty checks per second and drains mobile batteries.',
      reelDurationSec: 5,
      explanation:
        'Using HTTP short or long polling for 50M active devices forces clients to hammer servers with repeated GET /messages requests even when nobody is typing. At 5-second intervals, 50M users emit 10M empty requests/sec, saturating TLS gateways while delivery latency spikes past 4.5 seconds.',
      takeaway: 'Polling turns idle chat sessions into continuous traffic spikes; persistent bidirectional sockets eliminate empty requests.',
      nodeStates: {
        sender: 'warning',
        recipient: 'error',
        'ws-gw': 'error',
        'msg-svc': 'error',
        presence: 'dimmed',
        cassandra: 'warning',
        offline: 'dimmed',
      },
      nodeBadges: {
        recipient: { text: 'POLLING 10M/S', tone: 'rose' },
        'ws-gw': { text: 'TLS OVERLOAD', tone: 'rose' },
        'msg-svc': { text: '98% EMPTY GET', tone: 'rose' },
      },
      activeEdges: ['gw-recipient', 'gw-msg'],
      packets: [
        { id: 'p-c1a', edgeId: 'gw-recipient', reverse: true, label: 'GET /poll (Empty)', tone: 'rose', durationSec: 1.1 },
        { id: 'p-c1b', edgeId: 'gw-msg', label: '10M Empty/sec', tone: 'rose', durationSec: 1.2, delaySec: 0.3 },
      ],
      metrics: [
        { label: 'Empty Poll QPS', value: '10M req/s', delta: '98% Wasted', trend: 'bad' },
        { label: 'Delivery p99', value: '4,500 ms', delta: 'Poll Interval', trend: 'bad' },
        { label: 'Gateway CPU', value: '99%', delta: 'TLS Churn', trend: 'bad' },
        { label: 'Mobile Battery', value: 'Drained', delta: 'Radio Wakeups', trend: 'bad' },
      ],
    },
    {
      id: 'chat-websocket-registry',
      stepNumber: 2,
      title: '2. Persistent WebSockets register each user socket in Redis',
      reelCaption: 'Clients open one 10 KB WebSocket and register their gateway ID in Redis.',
      reelDurationSec: 5,
      explanation:
        'Sender Device and Recipient App upgrade once over HTTP 101 to persistent WebSocket (WSS) connections (~10 KB RAM per idle socket). WS Chat Gateway writes conn:{user_id} -> gw-42 into Redis connection registry and refreshes online presence via 5-second heartbeats with a 30-second offline TTL.',
      takeaway: 'Keep chat gateways thin and stateful for sockets, and store the user-to-gateway lookup map in Redis.',
      nodeStates: {
        sender: 'active',
        recipient: 'active',
        'ws-gw': 'active',
        'msg-svc': 'idle',
        presence: 'active',
        cassandra: 'dimmed',
        offline: 'dimmed',
      },
      nodeBadges: {
        'ws-gw': { text: '10 KB / SOCKET', tone: 'emerald' },
        presence: { text: 'REDIS MAP · 5s', tone: 'blue' },
      },
      activeEdges: ['sender-gw', 'gw-recipient', 'gw-presence'],
      packets: [
        { id: 'p-c2a', edgeId: 'sender-gw', label: 'WSS Upgrade 101', tone: 'emerald', durationSec: 1.3 },
        { id: 'p-c2b', edgeId: 'gw-presence', label: 'HSET u2 -> gw42', tone: 'blue', durationSec: 1.2, delaySec: 0.4 },
      ],
      metrics: [
        { label: 'Socket Memory', value: '10 KB / user', delta: '100K/pod', trend: 'good' },
        { label: 'Registry Lookup', value: '0.5 ms', delta: 'Redis RAM', trend: 'good' },
        { label: 'Heartbeat Rule', value: '5s / 30s TTL', delta: 'Debounce Drops', trend: 'good' },
        { label: 'Empty Polls', value: '0 req/s', delta: 'Server Push', trend: 'good' },
      ],
    },
    {
      id: 'chat-realtime-1on1-delivery',
      stepNumber: 3,
      title: '3. Online 1:1 messages persist to Cassandra first, then push under 40ms',
      reelCaption: 'Message Service writes to Cassandra before acking, then pushes over WebSocket in 38ms.',
      reelDurationSec: 5,
      explanation:
        'Sender sends an E2EE frame with client_msg_id. Message Service assigns a time-sortable Snowflake ID, appends it to Cassandra keyed by channel_id, and returns a single sent tick. It looks up the recipient socket in Redis, pushes the frame over WebSocket in 38ms, and relays double delivered and read ticks.',
      takeaway: 'Persist messages to durable storage before sending the single-tick ack so acknowledged chats are never lost.',
      nodeStates: {
        sender: 'healthy',
        recipient: 'healthy',
        'ws-gw': 'active',
        'msg-svc': 'active',
        presence: 'healthy',
        cassandra: 'active',
        offline: 'dimmed',
      },
      nodeBadges: {
        'msg-svc': { text: 'SNOWFLAKE ID', tone: 'emerald' },
        cassandra: { text: 'APPEND · 4ms', tone: 'emerald' },
        recipient: { text: 'READ TICK ✓✓', tone: 'blue' },
      },
      activeEdges: ['sender-gw', 'gw-msg', 'msg-cassandra', 'msg-presence', 'gw-recipient'],
      packets: [
        { id: 'p-c3a', edgeId: 'sender-gw', label: 'E2EE Msg', tone: 'emerald', durationSec: 1.2 },
        { id: 'p-c3b', edgeId: 'msg-cassandra', label: 'Persist First ✓', tone: 'emerald', durationSec: 1.2, delaySec: 0.3 },
        { id: 'p-c3c', edgeId: 'msg-presence', label: 'u2 @ gw-42', tone: 'blue', durationSec: 1.1, delaySec: 0.5 },
        { id: 'p-c3d', edgeId: 'gw-recipient', label: 'Push + Tick ✓✓', tone: 'emerald', durationSec: 1.2, delaySec: 0.8 },
      ],
      metrics: [
        { label: 'Online Push p99', value: '38 ms', delta: 'E2E Socket', trend: 'good' },
        { label: 'Durability Rule', value: 'Persist First', delta: '1 Grey Tick', trend: 'good' },
        { label: 'Ordering Key', value: 'Snowflake ID', delta: 'Per-Channel', trend: 'good' },
        { label: 'Receipt Flow', value: '✓ → ✓✓ Blue', delta: 'Async Ack', trend: 'good' },
      ],
    },
    {
      id: 'chat-offline-mailbox-push',
      stepNumber: 4,
      title: '4. Offline recipients queue in per-user mailboxes and wake via APNs/FCM',
      reelCaption: 'If the recipient is offline, messages queue in a mailbox and trigger APNs or FCM.',
      reelDurationSec: 5.5,
      explanation:
        'Recipient enters an elevator and misses heartbeats for 30s, clearing Redis conn:{user_id}. Message Service sees zero active sockets, writes the E2EE payload to the recipient offline mailbox (per-user inbox queue), and dispatches an APNs/FCM push notification. On reconnect, the app syncs gaps by cursor and prunes delivered items.',
      takeaway: 'Per-user offline mailboxes plus APNs/FCM push notifications guarantee zero missed messages across dead network zones.',
      nodeStates: {
        sender: 'healthy',
        recipient: 'warning',
        'ws-gw': 'active',
        'msg-svc': 'active',
        presence: 'warning',
        cassandra: 'healthy',
        offline: 'active',
      },
      nodeBadges: {
        presence: { text: 'SOCKET ABSENT', tone: 'amber' },
        offline: { text: 'MAILBOX QUEUED', tone: 'amber' },
        recipient: { text: 'APNS / FCM WAKE', tone: 'blue' },
      },
      activeEdges: ['sender-gw', 'gw-msg', 'msg-presence', 'msg-offline', 'offline-recipient'],
      packets: [
        { id: 'p-c4a', edgeId: 'msg-presence', label: 'Status: Offline', tone: 'amber', durationSec: 1.2 },
        { id: 'p-c4b', edgeId: 'msg-offline', label: 'Store Mailbox', tone: 'amber', durationSec: 1.3, delaySec: 0.4 },
        { id: 'p-c4c', edgeId: 'offline-recipient', label: 'APNs / FCM Wake', tone: 'blue', durationSec: 1.6, delaySec: 0.8 },
      ],
      metrics: [
        { label: 'Socket State', value: 'Offline (30s)', delta: 'TTL Expired', trend: 'warn' },
        { label: 'Mailbox Storage', value: '100% Queued', delta: 'Pruned on Ack', trend: 'good' },
        { label: 'Wake Channel', value: 'APNs / FCM', delta: 'OS Push Alert', trend: 'good' },
        { label: 'Reconnect Sync', value: 'Cursor Delta', delta: 'Zero Gaps', trend: 'good' },
      ],
    },
    {
      id: 'chat-group-fanout-and-storm',
      stepNumber: 5,
      title: '5. Bounded group fan-out and lazy presence stop reconnect storms',
      reelCaption: 'Capped 1,024-member async fan-out and lazy presence checks stop fan-out storms.',
      reelDurationSec: 5,
      explanation:
        'A 1,024-member group burst or 5M phones dropping simultaneously threatens huge write amplification and presence storms. Message Service caps WhatsApp groups at 1,024 members, fans out deliveries asynchronously per recipient mailbox, uses jittered reconnect backoff, and fetches online/last-seen status lazily when a user opens a chat.',
      takeaway: 'Never push every presence flip to 500 friends; cap group sizes and pull presence lazily on chat open.',
      nodeStates: {
        sender: 'active',
        recipient: 'healthy',
        'ws-gw': 'warning',
        'msg-svc': 'active',
        presence: 'active',
        cassandra: 'healthy',
        offline: 'active',
      },
      nodeBadges: {
        'ws-gw': { text: 'JITTER RECONNECT', tone: 'amber' },
        'msg-svc': { text: 'ASYNC FAN-OUT', tone: 'emerald' },
        presence: { text: 'LAZY ON OPEN', tone: 'blue' },
      },
      activeEdges: ['sender-gw', 'gw-msg', 'msg-offline', 'gw-recipient'],
      packets: [
        { id: 'p-c5a', edgeId: 'gw-msg', label: 'Group 1,024 Max', tone: 'blue', durationSec: 1.2 },
        { id: 'p-c5b', edgeId: 'msg-offline', label: 'Fanout Mailbox', tone: 'amber', durationSec: 1.3, delaySec: 0.4 },
        { id: 'p-c5c', edgeId: 'gw-recipient', label: 'Online Subset', tone: 'emerald', durationSec: 1.3, delaySec: 0.7 },
      ],
      metrics: [
        { label: 'Group Member Cap', value: '1,024 Users', delta: 'Bounded Fanout', trend: 'good' },
        { label: 'Presence Mode', value: 'Lazy Fetch', delta: '-90% Fanout', trend: 'good' },
        { label: 'Reconnect Storm', value: 'Full Jitter', delta: 'Smooth Ramp', trend: 'good' },
        { label: 'Server View', value: 'Ciphertext Only', delta: 'Signal E2EE', trend: 'good' },
      ],
    },
    {
      id: 'chat-production-steady-state',
      stepNumber: 6,
      title: '6. Multi-AZ WebSockets, Cassandra, and CDN media hit 99.99% uptime',
      reelCaption: 'Consistent-hashed gateways, Cassandra logs, and CDN media sustain 50M+ sockets at 99.99%.',
      reelDurationSec: 4.5,
      explanation:
        'In steady production, 500+ stateful WebSocket pods balance 50M+ concurrent sockets, media photos and voice notes offload straight to S3 + CDN over pre-signed HTTPS URLs, Cassandra scales writes linearly across channel_id shards, and graceful socket draining keeps WhatsApp at 99.99% availability with sub-40ms message delivery.',
      takeaway: 'Offload heavy media to object storage + CDN so chat gateways move lightweight encrypted text frames fast.',
      nodeStates: {
        sender: 'healthy',
        recipient: 'healthy',
        'ws-gw': 'healthy',
        'msg-svc': 'healthy',
        presence: 'healthy',
        cassandra: 'healthy',
        offline: 'healthy',
      },
      nodeBadges: {
        'ws-gw': { text: '50M+ WSS OK', tone: 'emerald' },
        cassandra: { text: 'SHARDED WRITE', tone: 'emerald' },
        offline: { text: 'ZERO LOSS', tone: 'emerald' },
      },
      activeEdges: ['sender-gw', 'gw-msg', 'msg-cassandra', 'gw-recipient', 'msg-presence'],
      packets: [
        { id: 'p-c6a', edgeId: 'sender-gw', label: '231K avg msg/s', tone: 'emerald', durationSec: 1.2 },
        { id: 'p-c6b', edgeId: 'msg-cassandra', label: 'Seq Append', tone: 'emerald', durationSec: 1.2, delaySec: 0.3 },
        { id: 'p-c6c', edgeId: 'gw-recipient', label: '35ms Delivery', tone: 'emerald', durationSec: 1.2, delaySec: 0.6 },
      ],
      metrics: [
        { label: 'Open Connections', value: '50M+ WSS', delta: '500+ Pods', trend: 'good' },
        { label: 'Online Delivery p99', value: '35 ms', delta: 'Bidirectional', trend: 'good' },
        { label: 'Media Offload', value: 'S3 + CDN', delta: 'Pre-Signed URL', trend: 'good' },
        { label: 'Availability', value: '99.99%', delta: 'Graceful Drain', trend: 'good' },
      ],
    },
  ],
  deepDive: [
    {
      id: 'websocket-and-connection-registry',
      heading: 'WebSockets vs. HTTP Long Polling & the Redis Connection Registry',
      paragraphs: [
        'In WhatsApp system design, maintaining millions of active sockets is the core scaling challenge. HTTP polling wastes 98% of requests on empty responses, while Server-Sent Events (SSE) only push server-to-client and recover poorly across mobile networks.',
        'WebSocket keeps one bidirectional TCP socket open per phone (~10 KB RAM). Because gateways are stateful, a Redis connection registry stores conn:{user_id} -> gateway_id so any node locates a recipient in 0.5ms.',
      ],
      bulletPoints: [
        {
          title: 'Split Stateless REST from Stateful Gateways',
          detail:
            'Serve auth, profiles, and S3 media pre-signed URLs via stateless REST APIs so only chat frames touch WebSocket nodes.',
        },
        {
          title: 'Drain Sockets Without Reconnect Storms',
          detail:
            'Gradually drain 100K sockets over 5 minutes with jittered reconnect hints during rolling gateway deploys.',
        },
      ],
      codeSnippet: {
        language: 'go',
        title: 'Persist-Before-Ack, Registry Lookup & Offline Mailbox Fallback in Go',
        code: `func (s *ChatService) SendMessage(ctx context.Context, frame MsgFrame) error {
    msgID := s.snowflake.NextID()
    // 1. Persist to Cassandra keyed by channel_id before acking sender (1 grey tick)
    if err := s.cassandra.InsertMsg(ctx, frame.ChannelID, msgID, frame.Ciphertext); err != nil {
        return err
    }
    s.gateway.AckSender(frame.SenderConnID, frame.ClientMsgID, msgID)

    // 2. Locate active WebSocket gateway for recipient in Redis connection registry
    gwAddr, err := s.redis.Get(ctx, "conn:"+frame.RecipientID).Result()
    if err == nil && gwAddr != "" {
        if err := s.rpc.PushToGateway(ctx, gwAddr, frame.RecipientID, msgID, frame.Ciphertext); err == nil {
            return nil // Fast online path (<40ms)
        }
    }
    // 3. Recipient offline: stage in per-user mailbox + trigger APNs/FCM push wake
    if err := s.mailbox.Enqueue(ctx, frame.RecipientID, msgID, frame.Ciphertext); err != nil {
        return err
    }
    return s.pushNotifier.SendWake(ctx, frame.RecipientID, frame.SenderName)
}`,
      },
    },
    {
      id: 'offline-delivery-ordering-and-receipts',
      heading: 'Offline Delivery Mailboxes, Message Ordering & Delivery Receipts',
      paragraphs: [
        'Mobile clock skew breaks client-side sorting. Assign a 64-bit Snowflake ID on the gateway for per-channel message ordering, and append rows to Cassandra or HBase clustered by (channel_id, message_id DESC).',
        'When Redis shows a recipient is offline, stage payloads in a per-user offline queue (mailbox). Trigger an APNs or FCM push notification, drain pending items on reconnect, and prune rows after delivery ack.',
      ],
      bulletPoints: [
        {
          title: 'Sent, Delivered & Read Receipts',
          detail:
            '1 grey tick confirms Cassandra commit; 2 grey ticks confirm socket ack; 2 blue ticks confirm read.',
        },
        {
          title: 'Idempotent Retries via client_msg_id',
          detail:
            'Attach a client UUID so flaky mobile retries deduplicate cleanly against Cassandra without duplicates.',
        },
      ],
    },
    {
      id: 'presence-group-fanout-and-e2ee',
      heading: 'Presence Heartbeats, Group Fan-Out & End-to-End Encryption',
      paragraphs: [
        'Clients send 5-second WebSocket heartbeats, and Redis expires online status after 30s of silence to avoid churn on brief tunnels. Fetch friend presence lazily on chat open instead of broadcasting every flip.',
        'Cap WhatsApp group fan-out at 1,024 members and dispatch deliveries asynchronously via Kafka. Signal Protocol E2EE keeps servers blind to plaintext, while encrypted media uploads straight to S3 and streams via CDN.',
      ],
    },
  ],
  capacityMath: {
    heading: 'WhatsApp Sizing (500M DAU · 50M Concurrent Sockets)',
    scenario:
      'Size WebSocket RAM, QPS, and daily Cassandra storage for 500M DAU sending 40 messages/day.',
    assumptions: [
      '10% peak concurrency = 50M active WebSockets',
      '20B messages/day (~100 bytes average payload)',
      '10 KB RAM per idle socket (100K/pod)',
      '3x evening peak multiplier',
    ],
    calculations: [
      {
        label: 'Message Throughput',
        formula: '20B / 86,400s = 231.5K avg × 3',
        result: '~231K avg · ~700K peak/s',
      },
      {
        label: 'Gateway Socket RAM',
        formula: '50M sockets × 10 KB',
        result: '500 GB RAM (~500 pods)',
      },
      {
        label: 'Daily Text Storage',
        formula: '20B msgs × 100 bytes',
        result: '~2 TB/day (~6 TB RF=3)',
      },
      {
        label: 'Redis Registry RAM',
        formula: '50M keys × ~120 bytes',
        result: '~6 GB (small cluster)',
      },
    ],
    conclusion:
      'Socket RAM (~500 GB across 500 pods) drives gateway sizing, while 20B text messages/day fit cleanly on Cassandra.',
  },
  comparison: {
    heading: 'Real-Time Chat Transport Protocols Compared',
    summary:
      'Pick bidirectional sockets for low-latency chat while avoiding polling overhead.',
    columns: [
      'Protocol',
      'Direction',
      'Idle Overhead',
      'Latency',
      'Best Fit',
    ],
    rows: [
      [
        'WebSocket (WSS)',
        'Full-duplex',
        '~10 KB / conn',
        '20 - 40 ms',
        '1:1 & group chat',
      ],
      [
        'HTTP Long Polling',
        'Half-duplex hold',
        'HTTP header churn',
        '100 - 400 ms',
        'Legacy firewall fallback',
      ],
      [
        'Server-Sent Events (SSE)',
        'Server -> Client',
        '1 HTTP stream',
        '30 - 80 ms',
        'Tickers, AI streaming',
      ],
      [
        'HTTP Short Polling',
        'Client interval',
        '10M+ empty QPS',
        '1 - 5 sec',
        'Low-QPS dashboards',
      ],
      [
        'MQTT / Custom XMPP',
        'Full-duplex binary',
        '2-byte headers',
        '15 - 35 ms',
        'IoT & mobile messaging',
      ],
    ],
  },
  cheatSheet: {
    whenToUse: [
      'Use WebSockets (or XMPP/MQTT) backed by a Redis connection registry.',
      'Persist to Cassandra by (channel_id, message_id DESC) before acking sender.',
      'Stage offline messages in a per-user mailbox with APNs/FCM push wakeups.',
    ],
    whenToAvoid: [
      'Never use HTTP short polling at chat scale due to empty-request churn.',
      'Never push presence flips eagerly to hundreds of contacts per blip.',
      'Avoid routing large media over WebSockets; use pre-signed S3 + CDN.',
    ],
    keyNumbers: [
      { label: 'Idle WebSocket RAM', value: '~10 KB / socket' },
      { label: 'Sockets / gateway pod', value: '100K - 500K' },
      { label: 'Heartbeat / TTL', value: '5s beat / 30s TTL' },
      { label: 'Online 1:1 push p99', value: '25 - 45 ms' },
      { label: 'WhatsApp group cap', value: '1,024 members' },
      { label: '20B msg/day rate', value: '~231K avg · ~700K peak' },
    ],
    commonMistakes: [
      'Omitting a shared Redis connection registry across stateful gateways.',
      'Acking the sender before persisting messages to Cassandra.',
      'Ordering messages by mobile client clocks instead of Snowflake IDs.',
    ],
  },
  quiz: [
    {
      id: 'q1-socket-routing',
      prompt:
        'User A on Gateway #4 messages online User B on Gateway #19. How does Gateway #4 route it without cluster-wide broadcasts?',
      options: [
        'Poll Cassandra every 500ms across all pods',
        'Query Redis connection registry (conn:B -> gw-19) and forward via internal RPC',
        'Use DNS Round Robin directly to User B',
        'Open peer-to-peer HTTP polling between pods',
      ],
      correctIndex: 1,
      explanation:
        'The Redis connection registry maps each online user_id to its gateway pod in 0.5ms, enabling direct cross-gateway delivery without broadcasting.',
    },
    {
      id: 'q2-offline-ordering',
      prompt:
        'User B enters a subway for 10 minutes while missing 15 messages. How do we ensure zero loss and strict order?',
      options: [
        'Sort by sender phone timestamps and skip offline storage',
        'Broadcast every message across 500 gateways continuously',
        'Persist with Snowflake IDs in Cassandra, stage in an offline mailbox with APNs/FCM, and sync by cursor',
        'Poll every 50ms over HTTP inside the subway',
      ],
      correctIndex: 2,
      explanation:
        'Snowflake IDs guarantee per-channel order despite clock skew, Cassandra ensures durability, and the offline mailbox plus APNs/FCM delivers exact gaps on reconnect.',
    },
  ],
  faqs: [
    {
      question: 'Why does WhatsApp use WebSockets instead of HTTP polling or Server-Sent Events (SSE)?',
      answer:
        'WebSocket keeps one persistent bidirectional TCP socket (~10 KB RAM) for sub-40ms messaging without empty polling requests. HTTP polling wastes 98% of traffic, and SSE only pushes one-way from server to client.',
    },
    {
      question: 'How does a chat gateway locate a recipient across millions of concurrent connections?',
      answer:
        'Gateways write conn:{user_id} -> gateway_id into a Redis connection registry on socket connect. Message Service queries Redis in 0.5ms and forwards the message via RPC straight to the recipient gateway.',
    },
    {
      question: 'How are messages stored and delivered when a recipient goes offline?',
      answer:
        'Message Service persists encrypted payloads to Cassandra by channel_id, stages undelivered items in a per-user offline mailbox queue, and sends APNs or FCM push notifications until the reconnected device acks and prunes them.',
    },
    {
      question: 'How do message ordering, delivery receipts, and online presence heartbeats scale?',
      answer:
        'Server Snowflake IDs order messages per channel without client clock skew. Delivery receipts track commit, socket ack, and read states, while presence uses 5s heartbeats, 30s TTLs, and lazy chat-open fetches.',
    },
    {
      question: 'How do group chat fan-out and end-to-end encryption (E2EE) work in WhatsApp?',
      answer:
        'Group fan-out caps groups at 1,024 members and routes deliveries via async queues to sockets or offline mailboxes. Signal Protocol E2EE keeps servers blind to plaintext, offloading media to S3 and CDN.',
    },
  ],
  relatedSlugs: [
    'kafka-architecture-partitions',
    'consistent-hashing',
    'l4-vs-l7-load-balancing',
  ],
};
