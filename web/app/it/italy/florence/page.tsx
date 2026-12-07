import { HubView, hubMetadata } from '@/components/LangPages';

export const dynamic = 'force-dynamic';
export const metadata = hubMetadata('it', 'florence');

export default function Page() {
  return <HubView lang="it" city="florence" />;
}
