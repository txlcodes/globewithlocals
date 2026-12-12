import { SlugView, slugMetadata } from '@/components/LangPages';

export const revalidate = 300;
export async function generateStaticParams() { return []; }

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  return slugMetadata('de', 'barcelona', (await params).slug);
}

export default async function Page({ params }: Props) {
  return <SlugView lang="de" city="barcelona" slug={(await params).slug} />;
}
