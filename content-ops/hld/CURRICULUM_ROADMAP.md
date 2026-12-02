# HLD Visual Curriculum Roadmap (Internal · Non-Indexed)

> Use this prioritized backlog to pick the next lesson to generate. Update `Status` from `planned` to `published` after merging a lesson.

| # | Status | Module (`moduleId`) | Slug | Title | Difficulty | Primary SEO Keyword | Draft 9:16 Reel Hook | Diagram Archetype |
|---:|---|---|---|---|---|---|---|---|
| 01 | `published` | `fundamentals` | `how-a-request-travels` | How a Web Request Travels Across the Internet | Beginner | `how a web request travels` | What Happens in 85ms When You Tap Buy? | Pattern A (4-Col Flow) |
| 02 | `planned` | `fundamentals` | `dns-resolution-and-anycast` | How DNS Resolution & Anycast Routing Work | Beginner | `how dns resolution works system design` | How DNS Finds a Server 12ms Away | Pattern A (4-Col Flow) |
| 03 | `planned` | `fundamentals` | `http-rest-grpc-websockets` | REST vs gRPC vs WebSockets vs SSE | Beginner | `rest vs grpc vs websockets system design` | Stop Using REST for Real-Time Apps | Pattern A (4-Col Flow) |
| 04 | `planned` | `fundamentals` | `cdn-edge-caching` | How a CDN Cuts Global Latency by 80% | Beginner | `how cdn works system design` | How Cloudflare Serves 50M RPS Without Melting Origins | Pattern A (4-Col Flow) |
| 05 | `planned` | `scaling` | `l4-vs-l7-load-balancing` | L4 vs L7 Load Balancing & Health Checks | Intermediate | `l4 vs l7 load balancer system design` | L4 vs L7 Load Balancers in 40 Seconds | Pattern A (4-Col Flow) |
| 06 | `published` | `scaling` | `consistent-hashing` | Consistent Hashing Explained Visually | Intermediate | `consistent hashing explained` | Why One Dead Redis Node Crashes Your Entire DB | Pattern B (Hash Ring) |
| 07 | `planned` | `scaling` | `caching-strategies-explained` | Cache-Aside, Write-Through & Thundering Herds | Intermediate | `caching strategies system design` | How 1 Expired Redis Key Crashes Production | Pattern A (4-Col Flow) |
| 08 | `planned` | `scaling` | `api-gateway-bff-pattern` | API Gateway & Backend-for-Frontend (BFF) | Intermediate | `api gateway vs bff system design` | Why Mobile Apps Need a BFF Pattern | Pattern A (4-Col Flow) |
| 09 | `planned` | `storage` | `database-replication-lag` | Primary-Replica Replication & Read-Your-Writes | Intermediate | `database replication lag system design` | Why Users Can't See Posts They Just Saved | Pattern A (4-Col Flow) |
| 10 | `planned` | `storage` | `database-sharding-architectures` | Database Sharding: Range, Hash & Directory | Advanced | `database sharding strategies system design` | When 1 Database Isn't Enough: Sharding Explained | Pattern A (4-Col Flow) |
| 11 | `planned` | `storage` | `btree-vs-lsm-tree` | B-Tree vs LSM-Tree Storage Engines | Advanced | `b-tree vs lsm-tree database` | Why Cassandra Writes 10x Faster Than Postgres | Pattern A (4-Col Flow) |
| 12 | `planned` | `storage` | `bloom-filters-in-production` | How Bloom Filters Eliminate Disk Lookups | Intermediate | `bloom filter system design` | How 10MB of RAM Blocks 100K Bad DB Queries | Pattern A (4-Col Flow) |
| 13 | `published` | `reliability` | `rate-limiter-architecture` | How a Distributed Rate Limiter Works at 100K+ RPM | Intermediate | `distributed rate limiter system design` | How One Bot Script Takes Down a 100K RPM API | Pattern A (4-Col Flow) |
| 14 | `planned` | `reliability` | `circuit-breaker-and-bulkhead` | Circuit Breakers, Retries & Jitter Backoff | Intermediate | `circuit breaker pattern system design` | How Retry Storms Turn 1 Slow Service Into Outage | Pattern A (4-Col Flow) |
| 15 | `planned` | `reliability` | `idempotency-keys-payments` | Idempotency Keys: Never Double-Charge a User | Intermediate | `idempotency key payment system design` | Why Retrying a Payment API Double-Charges Users | Pattern A (4-Col Flow) |
| 16 | `planned` | `reliability` | `distributed-locking-redlock` | Distributed Locks & Fencing Tokens | Advanced | `distributed lock fencing token redis` | Why Redis SET NX Breaks During a GC Pause | Pattern A (4-Col Flow) |
| 17 | `planned` | `messaging` | `kafka-architecture-partitions` | How Apache Kafka Handles Millions of Events/Sec | Intermediate | `apache kafka architecture system design` | How Kafka Moves 1M Messages/Sec Using Disk | Pattern A (4-Col Flow) |
| 18 | `planned` | `messaging` | `transactional-outbox-cdc` | Transactional Outbox & Change Data Capture (CDC) | Advanced | `transactional outbox pattern cdc` | Never Dual-Write to Postgres and Kafka! | Pattern A (4-Col Flow) |
| 19 | `planned` | `messaging` | `backpressure-and-dlq` | Queue Backpressure & Dead-Letter Queues | Intermediate | `dead letter queue backpressure system design` | How One Poison Message Freezes 50 Workers | Pattern A (4-Col Flow) |
| 20 | `planned` | `case-studies` | `design-url-shortener` | Design a URL Shortener (TinyURL / Bitly) | Intermediate | `design url shortener system design` | Design TinyURL for 100M Links in 45 Seconds | Pattern A (4-Col Flow) |
| 21 | `planned` | `case-studies` | `design-realtime-chat-system` | Design a Real-Time Chat System (WhatsApp) | Advanced | `design whatsapp chat system design` | How WhatsApp Delivers Messages When You Go Offline | Pattern A (4-Col Flow) |
| 22 | `planned` | `case-studies` | `design-news-feed-fanout` | Design a News Feed (Hybrid Fan-Out) | Advanced | `design news feed fan out system design` | Why Celebrity Posts Break Naive News Feeds | Pattern A (4-Col Flow) |
| 23 | `planned` | `case-studies` | `design-flash-sale-inventory` | Design 10-Minute Quick Commerce Inventory | Advanced | `design flash sale inventory system design` | How 10-Min Delivery Prevents Overselling at 100K RPM | Pattern A (4-Col Flow) |

## Recommended Publishing Waves (SEO Topical Authority Order)

- **Wave 1 (Foundations + High-Search Pillars — Complete Next):** #07 `caching-strategies-explained`, #05 `l4-vs-l7-load-balancing`, #09 `database-replication-lag`, #14 `circuit-breaker-and-bulkhead`, #17 `kafka-architecture-partitions`.
- **Wave 2 (High-Intent Interview Case Studies):** #20 `design-url-shortener`, #21 `design-realtime-chat-system`, #22 `design-news-feed-fanout`, #23 `design-flash-sale-inventory`.
- **Wave 3 (Deep Staff/Senior Differentiators):** #10 `database-sharding-architectures`, #11 `btree-vs-lsm-tree`, #15 `idempotency-keys-payments`, #18 `transactional-outbox-cdc`, #12 `bloom-filters-in-production`, #16 `distributed-locking-redlock`.
- **Wave 4 (Fundamentals Completion):** #02 `dns-resolution-and-anycast`, #03 `http-rest-grpc-websockets`, #04 `cdn-edge-caching`, #08 `api-gateway-bff-pattern`, #19 `backpressure-and-dlq`.
