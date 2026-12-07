import { HubView, hubMetadata } from '@/components/LangPages';

export const dynamic = 'force-dynamic';
export const metadata = hubMetadata('it', 'venice');

export default function Page() {
  return <HubView lang="it" city="venice" />;
}
