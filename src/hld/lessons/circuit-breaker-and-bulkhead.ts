import type { HldLesson } from '../types';

export const circuitBreakerAndBulkheadLesson: HldLesson = {
  slug: 'circuit-breaker-and-bulkhead',
  lessonNumber: 14,
  moduleId: 'reliability',
  title: 'Circuit Breakers, Retries & Jitter Backoff',
  subtitle:
    'Stop retry storms and cascading failures using Closed, Open, and Half-Open circuit breakers, exponential backoff with jitter, and bulkheads.',
  difficulty: 'Intermediate',
  summary:
    'Trace how naive retries turn one slow downstream dependency into a 64x retry storm and cascading failure. Compare the Closed, Open, and Half-Open circuit breaker pattern states, see how bulkhead pool isolation protects healthy endpoints, apply exponential backoff with full jitter to spread retry spikes, and pick safe context timeouts and fallbacks.',
  seo: {
    metaTitle: 'Circuit Breaker Pattern: Retries, Jitter & HLD | Kshitij',
    metaDescription:
      'Animated visual guide to the circuit breaker pattern: Closed/Open/Half-Open states, exponential backoff with jitter, bulkheads, and retry storm math.',
    primaryKeyword: 'circuit breaker pattern',
    secondaryKeywords: [
      'circuit breaker pattern system design',
      'exponential backoff with jitter',
      'retry storm cascading failure',
      'bulkhead pattern microservices',
      'closed open half-open circuit breaker',
    ],
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-10',
    readingTimeMinutes: 8,
  },
  infographic: {
    src: '/assets/hld/circuit-breaker-and-bulkhead-infographic.png',
    alt: 'Circuit breaker pattern architecture infographic showing Closed, Open, and Half-Open state transitions, retry storm vs fail-fast fallback cache, bulkhead pool isolation (Payment 20 vs Catalog 80 slots), and exponential backoff with full jitter',
    caption:
      'Circuit breaker state machine, bulkhead thread-pool isolation, and full-jitter exponential backoff stopping retry storms.',
    width: 1344,
    height: 756,
  },
  reel: {
    hook: 'How Retry Storms Turn 1 Slow Service Into Outage',
    tag: 'HLD VISUAL · 14',
    cta: 'Interactive circuit breaker at ikshitij.com/hld',
    accent: 'rose',
  },
  diagram: {
    ariaTitle: 'Animated circuit breaker, retry backoff, and bulkhead isolation diagram',
    ariaDescription:
      'Pictorial system architecture diagram tracing requests from Checkout Apps and Retry Clients through a Circuit Breaker proxy into isolated Payment and Catalog bulkhead pools, downstream Payment Gateway, and Fallback Cache.',
    zones: [
      {
        id: 'caller-zone',
        label: 'CLIENT & RETRIES',
        x: 24,
        y: 34,
        width: 185,
        height: 432,
        reel: { x: 24, y: 18, width: 492, height: 112 },
        tone: 'zinc',
      },
      {
        id: 'resilience-zone',
        label: 'CIRCUIT BREAKER',
        x: 245,
        y: 34,
        width: 200,
        height: 432,
        reel: { x: 24, y: 142, width: 492, height: 112 },
        tone: 'rose',
      },
      {
        id: 'bulkhead-zone',
        label: 'BULKHEAD POOLS',
        x: 485,
        y: 34,
        width: 200,
        height: 432,
        reel: { x: 24, y: 276, width: 492, height: 136 },
        tone: 'blue',
      },
      {
        id: 'downstream-zone',
        label: 'ORIGIN & FALLBACK',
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
        id: 'clients',
        label: 'Checkout Apps',
        sublabel: '10K Order RPS',
        icon: 'mobile',
        pos: { x: 115, y: 155 },
        reelPos: { x: 140, y: 74 },
        inspector: {
          role: 'Mobile and web clients firing checkout mutations and catalog reads with propagated context deadlines.',
          examples: ['iOS / Android Apps', 'Storefront Web', 'BFF Gateway'],
          bottleneck: 'Clients without strict request timeouts hold sockets open until worker pools starve.',
          scalingTip: 'Propagate one parent deadline across hops so downstream services drop already-expired calls.',
        },
      },
      {
        id: 'retries',
        label: 'Retry Client',
        sublabel: 'Backoff + Jitter',
        icon: 'server',
        pos: { x: 115, y: 345 },
        reelPos: { x: 400, y: 74 },
        inspector: {
          role: 'Service-to-service HTTP/gRPC client retrying transient 503/429 errors with exponential backoff and full jitter.',
          examples: ['Go retryablehttp', 'Envoy Retry Policy', 'AWS SDK Backoff'],
          bottleneck: 'Immediate or unjittered retries multiply traffic 3x to 64x and trigger metastable retry storms.',
          scalingTip: 'Cap retries at 1-2 hops, attach an idempotency key, and enforce a 10% cluster retry budget.',
        },
      },
      {
        id: 'breaker',
        label: 'Circuit Breaker',
        sublabel: 'Closed/Open/Half',
        icon: 'rate-limiter',
        pos: { x: 345, y: 250 },
        reelPos: { x: 270, y: 196 },
        inspector: {
          role: 'Tracks rolling error rates and transitions between Closed, Open, and Half-Open states to fail fast.',
          examples: ['Resilience4j', 'Sony gobreaker', 'Envoy Outlier Ejection'],
          bottleneck: 'Tripping on tiny sample sizes (like 2 failures at 3am) causes false outages on quiet endpoints.',
          scalingTip: 'Require minimum 20 calls in the sliding window and 50% error rate before opening.',
        },
      },
      {
        id: 'pay-pool',
        label: 'Payment Pool',
        sublabel: 'Bulkhead · 20 Slot',
        icon: 'microservice',
        pos: { x: 585, y: 145 },
        reelPos: { x: 140, y: 350 },
        inspector: {
          role: 'Isolated thread or semaphore pool capping concurrent calls to the slow external payment dependency.',
          examples: ['Semaphore Isolation', 'Go Weighted Channel', 'Hystrix ThreadPool'],
          bottleneck: 'Sharing one global pool lets a slow payment call consume every worker thread in the process.',
          scalingTip: 'Size bulkhead slots via Little’s Law (peak RPS × p99 latency + 25% burst headroom).',
        },
      },
      {
        id: 'cat-pool',
        label: 'Catalog Pool',
        sublabel: 'Bulkhead · 80 Slot',
        icon: 'microservice',
        pos: { x: 585, y: 355 },
        reelPos: { x: 400, y: 350 },
        inspector: {
          role: 'Separate worker compartment serving high-frequency catalog reads completely isolated from payments.',
          examples: ['Catalog Read Pool', 'Pricing Service', 'Search Pool'],
          bottleneck: 'Contaminated only if it shares connection pools, CPU threads, or event loops with slow dependencies.',
          scalingTip: 'Dedicate separate HTTP connection pools and goroutine semaphores per downstream service.',
        },
      },
      {
        id: 'payment-gw',
        label: 'Payment Gateway',
        sublabel: '3rd Party · Slow',
        icon: 'api-gateway',
        pos: { x: 825, y: 145 },
        reelPos: { x: 140, y: 516 },
        inspector: {
          role: 'External payment processor handling card authorizations with strict 800ms timeout budgets.',
          examples: ['Stripe API', 'Razorpay', 'Adyen Gateway'],
          bottleneck: 'Degrades from 45ms to 8s during bank incidents, stalling callers unless circuits open fast.',
          scalingTip: 'Never hammer a degraded gateway; open the circuit and let async workers replay queued charges.',
        },
      },
      {
        id: 'fallback',
        label: 'Fallback Cache',
        sublabel: 'Redis / Queue · 2ms',
        icon: 'cache',
        pos: { x: 825, y: 355 },
        reelPos: { x: 400, y: 516 },
        inspector: {
          role: 'Provides graceful degradation via cached responses or async payment queues when the breaker is Open.',
          examples: ['Redis Stale Cache', 'Kafka Retry Queue', 'COD Fallback'],
          bottleneck: 'An uncached fallback path that hits SQL under outage simply shifts the overload to your DB.',
          scalingTip: 'Keep fallbacks static, in-memory, or O(1) Redis lookups so degradation stays fast.',
        },
      },
    ],
    edges: [
      { id: 'clients-breaker', from: 'clients', to: 'breaker', label: 'Call API', curve: -10, reelCurve: -8 },
      { id: 'retries-breaker', from: 'retries', to: 'breaker', label: 'Jitter Retry', curve: 10, reelCurve: 8 },
      { id: 'breaker-pay', from: 'breaker', to: 'pay-pool', label: 'Pay Route', curve: -12, reelCurve: -10 },
      { id: 'breaker-cat', from: 'breaker', to: 'cat-pool', label: 'Catalog', curve: 12, reelCurve: 10 },
      { id: 'pay-gw', from: 'pay-pool', to: 'payment-gw', label: 'POST /charge', curve: 0, reelCurve: 0 },
      { id: 'cat-fb', from: 'cat-pool', to: 'fallback', label: 'Serve Read', curve: 0, reelCurve: 0 },
      { id: 'breaker-fb', from: 'breaker', to: 'fallback', label: 'Fail-Fast FB', style: 'dashed', curve: 54, reelCurve: 44 },
      { id: 'pay-fb', from: 'pay-pool', to: 'fallback', label: 'Async Queue', style: 'dashed', curve: -50, reelCurve: -44 },
    ],
  },
  steps: [
    {
      id: 'cb-retry-storm',
      stepNumber: 1,
      title: '1. Naive retries turn a slow payment gateway into a retry storm',
      reelCaption: 'Blind 3x retries amplify one slow API into a 30K RPS outage.',
      reelDurationSec: 5,
      explanation:
        'Payment Gateway slows from 45ms to 8s. Without timeouts or a circuit breaker, Retry Client fires 3 immediate retries, causing retry amplification from 10K to 30K RPS. Shared worker threads exhaust in seconds, crashing healthy Catalog reads in a cascading failure.',
      takeaway: 'Immediate retries against a slow dependency create a metastable failure that blocks recovery.',
      nodeStates: {
        clients: 'warning',
        retries: 'error',
        breaker: 'dimmed',
        'pay-pool': 'error',
        'cat-pool': 'error',
        'payment-gw': 'error',
        fallback: 'dimmed',
      },
      nodeBadges: {
        retries: { text: '3X RETRY STORM', tone: 'rose' },
        'pay-pool': { text: 'THREADS 100%', tone: 'rose' },
        'cat-pool': { text: 'STARVED · 503', tone: 'rose' },
        'payment-gw': { text: 'HANGING 8s', tone: 'rose' },
      },
      activeEdges: ['clients-breaker', 'retries-breaker', 'breaker-pay', 'pay-gw'],
      packets: [
        { id: 'p-rs1', edgeId: 'retries-breaker', label: '30K Retry Flood', tone: 'rose', durationSec: 1.1 },
        { id: 'p-rs2', edgeId: 'breaker-pay', label: 'Threads Full', tone: 'rose', durationSec: 1.2, delaySec: 0.3 },
        { id: 'p-rs3', edgeId: 'pay-gw', label: '8s Stall', tone: 'amber', durationSec: 1.6, delaySec: 0.6 },
      ],
      metrics: [
        { label: 'Inbound Load', value: '30K RPS', delta: '3x Amplification', trend: 'bad' },
        { label: 'Catalog Health', value: 'Down (503)', delta: 'Thread Starved', trend: 'bad' },
        { label: 'Checkout p99', value: '8,200 ms', delta: 'Timeout Stall', trend: 'bad' },
        { label: 'Error Rate', value: '74%', delta: 'Cascading Fail', trend: 'bad' },
      ],
    },
    {
      id: 'cb-closed-timeout',
      stepNumber: 2,
      title: '2. Circuit breaker tracks errors in Closed state with strict timeouts',
      reelCaption: 'In Closed state, calls run under a strict 800ms context timeout.',
      reelDurationSec: 4.5,
      explanation:
        'In the Closed state, Circuit Breaker forwards requests normally while counting errors across a sliding 100-call window. Each outbound request enforces an 800ms context timeout via deadline propagation so hung sockets cannot linger on OS defaults.',
      takeaway: 'Enforce short timeouts first so a circuit breaker can detect slow hangs accurately.',
      nodeStates: {
        clients: 'healthy',
        retries: 'idle',
        breaker: 'active',
        'pay-pool': 'healthy',
        'cat-pool': 'healthy',
        'payment-gw': 'healthy',
        fallback: 'dimmed',
      },
      nodeBadges: {
        breaker: { text: 'CLOSED · 0.2% ERR', tone: 'emerald' },
        'payment-gw': { text: 'TIMEOUT 800ms', tone: 'blue' },
      },
      activeEdges: ['clients-breaker', 'breaker-pay', 'pay-gw', 'breaker-cat'],
      packets: [
        { id: 'p-cl1', edgeId: 'clients-breaker', label: 'POST /checkout', tone: 'emerald', durationSec: 1.2 },
        { id: 'p-cl2', edgeId: 'breaker-pay', label: 'Pass (Closed)', tone: 'emerald', durationSec: 1.2, delaySec: 0.4 },
        { id: 'p-cl3', edgeId: 'pay-gw', label: '200 OK · 42ms', tone: 'emerald', durationSec: 1.2, delaySec: 0.8 },
      ],
      metrics: [
        { label: 'Breaker State', value: 'Closed', delta: '100-Call Window', trend: 'good' },
        { label: 'Context Timeout', value: '800 ms', delta: 'Deadline Set', trend: 'good' },
        { label: 'Payment p99', value: '42 ms', delta: 'Healthy SLA', trend: 'good' },
        { label: 'Failure Rate', value: '0.2%', delta: 'Threshold 50%', trend: 'good' },
      ],
    },
    {
      id: 'cb-open-failfast',
      stepNumber: 3,
      title: '3. Error rate crosses 50% and breaker trips Open to fail fast',
      reelCaption: 'Once errors pass 50%, the Open breaker fails fast in 1ms.',
      reelDurationSec: 5,
      explanation:
        'Over 50% of 20+ sampled calls time out at 800ms. Circuit Breaker trips to the Open state for 30s. Incoming calls short-circuit in under 1ms without hitting Payment Gateway, returning a graceful degradation fallback (cached response or async queue).',
      takeaway: 'Failing fast frees threads immediately and gives broken dependencies breathing room to heal.',
      nodeStates: {
        clients: 'active',
        retries: 'warning',
        breaker: 'error',
        'pay-pool': 'dimmed',
        'cat-pool': 'healthy',
        'payment-gw': 'error',
        fallback: 'active',
      },
      nodeBadges: {
        breaker: { text: 'OPEN · FAIL FAST', tone: 'rose' },
        'payment-gw': { text: 'SHIELDED (0 RPS)', tone: 'amber' },
        fallback: { text: 'FALLBACK · 2ms', tone: 'emerald' },
      },
      activeEdges: ['clients-breaker', 'breaker-fb'],
      packets: [
        { id: 'p-op1', edgeId: 'clients-breaker', label: 'POST /checkout', tone: 'amber', durationSec: 1.2 },
        { id: 'p-op2', edgeId: 'breaker-fb', label: 'Short-Circuit 2ms', tone: 'emerald', durationSec: 1.2, delaySec: 0.4 },
      ],
      metrics: [
        { label: 'Breaker State', value: 'Open (30s)', delta: 'Err 58% > 50%', trend: 'warn' },
        { label: 'Fail-Fast Time', value: '1.2 ms', delta: 'vs 8,000ms Hang', trend: 'good' },
        { label: 'Gateway Load', value: '0 RPS', delta: 'Breathing Room', trend: 'good' },
        { label: 'Fallback Mode', value: 'Cached / Queue', delta: 'Graceful UX', trend: 'good' },
      ],
    },
    {
      id: 'cb-bulkhead-isolation',
      stepNumber: 4,
      title: '4. Bulkhead isolation seals Payment slows away from Catalog',
      reelCaption: 'Bulkheads cap Payment at 20 slots so Catalog keeps 80 slots healthy.',
      reelDurationSec: 5,
      explanation:
        'Even before a breaker opens, slow responses tie up workers. The bulkhead pattern partitions concurrency: 20 slots max for Payment Pool and 80 for Catalog Pool. When Payment fills its 20 slots, calls reject locally while Catalog holds 99.99% uptime.',
      takeaway: 'Bulkheads bound blast radius so slow dependencies never starve unrelated APIs.',
      nodeStates: {
        clients: 'healthy',
        retries: 'idle',
        breaker: 'active',
        'pay-pool': 'warning',
        'cat-pool': 'healthy',
        'payment-gw': 'warning',
        fallback: 'healthy',
      },
      nodeBadges: {
        'pay-pool': { text: '20/20 CAPPED', tone: 'amber' },
        'cat-pool': { text: '80 SLOTS FREE', tone: 'emerald' },
        fallback: { text: 'CATALOG 99.99%', tone: 'emerald' },
      },
      activeEdges: ['clients-breaker', 'breaker-pay', 'breaker-cat', 'cat-fb', 'pay-fb'],
      packets: [
        { id: 'p-bh1', edgeId: 'breaker-pay', label: '20 Slots Max', tone: 'amber', durationSec: 1.3 },
        { id: 'p-bh2', edgeId: 'breaker-cat', label: 'Catalog Safe', tone: 'emerald', durationSec: 1.2, delaySec: 0.3 },
        { id: 'p-bh3', edgeId: 'cat-fb', label: '200 OK · 8ms', tone: 'emerald', durationSec: 1.2, delaySec: 0.7 },
      ],
      metrics: [
        { label: 'Payment Slots', value: '20 / 20 Max', delta: 'Blast Contained', trend: 'warn' },
        { label: 'Catalog Slots', value: '18 / 80 Used', delta: 'Zero Starvation', trend: 'good' },
        { label: 'Catalog p99', value: '11 ms', delta: 'Unaffected', trend: 'good' },
        { label: 'Availability', value: '99.99% Reads', delta: 'Isolated Pools', trend: 'good' },
      ],
    },
    {
      id: 'cb-jitter-backoff',
      stepNumber: 5,
      title: '5. Exponential backoff with full jitter prevents synchronized retry herds',
      reelCaption: 'Full jitter randomizes exponential delays to stop retry spikes.',
      reelDurationSec: 5,
      explanation:
        'Fixed exponential backoff (1s, 2s, 4s) still packs failed clients into synchronized waves every 2s. Full jitter picks a random delay in [0, min(cap, base * 2^attempt)] with a 10% retry budget, cutting peak retry collisions by over 80%.',
      takeaway: 'Exponential backoff spaces retry attempts; full random jitter breaks client synchronization.',
      nodeStates: {
        clients: 'healthy',
        retries: 'active',
        breaker: 'active',
        'pay-pool': 'healthy',
        'cat-pool': 'healthy',
        'payment-gw': 'cached',
        fallback: 'idle',
      },
      nodeBadges: {
        retries: { text: 'FULL JITTER', tone: 'blue' },
        breaker: { text: 'RETRY CAP 10%', tone: 'emerald' },
      },
      activeEdges: ['retries-breaker', 'breaker-pay'],
      packets: [
        { id: 'p-jb1', edgeId: 'retries-breaker', label: 'Wait rand(0..4s)', tone: 'blue', durationSec: 1.6 },
        { id: 'p-jb2', edgeId: 'breaker-pay', label: 'Smooth Trickle', tone: 'emerald', durationSec: 1.4, delaySec: 0.7 },
      ],
      metrics: [
        { label: 'Backoff Formula', value: 'rand(0, 2^n)', delta: 'Full Jitter', trend: 'good' },
        { label: 'Peak Retry Spike', value: '-82% Load', delta: 'Smooth Curve', trend: 'good' },
        { label: 'Retry Budget', value: '10% Max', delta: 'Idempotent Only', trend: 'good' },
        { label: 'Max Attempts', value: '2 Retries', delta: 'Bounded Cap', trend: 'good' },
      ],
    },
    {
      id: 'cb-half-open-recovery',
      stepNumber: 6,
      title: '6. Half-Open probe verifies recovery and returns to Closed at 99.99%',
      reelCaption: 'After 30s, Half-Open sends 5 probes and closes the circuit once healthy.',
      reelDurationSec: 4.5,
      explanation:
        'After the 30s Open cooldown, Circuit Breaker enters Half-Open state and admits 5 canary probe requests while blocking excess calls. Once all 5 probes return 200 OK under 80ms, it resets to Closed state cleanly without overloading the recovering server.',
      takeaway: 'Half-Open probing prevents dumping 100% of queued load onto a cold server at once.',
      nodeStates: {
        clients: 'healthy',
        retries: 'healthy',
        breaker: 'healthy',
        'pay-pool': 'healthy',
        'cat-pool': 'healthy',
        'payment-gw': 'healthy',
        fallback: 'idle',
      },
      nodeBadges: {
        breaker: { text: 'HALF-OPEN → CLOSED', tone: 'emerald' },
        'payment-gw': { text: '5/5 PROBES OK', tone: 'emerald' },
      },
      activeEdges: ['clients-breaker', 'breaker-pay', 'pay-gw', 'breaker-cat'],
      packets: [
        { id: 'p-ho1', edgeId: 'clients-breaker', label: '5 Probe Calls', tone: 'amber', durationSec: 1.2 },
        { id: 'p-ho2', edgeId: 'pay-gw', label: '5/5 Healthy', tone: 'emerald', durationSec: 1.2, delaySec: 0.4 },
        { id: 'p-ho3', edgeId: 'breaker-cat', label: 'Full Traffic OK', tone: 'emerald', durationSec: 1.2, delaySec: 0.8 },
      ],
      metrics: [
        { label: 'Breaker State', value: 'Closed OK', delta: '5/5 Probes Pass', trend: 'good' },
        { label: 'Recovery Ramp', value: 'Zero Spike', delta: 'Canary Gated', trend: 'good' },
        { label: 'Checkout p99', value: '48 ms', delta: 'Back to SLA', trend: 'good' },
        { label: 'Availability', value: '99.99%', delta: 'Resilient Mesh', trend: 'good' },
      ],
    },
  ],
  deepDive: [
    {
      id: 'circuit-breaker-state-machine',
      heading: 'Closed, Open, and Half-Open Circuit Breaker State Machine',
      paragraphs: [
        'In the circuit breaker pattern, a proxy wraps remote calls inside a three-state machine. In the Closed state, requests pass while a ring buffer tracks error rate and slow calls exceeding an 800ms context timeout.',
        'When errors cross 50% across 20+ samples, it trips to Open state for 30s, failing fast in <1ms via fallback. After cooldown, Half-Open state sends 3-5 probe requests: full success resets to Closed; any failure re-opens it.',
      ],
      bulletPoints: [
        {
          title: 'Minimum Sample Volume Guard',
          detail:
            'Require 20+ calls in the sliding window before tripping so two random timeouts at 3am never open circuits.',
        },
        {
          title: 'Ignore Client 4xx Errors',
          detail:
            'Count only 5xx failures, network resets, and timeouts; 400/404 validation responses mean the server is healthy.',
        },
      ],
    },
    {
      id: 'retry-storms-and-full-jitter',
      heading: 'Stopping Retry Storms With Exponential Backoff, Full Jitter & Budgets',
      paragraphs: [
        'Naive retries cause severe retry amplification. If 3 microservice tiers each retry 3 times, 1 user call explodes into 4 × 4 × 4 = 64 downstream requests, causing a metastable retry storm.',
        'Retry only idempotent calls (GET, PUT, or keyed POST) on 429, 502, 503, 504, or timeouts. Never retry 400 or 401. Apply AWS Full Jitter (rand(0, min(cap, base * 2^attempt))) with a 10% cluster retry budget.',
      ],
      codeSnippet: {
        language: 'go',
        title: 'Full Jitter Backoff + Semaphore Bulkhead + Circuit Breaker in Go',
        code: `func (c *PayClient) Charge(ctx context.Context, req ChargeReq) (Resp, error) {
    if !c.breaker.Allow() {
        return c.enqueueFallback(ctx, req) // Open state: fail fast + fallback
    }
    select {
    case c.bulkhead <- struct{}{}: // Acquire 1 of 20 bulkhead slots
        defer func() { <-c.bulkhead }()
    default:
        return Resp{}, ErrBulkheadFull // Reject before thread exhaustion
    }
    var lastErr error
    for attempt := 0; attempt < 3; attempt++ {
        callCtx, cancel := context.WithTimeout(ctx, 800*time.Millisecond)
        res, err := c.httpCall(callCtx, req)
        cancel()
        if err == nil {
            c.breaker.RecordSuccess()
            return res, nil
        }
        lastErr = err
        if !isTransient(err) || ctx.Err() != nil {
            break // Fail fast on 4xx or expired parent deadlines
        }
        maxWait := min(4*time.Second, (100*time.Millisecond)<<attempt)
        time.Sleep(time.Duration(rand.Int63n(int64(maxWait)))) // Full jitter
    }
    c.breaker.RecordFailure()
    return Resp{}, lastErr
}`,
      },
    },
    {
      id: 'bulkhead-pattern-isolation',
      heading: 'Bulkhead Isolation: Thread Pools vs. Semaphores',
      paragraphs: [
        'A circuit breaker reacts after failures climb, whereas the bulkhead pattern isolates resources upfront. Splitting connection pools or concurrency slots per dependency prevents one slow API from causing thread exhaustion.',
        'Use thread-pool bulkheads for blocking SDKs that ignore cancellation, trading thread context switches for hard queues. Use semaphore bulkheads (bounded Go channels or atomic counters) for async I/O with minimal memory.',
      ],
      bulletPoints: [
        {
          title: 'Circuit Breaker vs. Bulkhead',
          detail:
            'Circuit breakers shed load over time after failures; bulkheads cap concurrent slots so slow dependencies never starve other routes.',
        },
        {
          title: 'Deadline Propagation Across Hops',
          detail:
            'Pass an absolute request deadline (like gRPC-Timeout) so downstream hops abort work once the caller already timed out.',
        },
      ],
    },
  ],
  capacityMath: {
    heading: 'Retry Storm & Bulkhead Sizing (10K RPS Checkout API)',
    scenario:
      'Size bulkheads and retry load for 10,000 RPS (8,000 Catalog + 2,000 Payments) when Payment slows from 40ms to 4,000ms.',
    assumptions: [
      'Payment load: 2,000 RPS across 100 pods (20 RPS/pod @ 40ms)',
      'Unisolated pod: 100 shared threads for Catalog and Payments',
      'Uncapped retries: 3 hops × 3 retries = 4 attempts per tier',
      'Little’s Law concurrency: L = λ × W (RPS × latency sec)',
    ],
    calculations: [
      {
        label: '3-Hop Retry Amplification',
        formula: '4^3 attempts across 3 tiers = 64x',
        result: '2K → 128K RPS storm',
      },
      {
        label: 'Healthy Bulkhead Slots / Pod',
        formula: 'L = 20 RPS × 0.04s × 25x burst',
        result: '20 slots max / pod',
      },
      {
        label: 'Stalled Threads (No Cap)',
        formula: 'L = 20 RPS × 4.0s stall',
        result: '80 threads blocked',
      },
      {
        label: 'Open Breaker Savings',
        formula: '4,000ms wait → 1ms fail-fast',
        result: '99.97% thread time saved',
      },
    ],
    conclusion:
      'A 20-slot bulkhead plus an Open circuit breaker turns a 128,000 RPS cascading failure into an isolated 1ms fallback.',
  },
  comparison: {
    heading: 'Resilience Patterns Compared',
    summary:
      'Layer timeouts, jittered retries, circuit breakers, and bulkheads together because each stops a distinct failure mode.',
    columns: [
      'Pattern',
      'Trigger',
      'Protects Against',
      'Overhead',
      'Best Fit',
    ],
    rows: [
      [
        'Context Timeout',
        'Call > deadline',
        'Hung sockets',
        '~0 ns',
        'Every RPC & SQL query',
      ],
      [
        'Backoff + Full Jitter',
        'Transient 503 / 429',
        'Retry storms',
        'Retry delay',
        'Idempotent reads & keyed writes',
      ],
      [
        'Circuit Breaker',
        'Errors > 50%',
        'Hammering dead APIs',
        '<100 ns check',
        'External gateways & RPCs',
      ],
      [
        'Thread-Pool Bulkhead',
        'Pool + queue full',
        'Blocking SDK starvation',
        'Thread switch',
        'Sync legacy / JDBC clients',
      ],
      [
        'Semaphore Bulkhead',
        'Active count == max',
        'Shared pool exhaustion',
        '~20 ns atomic',
        'Async HTTP/gRPC & Go pods',
      ],
    ],
  },
  cheatSheet: {
    whenToUse: [
      'Wrap payment, SMS, LLM, and third-party HTTP calls with timeouts, circuit breakers, and bulkheads.',
      'Pair exponential backoff with full jitter and a 10% retry budget on transient 503/429 errors.',
      'Serve fast fallbacks (stale Redis cache or async queue) while Open.',
    ],
    whenToAvoid: [
      'Never retry non-idempotent POST writes without an Idempotency-Key.',
      'Never retry 400, 401, 403, or 404 client errors.',
      'Avoid multi-tier retries without deadline propagation (64x amplification).',
    ],
    keyNumbers: [
      { label: 'Default RPC timeout', value: '500 – 1,000 ms' },
      { label: 'Breaker trip rate', value: '50% over >=20 calls' },
      { label: 'Open cooldown TTL', value: '15 – 30 seconds' },
      { label: 'Half-Open probes', value: '3 – 5 requests' },
      { label: 'Cluster retry budget', value: '10% of normal RPS' },
      { label: 'Full jitter formula', value: 'rand(0, min(cap, base*2^n))' },
    ],
    commonMistakes: [
      'Retrying without jitter, creating synchronized spikes every 2s and 4s.',
      'Counting 4xx validation errors toward the circuit breaker failure threshold.',
      'Retrying inside all 3 service tiers, causing a 64x retry storm.',
    ],
  },
  quiz: [
    {
      id: 'q1-retry-amplification',
      prompt:
        'Services A -> B -> C each retry 3 times on HTTP 504 timeout. Service C hangs. How many calls hit C per user request entering A?',
      options: [
        '3 calls total because retries stop at A',
        '9 calls total (3 + 3 + 3)',
        '64 calls total (4 attempts at A × 4 at B × 4 at C)',
        '1 call because the breaker opens on request 1',
      ],
      correctIndex: 2,
      explanation:
        'Each attempt at A (1 + 3 retries = 4) triggers 4 attempts at B and 4 at C, amplifying 1 user request into 4 × 4 × 4 = 64 downstream calls.',
    },
    {
      id: 'q2-bulkhead-vs-cb',
      prompt:
        'A shipping API hangs for 4s instead of returning 500s, exhausting all 200 shared threads so /login fails too. What stops the bleed?',
      options: [
        'Add 3 more retries per shipping call',
        'Isolate shipping behind a 20-slot Bulkhead and an 800ms context timeout',
        'Raise server threads from 200 to 2,000',
        'Switch backoff from exponential to fixed 1s delay',
      ],
      correctIndex: 1,
      explanation:
        'A bulkhead caps shipping at 20 slots so 180 remain free for /login, while an 800ms timeout frees hung threads fast and trips the circuit breaker.',
    },
  ],
  faqs: [
    {
      question: 'How do Closed, Open, and Half-Open states work in a circuit breaker?',
      answer:
        'Closed passes traffic while tracking failures. Once errors pass 50% over 20+ calls, it trips Open to fail fast for 30s. Then Half-Open lets 3-5 probe requests test recovery before closing again.',
    },
    {
      question: 'Why can naive retries cause a retry storm and make an outage worse?',
      answer:
        'Immediate retries multiply load during brownouts. Across three microservice tiers each retrying 3 times, 1 user request becomes 64 calls, turning a brief slowdown into a self-inflicted cascading failure.',
    },
    {
      question: 'Why do you always add random jitter to exponential backoff?',
      answer:
        'Without jitter, clients failing together retry at identical 1s, 2s, and 4s intervals in synchronized waves. Full jitter picks random waits in [0, 2^attempt], cutting peak collision spikes by over 80%.',
    },
    {
      question: 'How is the Bulkhead pattern different from a Circuit Breaker?',
      answer:
        'A circuit breaker stops calls over time after failure rates spike. A bulkhead isolates thread pools or semaphores upfront per dependency, capping slow calls so healthy routes never lose threads.',
    },
    {
      question: 'Which failures should be retried vs failed fast?',
      answer:
        'Retry transient 429, 502, 503, 504, and network timeouts on idempotent reads or keyed writes. Fail fast on 400, 401, 403, 404, and expired context deadlines.',
    },
  ],
  relatedSlugs: [
    'design-a-rate-limiter',
    'l4-vs-l7-load-balancing',
    'caching-strategies-explained',
  ],
};
