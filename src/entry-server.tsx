import { renderToString } from 'react-dom/server';
import { MotionConfig } from 'framer-motion';
import App from './App';
import { hldLessons } from './hld/lessons';
export { hldLessons };
import {
  buildHldHubSeo,
  buildHldLessonSeo,
  type RouteSeoMetadata,
} from './hld/seo';

export interface PrerenderRouteEntry {
  urlPath: string;
  outSubdir: string;
  lastmod: string;
  priority: string;
  changefreq: string;
  seo: RouteSeoMetadata;
}

export function render(url: string): string {
  return renderToString(
    <MotionConfig reducedMotion="always">
      <App initialPath={url} />
    </MotionConfig>
  );
}

export function getHldPrerenderRoutes(): PrerenderRouteEntry[] {
  const latestUpdate =
    hldLessons
      .map((l) => l.seo.updatedAt)
      .sort()
      .at(-1) ?? '2026-12-03';

  const hubRoute: PrerenderRouteEntry = {
    urlPath: '/hld/',
    outSubdir: 'hld',
    lastmod: latestUpdate,
    priority: '0.95',
    changefreq: 'weekly',
    seo: buildHldHubSeo(hldLessons),
  };

  const lessonRoutes: PrerenderRouteEntry[] = hldLessons.map((lesson) => ({
    urlPath: `/hld/${lesson.slug}`,
    outSubdir: `hld/${lesson.slug}`,
    lastmod: lesson.seo.updatedAt,
    priority: '0.9',
    changefreq: 'monthly',
    seo: buildHldLessonSeo(lesson),
  }));

  return [hubRoute, ...lessonRoutes];
}
