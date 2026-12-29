import type { HldLesson } from './types';
import { getModuleById, getSystemDesignCategoryById } from './modules';

export const SITE_ORIGIN = 'https://ikshitij.com';

export interface RouteSeoMetadata {
  title: string;
  description: string;
  keywords: string;
  canonical: string;
  ogType: 'website' | 'article';
  ogImage: string;
  ogImageType: string;
  ogImageAlt: string;
  ogImageTitle?: string;
  ogImageCaption?: string;
  publishedTime?: string;
  modifiedTime?: string;
  jsonLd: Record<string, unknown>;
}

const AUTHOR_REF = {
  '@type': 'Person',
  '@id': `${SITE_ORIGIN}/#person`,
  name: 'Kshitij Singh',
  url: `${SITE_ORIGIN}/`,
  jobTitle: 'Engineering Manager',
  worksFor: {
    '@type': 'Organization',
    name: 'Zepto',
  },
};

export const hldHubFaqs = [
  {
    question: 'What is High-Level Design (HLD)?',
    answer:
      'High-Level Design maps the macro architecture of a system: how clients, DNS, CDNs, load balancers, app servers, caches, databases, and queues work together to meet latency, scale, and reliability goals.',
  },
  {
    question: 'How are these lessons different from static system design notes?',
    answer:
      'Each lesson pairs an animated diagram with changing latency and QPS numbers, clickable component notes, capacity math, and real failure trade-offs instead of static wall-of-text summaries.',
  },
  {
    question: 'Are these lessons free to read without signing up?',
    answer:
      'Yes. Every lesson under ikshitij.com/hld/ is free, requires no account, and saves your progress locally in your browser.',
  },
  {
    question: 'Who writes these HLD lessons?',
    answer:
      'Kshitij Singh, Engineering Manager at Zepto (ex-Gojek, Nokia), based on 8+ years scaling 100K+ RPM microservices, distributed caches, and backend platforms.',
  },
];

