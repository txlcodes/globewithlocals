// Translated city pages. content/<lang>/tours/<slug>.json = translated tour,
// content/<lang>/pages/<slug>.json = translated guide page (Florence). Other cities live in
// content/<lang>/<city>/{tours,pages}/. Slugs are the English ones.
// A translated URL exists only if its file exists. Server only.
import fs from 'fs';
import path from 'path';

export const LANGS = ['fr', 'de', 'es', 'it'] as const;
export type Lang = (typeof LANGS)[number];
type Kind = 'tours' | 'pages';

export const SITE = 'https://www.globewithlocals.com';
export const I18N_CITIES = ['florence', 'venice', 'rome', 'milan', 'naples', 'paris', 'barcelona'] as const;
export type City = (typeof I18N_CITIES)[number];
export const isI18nCity = (c: string): c is City => (I18N_CITIES as readonly string[]).includes(c);
export const enBase = (c: City) => `/${c === 'paris' ? 'france' : c === 'barcelona' ? 'spain' : 'italy'}/${c}`;
export const langBase = (l: Lang, c: City) => `/${l}${enBase(c)}`;
const dir = (l: Lang, c: City, kind: Kind) => path.join(process.cwd(), 'content', l, c === 'florence' ? '' : c, kind);

export function listSlugs(lang: Lang, city: City, kind: Kind): string[] {
  try {
    return fs.readdirSync(dir(lang, city, kind)).filter(f => f.endsWith('.json')).map(f => f.slice(0, -5));
  } catch {
    return [];
  }
}

export function readContent<T = any>(lang: Lang, city: City, kind: Kind, slug: string): T | null {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  try {
    return JSON.parse(fs.readFileSync(path.join(dir(lang, city, kind), `${slug}.json`), 'utf8'));
  } catch {
    return null;
  }
}

const has = (lang: Lang, city: City, slug: string) => !!(readContent(lang, city, 'tours', slug) || readContent(lang, city, 'pages', slug));

export const translatedLangs = (city: City, slug: string) => LANGS.filter(l => has(l, city, slug));

// One hreflang cluster, identical on the English page and every translation of it.
export function languageAlternates(city: City, slug: string): Record<string, string> | undefined {
  const langs = translatedLangs(city, slug);
  if (!langs.length) return undefined;
  const en = `${SITE}${enBase(city)}/${slug}`;
  return { en, ...Object.fromEntries(langs.map(l => [l, `${SITE}${langBase(l, city)}/${slug}`])), 'x-default': en };
}

// The translated list pages are equivalents of each other (there is no identical English page).
export function hubAlternates(city: City): Record<string, string> {
  return Object.fromEntries(LANGS.filter(l => listSlugs(l, city, 'tours').length).map(l => [l, `${SITE}${langBase(l, city)}`]));
}

// Live price, photos and rating always come from the API; only the text is translated.
export async function getLiveTour(slug: string): Promise<any | null> {
  const api = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:3001';
  const res = await fetch(`${api}/api/public/tours/by-slug/${slug}`, { next: { revalidate: 300 } });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`API ${res.status}`);
  return (await res.json()).tour ?? null;
}

export async function getCityTours(city: City): Promise<any[]> {
  const api = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:3001';
  const all: any[] = [];
  for (let offset = 0; offset < 5000; offset += 200) {
    const res = await fetch(`${api}/api/public/tours?city=${city[0].toUpperCase()}${city.slice(1)}&limit=200&offset=${offset}`, { next: { revalidate: 300 } });
    if (!res.ok) throw new Error(`API ${res.status}`);
    const d = await res.json();
    all.push(...(d.tours || []));
    if (!d.hasMore || !d.tours?.length) break;
  }
  return all;
}
