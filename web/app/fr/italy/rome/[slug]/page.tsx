import { SlugView, slugMetadata } from '@/components/LangPages';

export const revalidate = 300;
export async function generateStaticParams() { return []; }

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  return slugMetadata('fr', 'rome', (await params).slug);
}

export default async function Page({ params }: Props) {
  return <SlugView lang="fr" city="rome" slug={(await params).slug} />;
}
