import { HubView, hubMetadata } from '@/components/LangPages';

export const dynamic = 'force-dynamic';
export const metadata = hubMetadata('it', 'barcelona');

export default function Page() {
  return <HubView lang="it" city="barcelona" />;
}
