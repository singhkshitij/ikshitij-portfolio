# HLD Visual Curriculum Roadmap (Internal · Non-Indexed)

> Use this prioritized backlog to pick the next lesson to generate. Update `Status` from `planned` to `published` after merging a lesson.

| # | Status | Keyword Brief | Module (`moduleId`) | Slug | Title | Difficulty | Primary SEO Keyword | Draft Video Hook | Diagram Archetype |
|---:|---|---|---|---|---|---|---|---|---|
| 01 | `published` | `briefs/what-happens-when-you-type-a-url.json` | `fundamentals` | `what-happens-when-you-type-a-url` | What Happens When You Type a URL in Your Browser? | Beginner | `what happens when you type a url` | What Happens in 85ms When You Type a URL? | Pattern A (4-Col Flow) |
| 02 | `planned` | `pending` | `fundamentals` | `dns-resolution-and-anycast` | How DNS Resolution & Anycast Routing Work | Beginner | `how dns resolution works system design` | How DNS Finds a Server 12ms Away | Pattern A (4-Col Flow) |
| 03 | `planned` | `pending` | `fundamentals` | `http-rest-grpc-websockets` | REST vs gRPC vs WebSockets vs SSE | Beginner | `rest vs grpc vs websockets system design` | Stop Using REST for Real-Time Apps | Pattern A (4-Col Flow) |
| 04 | `planned` | `pending` | `fundamentals` | `cdn-edge-caching` | How a CDN Cuts Global Latency by 80% | Beginner | `how cdn works system design` | How Cloudflare Serves 50M RPS Without Melting Origins | Pattern A (4-Col Flow) |
| 05 | `published` | `briefs/l4-vs-l7-load-balancing.json` | `scaling` | `l4-vs-l7-load-balancing` | L4 vs L7 Load Balancing & Health Checks | Intermediate | `l4 vs l7 load balancer` | L4 vs L7 Load Balancers in 40 Seconds | Pattern A (4-Col Flow) |
| 06 | `published` | `briefs/consistent-hashing.json` | `scaling` | `consistent-hashing` | Consistent Hashing Explained Visually | Intermediate | `consistent hashing` | Why One Dead Redis Node Crashes Your Entire DB | Pattern B (Hash Ring) |
| 07 | `published` | `briefs/caching-strategies-explained.json` | `scaling` | `caching-strategies-explained` | Cache-Aside, Write-Through & Thundering Herds | Intermediate | `caching strategies` | How 1 Expired Redis Key Crashes Production | Pattern A (4-Col Flow) |
| 08 | `planned` | `pending` | `scaling` | `api-gateway-bff-pattern` | API Gateway & Backend-for-Frontend (BFF) | Intermediate | `api gateway vs bff system design` | Why Mobile Apps Need a BFF Pattern | Pattern A (4-Col Flow) |
| 09 | `published` | `briefs/database-replication-lag.json` | `storage` | `database-replication-lag` | Primary-Replica Replication & Read-Your-Writes | Intermediate | `database replication lag` | Why Users Can't See Posts They Just Saved | Pattern A (4-Col Flow) |
| 10 | `planned` | `pending` | `storage` | `database-sharding-architectures` | Database Sharding: Range, Hash & Directory | Advanced | `database sharding strategies system design` | When 1 Database Isn't Enough: Sharding Explained | Pattern A (4-Col Flow) |
| 11 | `planned` | `pending` | `storage` | `btree-vs-lsm-tree` | B-Tree vs LSM-Tree Storage Engines | Advanced | `b-tree vs lsm-tree database` | Why Cassandra Writes 10x Faster Than Postgres | Pattern A (4-Col Flow) |
| 12 | `planned` | `pending` | `storage` | `bloom-filters-in-production` | How Bloom Filters Eliminate Disk Lookups | Intermediate | `bloom filter system design` | How 10MB of RAM Blocks 100K Bad DB Queries | Pattern A (4-Col Flow) |
| 13 | `published (workflow)` | `briefs/design-a-rate-limiter.json` | `reliability` / `distributed-storage` | `design-a-rate-limiter` | Design a Distributed Rate Limiter (100K+ RPM) | Intermediate | `design a rate limiter` | How One Bot Script Takes Down a 100K RPM API | Pattern F (Causal HLD Flow) |
| 14 | `published` | `briefs/circuit-breaker-and-bulkhead.json` | `reliability` | `circuit-breaker-and-bulkhead` | Circuit Breakers, Retries & Jitter Backoff | Intermediate | `circuit breaker pattern` | How Retry Storms Turn 1 Slow Service Into Outage | Pattern A (4-Col Flow) |
| 15 | `planned` | `pending` | `reliability` | `idempotency-keys-payments` | Idempotency Keys: Never Double-Charge a User | Intermediate | `idempotency key payment system design` | Why Retrying a Payment API Double-Charges Users | Pattern A (4-Col Flow) |
| 16 | `planned` | `pending` | `reliability` | `distributed-locking-redlock` | Distributed Locks & Fencing Tokens | Advanced | `distributed lock fencing token redis` | Why Redis SET NX Breaks During a GC Pause | Pattern A (4-Col Flow) |
| 17 | `published (workflow)` | `briefs/kafka-architecture-partitions.json` | `messaging` / `event-driven-systems` | `kafka-architecture-partitions` | Distributed Message Queue (Apache Kafka HLD) | Intermediate | `apache kafka architecture` | How Kafka Moves 1M Messages/Sec Using Disk | Pattern F (Causal HLD Flow) |
| 18 | `planned` | `pending` | `messaging` | `transactional-outbox-cdc` | Transactional Outbox & Change Data Capture (CDC) | Advanced | `transactional outbox pattern cdc` | Never Dual-Write to Postgres and Kafka! | Pattern A (4-Col Flow) |
| 19 | `planned` | `pending` | `messaging` | `backpressure-and-dlq` | Queue Backpressure & Dead-Letter Queues | Intermediate | `dead letter queue backpressure system design` | How One Poison Message Freezes 50 Workers | Pattern A (4-Col Flow) |
| 20 | `published (workflow)` | `briefs/design-url-shortener.json` | `case-studies` / `read-heavy-systems` | `design-url-shortener` | Design a URL Shortener (TinyURL / Bitly) | Intermediate | `url shortener system design` | Design TinyURL for 100M Links in 45 Seconds | Pattern F (Causal HLD Flow) |
| 21 | `published (workflow)` | `briefs/design-realtime-chat-system.json` | `case-studies` / `realtime-collaborative` | `design-realtime-chat-system` | Design a Real-Time Chat System (WhatsApp) | Advanced | `whatsapp system design` | How WhatsApp Delivers Messages When You Go Offline | Pattern F (Causal HLD Flow) |
| 23 | `planned` | `pending` | `case-studies` | `design-flash-sale-inventory` | Design 10-Minute Quick Commerce Inventory | Advanced | `design flash sale inventory system design` | How 10-Min Delivery Prevents Overselling at 100K RPM | Pattern F (Causal HLD Flow) |

