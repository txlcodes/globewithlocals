import type { Metadata } from 'next';
import Link from 'next/link';
import { FR_BASE, getFrSlugs, getFrTour, getLiveTour } from '@/lib/frTours';
import { imageLoader } from '@/lib/imageLoader';

const URL_FR = `https://www.globewithlocals.com${FR_BASE}`;
const TITLE = 'Meilleures visites à Florence : billets, visites guidées et excursions';
const DESC = 'Les visites de Florence les plus commentées : galerie de l’Académie, Offices, Duomo, Chianti et excursions, avec les prix à jour.';
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: `${TITLE} | GlobeWithLocals`,
  description: DESC,
  alternates: { canonical: URL_FR },
  openGraph: { title: TITLE, description: DESC, url: URL_FR, siteName: 'GlobeWithLocals', locale: 'fr_FR' },
};

export default async function FrFlorence() {
  const rows = (await Promise.all(getFrSlugs().map(async slug => {
    const t = getFrTour(slug);
    const live = await getLiveTour(slug).catch(() => null);
    return t && live ? { t, live } : null;
  }))).filter(Boolean) as { t: any; live: any }[];
  rows.sort((a, b) => (b.live.reviewCount || 0) - (a.live.reviewCount || 0));

  return (
    <main lang="fr" className="max-w-5xl mx-auto px-4 py-8 text-gray-700">
      <h1 className="text-3xl font-black text-[#001A33]">Les meilleures visites à Florence</h1>
      <p className="mt-3">
        Ces visites sont classées selon le nombre d’avis laissés par des voyageurs sur une autre plateforme de réservation.
        GlobeWithLocals est un site récent : ces avis ne proviennent pas de réservations faites chez nous. La réservation se fait sur les pages en anglais.
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mt-6">
        {rows.map(({ t, live }) => (
          <Link key={t.slug} href={`${FR_BASE}/${t.slug}`} className="rounded-xl border border-gray-200 overflow-hidden">
            {live.images?.[0] && <img src={imageLoader({ src: live.images[0], width: 640 })} alt={t.title} loading="lazy" className="w-full h-44 object-cover" />}
            <div className="p-4">
              <h2 className="font-black text-[#001A33]">{t.title}</h2>
              <p className="text-sm mt-1">À partir de {Math.ceil(Number(live.pricePerPerson))} $US</p>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
