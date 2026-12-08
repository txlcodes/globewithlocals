import { HubView, hubMetadata } from '@/components/LangPages';

export const dynamic = 'force-dynamic';
export const metadata = hubMetadata('de', 'rome');

export default function Page() {
  return <HubView lang="de" city="rome" />;
}
