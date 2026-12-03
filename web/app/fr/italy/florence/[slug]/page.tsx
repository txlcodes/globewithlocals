import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FR_BASE, getFrTour, getLiveTour } from '@/lib/frTours';
import { imageLoader } from '@/lib/imageLoader';

const SITE = 'https://www.globewithlocals.com';
export const revalidate = 300;
export async function generateStaticParams() { return []; }

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const t = getFrTour(slug);
  if (!t) return {};
  const fr = `${SITE}${FR_BASE}/${slug}`;
  const en = `${SITE}/italy/florence/${slug}`;
  return {
    title: `${t.title} | GlobeWithLocals`,
    description: t.shortDescription,
    alternates: { canonical: fr, languages: { en, fr, 'x-default': en } },
    openGraph: { title: t.title, description: t.shortDescription, url: fr, siteName: 'GlobeWithLocals', locale: 'fr_FR' },
  };
}

function List({ title, items }: { title: string; items: string[] }) {
  if (!items?.length) return null;
  return (
    <section className="mt-8">
      <h2 className="text-2xl font-black text-[#001A33] mb-3">{title}</h2>
      <ul className="list-disc pl-5 space-y-1">{items.map((x, i) => <li key={i}>{x}</li>)}</ul>
    </section>
  );
}

export default async function FrTourPage({ params }: Props) {
  const { slug } = await params;
  const t = getFrTour(slug);
  if (!t) notFound();
  const live = await getLiveTour(slug);
  if (!live) notFound();
  const images: string[] = Array.isArray(live.images) ? live.images.slice(0, 3) : [];
  const price = Math.ceil(Number(live.pricePerPerson));

  return (
    <main lang="fr" className="max-w-3xl mx-auto px-4 py-8 text-gray-700 leading-relaxed">
      <nav className="text-sm mb-4 flex justify-between gap-4">
        <Link href={FR_BASE} className="underline">Visites à Florence</Link>
        <Link href={`/italy/florence/${slug}`} hrefLang="en" className="underline">English</Link>
      </nav>
      <h1 className="text-3xl font-black text-[#001A33]">{t.title}</h1>
      <p className="mt-2">{t.shortDescription}</p>
      {live.reviewCount > 0 && (
        <p className="mt-2 text-sm">
          Note {Number(live.reviewAvg).toFixed(1).replace('.', ',')} sur 5 ({Number(live.reviewCount).toLocaleString('fr-FR')} avis publiés sur une autre plateforme)
        </p>
      )}
      <div className="grid gap-2 sm:grid-cols-3 mt-4">
        {images.map((src, i) => (
          <img key={i} src={imageLoader({ src, width: 640 })} alt={t.title} loading={i ? 'lazy' : 'eager'} className="w-full h-44 object-cover rounded-xl" />
        ))}
      </div>
      <div className="mt-6 rounded-xl border border-gray-200 p-4">
        <p className="text-xl font-black text-[#001A33]">À partir de {price} $US par personne</p>
        <p className="text-sm">Durée : {String(live.duration).replace(/hours?/i, 'h')}</p>
        <Link href={`/italy/florence/${slug}`} className="inline-block mt-3 rounded-lg bg-[#10B981] px-5 py-3 font-bold text-white">
          Voir les disponibilités et réserver
        </Link>
        <p className="text-xs mt-2">La réservation se fait sur la page en anglais.</p>
      </div>
      <section className="mt-8">
        <h2 className="text-2xl font-black text-[#001A33] mb-3">Description</h2>
        {t.description.split(/\n+/).map((p, i) => <p key={i} className="mb-3">{p}</p>)}
      </section>
      <List title="Les points forts" items={t.highlights} />
      {t.itinerary?.length > 0 && (
        <section className="mt-8">
          <h2 className="text-2xl font-black text-[#001A33] mb-3">Itinéraire</h2>
          <ol className="list-decimal pl-5 space-y-2">
            {t.itinerary.map((s, i) => <li key={i}><strong>{s.title}</strong> {s.description}</li>)}
          </ol>
        </section>
      )}
      <List title="Inclus" items={t.inclusions} />
      <List title="Non inclus" items={t.exclusions} />
      {t.meetingPoint && <List title="Point de rendez-vous" items={[t.meetingPoint]} />}
      {t.faqs?.length > 0 && (
        <section className="mt-8">
          <h2 className="text-2xl font-black text-[#001A33] mb-3">Questions fréquentes</h2>
          {t.faqs.map((f, i) => (
            <div key={i} className="mb-4">
              <h3 className="font-bold text-[#001A33]">{f.question}</h3>
              <p>{f.answer}</p>
            </div>
          ))}
        </section>
      )}
    </main>
  );
}
