import { sitemapData, urlset, sitemapIndex } from '../lib/sitemap';
export const GET = async () => {
  const d = await sitemapData('sitemap');
  return d.kind === 'index' ? sitemapIndex(d.entries) : urlset(d.entries);
};
