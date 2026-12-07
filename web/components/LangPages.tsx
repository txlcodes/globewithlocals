import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { enBase, City, SITE, Lang, LANGS, getLiveTour, getCityTours, hubAlternates, langBase, languageAlternates, listSlugs, readContent } from '@/lib/i18nTours';
import { ui } from '@/lib/i18nUi';
import { AUTHORITY_PAGES } from '@/lib/authority';
import { fetchTours } from '@/components/AuthorityPage';
import { imageLoader } from '@/lib/imageLoader';
import { waLink } from '@/lib/whatsapp';

const H2 = 'text-2xl font-black text-[#001A33] mb-3';
const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k]));
const price = (l: Lang, p: unknown) => fill(ui(l).from, { p: Math.ceil(Number(p)) });

export function slugMetadata(lang: Lang, city: City, slug: string): Metadata {
  const t = readContent(lang, city, 'tours', slug);
  const p = t ? null : readContent(lang, city, 'pages', slug);
  if (!t && !p) return {};
  const url = `${SITE}${langBase(lang, city)}/${slug}`;
  const title = t ? t.title : p.seoTitle;
  const description = t ? t.shortDescription : p.description;
  return {
    title: `${title} | GlobeWithLocals`,
    description,
    alternates: { canonical: url, languages: languageAlternates(city, slug) },
    openGraph: { title, description, url, siteName: 'GlobeWithLocals', locale: ui(lang).og },
  };
}

export function hubMetadata(lang: Lang, city: City): Metadata {
  const u = ui(lang, city);
  const url = `${SITE}${langBase(lang, city)}`;
  return {
    title: `${u.hubTitle} | GlobeWithLocals`,
    description: u.hubDesc,
    alternates: { canonical: url, languages: hubAlternates(city) },
    openGraph: { title: u.hubTitle, description: u.hubDesc, url, siteName: 'GlobeWithLocals', locale: u.og },
  };
}

function Switcher({ lang, city, slug }: { lang: Lang; city: City; slug: string }) {
  return (
    <span className="flex gap-3">
      <Link href={slug ? `${enBase(city)}/${slug}` : enBase(city)} hrefLang="en" className="underline">English</Link>
      {LANGS.filter(l => l !== lang && (slug ? readContent(l, city, 'tours', slug) || readContent(l, city, 'pages', slug) : listSlugs(l, city, 'tours').length)).map(l => (
        <Link key={l} href={slug ? `${langBase(l, city)}/${slug}` : langBase(l, city)} hrefLang={l} lang={l} className="underline">{l.toUpperCase()}</Link>
      ))}
    </span>
  );
}

function List({ title, items }: { title: string; items?: string[] }) {
  if (!items?.length) return null;
  return (
    <section className="mt-8">
      <h2 className={H2}>{title}</h2>
      <ul className="list-disc pl-5 space-y-1">{items.map((x, i) => <li key={i}>{x}</li>)}</ul>
    </section>
  );
}

function Faqs({ title, items }: { title: string; items: { q: string; a: string }[] }) {
  if (!items.length) return null;
  return (
    <section className="mt-8">
      <h2 className={H2}>{title}</h2>
      {items.map((f, i) => (
        <div key={i} className="mb-4"><h3 className="font-bold text-[#001A33]">{f.q}</h3><p>{f.a}</p></div>
      ))}
    </section>
  );
}

// Card for a tour: translated title and page when we have them, otherwise the English page.
function Card({ lang, city, live }: { lang: Lang; city: City; live: any }) {
  const t = readContent(lang, city, 'tours', live.slug);
  const title = t?.title || live.title;
  return (
    <Link href={`${t ? langBase(lang, city) : enBase(city)}/${live.slug}`} hrefLang={t ? lang : 'en'} className="rounded-xl border border-gray-200 overflow-hidden">
      {live.images?.[0] && <img src={imageLoader({ src: live.images[0], width: 640 })} alt={title} loading="lazy" className="w-full h-44 object-cover" />}
      <div className="p-4">
        <h3 lang={t ? lang : 'en'} className="font-black text-[#001A33]">{title}</h3>
        <p className="text-sm mt-1">{price(lang, live.pricePerPerson)}</p>
      </div>
    </Link>
  );
}

