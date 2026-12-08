import { CATEGORIES } from '../config';
import { urlset } from '../lib/sitemap';
export const GET = () => urlset(CATEGORIES.map((c) => ({ path: `/category/${c.slug}` })));
