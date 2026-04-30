import { Topbar } from '@/components/layout/topbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Endpoints } from '@/lib/api';
import { formatVnd } from '@/lib/utils';
import Link from 'next/link';

export default async function TrangChu() {
  const o = await Endpoints.reports.overview().catch(() => null);

  const k = o?.kpis ?? { totalLeads: 0, leadsConverted: 0, conversionRate: 0, totalCustomers: 0, totalSpent: 0, totalOrders: 0 };

  return (
    <>
      <Topbar breadcrumb={[{ label: 'Trang chủ' }]} />
      <div className="flex-1 overflow-auto p-4">
        <h1 className="mb-4 text-2xl font-bold">Chào mừng quay lại 👋</h1>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Kpi label="Lead tháng này" value={k.totalLeads} />
          <Kpi label="Đã convert" value={k.leadsConverted} />
          <Kpi label="Conversion rate" value={`${k.conversionRate.toFixed(1)}%`} />
          <Kpi label="Tổng khách hàng" value={k.totalCustomers} />
          <Kpi label="Tổng số đơn" value={k.totalOrders} />
          <Kpi label="Tổng doanh thu" value={formatVnd(k.totalSpent)} />
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader><CardTitle>Truy cập nhanh</CardTitle></CardHeader>
            <CardContent className="space-y-2 text-sm">
              <Link className="block rounded-md border p-3 hover:bg-muted" href="/tiep-thi/nhap-khach-hang">→ Nhập khách hàng</Link>
              <Link className="block rounded-md border p-3 hover:bg-muted" href="/tiep-thi/khach-hang">→ Danh sách khách hàng</Link>
              <Link className="block rounded-md border p-3 hover:bg-muted" href="/tiep-thi/phan-tich-bi">→ Phân tích chuyên sâu (BI)</Link>
              <Link className="block rounded-md border p-3 hover:bg-muted" href="/bao-cao-tong-quan">→ Báo cáo tổng quan</Link>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Hệ thống</CardTitle></CardHeader>
            <CardContent className="space-y-1 text-sm text-muted-foreground">
              <p>Backend: NestJS · Prisma · Supabase Postgres</p>
              <p>Frontend: Next.js 14 · Tailwind · shadcn/ui</p>
              <p>API: <code className="rounded bg-muted px-1">{process.env.NEXT_PUBLIC_API_URL}</code></p>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}

function Kpi({ label, value }: { label: string; value: any }) {
  return (
    <Card>
      <CardContent className="pt-6">
        <div className="text-sm text-muted-foreground">{label}</div>
        <div className="mt-1 text-2xl font-bold">{value}</div>
      </CardContent>
    </Card>
  );
}
