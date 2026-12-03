// Translated Florence pages. content/<lang>/tours/<slug>.json = translated tour,
// content/<lang>/pages/<slug>.json = translated guide page. Slugs are the English ones.
// A translated URL exists only if its file exists. Server only.
import fs from 'fs';
import path from 'path';

export const LANGS = ['fr', 'de', 'es', 'it'] as const;
export type Lang = (typeof LANGS)[number];
type Kind = 'tours' | 'pages';

export const SITE = 'https://www.globewithlocals.com';
export const EN_BASE = '/italy/florence';
export const langBase = (l: Lang) => `/${l}${EN_BASE}`;

export function listSlugs(lang: Lang, kind: Kind): string[] {
  try {
    return fs.readdirSync(path.join(process.cwd(), 'content', lang, kind)).filter(f => f.endsWith('.json')).map(f => f.slice(0, -5));
  } catch {
    return [];
  }
}

export function readContent<T = any>(lang: Lang, kind: Kind, slug: string): T | null {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  try {
    return JSON.parse(fs.readFileSync(path.join(process.cwd(), 'content', lang, kind, `${slug}.json`), 'utf8'));
  } catch {
    return null;
  }
}

const has = (lang: Lang, slug: string) => !!(readContent(lang, 'tours', slug) || readContent(lang, 'pages', slug));

export const translatedLangs = (slug: string) => LANGS.filter(l => has(l, slug));

// One hreflang cluster, identical on the English page and every translation of it.
export function languageAlternates(slug: string): Record<string, string> | undefined {
  const langs = translatedLangs(slug);
  if (!langs.length) return undefined;
  const en = `${SITE}${EN_BASE}/${slug}`;
  return { en, ...Object.fromEntries(langs.map(l => [l, `${SITE}${langBase(l)}/${slug}`])), 'x-default': en };
}

// The translated list pages are equivalents of each other (there is no identical English page).
export function hubAlternates(): Record<string, string> {
  return Object.fromEntries(LANGS.filter(l => listSlugs(l, 'tours').length).map(l => [l, `${SITE}${langBase(l)}`]));
}

// Live price, photos and rating always come from the API; only the text is translated.
export async function getLiveTour(slug: string): Promise<any | null> {
  const api = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:3001';
  const res = await fetch(`${api}/api/public/tours/by-slug/${slug}`, { next: { revalidate: 300 } });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`API ${res.status}`);
  return (await res.json()).tour ?? null;
}

export async function getCityTours(): Promise<any[]> {
  const api = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:3001';
  const all: any[] = [];
  for (let offset = 0; offset < 5000; offset += 200) {
    const res = await fetch(`${api}/api/public/tours?city=Florence&limit=200&offset=${offset}`, { next: { revalidate: 300 } });
    if (!res.ok) throw new Error(`API ${res.status}`);
    const d = await res.json();
    all.push(...(d.tours || []));
    if (!d.hasMore || !d.tours?.length) break;
  }
  return all;
}
