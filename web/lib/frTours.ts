// French tour pages (pilot: Florence). One JSON file per translated tour in content/fr/tours,
// named by the English slug. A tour has a French page only if its file exists. Server only.
import fs from 'fs';
import path from 'path';

export interface FrTour {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  highlights: string[];
  itinerary: { title?: string; description?: string }[];
  inclusions: string[];
  exclusions: string[];
  meetingPoint: string;
  faqs: { question: string; answer: string }[];
}

const DIR = path.join(process.cwd(), 'content', 'fr', 'tours');
export const FR_BASE = '/fr/italy/florence';

export function getFrSlugs(): string[] {
  try {
    return fs.readdirSync(DIR).filter(f => f.endsWith('.json')).map(f => f.slice(0, -5));
  } catch {
    return [];
  }
}

export function getFrTour(slug: string): FrTour | null {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  try {
    return JSON.parse(fs.readFileSync(path.join(DIR, `${slug}.json`), 'utf8'));
  } catch {
    return null;
  }
}

// Live price, photos and rating always come from the API; only the text is translated.
export async function getLiveTour(slug: string): Promise<any | null> {
  const api = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:3001';
  const res = await fetch(`${api}/api/public/tours/by-slug/${slug}`, { next: { revalidate: 300 } });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`API ${res.status}`);
  return (await res.json()).tour ?? null;
}
