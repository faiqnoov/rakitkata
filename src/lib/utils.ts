import { getCollection, type CollectionEntry } from 'astro:content';

export async function getPublishedBlogPosts(): Promise<CollectionEntry<'blog'>[]> {
  const posts = await getCollection('blog', ({ data }) => (import.meta.env.PROD ? !data.draft : true));
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export async function getPublishedPortfolioEntries(): Promise<CollectionEntry<'portfolio'>[]> {
  const entries = await getCollection('portfolio', ({ data }) =>
    import.meta.env.PROD ? !data.draft : true,
  );
  return entries.sort((a, b) => {
    const aTime = a.data.publishedDate?.valueOf() ?? 0;
    const bTime = b.data.publishedDate?.valueOf() ?? 0;
    return bTime - aTime;
  });
}

export function formatDateId(date: Date): string {
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}
