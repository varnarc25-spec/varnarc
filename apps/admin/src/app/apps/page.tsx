import { Badge, Card, CardDescription, CardHeader, CardTitle, PageHeader } from '@varnarc/ui';
import { apiServerFetch } from '@/lib/api';
import { MobileAppsManager, type MobileAppRow } from '@/components/mobile-apps-manager';

export default async function MobileAppsPage() {
  const result = await apiServerFetch<MobileAppRow[]>('/mobile-apps?limit=100');
  const rows = Array.isArray(result.data) ? result.data : [];

  return (
    <div className="space-y-4">
      <PageHeader
        title="Mobile apps"
        description="Register Android and iOS apps, store links, and publish status."
        actions={<Badge>{rows.length} loaded</Badge>}
      />
      {result.error ? (
        <Card>
          <CardHeader>
            <CardTitle>Unable to load mobile apps</CardTitle>
            <CardDescription>{result.error}</CardDescription>
          </CardHeader>
        </Card>
      ) : (
        <MobileAppsManager apps={rows} />
      )}
    </div>
  );
}
