import { getCollection, type CollectionEntry } from 'astro:content';

export type Guide = CollectionEntry<'guides'>;

/** All guides, newest update first. */
export async function allGuides(): Promise<Guide[]> {
  const guides = await getCollection('guides');
  return guides.sort((a, b) => b.data.updated.getTime() - a.data.updated.getTime());
}

export function readingMinutes(guide: Guide): number {
  const body = guide.body ?? '';
  const extra = JSON.stringify([guide.data.picks, guide.data.faqs, guide.data.takeaways]);
  const words = `${body} ${extra}`.split(/\s+/).filter((w) => /[a-z0-9]/i.test(w)).length;
  return Math.max(2, Math.round(words / 220));
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' }).format(date);
}

export const isoDate = (date: Date) => date.toISOString().slice(0, 10);
