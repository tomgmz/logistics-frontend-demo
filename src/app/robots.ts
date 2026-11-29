import type { MetadataRoute } from 'next';
import { ROLE_ROUTES } from '@/constants/roles';
import { SITE_URL } from '@/constants/site';
import { IS_DEMO } from '@/lib/demo';

// Only the landing page is meant for search engines. The role portals and the
// one-time-link pages (reset, driver setup) are useless to a searcher and would
// only show up as login walls in results.
export default function robots(): MetadataRoute.Robots {
  // The panel demo build (lib/demo.ts) is kept out of search engines entirely.
  if (IS_DEMO) return { rules: { userAgent: '*', disallow: '/' } };
  const portals = Array.from(new Set(Object.values(ROLE_ROUTES)));
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [...portals, '/api', '/change-password', '/reset-password', '/driver-setup', '/messages'],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
