import type { HldLesson, HldModuleId } from '../types';
import { whatHappensWhenYouTypeAUrlLesson } from './what-happens-when-you-type-a-url';
import { l4VsL7LoadBalancingLesson } from './l4-vs-l7-load-balancing';
import { consistentHashingLesson } from './consistent-hashing';
import { cachingStrategiesExplainedLesson } from './caching-strategies-explained';
import { databaseReplicationLagLesson } from './database-replication-lag';
import { designARateLimiterLesson } from './design-a-rate-limiter';
import { circuitBreakerAndBulkheadLesson } from './circuit-breaker-and-bulkhead';
import { kafkaArchitecturePartitionsLesson } from './kafka-architecture-partitions';
import { designUrlShortenerLesson } from './design-url-shortener';
import { designRealtimeChatSystemLesson } from './design-realtime-chat-system';
import { designSearchTypeaheadLesson } from './design-search-typeahead';
import { designInstagramLesson } from './design-instagram';
import { designTwitterLesson } from './design-twitter';
import { designRedditHomepageLesson } from './design-reddit-homepage';
import { designWebhookDeliveryLesson } from './design-webhook-delivery';
import { designUberEatsLesson } from './design-uber-eats';

/**
 * Central registry of all published HLD animated lessons.
 * Ordered by lessonNumber for predictable syllabus, next/prev navigation, and sitemap generation.
 */
export const hldLessons: HldLesson[] = [
  whatHappensWhenYouTypeAUrlLesson,
  l4VsL7LoadBalancingLesson,
  consistentHashingLesson,
  cachingStrategiesExplainedLesson,
  databaseReplicationLagLesson,
  designARateLimiterLesson,
  circuitBreakerAndBulkheadLesson,
  kafkaArchitecturePartitionsLesson,
  designUrlShortenerLesson,
  designRealtimeChatSystemLesson,
  designSearchTypeaheadLesson,
  designInstagramLesson,
  designTwitterLesson,
  designRedditHomepageLesson,
  designWebhookDeliveryLesson,
  designUberEatsLesson,
].sort((a, b) => a.lessonNumber - b.lessonNumber);

export function getLessonBySlug(slug: string): HldLesson | undefined {
  return hldLessons.find((lesson) => lesson.slug === slug);
}

export function getLessonsByModule(moduleId: HldModuleId): HldLesson[] {
  return hldLessons.filter((lesson) => lesson.moduleId === moduleId);
}

export function getAdjacentLessons(slug: string): {
  prev: HldLesson | null;
  next: HldLesson | null;
} {
  const index = hldLessons.findIndex((l) => l.slug === slug);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? hldLessons[index - 1] : null,
    next: index < hldLessons.length - 1 ? hldLessons[index + 1] : null,
  };
}

export function getRelatedLessons(lesson: HldLesson): HldLesson[] {
  const explicit = lesson.relatedSlugs
    .map((slug) => getLessonBySlug(slug))
    .filter((l): l is HldLesson => Boolean(l && l.slug !== lesson.slug));

  if (explicit.length >= 2) return explicit;

  const fallback = hldLessons.filter(
    (l) => l.slug !== lesson.slug && !explicit.some((e) => e.slug === l.slug)
  );
  return [...explicit, ...fallback].slice(0, 3);
}
