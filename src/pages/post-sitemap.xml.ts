import { allGuides, isoDate } from '../lib/guides';
import { urlset } from '../lib/sitemap';
export const GET = async () => {
  const guides = await allGuides();
  return urlset(guides.map((g) => ({ path: `/guides/${g.id}`, lastmod: isoDate(g.data.updated) })));
};
