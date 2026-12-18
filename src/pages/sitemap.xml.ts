import { getCollection } from 'astro:content';
import { fullUrl } from '../utils/paths';

export async function GET(context: { site?: URL }) {
  const articles = await getCollection('articles');
  const staticUrls = ['/', '/internet-best-2026/', '/archive/', '/categories/', '/search/', '/about/'];
  const articleUrls = articles.map((a) => `/articles/${a.data.slugOverride || a.id.replace(/\.md$/, '')}/`);
  const urls = [...staticUrls, ...articleUrls];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${fullUrl(u, context.site)}</loc></url>`).join('\n')}
</urlset>`;

  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
