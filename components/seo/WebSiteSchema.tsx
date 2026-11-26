import JsonLd from './JsonLd';
import { webSiteSchema } from '@/lib/schema';

export default function WebSiteSchema() {
  return <JsonLd id="website-schema" data={webSiteSchema()} />;
}