export function buildHldHubSeo(lessons: HldLesson[]): RouteSeoMetadata {
  const canonical = `${SITE_ORIGIN}/hld/`;
  const title = 'Visual High-Level Design (HLD) — Animated System Design Lessons | Kshitij Singh';
  const description =
    'Learn High-Level System Design through interactive ByteByteGo-style animated diagrams, live latency & RPS metrics, capacity math, and real-world 100K+ RPM production trade-offs.';

  return {
    title,
    description,
    keywords:
      'High-Level Design, HLD, System Design Animated Lessons, Visual System Design, Distributed Systems, L4 vs L7 Load Balancing, Consistent Hashing, Caching Strategies, Database Replication Lag, Read-Your-Writes, Rate Limiter, Circuit Breaker Pattern, Bulkhead Isolation, Exponential Backoff with Jitter, Apache Kafka Architecture, Kafka Partitions, Zero-Copy, Consumer Groups, URL Shortener System Design, TinyURL Bitly Base62, WhatsApp System Design, Real-Time Chat WebSockets, Offline Delivery Mailbox, Search Typeahead System Design, Search Autocomplete Trie Sharding, Instagram System Design, Hybrid Fan-Out Feed, Pre-Signed S3 Upload, Twitter System Design, Snowflake ID, Home Mixer, Heavy Ranker, Memcached Hydration, Earlybird Elasticsearch, Flink Trends, Reddit System Design, Hot Ranking Algorithm, Wilson Score Best, Redis ZSET Listings, Async Flink Vote Aggregation, Vote Fuzzing, Materialized Path Comment Trees, Webhook Delivery System Design, Transactional Outbox, Debezium CDC, Fair-Share Queues, HMAC-SHA256 Secret Rotation, SSRF DNS Pinning, SQS DLQ Replay, ClickHouse Audit Log, Uber Eats System Design, Uber H3 Geospatial Index, Temporal Order Saga, Batched Bipartite Matching, Redis H3 250K GPS, Flink Surge Busy-Mode, Web Request Lifecycle, System Design Interview, Kshitij Singh',
    canonical,
    ogType: 'website',
    ogImage: `${SITE_ORIGIN}/assets/hld/what-happens-when-you-type-a-url-infographic.webp`,
    ogImageType: 'image/webp',
    ogImageAlt: 'Visual High-Level Design (HLD) Animated Lessons by Kshitij Singh',
    ogImageTitle: 'Visual High-Level Design (HLD) Animated Lessons',
    ogImageCaption: 'Interactive High-Level Design lessons and architecture flow diagrams by Kshitij Singh',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Course',
          '@id': `${canonical}#course`,
          name: 'Visual High-Level Design (HLD) — Animated System Design Lessons',
          description,
          url: canonical,
          provider: AUTHOR_REF,
          creator: AUTHOR_REF,
          inLanguage: 'en-US',
          isAccessibleForFree: true,
          educationalLevel: 'Intermediate to Senior Software Engineers',
          teaches: [
            'High-Level System Design (HLD)',
            'L4 vs L7 Load Balancing, Health Checks, and Anycast ECMP',
            'Distributed Caching, Cache-Aside, Write-Through, and Thundering Herd Mitigation',
            'Database Replication Lag, Primary-Replica WAL, Read-Your-Writes, and Split-Brain Failover',
            'Consistent Hashing and Partitioning',
            'Distributed Rate Limiting and Reliability',
            'Circuit Breaker Pattern, Exponential Backoff with Jitter, and Bulkhead Isolation',
            'Apache Kafka Architecture, Partitioning, Zero-Copy sendfile, ISR Replication, and Consumer Groups',
            'URL Shortener System Design (TinyURL / Bitly), Base62 KGS, 301 vs 302 Redirects, and Async Analytics',
            'WhatsApp Real-Time Chat System Design, Persistent WebSockets, Redis Connection Registry, Offline Mailboxes, Presence, and E2EE',
            'Search Typeahead System Design (Autocomplete), Prefix-Sharded In-Memory Tries, CDN & Redis Caching, Flink Trending, and S3 Blue/Green Snapshots',
            'Instagram System Design (Photo Feed & CDN), Pre-Signed S3 Uploads, Async WebP Transcoding, Hybrid Fan-Out, Redis Home Feed Cache, and Sharded Like Counters',
            'Twitter / X System Design (Hybrid Fan-Out Feed), Snowflake 64-Bit IDs, Home Mixer & Heavy Ranker Fallback, Memcached Hydration, Elasticsearch Real-Time Search, and Flink Regional Trends',
            'Reddit Homepage System Design (Vote Ranking & Feed), Additive Log10 Hot Ranking, Wilson Score Best Comments, Fan-Out-on-Read Redis ZSET Listings, Async Kafka/Flink Vote Aggregation, Vote Fuzzing, and Materialized Path Trees',
            'Webhook Delivery System Design (Stripe / GitHub-style), Transactional Outbox & Debezium CDC, Per-Endpoint Fair-Share Queues, HMAC-SHA256 Dual-Secret Rotation, SSRF DNS-Pinned Egress, Exponential Backoff with Full Jitter, SQS DLQ Replay, and ClickHouse Audit Logs',
            'Uber Eats System Design (3-Sided Food Delivery Marketplace), City-Sharded H3 res-9 Discovery, Temporal Order Saga & 5-Min Auto-Cancel, Stripe Auth-Then-Capture, MySQL Double-Entry Ledger, JIT Batched Bipartite Dispatch, 250K GPS/s Redis H3, Flink Surge/Busy-Mode & Spark ML Retraining',
            'Web Request Lifecycle, DNS, TLS, CDN, and Load Balancing',
          ],
          hasCourseInstance: {
            '@type': 'CourseInstance',
            courseMode: 'online',
            courseWorkload: 'PT3H',
          },
        },
        {
          '@type': 'ItemList',
          '@id': `${canonical}#lessons`,
          name: 'Published Interactive HLD Lessons',
          itemListElement: lessons.map((lesson, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: lesson.title,
            url: `${SITE_ORIGIN}/hld/${lesson.slug}`,
            description: lesson.summary,
          })),
        },
        {
          '@type': 'BreadcrumbList',
          '@id': `${canonical}#breadcrumbs`,
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: `${SITE_ORIGIN}/`,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'HLD Visual Lessons',
              item: canonical,
            },
          ],
        },
        {
          '@type': 'FAQPage',
          '@id': `${canonical}#faq`,
          mainEntity: hldHubFaqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        },
      ],
    },
  };
}

