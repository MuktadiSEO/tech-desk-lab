import { urlset } from '../lib/sitemap';
export const GET = () =>
  urlset(['/', '/guides', '/about', '/how-we-choose', '/contact', '/privacy-policy', '/affiliate-disclosure'].map((path) => ({ path })));
