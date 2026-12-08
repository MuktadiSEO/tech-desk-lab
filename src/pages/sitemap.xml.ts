import { sitemapIndex } from '../lib/sitemap';
export const GET = () =>
  sitemapIndex([{ path: '/page-sitemap.xml' }, { path: '/category-sitemap.xml' }, { path: '/post-sitemap.xml' }]);
