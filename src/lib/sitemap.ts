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
  const title = 'XML Sitemap';
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex, follow"><title>${title} · TechDeskLab</title><link rel="icon" href="/favicon.svg" type="image/svg+xml"><style>
:root{--paper:#f2f4f1;--paper-2:#e8ece7;--white:#fbfcfa;--ink:#1b2630;--ink-2:#33424d;--muted:#5d6b70;--rule:#d3dad5;--green:#1f6b4f;--green-tint:#dfeae3;--pencil:#e9b949}
*{box-sizing:border-box}body{margin:0;background:var(--paper);color:var(--ink);font:400 15px/1.6 'Bricolage Grotesque',system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif}
a{color:var(--green);text-decoration:none}a:hover{text-decoration:underline;text-underline-offset:3px}
.wrap{max-width:960px;margin:0 auto;padding:0 20px}
.bar{border-bottom:1px solid var(--rule);background:var(--paper)}.bar .wrap{display:flex;align-items:center;justify-content:space-between;height:60px}
.brand{display:flex;align-items:center;gap:8px;color:var(--ink);font-weight:800;font-size:19px;letter-spacing:-.02em}.brand:hover{text-decoration:none}.brand b{color:var(--green);font-weight:800}
.bar nav a{color:var(--ink-2);font-size:14px;margin-left:18px}
.head{padding:34px 0 20px}.eyebrow{margin:0;font-size:12px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--green)}
h1{margin:4px 0 8px;font-size:28px;line-height:1.15;letter-spacing:-.02em;font-weight:750}
.lead{margin:0;max-width:640px;color:var(--muted);font-family:'Source Serif 4',Georgia,serif;font-size:15.5px}
.meta{display:flex;align-items:center;gap:10px;margin:18px 0 0;font-size:13.5px;color:var(--ink-2)}
.count{display:inline-flex;align-items:center;justify-content:center;min-width:26px;height:24px;padding:0 8px;border-radius:999px;background:var(--ink);color:#fff;font-weight:700;font-size:12.5px}
.pill{padding:3px 10px;border:1px solid var(--rule);border-radius:999px;background:var(--white);font-size:12.5px}
.card{margin:0 0 28px;background:var(--white);border:1.5px solid var(--ink);border-radius:14px;overflow:hidden}
table{width:100%;border-collapse:collapse}
thead th{white-space:nowrap;text-align:left;font-size:11.5px;letter-spacing:.1em;text-transform:uppercase;font-weight:700;color:var(--muted);padding:12px 18px;border-bottom:1.5px solid var(--ink);background:var(--paper-2)}
thead th:last-child,tbody td:last-child{text-align:right;width:140px}
tbody td{padding:11px 18px;border-top:1px solid var(--rule);font-size:14px;word-break:break-all}
tbody tr:first-child td{border-top:0}tbody td:last-child{white-space:nowrap;color:var(--muted);word-break:normal;font-variant-numeric:tabular-nums;font-size:13px}
tbody tr:hover td{background:var(--green-tint)}
tbody td a{color:var(--ink)}tbody td a:hover{color:var(--green)}
footer{border-top:1px solid var(--rule);padding:18px 0 32px;color:var(--muted);font-size:13px}footer .wrap{display:flex;gap:14px;flex-wrap:wrap;justify-content:space-between}footer nav a{color:var(--ink-2);margin-right:14px}
@media(max-width:640px){.bar nav{display:none}.head{padding:26px 0 16px}h1{font-size:24px}thead th,tbody td{padding:10px 12px}tbody td{font-size:13px}thead th:last-child,tbody td:last-child{width:96px}}
</style></head><body>
<header class="bar"><div class="wrap"><a class="brand" href="/" aria-label="TechDeskLab home"><svg width="24" height="24" viewBox="0 0 64 64" fill="none" stroke="#1b2630" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 10h34a6 6 0 0 1 6 6v23a6 6 0 0 1-6 6H15a6 6 0 0 1-6-6V16a6 6 0 0 1 6-6Z M32 45v10 M22 55h20"/><path d="M40 20h5v5" stroke="#1f6b4f"/></svg><span>TechDesk<b>Lab</b></span></a><nav><a href="/guides">Guides</a><a href="/about">About</a><a href="/contact">Contact</a></nav></div></header>
<main class="wrap"><div class="head"><p class="eyebrow">For search engines</p><h1>${title}</h1><p class="lead">This is the XML Sitemap of techdesklab.com. Search engines such as Google and Bing read it to find every public page on the site. It follows the <a href="https://www.sitemaps.org/" rel="noopener">sitemaps.org standard</a>.</p>
<div class="meta"><span class="count">${count}</span><span>${kind === 'index' ? (count === 1 ? 'sitemap' : 'sitemaps') : (count === 1 ? 'URL' : 'URLs')}</span>${kind === 'urlset' ? '<a class="pill" href="/sitemap.xml">← Sitemap index</a>' : ''}</div></div>
<div class="card"><table><thead><tr><th>${kind === 'index' ? 'Sitemap' : 'URL'}</th><th>Last modified</th></tr></thead><tbody>${rows}</tbody></table></div></main>
<footer><div class="wrap"><span>© ${new Date().getFullYear()} TechDeskLab</span><nav><a href="/">Home</a><a href="/guides">Guides</a><a href="/robots.txt">robots.txt</a></nav></div></footer></body></html>`;
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}
