import { Topbar } from '@/components/layout/topbar';
import { Endpoints } from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default async function TaiNguyenAds() {
  const [creatives, audiences, pixels] = await Promise.all([
    Endpoints.adCreatives.list().catch(() => null),
    Endpoints.adAudiences.list().catch(() => null),
    Endpoints.adPixels.list().catch(() => null),
  ]);
  return (
    <>
      <Topbar breadcrumb={[{ label: 'Ads', href: '/ads' }, { label: 'Tài nguyên Ads' }]} />
      <div className="flex-1 overflow-auto p-4">
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader><CardTitle>Creatives</CardTitle></CardHeader>
            <CardContent className="space-y-2">
              {(creatives?.items ?? []).map((c: any) => (
                <div key={c.id} className="flex items-center gap-3 rounded-md border p-2">
                  <img src={c.thumbnailUrl ?? c.mediaUrl ?? 'https://placehold.co/60'} className="h-12 w-12 rounded" alt="" />
                  <div className="flex-1">
                    <div className="font-medium">{c.name}</div>
                    <div className="text-xs text-muted-foreground">{c.type}</div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Audiences</CardTitle></CardHeader>
            <CardContent className="space-y-2 text-sm">
              {(audiences?.items ?? []).map((a: any) => (
                <div key={a.id} className="rounded-md border p-2">
                  <div className="font-medium">{a.name}</div>
                  <div className="text-xs text-muted-foreground">{a.size?.toLocaleString('vi-VN')} người</div>
                </div>
              ))}
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Pixels</CardTitle></CardHeader>
            <CardContent className="space-y-2 text-sm">
              {(pixels?.items ?? []).map((p: any) => (
                <div key={p.id} className="rounded-md border p-2">
                  <div className="font-medium">{p.name} <Badge>{p.platform}</Badge></div>
                  <div className="font-mono text-xs">{p.pixelId}</div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
