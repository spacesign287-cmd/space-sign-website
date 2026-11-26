import JsonLd from './JsonLd';
import { organizationSchema } from '@/lib/schema';

/**
 * Renders the canonical Organization entity.
 * All values come from lib/site.ts so the entity stays consistent everywhere.
 */
export default function OrganizationSchema() {
  return <JsonLd id="organization-schema" data={organizationSchema()} />;
}