---

## System Design Workflows Backlog (9 Categories · 41 Notion Topics · Published Under `/hld/<slug>`)

> **Sequential Publishing & Zero-Duplication Policy:**
> Pick ONE topic sequentially from top to bottom. Always check the **Existing Site Overlap** column first: if an existing lesson already covers the topic, **upgrade that file in-place** (keeping its canonical `/hld/<slug>` URL and setting `track: 'system-design-workflow'`, `systemDesignCategory`, `diagram.layout: 'workflow'`, `workflowFlows`, and `failureModes`). Never publish two lessons for the same topic. Use **Pattern F (Causal HLD Flow)** and **original datastore icons** on every new workflow.

### 1. Read-Heavy Systems (`read-heavy-systems`)
| Seq | Status | Existing Site Overlap | Lesson # | Canonical Slug | Topic | Notion Source |
|---:|---|---|---:|---|---|---|
| 01 | `published` | Upgraded `design-url-shortener` in-place (Pattern F) | 20 | `design-url-shortener` | URL Shortener | https://app.notion.com/p/URL-Shortener-4364b289f9ac8190b516fe3b385180d3 |
| 02 | `published` | Upgraded to Pattern F + original icons | 24 | `design-search-typeahead` | Search Typeahead | https://app.notion.com/p/Search-Typeahead-4364b289f9ac81bfa208c5a1d31fd2e9 |
| 03 | `published` | Pattern F + PNG infographic (`briefs/design-instagram.json`) | 25 | `design-instagram` | Instagram | https://app.notion.com/p/Instagram-4364b289f9ac812ba865eb71b554a92c |
| 04 | `published` | Pattern F + PNG infographic (`briefs/design-twitter.json`) | 26 | `design-twitter` | Twitter | https://app.notion.com/p/Twitter-4364b289f9ac8149817cc0936fe02888 |
| 05 | `published` | Pattern F + 2 PNG infographics (`briefs/design-reddit-homepage.json`) | 27 | `design-reddit-homepage` | Reddit Homepage | https://app.notion.com/p/Reddit-Homepage-4364b289f9ac8134b9eefe9236a48273 |

