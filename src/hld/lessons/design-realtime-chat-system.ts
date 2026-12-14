import type { HldLesson } from '../types';

export const designRealtimeChatSystemLesson: HldLesson = {
  slug: 'design-realtime-chat-system',
  lessonNumber: 21,
  moduleId: 'case-studies',
  track: 'system-design-workflow',
  systemDesignCategory: 'realtime-collaborative',
  title: 'Design a Real-Time Chat System (WhatsApp)',
  subtitle:
    'Trace WhatsApp end to end across Signal E2EE keys, stateful WebSocket gateways, Redis session tables, Cassandra offline queues, S3 media, and group fan-out.',
  difficulty: 'Advanced',
  summary:
    'Learn WhatsApp system design end to end for 2B users, 500M concurrent sockets, and 100B daily messages. Trace Signal Protocol X3DH key exchange (K1–K3), real-time WebSocket routing via Redis connection registry (S1–S4, D1–D2), Cassandra offline store-and-forward with APNs/FCM wakeups (O1–O3), bounded group fan-out with sender keys (G1–G2), and encrypted S3 media delivery (M1–M3).',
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
    readingTimeMinutes: 9,
  },
  infographic: {
    src: '/assets/hld/design-realtime-chat-system-infographic.png',
    alt: 'WhatsApp real-time chat causal HLD flow infographic showing Signal E2EE MySQL Key Server, L4 Load Balancer, Erlang WebSocket Chat Servers, Redis Session Registry, Cassandra Offline Queue with APNs/FCM, Group Service fan-out, and S3 CDN encrypted media',
    caption:
      'End-to-end WhatsApp architecture: Signal E2EE key exchange (K1–K3), live WebSocket delivery (S1–S4, D1–D2), offline queue + APNs/FCM (O1–O3), group fan-out (G1–G2), and encrypted S3 media (M1–M3).',
    width: 1344,
    height: 756,
  },
  reel: {
    hook: 'How WhatsApp Delivers Messages When You Go Offline',
    tag: 'HLD WORKFLOW · 21',
    cta: 'Interactive WhatsApp HLD at ikshitij.com/hld',
    accent: 'emerald',
  },
  diagram: {
    layout: 'workflow',
    ariaTitle: 'Interactive causal HLD flow diagram for WhatsApp real-time chat system design',
    ariaDescription:
      'Causal left-to-right system architecture diagram tracing Signal E2EE key exchange (Key Server, MySQL Key DB), 1:1 WebSocket send and delivery (Alice, Bob, L4 Load Balancer, Erlang Chat Servers, Session Router, Redis Session Table), offline store-and-forward (Cassandra Offline Queue, APNs/FCM Push), Group Fan-out (Group Service, Group Members), and Encrypted Media (Media Service, S3 Blob Store, CDN Edge).',
    zones: [
      {
        id: 'flow-realtime',
        label: '1:1 REAL-TIME SEND & DELIVERY (S1–S4 · D1–D2) & E2EE KEYS (K1–K3)',
        x: 24,
        y: 16,
        width: 1072,
        height: 266,
        reel: { x: 24, y: 18, width: 492, height: 180 },
        tone: 'emerald',
      },
      {
        id: 'flow-offline-group',
        label: 'OFFLINE STORE & FORWARD (O1–O3) · GROUP FAN-OUT (G1–G2) · OPS',
        x: 24,
        y: 300,
        width: 1072,
        height: 222,
        reel: { x: 24, y: 212, width: 492, height: 210 },
        tone: 'blue',
      },
      {
        id: 'flow-media',
        label: 'ENCRYPTED MEDIA PIPELINE (M1–M3)',
        x: 24,
        y: 540,
        width: 1072,
        height: 196,
        reel: { x: 24, y: 436, width: 492, height: 164 },
        tone: 'amber',
      },
    ],
    nodes: [
      {
        id: 'alice',
        label: 'Alice (Sender)',
        sublabel: 'Signal X3DH + Ratchet',
        icon: 'mobile',
        pos: { x: 105, y: 218 },
        reelPos: { x: 135, y: 68 },
        note: 'Encrypts every payload end-to-end using Signal Protocol Double Ratchet and attaches an idempotent client_msg_id.',
        inspector: {
          role: 'Encrypts messages client-side with Signal E2EE and sends compact frames over one persistent WebSocket.',
          examples: ['iOS / Android App', 'WhatsApp Web', 'Signal Protocol SDK'],
          bottleneck: 'Retrying after flaky cellular drops without a client_msg_id creates duplicate chat bubbles.',
          scalingTip: 'Keep text frames tiny over WebSocket and upload encrypted media directly via S3 pre-signed URLs.',
        },
      },
      {
        id: 'bob',
        label: 'Bob (Recipient)',
        sublabel: 'Online / Offline',
        icon: 'mobile',
        pos: { x: 105, y: 92 },
        reelPos: { x: 405, y: 68 },
        inspector: {
          role: 'Receives live WebSocket pushes when online or wakes via silent APNs/FCM push to drain offline messages.',
          examples: ['iOS APNs Client', 'Android FCM Client', 'Local SQLite Store'],
          bottleneck: 'Subways and elevators constantly sever TCP sockets, requiring cursor-based catch-up on reconnect.',
          scalingTip: 'Acknowledge each delivered message ID so the server deletes transient offline rows immediately.',
        },
      },
      {
        id: 'l4-lb',
        label: 'L4 Load Balancer',
        sublabel: 'Sticky TCP / WSS',
        icon: 'load-balancer',
        pos: { x: 320, y: 155 },
        reelPos: { x: 270, y: 155 },
        inspector: {
          role: 'Distributes millions of long-lived TCP/WebSocket connections evenly across Erlang/Go Chat Servers.',
          examples: ['IPVS / L4 NLB', 'Maglev', 'Envoy TCP Proxy'],
          bottleneck: 'L7 proxies buffer HTTP headers per frame and waste memory on persistent binary chat sockets.',
          scalingTip: 'Use direct L4 DSR/Maglev balancing so gateways sustain millions of concurrent sockets cleanly.',
        },
      },
      {
        id: 'chat-servers',
        label: 'Chat Servers',
        sublabel: 'Erlang · 2M Conns',
        icon: 'server',
        pos: { x: 545, y: 155 },
        reelPos: { x: 270, y: 245 },
        note: 'Stateful BEAM/Erlang (ejabberd) or Go epoll nodes holding up to ~2M concurrent TCP sockets per tuned host (~250 servers for 500M conns).',
        inspector: {
          role: 'Maintains persistent WebSockets, processes 5s presence heartbeats, assigns Snowflake IDs, and forwards frames.',
          examples: ['Erlang / BEAM (ejabberd)', 'Go epoll Gateways', 'Rust Tokio Nodes'],
          bottleneck: 'Abruptly killing a box drops 2M connections at once and triggers a thundering reconnect storm.',
          scalingTip: 'Drain sockets gradually over 5–10 minutes during deploys with jittered client reconnect backoff.',
        },
      },
      {
        id: 'key-svc',
        label: 'Key Server',
        sublabel: 'X3DH PreKey Bundles',
        icon: 'rate-limiter',
        pos: { x: 770, y: 86 },
        reelPos: { x: 135, y: 340 },
        note: 'Serves public Identity Keys, Signed PreKeys, and One-Time PreKeys so Alice establishes E2EE even while Bob is offline.',
        inspector: {
          role: 'Hands out recipient public PreKey bundles for asynchronous Signal X3DH session handshakes.',
          examples: ['Signal Key Distribution Service', 'HSM-Backed Key API'],
          bottleneck: 'Running out of One-Time PreKeys for popular accounts degrades forward secrecy until the phone reconnects.',
          scalingTip: 'Pre-upload batches of 100 One-Time PreKeys per device and replenish when count dips below 20.',
        },
      },
      {
        id: 'key-db',
        label: 'Key & Account DB',
        sublabel: 'MySQL · Identity Keys',
        icon: 'mysql',
        pos: { x: 990, y: 86 },
        reelPos: { x: 405, y: 340 },
        inspector: {
          role: 'Durable relational store holding user accounts, device registrations, and public PreKey bundles (never private keys).',
          examples: ['MySQL / Vitess Sharded', 'PostgreSQL Primary + Replicas'],
          bottleneck: 'Unsharded account lookups choke when billions of devices rotate keys simultaneously.',
          scalingTip: 'Shard by user_id and cache immutable Identity Keys briefly while strictly popping One-Time PreKeys once.',
        },
      },
      {
        id: 'router',
        label: 'Session Router',
        sublabel: 'Conn Lookup · Fanout',
        icon: 'microservice',
        pos: { x: 770, y: 218 },
        reelPos: { x: 135, y: 425 },
        inspector: {
          role: 'Resolves recipient gateway nodes via Redis, routes online pushes over internal RPC, or spills to Offline Queue.',
          examples: ['Go Chat Router', 'Erlang Distributed Mesh'],
          bottleneck: 'Broadcasting to all 250 chat nodes to find one user burns O(N) cluster bandwidth.',
          scalingTip: 'Lookup conn:{user_id} -> gateway_id in Redis in 0.5ms for O(1) direct inter-node RPC.',
        },
      },
      {
        id: 'session-redis',
        label: 'Session Table',
        sublabel: 'Redis · user -> node',
        icon: 'redis',
        pos: { x: 990, y: 218 },
        reelPos: { x: 405, y: 425 },
        note: 'Connection registry mapping user_id -> chat_server_id + 30s presence TTL refreshed by 5s client heartbeats.',
        inspector: {
          role: 'In-memory connection registry and presence store tracking active socket ownership and last-seen state.',
          examples: ['Redis Cluster', 'Valkey', 'Mnesia In-RAM Table'],
          bottleneck: 'Eagerly broadcasting every online/offline heartbeat flip to 500 contacts causes presence storms.',
          scalingTip: 'Debounce drops with a 30s grace window and fetch friend presence lazily when opening a chat.',
        },
      },
      {
        id: 'group-members',
        label: 'Group Members',
        sublabel: 'Sender Keys · <=1K',
        icon: 'users',
        pos: { x: 105, y: 412 },
        reelPos: { x: 115, y: 505 },
        inspector: {
          role: 'Up to 1,024 recipients in a group chat decrypting messages using cached Signal Sender Keys.',
          examples: ['Group Mobile Clients', 'Linked Desktop Devices'],
          bottleneck: 'Encrypting 1,000 pairwise ciphertexts on the sender phone drains battery and upload bandwidth.',
          scalingTip: 'Use Signal Sender Keys so the sender encrypts once and the server fans out one ciphertext blob.',
        },
      },
      {
        id: 'group-svc',
        label: 'Group Service',
        sublabel: 'Membership · Fanout',
        icon: 'microservice',
        pos: { x: 355, y: 412 },
        reelPos: { x: 270, y: 505 },
        note: 'Caps groups at ~1,024 members; resolves recipient list and fans out encrypted frames asynchronously across sockets and offline queues.',
        inspector: {
          role: 'Manages group membership lists, admin roles, and bounded server-side message fan-out.',
          examples: ['Group Membership Service', 'Async Fanout Workers'],
          bottleneck: 'Synchronous fan-out to 1,000 members stalls the sender single-tick acknowledgement.',
          scalingTip: 'Persist and ack sender immediately, then dispatch per-member deliveries asynchronously.',
        },
      },
      {
        id: 'push-gw',
        label: 'Push (APNs/FCM)',
        sublabel: 'Zero-Content Wake',
        icon: 'monitor',
        pos: { x: 565, y: 456 },
        reelPos: { x: 425, y: 505 },
        note: 'Sends content-free wakeup notifications via APNs/FCM so neither Apple nor Google ever sees message plaintext.',
        inspector: {
          role: 'Dispatches mobile wakeups for offline recipients so the app reconnects and fetches queued ciphertext.',
          examples: ['Apple APNs', 'Firebase FCM'],
          bottleneck: 'Pushing every message in an active 500-person group floods mobile push quotas.',
          scalingTip: 'Coalesce rapid offline bursts per conversation and strip plaintext to preserve E2EE.',
        },
      },
      {
        id: 'offline-queue',
        label: 'Offline Queue',
        sublabel: 'Cassandra · 30d Del',
        icon: 'cassandra',
        pos: { x: 770, y: 386 },
        reelPos: { x: 135, y: 565 },
        note: 'WhatsApp delete-on-ack store (Cassandra/Mnesia) partitioned by (recipient_id, msg_id); purged on delivery ack with 30-day max TTL.',
        inspector: {
          role: 'Wide-column per-user offline mailbox holding undelivered ciphertext clustered by Snowflake message_id.',
          examples: ['Apache Cassandra', 'Mnesia / ScyllaDB'],
          bottleneck: 'Retaining forever on servers multiplies storage 100x; random UUIDs prevent sequential cursor scans.',
          scalingTip: 'Cluster by (recipient_id, message_id ASC), delete rows once delivery ack arrives, and expire after 30 days.',
        },
      },
      {
        id: 'monitoring',
        label: 'Prometheus',
        sublabel: 'Sockets · Ack Lag',
        icon: 'prometheus',
        pos: { x: 990, y: 412 },
        reelPos: { x: 405, y: 565 },
        inspector: {
          role: 'Tracks open WebSockets per node, delivery receipt p99 latency, offline queue depth, and APNs/FCM errors.',
          examples: ['Prometheus', 'Grafana Alerts'],
          bottleneck: 'High-cardinality user labels blow up metrics storage at 2B users.',
          scalingTip: 'Aggregate by region, gateway_pool, delivery_path (online/offline), and error_code.',
        },
      },
      {
        id: 'media-svc',
        label: 'Media Service',
        sublabel: 'AES Blob · Pre-Sign',
        icon: 'server',
        pos: { x: 250, y: 646 },
        reelPos: { x: 120, y: 572 },
        note: 'Client encrypts photo/video locally with a random AES-256 key, uploads ciphertext via pre-signed URL, and sends key + hash inside E2EE chat.',
        inspector: {
          role: 'Authenticates uploads, issues pre-signed S3 URLs, and deduplicates or validates encrypted media sizes.',
          examples: ['Stateless Go Media API', 'HTTP Chunked Upload'],
          bottleneck: 'Streaming 20 MB videos over stateful WebSocket gateways chokes text messaging queues.',
          scalingTip: 'Keep media strictly on stateless HTTP upload endpoints separate from WebSocket chat nodes.',
        },
      },
      {
        id: 'blob-store',
        label: 'Blob Store (S3)',
        sublabel: 'Encrypted Media TTL',
        icon: 's3',
        pos: { x: 560, y: 646 },
        reelPos: { x: 270, y: 572 },
        inspector: {
          role: 'Durable object storage holding AES-encrypted images, voice notes, and videos with automatic lifecycle expiry.',
          examples: ['Amazon S3', 'Google Cloud Storage', 'Ceph'],
          bottleneck: 'Storing 5B daily media files indefinitely drives petabytes of cold storage spend.',
          scalingTip: 'Apply 30-day lifecycle TTL policies once recipients download encrypted blobs to device storage.',
        },
      },
      {
        id: 'cdn',
        label: 'CDN Edge',
        sublabel: 'Encrypted Blob Fetch',
        icon: 'cdn',
        pos: { x: 840, y: 646 },
        reelPos: { x: 420, y: 572 },
        inspector: {
          role: 'Serves encrypted media blobs close to recipients globally, especially critical for 1,000-member group photo shares.',
          examples: ['CloudFront', 'Cloudflare', 'Fastly'],
          bottleneck: '1,000 group members downloading the same 5 MB video straight from origin S3 spikes egress cost.',
          scalingTip: 'Cache encrypted immutable media blobs by content hash at edge PoPs.',
        },
      },
    ],
    edges: [
      // Signal E2EE key exchange (K1–K3) — solid blue
      { id: 'e-k1', from: 'alice', to: 'key-svc', label: 'K1 PreKey', flowId: 'keys', tone: 'blue', style: 'solid', curve: -120 },
      { id: 'e-k2', from: 'key-svc', to: 'key-db', label: 'K2 Fetch', flowId: 'keys', tone: 'blue', style: 'solid', curve: 0 },
      { id: 'e-k3', from: 'key-svc', to: 'alice', label: 'K3 Bundle', flowId: 'keys', tone: 'blue', style: 'dotted', curve: 145 },

      // Online 1:1 send & delivery + receipts (S1–S4, D1–D2) — solid emerald
      { id: 'e-s1', from: 'alice', to: 'l4-lb', label: 'S1 WSS', flowId: 'send', tone: 'emerald', style: 'solid', curve: 0 },
      { id: 'e-s2', from: 'l4-lb', to: 'chat-servers', label: 'S2 Frame', flowId: 'send', tone: 'emerald', style: 'solid', curve: 0 },
      { id: 'e-s3', from: 'chat-servers', to: 'router', label: 'S3 Route', flowId: 'send', tone: 'emerald', style: 'solid', curve: 0 },
      { id: 'e-s4', from: 'router', to: 'session-redis', label: 'S4 Conn?', flowId: 'send', tone: 'emerald', style: 'solid', curve: 0 },
      { id: 'e-d1', from: 'router', to: 'chat-servers', label: 'D1 Push', flowId: 'send', tone: 'emerald', style: 'dashed', curve: 32 },
      { id: 'e-d2', from: 'l4-lb', to: 'bob', label: 'D2 + Ticks', flowId: 'send', tone: 'emerald', style: 'solid', curve: 0 },

      // Offline store & forward (O1–O3) — dashed amber
      { id: 'e-o1', from: 'router', to: 'offline-queue', label: 'O1 Store', flowId: 'offline', tone: 'amber', style: 'dashed', curve: 0 },
      { id: 'e-o2', from: 'offline-queue', to: 'push-gw', label: 'O2 Wake', flowId: 'offline', tone: 'amber', style: 'dashed', curve: 0 },
      { id: 'e-o3', from: 'push-gw', to: 'bob', label: 'O3 APNs', flowId: 'offline', tone: 'amber', style: 'dashed', curve: 42 },

      // Group fan-out (G1–G2) — dashed rose
      { id: 'e-g1', from: 'chat-servers', to: 'group-svc', label: 'G1 Group', flowId: 'group', tone: 'rose', style: 'dashed', curve: 0 },
      { id: 'e-g2', from: 'group-svc', to: 'group-members', label: 'G2 Fanout', flowId: 'group', tone: 'rose', style: 'dashed', curve: 0 },

      // Encrypted media pipeline (M1–M3) & metrics — dotted zinc/amber
      { id: 'e-m1', from: 'alice', to: 'media-svc', label: 'M1 AES Up', flowId: 'media', tone: 'zinc', style: 'dotted', curve: -40 },
      { id: 'e-m2', from: 'media-svc', to: 'blob-store', label: 'M2 S3 Put', flowId: 'media', tone: 'zinc', style: 'dotted', curve: 0 },
      { id: 'e-m3', from: 'blob-store', to: 'cdn', label: 'M3 Edge', flowId: 'media', tone: 'zinc', style: 'dotted', curve: 0 },
      { id: 'e-obs', from: 'offline-queue', to: 'monitoring', label: 'Lag', flowId: 'offline', tone: 'zinc', style: 'dotted', curve: 0 },
    ],
  },
  workflowFlows: [
    {
      id: 'keys',
      label: 'Signal E2EE key exchange (K1–K3)',
      shortLabel: 'E2EE Keys (K1–K3)',
      tone: 'blue',
      lineStyle: 'solid',
      stepNumbers: [1],
      items: [
        {
          code: 'K1–K3',
          summary: 'Alice fetches Bob public X3DH PreKey bundle from Key Server / MySQL to derive an E2EE Double Ratchet session.',
          stepNumber: 1,
          highlightNodes: ['alice', 'key-svc', 'key-db'],
          highlightEdges: ['e-k1', 'e-k2', 'e-k3'],
        },
      ],
    },
    {
      id: 'send',
      label: 'Real-time 1:1 send & receipts (S1–S4, D1–D2)',
      shortLabel: '1:1 Online (S1–D2)',
      tone: 'emerald',
      lineStyle: 'solid',
      stepNumbers: [2, 3],
      items: [
        {
          code: 'S1–S2',
          summary: 'Alice sends encrypted frame over persistent WebSocket through L4 Load Balancer to Erlang Chat Server.',
          stepNumber: 2,
          highlightNodes: ['alice', 'l4-lb', 'chat-servers'],
          highlightEdges: ['e-s1', 'e-s2'],
        },
        {
          code: 'S3–S4',
          summary: 'Session Router assigns Snowflake ID and queries Redis connection registry (conn:bob -> gw_node) in 0.5ms.',
          stepNumber: 2,
          highlightNodes: ['chat-servers', 'router', 'session-redis'],
          highlightEdges: ['e-s3', 'e-s4'],
        },
        {
          code: 'D1–D2',
          summary: 'Target Chat Server pushes live ciphertext to Bob socket and returns double-tick delivery receipt in <40ms.',
          stepNumber: 3,
          highlightNodes: ['router', 'chat-servers', 'l4-lb', 'bob'],
          highlightEdges: ['e-d1', 'e-d2'],
        },
      ],
    },
    {
      id: 'offline',
      label: 'Offline store & forward (O1–O3)',
      shortLabel: 'Offline (O1–O3)',
      tone: 'amber',
      lineStyle: 'dashed',
      stepNumbers: [4],
      items: [
        {
          code: 'O1',
          summary: 'When Redis shows Bob offline, Router persists ciphertext to Cassandra Offline Queue (30d TTL, delete on ack).',
          stepNumber: 4,
          highlightNodes: ['router', 'offline-queue'],
          highlightEdges: ['e-o1'],
        },
        {
          code: 'O2–O3',
          summary: 'Content-free APNs/FCM push wakes Bob device; reconnect drains pending messages in Snowflake order.',
          stepNumber: 4,
          highlightNodes: ['offline-queue', 'push-gw', 'bob'],
          highlightEdges: ['e-o2', 'e-o3'],
        },
      ],
    },
    {
      id: 'group',
      label: 'Bounded group fan-out (G1–G2)',
      shortLabel: 'Group (G1–G2)',
      tone: 'rose',
      lineStyle: 'dashed',
      stepNumbers: [5],
      items: [
        {
          code: 'G1–G2',
          summary: 'Group Service expands up to 1,024 members and fans out single Sender-Key ciphertext asynchronously.',
          stepNumber: 5,
          highlightNodes: ['chat-servers', 'group-svc', 'group-members'],
          highlightEdges: ['e-g1', 'e-g2'],
        },
      ],
    },
    {
      id: 'media',
      label: 'Encrypted media pipeline (M1–M3)',
      shortLabel: 'Media (M1–M3)',
      tone: 'zinc',
      lineStyle: 'dotted',
      stepNumbers: [6],
      items: [
        {
          code: 'M1–M3',
          summary: 'Client AES-encrypts photo/video, uploads to S3 via Media Service, shares key in chat, and downloads via CDN.',
          stepNumber: 6,
          highlightNodes: ['alice', 'media-svc', 'blob-store', 'cdn'],
          highlightEdges: ['e-m1', 'e-m2', 'e-m3'],
        },
      ],
    },
  ],
  failureModes: [
    {
      component: 'Chat Server crashes (2M sockets lost)',
      mitigation: 'Clients apply jittered exponential reconnect backoff; Redis TTLs expire dead mappings and new gateways re-register sessions.',
    },
    {
      component: 'Recipient offline for days',
      mitigation: 'Cassandra Offline Queue retains encrypted frames up to 30 days and deletes rows immediately once delivery ack returns.',
    },
    {
      component: 'Flaky cellular retries duplicate sends',
      mitigation: 'Client attaches a UUID client_msg_id; server deduplicates retries cleanly before assigning a second Snowflake ID.',
    },
    {
      component: 'Presence heartbeat storms',
      mitigation: '5s heartbeats refresh a 30s Redis TTL; friend presence is fetched lazily on chat open instead of broadcast eagerly.',
    },
    {
      component: 'Large group video upload spikes',
      mitigation: 'Media bypasses WebSocket gateways via stateless S3 upload and caches encrypted blobs at CDN edge for 1,000 readers.',
    },
  ],
  steps: [
    {
      id: 'step-e2ee-keys',
      stepNumber: 1,
      flowId: 'keys',
      title: 'Signal Protocol X3DH Key Exchange (K1–K3)',
      reelCaption: 'Before sending a byte, Alice fetches Bob public PreKey bundle for E2EE.',
      reelDurationSec: 5.0,
      explanation:
        'WhatsApp servers never hold plaintext keys. Before her first message to Bob, Alice requests Bob public X3DH PreKey bundle from Key Server (K1), which pops one One-Time PreKey from MySQL (K2) and returns it (K3). Alice derives a Double Ratchet session key locally even if Bob is offline.',
      takeaway: 'Asynchronous X3DH PreKey bundles enable end-to-end encryption without both phones being online together.',
      nodeStates: {
        alice: 'active',
        bob: 'dimmed',
        'l4-lb': 'dimmed',
        'chat-servers': 'dimmed',
        'key-svc': 'active',
        'key-db': 'active',
        router: 'dimmed',
        'session-redis': 'dimmed',
        'group-members': 'dimmed',
        'group-svc': 'dimmed',
        'push-gw': 'dimmed',
        'offline-queue': 'dimmed',
        monitoring: 'dimmed',
        'media-svc': 'dimmed',
        'blob-store': 'dimmed',
        cdn: 'dimmed',
      },
      nodeBadges: {
        alice: { text: 'SIGNAL X3DH', tone: 'blue' },
        'key-db': { text: 'PUBLIC ONLY', tone: 'emerald' },
      },
      activeEdges: ['e-k1', 'e-k2', 'e-k3'],
      packets: [
        { id: 'p-k1', edgeId: 'e-k1', label: 'GET PreKey', tone: 'blue', durationSec: 1.1 },
        { id: 'p-k2', edgeId: 'e-k2', label: 'Pop OTPK', tone: 'blue', durationSec: 1.0, delaySec: 0.35 },
        { id: 'p-k3', edgeId: 'e-k3', label: 'Key Bundle', tone: 'emerald', durationSec: 1.1, delaySec: 0.7 },
      ],
      metrics: [
        { label: 'Server Plaintext', value: '0 Bytes', delta: 'E2EE Ratchet', trend: 'good' },
        { label: 'PreKey Lookup', value: '8 ms', delta: 'MySQL Shard', trend: 'good' },
        { label: 'Forward Secrecy', value: 'Per-Msg', delta: 'Double Ratchet', trend: 'good' },
        { label: 'Offline Init', value: 'Supported', delta: 'X3DH Async', trend: 'good' },
      ],
    },
    {
      id: 'step-ws-route',
      stepNumber: 2,
      flowId: 'send',
      title: 'Persistent WebSocket Send & Redis Session Lookup (S1–S4)',
      reelCaption: 'WebSocket skips HTTP polling churn and finds Bob gateway in 0.5ms.',
      reelDurationSec: 5.5,
      explanation:
        'Unlike HTTP long polling that burns headers every cycle, Alice keeps one persistent WebSocket (~10 KB RAM) through the L4 Load Balancer to an Erlang Chat Server (S1–S2). Session Router assigns a Snowflake ID for strict message ordering and checks the Redis connection registry (S3–S4) in 0.5ms.',
      takeaway: 'Stateful WebSocket gateways paired with a Redis connection registry route 1.2M msgs/s in O(1) time.',
      nodeStates: {
        alice: 'active',
        bob: 'idle',
        'l4-lb': 'active',
        'chat-servers': 'active',
        'key-svc': 'dimmed',
        'key-db': 'dimmed',
        router: 'active',
        'session-redis': 'active',
        'group-members': 'dimmed',
        'group-svc': 'dimmed',
        'push-gw': 'dimmed',
        'offline-queue': 'dimmed',
        monitoring: 'dimmed',
        'media-svc': 'dimmed',
        'blob-store': 'dimmed',
        cdn: 'dimmed',
      },
      nodeBadges: {
        'chat-servers': { text: '2M CONNS/BOX', tone: 'emerald' },
        'session-redis': { text: 'CONN HIT 0.5ms', tone: 'blue' },
      },
      activeEdges: ['e-s1', 'e-s2', 'e-s3', 'e-s4'],
      packets: [
        { id: 'p-s1', edgeId: 'e-s1', label: 'WSS Cipher', tone: 'emerald', durationSec: 1.0 },
        { id: 'p-s2', edgeId: 'e-s2', label: 'Snowflake ID', tone: 'emerald', durationSec: 1.0, delaySec: 0.3 },
        { id: 'p-s4', edgeId: 'e-s4', label: 'GET conn:bob', tone: 'blue', durationSec: 1.0, delaySec: 0.65 },
      ],
      metrics: [
        { label: 'Concurrent Conns', value: '500M', delta: '~250 Erlang Nodes', trend: 'good' },
        { label: 'Throughput', value: '1.2M/s', delta: '100B Msgs/Day', trend: 'good' },
        { label: 'Registry Lookup', value: '0.5 ms', delta: 'Redis RAM', trend: 'good' },
        { label: 'Sender Ack', value: '1 Tick', delta: 'Committed', trend: 'good' },
      ],
    },
    {
      id: 'step-online-delivery',
      stepNumber: 3,
      flowId: 'send',
      title: 'Live Online Delivery & Double-Tick Receipts (D1–D2)',
      reelCaption: 'Online messages cross gateway RPC and light up two grey ticks under 40ms.',
      reelDurationSec: 5.0,
      explanation:
        'Redis returns Bob active Chat Server node and confirms his 5-second presence heartbeat is fresh. Router forwards ciphertext over internal RPC (D1), Bob Chat Server pushes it down his open WebSocket (D2), and Bob device returns a delivery receipt (2 grey ticks, later 2 blue ticks on read).',
      takeaway: 'Direct cross-gateway RPC delivers live 1:1 messages in 25–45ms with zero polling overhead.',
      nodeStates: {
        alice: 'healthy',
        bob: 'active',
        'l4-lb': 'active',
        'chat-servers': 'active',
        'key-svc': 'dimmed',
        'key-db': 'dimmed',
        router: 'active',
        'session-redis': 'healthy',
        'group-members': 'dimmed',
        'group-svc': 'dimmed',
        'push-gw': 'dimmed',
        'offline-queue': 'dimmed',
        monitoring: 'dimmed',
        'media-svc': 'dimmed',
        'blob-store': 'dimmed',
        cdn: 'dimmed',
      },
      nodeBadges: {
        bob: { text: '2 TICKS · 32ms', tone: 'emerald' },
        'session-redis': { text: 'ONLINE · 5s', tone: 'emerald' },
      },
      activeEdges: ['e-d1', 'e-d2'],
      packets: [
        { id: 'p-d1', edgeId: 'e-d1', label: 'RPC -> gw-19', tone: 'emerald', durationSec: 1.0 },
        { id: 'p-d2', edgeId: 'e-d2', label: 'Msg + 2 Ticks', tone: 'emerald', durationSec: 1.1, delaySec: 0.4 },
      ],
      metrics: [
        { label: '1:1 Delivery p99', value: '32 ms', delta: 'Full-Duplex WSS', trend: 'good' },
        { label: 'Presence Beat', value: '5s / 30s TTL', delta: 'Lazy Fetch', trend: 'good' },
        { label: 'Receipt State', value: 'Delivered', delta: '2 Grey Ticks', trend: 'good' },
        { label: 'Server Storage', value: '0 Bytes', delta: 'Online Forward', trend: 'good' },
      ],
    },
    {
      id: 'step-offline-mailbox',
      stepNumber: 4,
      flowId: 'offline',
      title: 'Offline Queue & Zero-Content APNs/FCM Push (O1–O3)',
      reelCaption: 'When Bob goes offline, Cassandra stages ciphertext and APNs wakes his phone.',
      reelDurationSec: 6.0,
      explanation:
        'Bob enters a tunnel and his Redis session expires. Router writes the encrypted message to Bob Cassandra Offline Queue partitioned by recipient_id (O1) and triggers a zero-content APNs/FCM push notification (O2–O3). When Bob reconnects, his phone drains pending items in Snowflake order and the server deletes acked rows.',
      takeaway: 'WhatsApp deletes offline mailbox rows on delivery ack (30-day max TTL), keeping storage lean.',
      nodeStates: {
        alice: 'dimmed',
        bob: 'warning',
        'l4-lb': 'dimmed',
        'chat-servers': 'healthy',
        'key-svc': 'dimmed',
        'key-db': 'dimmed',
        router: 'active',
        'session-redis': 'warning',
        'group-members': 'dimmed',
        'group-svc': 'dimmed',
        'push-gw': 'active',
        'offline-queue': 'active',
        monitoring: 'healthy',
        'media-svc': 'dimmed',
        'blob-store': 'dimmed',
        cdn: 'dimmed',
      },
      nodeBadges: {
        'session-redis': { text: 'BOB OFFLINE', tone: 'amber' },
        'offline-queue': { text: 'DEL ON ACK', tone: 'amber' },
        'push-gw': { text: 'NO CONTENT', tone: 'blue' },
      },
      activeEdges: ['e-o1', 'e-o2', 'e-o3', 'e-obs'],
      packets: [
        { id: 'p-o1', edgeId: 'e-o1', label: 'Persist 30d', tone: 'amber', durationSec: 1.1 },
        { id: 'p-o2', edgeId: 'e-o2', label: 'Silent Wake', tone: 'amber', durationSec: 1.0, delaySec: 0.35 },
        { id: 'p-o3', edgeId: 'e-o3', label: 'APNs / FCM', tone: 'blue', durationSec: 1.1, delaySec: 0.7 },
      ],
      metrics: [
        { label: 'Offline Durability', value: 'RF=3', delta: 'Cassandra Log', trend: 'good' },
        { label: 'Max Retention', value: '30 Days', delta: 'Del On Ack', trend: 'good' },
        { label: 'Push Privacy', value: 'Zero Text', delta: 'E2EE Safe', trend: 'good' },
        { label: 'Message Loss', value: '0%', delta: 'Cursor Sync', trend: 'good' },
      ],
    },
    {
      id: 'step-group-fanout',
      stepNumber: 5,
      flowId: 'group',
      title: 'Bounded Group Fan-Out With Sender Keys (G1–G2)',
      reelCaption: 'Sender Keys encrypt once on phone, then Group Service fans out to 1,024 members.',
      reelDurationSec: 5.5,
      explanation:
        'Pairwise E2EE across a 1,000-person group would force Alice phone to upload 1,000 ciphertexts. Instead, Signal Sender Keys let Alice encrypt once. Chat Server forwards to Group Service (G1), which resolves membership and fans out asynchronously to online sockets or offline mailboxes (G2).',
      takeaway: 'Capping groups at ~1,024 members with Sender Keys keeps phone uploads O(1) and fan-out bounded.',
      nodeStates: {
        alice: 'healthy',
        bob: 'dimmed',
        'l4-lb': 'dimmed',
        'chat-servers': 'active',
        'key-svc': 'dimmed',
        'key-db': 'dimmed',
        router: 'healthy',
        'session-redis': 'dimmed',
        'group-members': 'active',
        'group-svc': 'active',
        'push-gw': 'dimmed',
        'offline-queue': 'healthy',
        monitoring: 'dimmed',
        'media-svc': 'dimmed',
        'blob-store': 'dimmed',
        cdn: 'dimmed',
      },
      nodeBadges: {
        'group-svc': { text: 'CAP <= 1,024', tone: 'rose' },
        'group-members': { text: '1x CIPHER', tone: 'emerald' },
      },
      activeEdges: ['e-g1', 'e-g2'],
      packets: [
        { id: 'p-g1', edgeId: 'e-g1', label: 'Group Msg', tone: 'rose', durationSec: 1.0 },
        { id: 'p-g2', edgeId: 'e-g2', label: 'Async Fanout', tone: 'rose', durationSec: 1.2, delaySec: 0.4 },
      ],
      metrics: [
        { label: 'Max Group Size', value: '1,024', delta: 'Bounded Fanout', trend: 'good' },
        { label: 'Phone Upload', value: '1x Blob', delta: 'Sender Keys', trend: 'good' },
        { label: 'Sender Ack', value: '<25 ms', delta: 'Async Fanout', trend: 'good' },
        { label: 'Order Scope', value: 'Per-Group', delta: 'Snowflake ID', trend: 'good' },
      ],
    },
    {
      id: 'step-media-pipeline',
      stepNumber: 6,
      flowId: 'media',
      title: 'Off-Socket Encrypted Media Upload & CDN Edge (M1–M3)',
      reelCaption: 'Photos encrypt with AES-256, upload to S3 via HTTP, and stream from CDN.',
      reelDurationSec: 5.5,
      explanation:
        'Large photos and videos never traverse WebSocket gateways. Alice encrypts the file with a fresh AES-256 key, uploads ciphertext via Media Service (M1) into S3 Blob Store (M2), and sends only the tiny URL, hash, and AES key over E2EE chat. Recipients fetch the blob from CDN Edge (M3).',
      takeaway: 'Splitting stateless HTTP/S3 media uploads from stateful WebSockets protects chat latency at 5B media/day.',
      nodeStates: {
        alice: 'active',
        bob: 'healthy',
        'l4-lb': 'dimmed',
        'chat-servers': 'dimmed',
        'key-svc': 'dimmed',
        'key-db': 'dimmed',
        router: 'dimmed',
        'session-redis': 'dimmed',
        'group-members': 'dimmed',
        'group-svc': 'dimmed',
        'push-gw': 'dimmed',
        'offline-queue': 'dimmed',
        monitoring: 'dimmed',
        'media-svc': 'active',
        'blob-store': 'active',
        cdn: 'active',
      },
      nodeBadges: {
        'blob-store': { text: 'AES-256 TTL', tone: 'amber' },
        cdn: { text: '5B MEDIA/DAY', tone: 'emerald' },
      },
      activeEdges: ['e-m1', 'e-m2', 'e-m3'],
      packets: [
        { id: 'p-m1', edgeId: 'e-m1', label: 'Pre-Sign Put', tone: 'amber', durationSec: 1.1 },
        { id: 'p-m2', edgeId: 'e-m2', label: 'Cipher Blob', tone: 'amber', durationSec: 1.0, delaySec: 0.35 },
        { id: 'p-m3', edgeId: 'e-m3', label: 'CDN Edge Hit', tone: 'emerald', durationSec: 1.1, delaySec: 0.7 },
      ],
      metrics: [
        { label: 'Daily Media', value: '5B Items', delta: 'Off-Socket HTTP', trend: 'good' },
        { label: 'WS Bandwidth', value: '~120 B', delta: 'URL + AES Key', trend: 'good' },
        { label: 'Group Cache Hit', value: '98%', delta: 'CDN Edge PoP', trend: 'good' },
        { label: 'Blob Lifecycle', value: '30d TTL', delta: 'Auto-Purge', trend: 'good' },
      ],
    },
  ],
  deepDive: [
    {
      id: 'websocket-and-connection-registry',
      heading: 'Stateful WebSocket Gateways & Redis Connection Registry',
      paragraphs: [
        'In WhatsApp system design, maintaining 500M active sockets is the core scaling challenge. HTTP polling wastes 98% of requests on empty responses, while Server-Sent Events (SSE) only push server-to-client and recover poorly across mobile networks.',
        'WebSocket keeps one bidirectional TCP socket open per phone (~10 KB RAM, ~2M sockets per tuned Erlang/ejabberd host). Because gateways are stateful, a Redis connection registry stores conn:{user_id} -> gateway_id so Session Router locates any online recipient in 0.5ms.',
      ],
      bulletPoints: [
        {
          title: 'Split Stateless Media HTTP from Stateful Gateways',
          detail:
            'Serve auth, PreKey bundles, and S3 media pre-signed URLs via stateless HTTP APIs so only compact chat frames touch WebSocket nodes.',
        },
        {
          title: 'Drain Sockets Without Reconnect Storms',
          detail:
            'Gradually drain 2M sockets over 10 minutes with jittered reconnect hints during rolling gateway deploys.',
        },
      ],
      codeSnippet: {
        language: 'go',
        title: 'Persist-Before-Ack, Registry Lookup & Offline Mailbox Fallback in Go',
        code: `func (s *ChatService) SendMessage(ctx context.Context, frame MsgFrame) error {
    msgID := s.snowflake.NextID()
    // 1. Locate active WebSocket gateway for recipient in Redis connection registry
    gwAddr, err := s.redis.Get(ctx, "conn:"+frame.RecipientID).Result()
    if err == nil && gwAddr != "" {
        if err := s.rpc.PushToGateway(ctx, gwAddr, frame.RecipientID, msgID, frame.Ciphertext); err == nil {
            s.gateway.AckSender(frame.SenderConnID, frame.ClientMsgID, msgID)
            return nil // Fast online path (<40ms)
        }
    }
    // 2. Recipient offline: persist to Cassandra offline queue + trigger APNs/FCM wake
    if err := s.cassandra.InsertOffline(ctx, frame.RecipientID, msgID, frame.Ciphertext); err != nil {
        return err
    }
    s.gateway.AckSender(frame.SenderConnID, frame.ClientMsgID, msgID)
    return s.pushNotifier.SendSilentWake(ctx, frame.RecipientID)
}`,
      },
    },
    {
      id: 'offline-delivery-ordering-and-receipts',
      heading: 'Offline Store-and-Forward, Message Ordering & Delivery Receipts',
      paragraphs: [
        'Mobile clock skew breaks client-side sorting. Assign a 64-bit Snowflake ID on the gateway for strict message ordering, and persist undelivered payloads to Cassandra offline queue clustered by (recipient_id, message_id ASC).',
        'Trigger a zero-content APNs or FCM push notification, drain pending rows on reconnect, and delete them immediately once delivery ack arrives (with a 30-day max TTL).',
      ],
      bulletPoints: [
        {
          title: 'Sent, Delivered & Read Receipts',
          detail:
            '1 grey tick confirms server commit; 2 grey ticks confirm recipient socket ack; 2 blue ticks confirm read.',
        },
        {
          title: 'Idempotent Retries via client_msg_id',
          detail:
            'Attach a client UUID so flaky mobile retries deduplicate cleanly without duplicate chat bubbles.',
        },
      ],
    },
    {
      id: 'presence-group-fanout-and-e2ee',
      heading: 'Presence Heartbeats, Group Fan-Out & Signal E2EE',
      paragraphs: [
        'Clients send 5-second WebSocket heartbeats, and Redis expires online status after 30s of silence to avoid churn on brief tunnels. Fetch friend presence lazily on chat open instead of broadcasting every flip.',
        'Cap WhatsApp group fan-out at 1,024 members using Signal Sender Keys so phones encrypt once. Encrypted media uploads directly to S3 and downloads via CDN.',
      ],
    },
  ],
  capacityMath: {
    heading: 'WhatsApp Global Sizing (2B Users · 500M Concurrent Sockets)',
    scenario:
      'Size Erlang Chat Servers, throughput, Redis registry, and daily media for 2B users sending 100B messages/day and 5B media items/day.',
    assumptions: [
      '500M peak concurrent WebSockets (~2M tuned sockets per Erlang/ejabberd host)',
      '100B text messages/day (~100 bytes ciphertext average)',
      '5B encrypted media items/day (~200 KB average compressed)',
      '30-day max offline queue TTL (deleted immediately on delivery ack)',
    ],
    calculations: [
      {
        label: 'Message Throughput',
        formula: '100B msgs / 86,400s',
        result: '~1.2M msgs/sec avg (~3.5M peak)',
      },
      {
        label: 'Chat Gateway Fleet',
        formula: '500M concurrent sockets ÷ 2M/server',
        result: '~250 tuned Erlang nodes (+ HA)',
      },
      {
        label: 'Redis Session Table',
        formula: '500M keys × ~100 bytes',
        result: '~50 GB across Redis Cluster',
      },
      {
        label: 'Daily Encrypted Media',
        formula: '5B items × 200 KB',
        result: '~1 PB/day (S3 + CDN + 30d TTL)',
      },
    ],
    conclusion:
      'Tuned Erlang gateways shrink 500M live sockets to ~250 boxes, while delete-on-ack offline queues and off-socket S3/CDN media keep storage and latency lean.',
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
      'Use delete-on-ack Cassandra offline queues with 30-day TTL and zero-content APNs/FCM wakeups.',
      'Offload encrypted media to stateless S3 + CDN so WebSockets carry only tiny frames.',
    ],
    whenToAvoid: [
      'Never use HTTP short polling at chat scale due to empty-request churn.',
      'Never push presence flips eagerly to hundreds of contacts per blip.',
      'Avoid pairwise client encryption on 1,000-member groups; use Signal Sender Keys.',
    ],
    keyNumbers: [
      { label: 'Concurrent sockets', value: '500M (~250 Erlang boxes)' },
      { label: 'Daily messages', value: '100B (~1.2M msgs/s)' },
      { label: 'Heartbeat / TTL', value: '5s beat / 30s TTL' },
      { label: 'Online 1:1 push p99', value: '25 - 45 ms' },
      { label: 'WhatsApp group cap', value: '~1,024 members' },
      { label: 'Offline queue TTL', value: 'Delete on ack (30d max)' },
    ],
    commonMistakes: [
      'Omitting a shared Redis connection registry across stateful gateways.',
      'Sending message plaintext inside APNs/FCM push payloads, breaking E2EE.',
      'Ordering messages by mobile client clocks instead of server Snowflake IDs.',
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
        'Broadcast every message across 250 gateways continuously',
        'Persist with Snowflake IDs in Cassandra offline queue, trigger APNs/FCM wake, and drain by cursor on reconnect',
        'Poll every 50ms over HTTP inside the subway',
      ],
      correctIndex: 2,
      explanation:
        'Snowflake IDs guarantee order despite clock skew, Cassandra offline queue ensures durability until ack, and APNs/FCM wakes the device on reconnect.',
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
        'Gateways write conn:{user_id} -> gateway_id into a Redis connection registry on socket connect. Session Router queries Redis in 0.5ms and forwards the message via RPC straight to the recipient gateway.',
    },
    {
      question: 'How are messages stored and delivered when a recipient goes offline?',
      answer:
        'Session Router persists encrypted payloads to a Cassandra offline queue by recipient_id, sends a zero-content APNs or FCM push notification, and deletes rows immediately once the reconnected phone acknowledges delivery.',
    },
    {
      question: 'How do message ordering, delivery receipts, and online presence heartbeats scale?',
      answer:
        'Server Snowflake IDs order messages without client clock skew. Delivery receipts track commit, socket ack, and read states, while presence uses 5s heartbeats, 30s TTLs, and lazy chat-open fetches.',
    },
    {
      question: 'How do group chat fan-out and end-to-end encryption (E2EE) work in WhatsApp?',
      answer:
        'Group fan-out caps groups at 1,024 members using Signal Sender Keys so the sender encrypts once. Signal Protocol X3DH and Double Ratchet keep servers blind to plaintext, offloading media to S3 and CDN.',
    },
  ],
  relatedSlugs: [
    'kafka-architecture-partitions',
    'consistent-hashing',
    'design-a-rate-limiter',
  ],
};
