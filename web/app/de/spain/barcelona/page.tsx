import { HubView, hubMetadata } from '@/components/LangPages';

export const dynamic = 'force-dynamic';
export const metadata = hubMetadata('de', 'barcelona');

export default function Page() {
  return <HubView lang="de" city="barcelona" />;
}
