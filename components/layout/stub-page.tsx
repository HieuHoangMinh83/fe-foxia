import { Topbar } from '@/components/layout/topbar';
import { Card, CardContent } from '@/components/ui/card';

export function StubPage({
  title,
  breadcrumb,
  description,
}: {
  title: string;
  breadcrumb: { label: string; href?: string }[];
  description: string;
}) {
  return (
    <>
      <Topbar breadcrumb={breadcrumb} />
      <div className="flex-1 overflow-auto p-4">
        <Card>
          <CardContent className="space-y-2 pt-6">
            <h1 className="text-xl font-semibold">{title}</h1>
            <p className="text-sm text-muted-foreground">{description}</p>
            <p className="text-xs text-muted-foreground">
              Module này đã được scaffold ở sidebar — schema BE đã sẵn sàng để mở rộng. Bổ sung trang chi tiết khi cần.
            </p>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
