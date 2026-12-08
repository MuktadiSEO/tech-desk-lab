import { sitemapData, urlset, sitemapIndex } from '../lib/sitemap';
export const GET = async () => {
  const d = await sitemapData('category-sitemap');
  return d.kind === 'index' ? sitemapIndex(d.entries) : urlset(d.entries);
};
