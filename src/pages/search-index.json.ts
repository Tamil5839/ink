import { getCollection } from 'astro:content';

export async function GET() {
  const articles = (await getCollection('articles'))
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());

  const payload = articles.map((a) => ({
    slug: a.data.slugOverride || a.id.replace(/\.md$/, ''),
    title: a.data.title,
    subtitle: a.data.subtitle,
    date: a.data.pubDate.toISOString().slice(0, 10),
    readingTime: a.data.readingTime,
    categories: a.data.categories,
    tags: a.data.tags,
    excerpt: (a.body || '').replace(/[#*`\[\]()]/g, ' ').slice(0, 600)
  }));

  return new Response(JSON.stringify(payload), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' }
  });
}
