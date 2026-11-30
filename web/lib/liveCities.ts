const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:3001';

// City slugs ("italy/florence") that have at least one approved tour. Pages link
// only to these, so Google is not sent to empty city pages, which are noindexed
// and showed up in Search Console as "Excluded by noindex tag".
const slugify = (s: string) => s.toLowerCase().trim().replace(/\s+/g, '-');

export async function getLiveCitySlugs(): Promise<Set<string> | null> {
  try {
    const res = await fetch(`${API_URL}/api/public/sitemap-tours`, { next: { revalidate: 3600 } });
    if (!res.ok) return null;
    const data = await res.json();
    const tours: any[] = Array.isArray(data) ? data : data?.tours || [];
    const out = new Set<string>();
    for (const t of tours) if (t?.city && t?.country) out.add(`${slugify(t.country)}/${slugify(t.city)}`);
    return out.size ? out : null;
  } catch {
    return null;
  }
}
