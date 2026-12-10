import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';

// Needed so the static GitHub Pages export can include this file.
export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE.url, changeFrequency: 'monthly', priority: 1 }];
}
