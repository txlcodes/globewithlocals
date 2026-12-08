import { SlugView, slugMetadata } from '@/components/LangPages';

export const revalidate = 300;
export async function generateStaticParams() { return []; }

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  return slugMetadata('es', 'milan', (await params).slug);
}

export default async function Page({ params }: Props) {
  return <SlugView lang="es" city="milan" slug={(await params).slug} />;
}
