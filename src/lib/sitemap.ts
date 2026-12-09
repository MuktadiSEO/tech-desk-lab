import { SITE } from '../config';
import { allGuides, isoDate } from './guides';

/** Most recent guide update, used as the lastmod for pages that change with the guides. */
export async function latestUpdate(): Promise<string> {
  const guides = await allGuides();
  return isoDate(guides[0].data.updated);
}


export interface UrlEntry { path: string; lastmod?: string }

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const abs = (path: string) => (path === '/' ? `${SITE.url}/` : `${SITE.url}${path}`);

export function urlset(entries: UrlEntry[]): Response {
  const body = entries
    .map((e) => `  <url>\n    <loc>${esc(abs(e.path))}</loc>${e.lastmod ? `\n    <lastmod>${e.lastmod}</lastmod>` : ''}\n  </url>`)
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}

export function sitemapIndex(files: UrlEntry[]): Response {
  const body = files
    .map((f) => `  <sitemap>\n    <loc>${esc(abs(f.path))}</loc>${f.lastmod ? `\n    <lastmod>${f.lastmod}</lastmod>` : ''}\n  </sitemap>`)
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</sitemapindex>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}

export type SitemapKind = 'index' | 'urlset';

const PAGES = ['/', '/guides', '/about', '/how-we-choose', '/contact', '/privacy-policy', '/affiliate-disclosure', '/terms'];
export const SITEMAP_FILES = ['page-sitemap', 'category-sitemap', 'post-sitemap'] as const;

/** Entries for each sitemap file, shared by the XML endpoints and the HTML view browsers get. */
export async function sitemapData(name: 'sitemap' | (typeof SITEMAP_FILES)[number]): Promise<{ kind: SitemapKind; entries: UrlEntry[] }> {
  const { CATEGORIES } = await import('../config');
  const lastmod = await latestUpdate();
  if (name === 'sitemap') return { kind: 'index', entries: SITEMAP_FILES.map((f) => ({ path: `/${f}.xml`, lastmod })) };
  if (name === 'page-sitemap') return { kind: 'urlset', entries: PAGES.map((path) => ({ path, lastmod })) };
  if (name === 'category-sitemap') return { kind: 'urlset', entries: CATEGORIES.map((c) => ({ path: `/category/${c.slug}`, lastmod })) };
  const guides = await allGuides();
  return { kind: 'urlset', entries: guides.map((g) => ({ path: `/guides/${g.id}`, lastmod: isoDate(g.data.updated) })) };
}

/** Branded HTML view of a sitemap, served to browsers (not to crawlers). */
export function sitemapHtml(kind: SitemapKind, entries: UrlEntry[]): Response {
  const rows = entries
    .map((e) => `<tr><td><a href="${esc(abs(e.path))}">${esc(abs(e.path))}</a></td><td>${e.lastmod ?? ''}</td></tr>`)
    .join('');
  const count = entries.length;
  const summary = kind === 'index' ? `This sitemap index contains <span class="count">${count}</span> sitemaps.` : `This sitemap contains <span class="count">${count}</span> URLs.`;
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex, follow"><title>XML Sitemap · TechDeskLab</title><style>
*{box-sizing:border-box}body{margin:0;background:#f4f7fa;color:#1d2b3a;font-family:'Nunito',system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif;line-height:1.6}a{color:#0f7a63;text-decoration:none}a:hover{text-decoration:underline}
.top{background:#0b1f3a;border-bottom:4px solid #2fb58c;color:#fff;padding:20px 20px}.top__in{max-width:1160px;margin:0 auto;display:flex;align-items:center;gap:20px}
.logo{width:52px;height:52px;border-radius:14px;background:#10294a;border:1px solid #234470;display:grid;place-items:center;flex:none}
.eyebrow{font-size:11.5px;font-weight:800;letter-spacing:.22em;text-transform:uppercase;color:#3fd6a6;margin:0}h1{margin:2px 0 0;font-size:30px;line-height:1.1;font-weight:800;letter-spacing:-.01em}
main{max-width:1160px;margin:0 auto;padding:26px 20px 20px}.info{background:#fff;border:1px solid #e2e8ee;border-left:5px solid #0f8f73;border-radius:16px;padding:16px 20px;font-size:15px}.info p{margin:0 0 6px}
.count{display:inline-grid;place-items:center;min-width:28px;height:28px;padding:0 8px;border-radius:999px;background:#0b1f3a;color:#fff;font-weight:800;font-size:13px;margin:0 4px}
table{width:100%;border-collapse:separate;border-spacing:0;margin-top:22px;background:#fff;border:1px solid #e2e8ee;border-radius:18px;overflow:hidden}
thead th{background:#0b1f3a;color:#fff;text-align:left;font-size:12px;letter-spacing:.12em;text-transform:uppercase;font-weight:800;padding:14px 20px}thead th:last-child{text-align:right}
tbody td{padding:11px 20px;border-top:1px solid #e8edf2;font-size:14.5px;word-break:break-all}tbody tr:nth-child(even) td{background:#f8fafc}tbody td:last-child{text-align:right;white-space:nowrap;color:#4b5a69;word-break:normal}tbody tr:hover td{background:#eef7f3}
footer{max-width:1160px;margin:0 auto;padding:18px 20px 48px;text-align:center;color:#5a6978;font-size:14px}footer span{margin:0 4px;color:#a3afbb}
@media(max-width:640px){h1{font-size:24px}.logo{width:44px;height:44px}.info{font-size:14px;padding:14px}thead th,tbody td{padding:10px 12px;font-size:13px}}
</style></head><body><header class="top"><div class="top__in"><div class="logo"><svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 64 64" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 10h34a6 6 0 0 1 6 6v23a6 6 0 0 1-6 6H15a6 6 0 0 1-6-6V16a6 6 0 0 1 6-6Z M32 45v10 M22 55h20"/><path d="M40 20h5v5" stroke="#3fd6a6"/></svg></div><div><p class="eyebrow">TechDeskLab</p><h1>XML Sitemap</h1></div></div></header>
<main><div class="info"><p>This is the XML Sitemap of <strong>techdesklab.com</strong>. It is made for search engines such as Google and Bing that follow the <a href="https://www.sitemaps.org/" rel="noopener">XML Sitemap standard</a>, and it lists the public pages of TechDeskLab, an independent home office buying-guide site.</p><p>${summary}</p></div>
<table><thead><tr><th>${kind === 'index' ? 'Sitemap' : 'URL'}</th><th>Last modified</th></tr></thead><tbody>${rows}</tbody></table></main>
<footer>© TechDeskLab <span>·</span> <a href="/">Home</a> <span>·</span> <a href="/guides">Guides</a> <span>·</span> <a href="/about">About</a> <span>·</span> <a href="/robots.txt">robots.txt</a></footer></body></html>`;
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}