### 2. Event-Driven Systems (`event-driven-systems`)
| Seq | Status | Existing Site Overlap | Lesson # | Canonical Slug | Topic | Notion Source |
|---:|---|---|---:|---|---|---|
| 06 | `published` | Upgraded `kafka-architecture-partitions` (#17) in-place (Pattern F) | 17 | `kafka-architecture-partitions` | Distributed Message Queue | https://app.notion.com/p/Distributed-Message-Queue-4364b289f9ac81519d89eefd5d0ca3c0 |
| 07 | `published` | Pattern F + 2 PNG infographics (`briefs/design-webhook-delivery.json`) | 29 | `design-webhook-delivery` | Webhook Delivery | https://app.notion.com/p/Webhook-Delivery-4364b289f9ac81068928f01fb5eef936 |
| 08 | `published` | Pattern F + 2 PNG infographics (`briefs/design-uber-eats.json`) | 30 | `design-uber-eats` | Uber Eats | https://app.notion.com/p/Uber-Eats-4364b289f9ac81a7a3f1da8e1af90928 |

### 3. Async Jobs & Workers (`async-jobs-workers`)
| Seq | Status | Existing Site Overlap | Lesson # | Canonical Slug | Topic | Notion Source |
|---:|---|---|---:|---|---|---|
| 09 | `planned` | None | 31 | `design-web-crawler` | Web Crawler | https://app.notion.com/p/Web-Crawler-4364b289f9ac810f8bcedc53a9589c84 |
| 10 | `planned` | None | 32 | `design-job-scheduler` | Job Scheduler | https://app.notion.com/p/Job-Scheduler-4364b289f9ac81b2a259f3f548efdc24 |
| 11 | `planned` | None | 33 | `design-user-data-export` | App that Downloads User Data | https://app.notion.com/p/App-that-Downloads-User-Data-4364b289f9ac816eab37eec79ed5c124 |

### 4. Distributed Data Storage & Partitioning (`distributed-storage`)
| Seq | Status | Existing Site Overlap | Lesson # | Canonical Slug | Topic | Notion Source |
|---:|---|---|---:|---|---|---|
| 12 | `planned` | None | 34 | `design-key-value-store` | Key Value Store | https://app.notion.com/p/Key-Value-Store-4364b289f9ac8127b31dc7a23f615108 |
| 13 | `published` | Upgraded `design-a-rate-limiter` (#13) in-place (Pattern F) | 13 | `design-a-rate-limiter` | Rate Limiter | https://app.notion.com/p/Rate-Limiter-4364b289f9ac81e99035c55ea6e042d4 |
| 14 | `planned` | Keep distinct from `caching-strategies-explained` (#07 concept) | 35 | `design-distributed-lru-cache` | Distributed LRU Cache | https://app.notion.com/p/Distributed-LRU-Cache-4364b289f9ac81dbaa58d0120746de28 |
| 15 | `planned` | None | 36 | `design-dropbox` | Dropbox | https://app.notion.com/p/Dropbox-4364b289f9ac81c88bc6c5cc5775af71 |
| 16 | `planned` | None | 37 | `design-distributed-storage-s3` | Distributed Storage (S3) | https://app.notion.com/p/Distributed-Storage-S3-4364b289f9ac817ab314e8bd6e5635fe |

### 5. Transactional Systems (`transactional-systems`)
| Seq | Status | Existing Site Overlap | Lesson # | Canonical Slug | Topic | Notion Source |
|---:|---|---|---:|---|---|---|
| 17 | `planned` | None | 38 | `design-ticketmaster` | Ticketmaster | https://app.notion.com/p/Ticketmaster-4364b289f9ac81fc94f7ec52b7a0f796 |
| 18 | `planned` | None | 39 | `design-hotel-booking-system` | Hotel Booking System | https://app.notion.com/p/Hotel-Booking-System-4364b289f9ac818e8222d85f3cdb5c36 |
| 19 | `planned` | None | 40 | `design-parking-garage` | Parking Garage | https://app.notion.com/p/Parking-Garage-4364b289f9ac81e4a3d9f9eb149cbeec |

### 6. Batch Processing & Data Pipelines (`batch-data-pipelines`)
| Seq | Status | Existing Site Overlap | Lesson # | Canonical Slug | Topic | Notion Source |
|---:|---|---|---:|---|---|---|
| 20 | `planned` | None | 41 | `design-metrics-logging-service` | Metrics and Logging Service | https://app.notion.com/p/Metrics-and-Logging-Service-4364b289f9ac8101b437d4e934e66825 |
| 21 | `planned` | None | 42 | `design-apm-system` | Application Performance Monitoring System | https://app.notion.com/p/Application-Performance-Monitoring-System-4364b289f9ac81c5a226d09b49ccff75 |
| 22 | `planned` | None | 43 | `design-document-processing-pipeline` | Document Processing Pipeline | https://app.notion.com/p/Document-Processing-Pipeline-4364b289f9ac81a1b704e977e45caaf1 |
| 23 | `planned` | None | 44 | `design-zillow` | Zillow | https://app.notion.com/p/Zillow-4364b289f9ac81098f1cc5a7283123c5 |
| 24 | `planned` | None | 45 | `design-weather-app` | Weather App | https://app.notion.com/p/Weather-App-4364b289f9ac81cd81e2ff47a3a57292 |

### 7. Real-Time & Collaborative Systems (`realtime-collaborative`)
| Seq | Status | Existing Site Overlap | Lesson # | Canonical Slug | Topic | Notion Source |
|---:|---|---|---:|---|---|---|
| 25 | `planned` | Differentiate cleanly from WhatsApp (multi-device cloud sync) | 46 | `design-facebook-messenger` | Facebook Messenger | https://app.notion.com/p/Facebook-Messenger-4364b289f9ac81c89835e02b0c5385af |
| 26 | `published` | Upgraded `design-realtime-chat-system` (#21) in-place (Pattern F) | 21 | `design-realtime-chat-system` | WhatsApp | https://app.notion.com/p/WhatsApp-4364b289f9ac81bd9167c04ce2c05242 |
| 27 | `planned` | None | 47 | `design-chess-com` | Chess.com | https://app.notion.com/p/Chess-com-4364b289f9ac81fb9430c98af883b7f1 |
| 28 | `planned` | None | 48 | `design-slack` | Slack | https://app.notion.com/p/Slack-4364b289f9ac811a83b7ec5c938ca27d |
| 29 | `planned` | None | 49 | `design-google-docs` | Google Docs | https://app.notion.com/p/Google-Docs-4364b289f9ac816eb70cfa1b3baeb72e |

### 8. Media Streaming & Content Delivery (`media-streaming`)
| Seq | Status | Existing Site Overlap | Lesson # | Canonical Slug | Topic | Notion Source |
|---:|---|---|---:|---|---|---|
| 30 | `planned` | None | 50 | `design-youtube` | YouTube | https://app.notion.com/p/YouTube-4364b289f9ac81d891aad73cf0fb228b |
| 31 | `planned` | None | 51 | `design-netflix` | Netflix | https://app.notion.com/p/Netflix-4364b289f9ac818a958ddce7322228fc |
| 32 | `planned` | None | 52 | `design-tiktok` | TikTok | https://app.notion.com/p/TikTok-4364b289f9ac81d48a61f4cc2b9d5f3b |
| 33 | `planned` | None | 53 | `design-twitch` | Twitch | https://app.notion.com/p/Twitch-4364b289f9ac81929e0bfa4625c6f4ee |

### 9. Agentic AI Systems (`agentic-ai-systems`)
| Seq | Status | Existing Site Overlap | Lesson # | Canonical Slug | Topic | Notion Source |
|---:|---|---|---:|---|---|---|
| 34 | `planned` | None | 54 | `design-ai-customer-support` | AI-Powered Customer Support System | https://app.notion.com/p/AI-Powered-Customer-Support-System-4364b289f9ac81388177c95322cc280f |
| 35 | `planned` | None | 55 | `design-chatgpt` | ChatGPT | https://app.notion.com/p/ChatGPT-4364b289f9ac81869475f01009949424 |
| 36 | `planned` | None | 56 | `design-ai-chat-file-uploader-part-1` | File Uploader for AI Chat App (Part 1) | https://app.notion.com/p/File-Uploader-for-AI-Chat-App-Part-1-4364b289f9ac81a89b1bd040a09a9881 |
| 37 | `planned` | None | 57 | `design-ai-chat-file-uploader-part-2` | File Uploader for AI Chat App (Part 2) | https://app.notion.com/p/File-Uploader-for-AI-Chat-App-Part-2-4364b289f9ac8161bc44ce8a4d91fdb8 |
| 38 | `planned` | None | 58 | `design-llm-query-batching` | LLM Query Batching System | https://app.notion.com/p/LLM-Query-Batching-System-4364b289f9ac819db82ce4eb28198a67 |
| 39 | `planned` | None | 59 | `design-claude-code` | Claude Code | https://app.notion.com/p/Claude-Code-4364b289f9ac81c09d25f6cc674a961d |
| 40 | `planned` | None | 60 | `design-realtime-voice-ai` | Real-Time Voice AI | https://app.notion.com/p/Real-Time-Voice-AI-4364b289f9ac81708f42d1d10974eafb |
| 41 | `planned` | None | 61 | `design-insurance-claims-agent` | Insurance Claims Agent | https://app.notion.com/p/Insurance-Claims-Agent-4364b289f9ac810f9a15e76fa72767a6 |
