import type { LocationMeta } from './types'

/**
 * Navigation and sitemap data for city landing pages (Locations menu, footer, sitemap).
 * Page copy and SEO text live in locations.ts and only load with the page that needs them.
 */
export const LOCATION_META: LocationMeta[] = [
  { slug: 'billing-software-in-salem', path: '/billing-software-in-salem/', name: 'Salem', navBlurb: 'GST billing and stock for Salem shops' },
]
