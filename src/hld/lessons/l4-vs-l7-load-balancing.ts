import type { HldLesson } from '../types';

export const l4VsL7LoadBalancingLesson: HldLesson = {
  slug: 'l4-vs-l7-load-balancing',
  lessonNumber: 5,
  moduleId: 'scaling',
  title: 'L4 vs L7 Load Balancing & Health Checks',
  subtitle:
    'Route 100K+ RPS using Layer 4 NAT/DSR, Layer 7 Envoy TLS termination, Least Connections, active /healthz probes, and Anycast ECMP.',
  difficulty: 'Intermediate',
  summary:
    'Compare Layer 4 (TCP/UDP) and Layer 7 (HTTP/gRPC) load balancers across latency, TLS termination, NAT and Direct Server Return, and path routing. See why Round Robin stalls on slow pods, how Least Connections and sticky sessions route traffic, how /healthz checks drain failing pods, and how Anycast ECMP scales active-active.',
  seo: {
    metaTitle: 'L4 vs L7 Load Balancer: Health Checks & HLD | Kshitij',
    metaDescription:
      'Animated visual guide to L4 vs L7 load balancer design: TCP NAT/DSR vs TLS termination, Least Connections, /healthz drains, and Anycast ECMP.',
    primaryKeyword: 'l4 vs l7 load balancer',
    secondaryKeywords: [
      'layer 4 vs layer 7 load balancer system design',
      'load balancing algorithms least connections round robin',
      'load balancer vs reverse proxy',
      'tls termination load balancer',
      'how to scale a load balancer active-active',
    ],
    publishedAt: '2026-12-08',
    updatedAt: '2026-12-08',
    readingTimeMinutes: 8,
  },
  infographic: {
    src: '/assets/hld/l4-vs-l7-load-balancing-infographic.png',
    alt: 'L4 vs L7 load balancer architecture infographic comparing Layer 4 TCP/UDP NAT and Direct Server Return (NLB/IPVS) with Layer 7 Envoy TLS termination and HTTP path routing, plus Active-Active Anycast BGP ECMP and /healthz pod draining',
    caption:
      'Layer 4 packet forwarding vs. Layer 7 HTTP reverse proxying, active /healthz draining, and Anycast ECMP scaling.',
    width: 1344,
    height: 756,
  },
  reel: {
    hook: 'L4 vs L7 Load Balancers Explained in 40 Seconds',
    tag: 'HLD VISUAL · 05',
    cta: 'Interactive LB flow & math at ikshitij.com/hld',
    accent: 'blue',
  },
  diagram: {
    ariaTitle: 'Animated Layer 4 vs Layer 7 load balancing and health check diagram',
    ariaDescription:
      'Pictorial system design diagram tracing traffic through Anycast BGP ECMP, a Layer 4 TCP load balancer, a Layer 7 Envoy reverse proxy with TLS termination and /healthz probing, into API and WebSocket pools.',
    zones: [
      {
        id: 'ingress-zone',
        label: 'CLIENT & ANYCAST',
        x: 24,
        y: 34,
        width: 185,
        height: 432,
        reel: { x: 24, y: 18, width: 492, height: 112 },
        tone: 'zinc',
      },
      {
        id: 'l4-zone',
        label: 'LAYER 4 (TRANSPORT)',
        x: 245,
        y: 34,
        width: 200,
        height: 432,
        reel: { x: 24, y: 142, width: 492, height: 112 },
        tone: 'emerald',
      },
      {
        id: 'l7-zone',
        label: 'LAYER 7 (APP PROXY)',
        x: 485,
        y: 34,
        width: 200,
        height: 432,
        reel: { x: 24, y: 276, width: 492, height: 136 },
        tone: 'blue',
      },
      {
        id: 'backend-zone',
        label: 'BACKEND POOLS',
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
        id: 'clients',
        label: 'Client Apps',
        sublabel: '100K RPS · TLS',
        icon: 'browser',
        pos: { x: 115, y: 155 },
        reelPos: { x: 140, y: 74 },
        inspector: {
          role: 'Browsers, mobile apps, and external webhooks opening TCP and TLS connections.',
          examples: ['Chrome / Safari', 'iOS / Android', 'Partner Webhooks'],
          bottleneck: 'Spiky connection opens saturate CPU if TLS handshakes hit app pods directly.',
          scalingTip: 'Enable HTTP/2 or HTTP/3 multiplexing and TLS 1.3 session resumption at L7.',
        },
      },
      {
        id: 'anycast',
        label: 'Anycast BGP',
        sublabel: 'ECMP Multi-VIP',
        icon: 'dns',
        pos: { x: 115, y: 345 },
        reelPos: { x: 400, y: 74 },
        inspector: {
          role: 'Announces one virtual IP across edge routers and splits flows with ECMP hashing.',
          examples: ['BGP Anycast', 'Arista ECMP', 'Cloudflare Magic'],
          bottleneck: 'Adding an L4 node can reset TCP flows unless consistent ECMP hashing is enabled.',
          scalingTip: 'Run active-active L4 balancers behind BGP ECMP so no single node caps capacity.',
        },
      },
      {
        id: 'l4',
        label: 'L4 Balancer',
        sublabel: 'NLB / IPVS NAT',
        icon: 'load-balancer',
        pos: { x: 345, y: 250 },
        reelPos: { x: 270, y: 196 },
        inspector: {
          role: 'Forwards TCP and UDP packets by IP + port 5-tuple without decrypting payloads.',
          examples: ['AWS NLB', 'Linux IPVS / eBPF', 'HAProxy TCP', 'Maglev'],
          bottleneck: 'Cannot read HTTP URLs or balance multiplexed RPCs inside one HTTP/2 socket.',
          scalingTip: 'Use Direct Server Return (DSR) for high-egress media so replies skip L4.',
        },
      },
      {
        id: 'l7',
        label: 'L7 Proxy',
        sublabel: 'Envoy TLS/HTTP',
        icon: 'api-gateway',
        pos: { x: 585, y: 145 },
        reelPos: { x: 140, y: 350 },
        inspector: {
          role: 'Terminates TLS, parses HTTP/2 and gRPC frames, and routes by path, header, or cookie.',
          examples: ['Envoy', 'NGINX', 'AWS ALB', 'HAProxy HTTP'],
          bottleneck: 'Decrypting TLS and buffering payloads burns more CPU per RPS than Layer 4.',
          scalingTip: 'Terminate TLS here and reuse warm HTTP/2 connection pools to backend pods.',
        },
      },
      {
        id: 'health',
        label: 'Health Probe',
        sublabel: '/healthz · 2s',
        icon: 'monitor',
        pos: { x: 585, y: 355 },
        reelPos: { x: 400, y: 350 },
        inspector: {
          role: 'Runs active HTTP /healthz probes and passive 5xx outlier detection to isolate bad pods.',
          examples: ['Envoy Outlier Detection', 'NGINX Active Checks', 'K8s Readiness'],
          bottleneck: 'TCP port checks miss deadlocked apps that accept sockets but return HTTP 503.',
          scalingTip: 'Fail /healthz on SIGTERM immediately and drain active requests for 15–30s.',
        },
      },
      {
        id: 'api',
        label: 'API Pool',
        sublabel: 'Least-Conn API',
        icon: 'server',
        pos: { x: 825, y: 145 },
        reelPos: { x: 140, y: 516 },
        inspector: {
          role: 'Stateless backend microservices handling REST and gRPC calls with mixed CPU costs.',
          examples: ['Go Microservices', 'Order API', 'Catalog Service'],
          bottleneck: 'Round Robin keeps piling requests onto a slow or garbage-collecting pod.',
          scalingTip: 'Use Least Connections (Power of Two Choices) so busy pods cool down.',
        },
      },
      {
        id: 'ws',
        label: 'Chat / gRPC',
        sublabel: 'Sticky · /ws',
        icon: 'microservice',
        pos: { x: 825, y: 355 },
        reelPos: { x: 400, y: 516 },
        inspector: {
          role: 'Stateful WebSocket gateways and long-lived stream pods requiring session affinity.',
          examples: ['WebSocket Gateways', 'gRPC Streams', 'Local-Cache Pods'],
          bottleneck: 'IP-hash sticky sessions break behind mobile carrier NAT sharing one IPv4.',
          scalingTip: 'Use L7 cookie or header-based Ring Hash instead of raw IP hash.',
        },
      },
    ],
    edges: [
      { id: 'clients-l4', from: 'clients', to: 'l4', label: 'TCP SYN', curve: -10, reelCurve: -8 },
      { id: 'anycast-l4', from: 'anycast', to: 'l4', label: 'BGP ECMP', style: 'dashed', curve: 10, reelCurve: 8 },
      { id: 'l4-l7', from: 'l4', to: 'l7', label: 'NAT Fwd', curve: -12, reelCurve: -10 },
      { id: 'l4-health', from: 'l4', to: 'health', label: 'L4 Probe', style: 'dashed', curve: 12, reelCurve: 10 },
      { id: 'health-l7', from: 'health', to: 'l7', label: 'Drain Map', style: 'dashed', curve: 0, reelCurve: 0 },
      { id: 'l7-api', from: 'l7', to: 'api', label: '/api L7', curve: 0, reelCurve: 0 },
      { id: 'l7-ws', from: 'l7', to: 'ws', label: '/ws Sticky', curve: -64, reelCurve: -48 },
      { id: 'health-api', from: 'health', to: 'api', label: '/healthz', style: 'dashed', curve: 64, reelCurve: 48 },
      { id: 'health-ws', from: 'health', to: 'ws', label: '5xx Check', style: 'dashed', curve: 0, reelCurve: 0 },
    ],
  },
  steps: [
    {
      id: 'lb-round-robin-bug',
      stepNumber: 1,
      title: '1. Plain Round Robin piles traffic onto a slow pod',
      reelCaption: 'Blind Round Robin keeps feeding a slow pod until queues hit 502 timeouts.',
      reelDurationSec: 5,
      explanation:
        'Naive Round Robin rotates across pods, ignoring request cost and response time. When Pod #3 stalls on a GC pause or SQL lock, 25% of traffic still hits it. Queues hit 450 requests and p99 jumps to 3.8s.',
      takeaway: 'Round Robin assumes equal request cost and equal pod health, which breaks under real load.',
      nodeStates: {
        clients: 'warning',
        anycast: 'dimmed',
        l4: 'idle',
        l7: 'warning',
        health: 'dimmed',
        api: 'error',
        ws: 'idle',
      },
      nodeBadges: {
        l7: { text: 'BLIND ROUND ROBIN', tone: 'amber' },
        api: { text: 'POD #3 · 502', tone: 'rose' },
      },
      activeEdges: ['clients-l4', 'l4-l7', 'l7-api'],
      packets: [
        { id: 'p-rr1', edgeId: 'clients-l4', label: '100K RPS', tone: 'amber', durationSec: 1.4 },
        { id: 'p-rr2', edgeId: 'l4-l7', label: 'TCP Flow', tone: 'amber', durationSec: 1.3, delaySec: 0.4 },
        { id: 'p-rr3', edgeId: 'l7-api', label: 'Stuck Queue!', tone: 'rose', durationSec: 1.5, delaySec: 0.8 },
      ],
      metrics: [
        { label: 'Backend p99', value: '3,840 ms', delta: 'Pod #3 Stalled', trend: 'bad' },
        { label: 'Active Queue', value: '450 reqs', delta: 'Head-of-Line', trend: 'bad' },
        { label: '502 / 504 Rate', value: '24%', delta: 'Outage Risk', trend: 'bad' },
        { label: 'Algorithm', value: 'Round Robin', delta: 'No Health Map', trend: 'warn' },
      ],
    },
    {
      id: 'lb-layer4-nat',
      stepNumber: 2,
      title: '2. Layer 4 load balancer forwards TCP packets in under 0.2ms',
      reelCaption: 'Layer 4 routes raw TCP packets by IP and port in under 0.2ms.',
      reelDurationSec: 5,
      explanation:
        'At the transport layer, a Layer 4 load balancer (AWS NLB, IPVS, Maglev) reads only the 5-tuple (IPs, ports, protocol). Skipping TLS termination and HTTP parsing, kernel NAT or Direct Server Return (DSR) forwards 10M+ PPS in <0.2ms.',
      takeaway: 'Use Layer 4 for raw TCP/UDP throughput and sub-millisecond forwarding without URL inspection.',
      nodeStates: {
        clients: 'active',
        anycast: 'idle',
        l4: 'active',
        l7: 'healthy',
        health: 'dimmed',
        api: 'dimmed',
        ws: 'dimmed',
      },
      nodeBadges: {
        l4: { text: 'NAT / DSR · 0.15ms', tone: 'emerald' },
        l7: { text: 'L7 TARGET', tone: 'blue' },
      },
      activeEdges: ['clients-l4', 'l4-l7'],
      packets: [
        { id: 'p-l4a', edgeId: 'clients-l4', label: 'TCP SYN', tone: 'emerald', durationSec: 1.2 },
        { id: 'p-l4b', edgeId: 'l4-l7', label: 'NAT Forward', tone: 'emerald', durationSec: 1.1, delaySec: 0.4 },
      ],
      metrics: [
        { label: 'L4 Overhead', value: '0.15 ms', delta: 'Kernel / eBPF', trend: 'good' },
        { label: 'Throughput', value: '10M+ PPS', delta: 'Zero Copy', trend: 'good' },
        { label: 'TLS Offload', value: 'Passthrough', delta: 'No Decryption', trend: 'neutral' },
        { label: 'Packet Mode', value: 'NAT / DSR', delta: '5-Tuple Hash', trend: 'good' },
      ],
    },
    {
      id: 'lb-layer7-proxy',
      stepNumber: 3,
      title: '3. Layer 7 reverse proxy terminates TLS and routes by HTTP path',
      reelCaption: 'Layer 7 terminates TLS once and steers /api and /ws to dedicated pools.',
      reelDurationSec: 5,
      explanation:
        'A Layer 7 load balancer (Envoy, NGINX, AWS ALB) runs at the application layer as a reverse proxy. It handles TLS 1.3 termination, inspects HTTP paths and headers, routes /api to stateless pods, and pins /ws via sticky sessions.',
      takeaway: 'Layer 7 adds ~1–2ms for TLS and parsing, enabling path routing, auth, and HTTP/2 multiplexing.',
      nodeStates: {
        clients: 'healthy',
        anycast: 'idle',
        l4: 'healthy',
        l7: 'active',
        health: 'idle',
        api: 'active',
        ws: 'active',
      },
      nodeBadges: {
        l7: { text: 'TLS TERMINATION', tone: 'blue' },
        api: { text: '/api POOL', tone: 'emerald' },
        ws: { text: 'STICKY /ws', tone: 'blue' },
      },
      activeEdges: ['clients-l4', 'l4-l7', 'l7-api', 'l7-ws'],
      packets: [
        { id: 'p-l7a', edgeId: 'l4-l7', label: 'HTTPS TLS 1.3', tone: 'blue', durationSec: 1.3 },
        { id: 'p-l7b', edgeId: 'l7-api', label: 'GET /api/sku', tone: 'emerald', durationSec: 1.3, delaySec: 0.5 },
        { id: 'p-l7c', edgeId: 'l7-ws', label: 'WS Ring Hash', tone: 'blue', durationSec: 1.4, delaySec: 0.6 },
      ],
      metrics: [
        { label: 'TLS Handshake', value: '1 RTT Edge', delta: 'CPU Offloaded', trend: 'good' },
        { label: 'HTTP Routing', value: '/api & /ws', delta: 'Header + Cookie', trend: 'good' },
        { label: 'Sticky Mode', value: 'Ring Hash', delta: 'Session Affinity', trend: 'good' },
        { label: 'Backend p99', value: '28 ms', delta: 'HTTP/2 Reused', trend: 'good' },
      ],
    },
    {
      id: 'lb-health-drain',
      stepNumber: 4,
      title: '4. Active /healthz probes and passive checks drain a failing pod',
      reelCaption: 'Active /healthz checks and 5xx outlier rules eject sick pods with zero drops.',
      reelDurationSec: 5.5,
      explanation:
        'Pod #3 hits a deadlock and returns 503. Passive health checks eject it in milliseconds after 3 consecutive 5xx responses. Active 2s /healthz probes confirm failure and drain in-flight sockets cleanly so clients see zero drops.',
      takeaway: 'Combine passive 5xx ejection for fast safety with active /healthz probes for clean recovery.',
      nodeStates: {
        clients: 'healthy',
        anycast: 'idle',
        l4: 'healthy',
        l7: 'active',
        health: 'active',
        api: 'warning',
        ws: 'healthy',
      },
      nodeBadges: {
        health: { text: '3x 5xx EJECTED', tone: 'amber' },
        api: { text: 'DRAINING POD #3', tone: 'rose' },
        l7: { text: 'ZERO DROPS', tone: 'emerald' },
      },
      activeEdges: ['health-api', 'health-l7', 'l7-api', 'health-ws'],
      packets: [
        { id: 'p-hc1', edgeId: 'health-api', label: '503 /healthz', tone: 'rose', durationSec: 1.2 },
        { id: 'p-hc2', edgeId: 'health-l7', label: 'Eject Pod #3', tone: 'amber', durationSec: 1.1, delaySec: 0.4 },
        { id: 'p-hc3', edgeId: 'l7-api', label: 'Safe Pods Only', tone: 'emerald', durationSec: 1.3, delaySec: 0.8 },
      ],
      metrics: [
        { label: 'Passive Trip', value: '<100 ms', delta: '3 Consecutive 5xx', trend: 'good' },
        { label: 'Active Probe', value: '2s Interval', delta: '/healthz Check', trend: 'good' },
        { label: 'Dropped Calls', value: '0.00%', delta: '15s Grace Drain', trend: 'good' },
        { label: 'Healthy Fleet', value: '15 / 16 Pods', delta: 'Pod #3 Isolated', trend: 'warn' },
      ],
    },
    {
      id: 'lb-least-conn',
      stepNumber: 5,
      title: '5. Least Connections balances uneven request costs automatically',
      reelCaption: 'Least Connections routes to pods with fewest open calls, cutting p99 by 62%.',
      reelDurationSec: 4.5,
      explanation:
        'Least Connections (and Envoy Power of Two Choices) routes calls to the pod with fewest active requests. Fast 2ms reads clear quickly while 40ms checkouts hold slots, steering load toward idle pods and cutting p99 by 62%.',
      takeaway: 'Least Connections beats Round Robin whenever endpoint latencies vary across pods.',
      nodeStates: {
        clients: 'healthy',
        anycast: 'idle',
        l4: 'healthy',
        l7: 'active',
        health: 'healthy',
        api: 'healthy',
        ws: 'healthy',
      },
      nodeBadges: {
        l7: { text: 'LEAST-CONN P2C', tone: 'emerald' },
        api: { text: 'CPU SPREAD ±6%', tone: 'emerald' },
      },
      activeEdges: ['clients-l4', 'l4-l7', 'l7-api'],
      packets: [
        { id: 'p-lc1', edgeId: 'l4-l7', label: 'Mixed Workload', tone: 'emerald', durationSec: 1.2 },
        { id: 'p-lc2', edgeId: 'l7-api', label: 'Pod #7 (2 open)', tone: 'emerald', durationSec: 1.2, delaySec: 0.5 },
      ],
      metrics: [
        { label: 'Routing Algo', value: 'Least Conn', delta: 'P2C O(1) Pick', trend: 'good' },
        { label: 'Backend p99', value: '19 ms', delta: '-62% vs RR', trend: 'good' },
        { label: 'Pod CPU Skew', value: '±6%', delta: 'Even Load', trend: 'good' },
        { label: '5xx Error Rate', value: '0.01%', delta: 'Healthy SLA', trend: 'good' },
      ],
    },
    {
      id: 'lb-anycast-ecmp',
      stepNumber: 6,
      title: '6. Active-Active Anycast BGP + ECMP eliminates single points of failure',
      reelCaption: 'Anycast BGP + ECMP runs an active-active L4/L7 fleet at 200K+ RPS.',
      reelDurationSec: 5,
      explanation:
        'A single balancer is a single point of failure. Scale horizontally with Active-Active Anycast BGP and ECMP. Edge routers hash flows across stateless L4 nodes sharing one virtual IP, feeding autoscaled Envoy proxies at 99.99% uptime.',
      takeaway: 'Skip active-passive standby pairs at scale. Put active-active L4 ECMP ahead of autoscaled L7.',
      nodeStates: {
        clients: 'healthy',
        anycast: 'active',
        l4: 'healthy',
        l7: 'healthy',
        health: 'healthy',
        api: 'healthy',
        ws: 'healthy',
      },
      nodeBadges: {
        anycast: { text: 'BGP ECMP ACTIVE', tone: 'emerald' },
        l4: { text: 'MULTI-AZ L4', tone: 'emerald' },
        l7: { text: 'AUTOSCALED L7', tone: 'blue' },
      },
      activeEdges: ['clients-l4', 'anycast-l4', 'l4-l7', 'l7-api', 'l7-ws'],
      packets: [
        { id: 'p-ha1', edgeId: 'anycast-l4', label: 'ECMP Split', tone: 'emerald', durationSec: 1.2 },
        { id: 'p-ha2', edgeId: 'l4-l7', label: '200K RPS Safe', tone: 'blue', durationSec: 1.2, delaySec: 0.4 },
        { id: 'p-ha3', edgeId: 'l7-api', label: '200 OK · 19ms', tone: 'emerald', durationSec: 1.2, delaySec: 0.8 },
      ],
      metrics: [
        { label: 'Cluster Cap', value: '200K+ RPS', delta: 'Horizontal L4+L7', trend: 'good' },
        { label: 'HA Topology', value: 'Active-Active', delta: 'Zero Cold Standby', trend: 'good' },
        { label: 'BGP Failover', value: '<2 sec', delta: 'Health Withdrawal', trend: 'good' },
        { label: 'Availability', value: '99.99%', delta: 'Multi-AZ ECMP', trend: 'good' },
      ],
    },
  ],
  deepDive: [
    {
      id: 'l4-nat-dsr-vs-l7',
      heading: 'Layer 4 Packet Forwarding (NAT & DSR) vs. Layer 7 Reverse Proxy',
      paragraphs: [
        'A Layer 4 load balancer operates at the transport layer (TCP/UDP) using the 5-tuple (IPs, ports, protocol). In NAT mode, it rewrites IPs toward a backend and translates replies back. In Direct Server Return (DSR), it swaps only the ingress MAC address so backends reply straight to clients, halving NIC bandwidth.',
        'A Layer 7 load balancer (Envoy, NGINX, AWS ALB) runs as an application layer reverse proxy. It handles TLS termination (SSL offloading), pools backend connections, and parses HTTP paths, headers, and gRPC frames for smart routing and WAF inspection.',
      ],
      bulletPoints: [
        {
          title: 'Two-Tier L4 + L7 Pattern',
          detail:
            'Cloud stacks place Layer 4 NLB/IPVS ahead of an Envoy Layer 7 fleet. L4 handles ECMP and SYN floods; L7 handles TLS and HTTP routing.',
        },
        {
          title: 'Why L4 Breaks gRPC & HTTP/2',
          detail:
            'HTTP/2 and gRPC multiplex thousands of RPCs over one TCP socket. L4 pins that socket to one pod, whereas L7 balances per RPC.',
        },
      ],
    },
    {
      id: 'routing-algorithms-and-affinity',
      heading: 'Round Robin, Least Connections, and Sticky Sessions',
      paragraphs: [
        'Weighted Round Robin suits uniform stateless pools with mixed pod sizes. Least Connections (Least Outstanding Requests or Least Response Time) tracks active calls and avoids pods slowed by GC or DB locks.',
        'For WebSockets or local caches, use sticky sessions (session affinity). Skip IP hash on mobile apps because carrier NAT shares one IPv4 across thousands of users; configure L7 cookies or Ring Hash on user_id instead.',
      ],
      bulletPoints: [
        {
          title: 'Power of Two Choices (P2C)',
          detail:
            'Envoy samples 2 random healthy pods and picks the one with fewer open requests, achieving near-optimal Least Connections in O(1) time.',
        },
        {
          title: 'Ring Hash Affinity',
          detail:
            'Hashing a session cookie or header onto a consistent hash table keeps 95%+ of stateful streams pinned across rolling deploys.',
        },
      ],
    },
    {
      id: 'health-checks-and-active-active-scaling',
      heading: 'Active vs. Passive Health Checks and Active-Active Scaling',
      paragraphs: [
        'TCP port checks miss deadlocked workers that accept sockets while failing requests. Pair 2-second active /healthz probes with passive outlier detection ejecting pods after 3 consecutive 5xx responses, and drain active sockets for 15–30s on SIGTERM.',
        'Replace active-passive pairs with Active-Active Anycast BGP and ECMP. Routers announce one virtual IP across stateless L4 nodes and withdraw failed nodes in under 2 seconds.',
      ],
      codeSnippet: {
        language: 'yaml',
        title: 'Envoy L7 Least-Request Cluster with /healthz & Passive Outlier Ejection',
        code: `clusters:
  - name: api_service_pool
    lb_policy: LEAST_REQUEST
    least_request_lb_config:
      choice_count: 2 # Power of Two Choices O(1)
    health_checks:
      - timeout: 1s
        interval: 2s
        unhealthy_threshold: 2
        healthy_threshold: 2
        http_health_check:
          path: /healthz
    outlier_detection:
      consecutive_5xx: 3
      interval: 5s
      base_ejection_time: 30s
      max_ejection_percent: 40`,
      },
    },
  ],
  capacityMath: {
    heading: 'Load Balancer Fleet Sizing (100K RPS + TLS Termination)',
    scenario:
      'Size an Active-Active L4 + L7 ingress tier serving 100,000 HTTPS RPS (10 KB average payload) across 3 AZs.',
    assumptions: [
      'Peak traffic: 100,000 RPS (80% TLS 1.3 resumption, 20% full ECDHE handshakes)',
      '1 Envoy L7 vCPU serves ~25K resumed HTTP/2 RPS or ~3K full TLS handshakes/sec',
      '1 kernel IPVS/NLB L4 node forwards 1M+ PPS using NAT or DSR',
      'Average ingress + egress payload: 10 KB per request',
    ],
    calculations: [
      {
        label: 'Egress Bandwidth',
        formula: '100,000 RPS × 10 KB × 8 bits',
        result: '8.0 Gbps (~1.0 GB/s)',
      },
      {
        label: 'L7 Envoy vCPUs',
        formula: '((80K ÷ 25K) + (20K ÷ 3K)) × 1.5 headroom',
        result: '~15 vCPU (6 × 4-vCPU pods)',
      },
      {
        label: 'L4 ECMP Nodes',
        formula: '100K RPS × 6 packets ÷ 1M PPS/node',
        result: '3 active-active L4 nodes',
      },
      {
        label: 'Keep-Alive Sockets',
        formula: '100K RPS × 25 ms avg + idle pool',
        result: '~2.5K active + ~40K idle (~1.2 GB RAM)',
      },
    ],
    conclusion:
      'Three active-active L4 ECMP nodes feeding six 4-vCPU Envoy pods serve 100K RPS and 8 Gbps with multi-AZ redundancy.',
  },
  comparison: {
    heading: 'L4 Modes vs. L7 Algorithms Compared',
    summary:
      'Pick Layer 4 for raw packet throughput and Layer 7 for TLS termination, HTTP inspection, and dynamic balancing.',
    columns: [
      'Approach',
      'OSI Layer',
      'Added Latency',
      'Routing Signals',
      'Best Fit',
    ],
    rows: [
      [
        'L4 NAT (NLB / IPVS)',
        'Layer 4 (TCP/UDP)',
        '0.1 - 0.3 ms',
        '5-tuple (IP + Port)',
        'Fronting L7 proxies, TCP/DB pools',
      ],
      [
        'L4 Direct Server Return',
        'Layer 4 (MAC)',
        '< 0.1 ms',
        '5-tuple (asymmetric)',
        'High-egress video, CDN streaming',
      ],
      [
        'L7 Round Robin',
        'Layer 7 (HTTP)',
        '1 - 2 ms (+TLS)',
        'Sequential pod list',
        'Uniform stateless microservices',
      ],
      [
        'L7 Least Connections',
        'Layer 7 (HTTP)',
        '1 - 2 ms (+TLS)',
        'Active in-flight count',
        'Mixed query costs, APIs, gRPC',
      ],
      [
        'L7 Ring Hash / Sticky',
        'Layer 7 (HTTP)',
        '1 - 2 ms (+TLS)',
        'Header, cookie, user_id',
        'WebSockets, L1 cache affinity',
      ],
    ],
  },
  cheatSheet: {
    whenToUse: [
      'Put L4 ECMP/NLB at the edge for raw packet speed and active-active resilience.',
      'Use L7 Envoy/NGINX/ALB for TLS termination, HTTP/2 multiplexing, path routing, and Least Connections.',
      'Pair 2s active /healthz probes with passive 3x 5xx outlier ejection.',
    ],
    whenToAvoid: [
      'Never use L4 alone for gRPC or HTTP/2, because one TCP socket pins every RPC to one pod.',
      'Avoid IP-hash sticky sessions for mobile apps due to carrier NAT (CGNAT) hot spots.',
      'Skip active-passive standby balancers when BGP ECMP gives linear active-active scaling.',
    ],
    keyNumbers: [
      { label: 'L4 NAT/DSR overhead', value: '0.1 - 0.3 ms' },
      { label: 'L7 HTTP + TLS hop', value: '1 - 2 ms' },
      { label: 'Active /healthz poll', value: '2 - 5 seconds' },
      { label: 'Graceful drain window', value: '15 - 30 seconds' },
      { label: 'Passive 5xx trip', value: '3 consecutive 5xx' },
      { label: 'BGP ECMP failover', value: '< 2 seconds' },
    ],
    commonMistakes: [
      'Letting /healthz query downstream DBs, triggering cluster-wide ejections on a brief DB blip.',
      'Using TCP-only checks on HTTP services that accept sockets while workers are deadlocked.',
      'Killing pods on SIGTERM without draining active L7 connections.',
    ],
  },
  quiz: [
    {
      id: 'q1-grpc-l4-skew',
      prompt:
        'You scale a gRPC service from 2 pods to 8 behind an AWS NLB (Layer 4). CPU stays at 95% on the first 2 pods while 6 new pods sit idle. Why?',
      options: [
        'NLB DNS TTL expired on clients',
        'gRPC multiplexes RPCs over long-lived HTTP/2 TCP sockets, so L4 keeps routing on existing sockets',
        'Layer 4 cannot forward TLS traffic',
        'Least Connections was disabled on port 443',
      ],
      correctIndex: 1,
      explanation:
        'Layer 4 balances only new TCP connections. Because gRPC keeps one persistent HTTP/2 socket open, all RPCs stay pinned to old pods until routed at Layer 7 (Envoy) or connections cycle.',
    },
    {
      id: 'q2-healthz-cascade',
      prompt:
        'Your /healthz check queries PostgreSQL. During a 3s Postgres blip, the balancer marks 100% of API pods unhealthy and fails cached routes too. What fixes it?',
      options: [
        'Raise /healthz interval to 60 seconds',
        'Switch L7 routing to Round Robin',
        'Keep /healthz local to pod readiness only and isolate downstream faults with circuit breakers',
        'Disable active health checks',
      ],
      correctIndex: 2,
      explanation:
        'Deep health checks turn a partial dependency glitch into a full ingress outage. Keep /healthz local to the pod process and cap blasts via Envoy max_ejection_percent.',
    },
  ],
  faqs: [
    {
      question: 'What is the exact difference between a Layer 4 and Layer 7 load balancer?',
      answer:
        'A Layer 4 load balancer routes TCP/UDP packets using IP addresses and ports in <0.2ms without reading payloads. A Layer 7 load balancer terminates TLS, parses HTTP paths, headers, and gRPC frames, and routes intelligently at ~1–2ms overhead.',
    },
    {
      question: 'When should you pick Round Robin vs Least Connections vs Consistent Hashing?',
      answer:
        'Pick Weighted Round Robin when request latencies are uniform. Pick Least Connections (Power of Two Choices) when endpoint costs vary. Pick Consistent Hashing (Ring Hash) for sticky sessions on WebSockets or warm local caches.',
    },
    {
      question: 'How do load balancers detect and drain unhealthy backend servers?',
      answer:
        'They combine active /healthz probes every 2–5s with passive 5xx outlier detection. Failing or SIGTERM pods leave rotation immediately while in-flight connections drain cleanly for 15–30 seconds.',
    },
    {
      question: 'How do you prevent a load balancer from becoming a single point of failure?',
      answer:
        'Run an Active-Active fleet behind Anycast BGP and ECMP routers instead of active-passive pairs. Stateless L4 balancers share one virtual IP, and BGP withdraws failed nodes in under 2 seconds.',
    },
    {
      question: 'How is a load balancer different from a reverse proxy?',
      answer:
        'A reverse proxy terminates client traffic for TLS, caching, compression, or auth, even for one origin. A Layer 7 load balancer is a reverse proxy specialized in distributing load across backend pools via health checks.',
    },
  ],
  relatedSlugs: [
    'what-happens-when-you-type-a-url',
    'caching-strategies-explained',
    'consistent-hashing',
  ],
};