export async function SlugView({ lang, city, slug }: { lang: Lang; city: City; slug: string }) {
  const u = ui(lang, city);
  const t = readContent(lang, city, 'tours', slug);
  if (!t) return <GuideView lang={lang} city={city} slug={slug} />;
  const live = await getLiveTour(slug);
  if (!live) notFound();
  const images: string[] = Array.isArray(live.images) ? live.images.slice(0, 3) : [];
  return (
    <main lang={lang} className="max-w-3xl mx-auto px-4 py-8 text-gray-700 leading-relaxed">
      <nav className="text-sm mb-4 flex justify-between gap-4">
        <Link href={langBase(lang, city)} className="underline">{u.hubLink}</Link>
        <Switcher lang={lang} city={city} slug={slug} />
      </nav>
      <h1 className="text-3xl font-black text-[#001A33]">{t.title}</h1>
      <p className="mt-2">{t.shortDescription}</p>
      {live.reviewCount > 0 && (
        <p className="mt-2 text-sm">{fill(u.rating, { r: Number(live.reviewAvg).toLocaleString(u.locale, { maximumFractionDigits: 1 }), n: Number(live.reviewCount).toLocaleString(u.locale) })}</p>
      )}
      <div className="grid gap-2 sm:grid-cols-3 mt-4">
        {images.map((src, i) => <img key={i} src={imageLoader({ src, width: 640 })} alt={t.title} loading={i ? 'lazy' : 'eager'} className="w-full h-44 object-cover rounded-xl" />)}
      </div>
      <div className="mt-6 rounded-xl border border-gray-200 p-4">
        <p className="text-xl font-black text-[#001A33]">{price(lang, live.pricePerPerson)} {u.perPerson}</p>
        <p className="text-sm">{u.duration}: {String(live.duration).replace(/hours?/i, 'h')}</p>
        <Link href={`${enBase(city)}/${slug}`} className="inline-block mt-3 rounded-lg bg-[#10B981] px-5 py-3 font-bold text-white">{u.book}</Link>
        <p className="text-xs mt-2">{u.bookNote}</p>
      </div>
      <section className="mt-8">
        <h2 className={H2}>{u.description}</h2>
        {String(t.description).split(/\n+/).map((p, i) => <p key={i} className="mb-3">{p}</p>)}
      </section>
      <List title={u.highlights} items={t.highlights} />
      {t.itinerary?.length > 0 && (
        <section className="mt-8">
          <h2 className={H2}>{u.itinerary}</h2>
          <ol className="list-decimal pl-5 space-y-2">{t.itinerary.map((s: any, i: number) => <li key={i}><strong>{s.title}</strong> {s.description}</li>)}</ol>
        </section>
      )}
      <List title={u.included} items={t.inclusions} />
      <List title={u.excluded} items={t.exclusions} />
      <List title={u.meeting} items={t.meetingPoint ? [t.meetingPoint] : []} />
      <Faqs title={u.faq} items={(t.faqs || []).map((f: any) => ({ q: f.question, a: f.answer }))} />
    </main>
  );
}

async function GuideView({ lang, city, slug }: { lang: Lang; city: City; slug: string }) {
  const u = ui(lang, city);
  const p = readContent(lang, city, 'pages', slug);
  const base = AUTHORITY_PAGES.find(x => x.city === city && x.slug === slug);
  if (!p || !base) notFound();
  const tours = await fetchTours(base.country, base.city, base.terms, base.topRated);
  const sections = p.sections.map((s: any, i: number) => (
    <section key={i} className="mt-8"><h2 className={H2}>{s.h}</h2>{s.p.map((x: string, j: number) => <p key={j} className="mb-3">{x}</p>)}</section>
  ));
  const list = (
    <section className="mt-8">
      <h2 className={H2}>{u.tours}</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{tours.map((t: any) => <Card key={t.id} lang={lang} city={city} live={t} />)}</div>
    </section>
  );
  const related = base.related.map(s => ({ s, p: readContent(lang, city, 'pages', s) })).filter(r => r.p);
  return (
    <main lang={lang} className="max-w-5xl mx-auto px-4 py-8 text-gray-700 leading-relaxed">
      <nav className="text-sm mb-4 flex justify-between gap-4">
        <Link href={langBase(lang, city)} className="underline">{u.hubLink}</Link>
        <Switcher lang={lang} city={city} slug={slug} />
      </nav>
      <h1 className="text-3xl font-black text-[#001A33]">{p.title}</h1>
      <div className="mt-4">{p.intro.map((x: string, i: number) => <p key={i} className="mb-3">{x}</p>)}</div>
      {base.guide ? <>{sections}{list}</> : <>{list}{sections}</>}
      <List title={u.choose} items={p.choose} />
      <Faqs title={u.faq} items={p.faqs} />
      <a href={waLink(`Hi, I am looking at "${base.title}" on GlobeWithLocals.`)} target="_blank" rel="noopener noreferrer" className="inline-block mt-4 rounded-full bg-[#25D366] px-5 py-3 font-bold text-white">{u.whatsapp}</a>
      {related.length > 0 && <ul className="mt-8 list-disc pl-5">{related.map(r => <li key={r.s}><Link className="underline" href={`${langBase(lang, city)}/${r.s}`}>{r.p.title}</Link></li>)}</ul>}
    </main>
  );
}

export async function HubView({ lang, city }: { lang: Lang; city: City }) {
  const u = ui(lang, city);
  if (!listSlugs(lang, city, 'tours').length) notFound();
  // One or two list calls, not one request per translated tour.
  const have = new Set(listSlugs(lang, city, 'tours'));
  const rows = (await getCityTours(city)).filter(t => have.has(t.slug));
  rows.sort((a, b) => (b.reviewCount || 0) - (a.reviewCount || 0));
  const pages = listSlugs(lang, city, 'pages');
  return (
    <main lang={lang} className="max-w-5xl mx-auto px-4 py-8 text-gray-700">
      <nav className="text-sm mb-4 flex justify-end"><Switcher lang={lang} city={city} slug="" /></nav>
      <h1 className="text-3xl font-black text-[#001A33]">{u.hubH1}</h1>
      <p className="mt-3">{u.hubIntro}</p>
      {pages.length > 0 && (
        <section className="mt-6">
          <h2 className={H2}>{u.guides}</h2>
          <ul className="grid gap-2 sm:grid-cols-2">{pages.map(s => <li key={s}><Link className="underline" href={`${langBase(lang, city)}/${s}`}>{readContent(lang, city, 'pages', s)?.title}</Link></li>)}</ul>
        </section>
      )}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mt-6">{rows.map(r => <Card key={r.slug} lang={lang} city={city} live={r} />)}</div>
    </main>
  );
}
