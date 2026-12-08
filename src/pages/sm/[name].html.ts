import { sitemapData, sitemapHtml, SITEMAP_FILES } from '../../lib/sitemap';
export const getStaticPaths = () => ['sitemap', ...SITEMAP_FILES].map((name) => ({ params: { name } }));
export const GET = async ({ params }: { params: { name: string } }) => {
  const d = await sitemapData(params.name as 'sitemap');
  return sitemapHtml(d.kind, d.entries);
};
