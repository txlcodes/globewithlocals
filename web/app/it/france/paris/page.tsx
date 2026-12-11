import { HubView, hubMetadata } from '@/components/LangPages';

export const dynamic = 'force-dynamic';
export const metadata = hubMetadata('it', 'paris');

export default function Page() {
  return <HubView lang="it" city="paris" />;
}
