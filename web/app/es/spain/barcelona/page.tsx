import { HubView, hubMetadata } from '@/components/LangPages';

export const dynamic = 'force-dynamic';
export const metadata = hubMetadata('es', 'barcelona');

export default function Page() {
  return <HubView lang="es" city="barcelona" />;
}
