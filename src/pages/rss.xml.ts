import { getCollection } from 'astro:content';
import { SITE } from '../site.config';
import { fullUrl } from '../utils/paths';

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export async function GET(context: { site?: URL }) {
  const articles = (await getCollection('articles'))
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());

  const items = articles
    .map((a) => {
      const slug = a.data.slugOverride || a.id.replace(/\.md$/, '');
      const url = fullUrl(`/articles/${slug}/`, context.site);
      return `    <item>
      <title>${esc(a.data.title)}</title>
      <link>${esc(url)}</link>
      <guid isPermaLink="true">${esc(url)}</guid>
      <pubDate>${a.data.pubDate.toUTCString()}</pubDate>
      <description>${esc(a.data.description)}</description>
      <author>${esc(a.data.author)}</author>
    </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${esc(SITE.name)} — ${esc(SITE.author)}</title>
    <link>${esc(fullUrl('/', context.site))}</link>
    <description>${esc(SITE.description)}</description>
    <language>${SITE.language}</language>
${items}
  </channel>
</rss>`;

  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
