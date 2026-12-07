import { HubView, hubMetadata } from '@/components/LangPages';

export const dynamic = 'force-dynamic';
export const metadata = hubMetadata('fr', 'venice');

export default function Page() {
  return <HubView lang="fr" city="venice" />;
}