export function buildHldLessonSeo(lesson: HldLesson): RouteSeoMetadata {
  const canonical = `${SITE_ORIGIN}/hld/${lesson.slug}`;
  const mod = getModuleById(lesson.moduleId);
  const sdCat = getSystemDesignCategoryById(lesson.systemDesignCategory);
  const isWorkflow = lesson.track === 'system-design-workflow';
  const sectionLabel = isWorkflow
    ? `System Design Workflows — ${sdCat?.title ?? 'Architecture'}`
    : (mod?.title ?? 'High-Level Design');
  const infographicUrl = `${SITE_ORIGIN}${lesson.infographic.src}`;
  const infographicMime = lesson.infographic.src.endsWith('.png')
    ? 'image/png'
    : 'image/webp';

  return {
    title: lesson.seo.metaTitle,
    description: lesson.seo.metaDescription,
    keywords: [
      lesson.seo.primaryKeyword,
      ...lesson.seo.secondaryKeywords,
      ...(isWorkflow && sdCat ? [sdCat.title, 'System Design Workflow'] : []),
      'HLD',
      'System Design',
      'Kshitij Singh',
    ].join(', '),
    canonical,
    ogType: 'article',
    ogImage: infographicUrl,
    ogImageType: infographicMime,
    ogImageAlt: lesson.infographic.alt,
    ogImageTitle: `${lesson.title} — Architecture Flow Infographic`,
    ogImageCaption: lesson.infographic.caption,
    publishedTime: lesson.seo.publishedAt,
    modifiedTime: lesson.seo.updatedAt,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': ['TechArticle', 'LearningResource'],
          '@id': `${canonical}#article`,
          headline: lesson.title,
          name: lesson.title,
          description: lesson.seo.metaDescription,
          url: canonical,
          mainEntityOfPage: canonical,
          datePublished: lesson.seo.publishedAt,
          dateModified: lesson.seo.updatedAt,
          inLanguage: 'en-US',
          proficiencyLevel: lesson.difficulty,
          learningResourceType: isWorkflow
            ? 'Interactive System Design Workflow'
            : 'Interactive Animated Lesson',
          educationalUse: 'System Design Interview Preparation & Architecture Reference',
          timeRequired: `PT${lesson.seo.readingTimeMinutes}M`,
          isAccessibleForFree: true,
          keywords: [lesson.seo.primaryKeyword, ...lesson.seo.secondaryKeywords].join(', '),
          articleSection: sectionLabel,
          author: AUTHOR_REF,
          publisher: AUTHOR_REF,
          image: {
            '@type': 'ImageObject',
            url: infographicUrl,
            width: lesson.infographic.width,
            height: lesson.infographic.height,
            caption: lesson.infographic.caption,
          },
          isPartOf: {
            '@id': `${SITE_ORIGIN}/hld/#course`,
          },
        },
        {
          '@type': 'HowTo',
          '@id': `${canonical}#walkthrough`,
          name: `${lesson.title} — Step-by-Step Walkthrough`,
          description: lesson.summary,
          step: lesson.steps.map((s) => ({
            '@type': 'HowToStep',
            position: s.stepNumber,
            name: s.title,
            text: `${s.explanation} Key takeaway: ${s.takeaway}`,
            url: `${canonical}#${s.id}`,
          })),
        },
        {
          '@type': 'BreadcrumbList',
          '@id': `${canonical}#breadcrumbs`,
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: `${SITE_ORIGIN}/`,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'HLD Visual Lessons',
              item: `${SITE_ORIGIN}/hld/`,
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: lesson.title,
              item: canonical,
            },
          ],
        },
        {
          '@type': 'FAQPage',
          '@id': `${canonical}#faq`,
          mainEntity: lesson.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        },
      ],
    },
  };
}

/**
 * Syncs client-side document head metadata on SPA route transitions.
 */
export function applyClientSeo(meta: RouteSeoMetadata): void {
  if (typeof document === 'undefined') return;
  document.title = meta.title;

  const setMeta = (selector: string, attr: 'name' | 'property', key: string, value: string) => {
    let el = document.head.querySelector<HTMLMetaElement>(selector);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute('content', value);
  };

  setMeta('meta[name="title"]', 'name', 'title', meta.title);
  setMeta('meta[name="description"]', 'name', 'description', meta.description);
  setMeta('meta[name="keywords"]', 'name', 'keywords', meta.keywords);
  setMeta('meta[property="og:type"]', 'property', 'og:type', meta.ogType);
  setMeta('meta[property="og:url"]', 'property', 'og:url', meta.canonical);
  setMeta('meta[property="og:title"]', 'property', 'og:title', meta.title);
  setMeta('meta[property="og:description"]', 'property', 'og:description', meta.description);
  setMeta('meta[name="twitter:url"]', 'name', 'twitter:url', meta.canonical);
  setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
  setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description);

  const canonicalLink = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (canonicalLink) {
    canonicalLink.setAttribute('href', meta.canonical);
  }
}
