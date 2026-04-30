import { Topbar } from '@/components/layout/topbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Endpoints } from '@/lib/api';
import { Badge } from '@/components/ui/badge';
import { formatDate, formatVnd } from '@/lib/utils';
import { notFound } from 'next/navigation';
import { Phone, Mail, MessageSquare, ShoppingCart, CalendarCheck, FileSpreadsheet } from 'lucide-react';

export default async function CustomerDetail({ params }: { params: { id: string } }) {
  const c = await Endpoints.customers.detail(params.id).catch(() => null);
  if (!c) return notFound();

  // Activity timeline = orders + invoices + appointments + conversations sorted by date
  const orders = await Endpoints.salesOrders.list({ pageSize: 100 }).catch(() => ({ items: [] } as any));
  const myOrders = orders.items.filter((o: any) => o.customer?.id === c.id);
  const invs = await Endpoints.invoices.list().catch(() => ({ items: [] } as any));
  const myInvs = invs.items.filter((i: any) => i.customer?.id === c.id);
  const appts = await Endpoints.appointments.list().catch(() => ({ items: [] } as any));
  const myAppts = appts.items.filter((a: any) => a.customer?.id === c.id);

  const events: { at: string; icon: any; title: string; subtitle?: string; color: string }[] = [
    ...myOrders.map((o: any) => ({ at: o.createdAt, icon: ShoppingCart, title: `Đơn hàng ${o.code}`, subtitle: `${formatVnd(o.total)} · ${o.status}`, color: 'text-emerald-600' })),
    ...myInvs.map((i: any) => ({ at: i.issueDate, icon: FileSpreadsheet, title: `Hóa đơn ${i.code}`, subtitle: `${formatVnd(i.total)} · ${i.status}`, color: 'text-violet-600' })),
    ...myAppts.map((a: any) => ({ at: a.startAt, icon: CalendarCheck, title: a.title, subtitle: a.location, color: 'text-amber-600' })),
  ].sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime());

  return (
    <>
      <Topbar breadcrumb={[{ label: 'Tiếp thị', href: '/tiep-thi' }, { label: 'Khách hàng', href: '/tiep-thi/khach-hang' }, { label: c.name }]} />
      <div className="grid gap-4 p-4 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>{c.name}</CardTitle>
            <div className="flex flex-wrap gap-1">
              {c.code && <Badge variant="outline" className="font-mono">{c.code}</Badge>}
              {c.customerType && <Badge>{c.customerType.name}</Badge>}
              {c.productTags.map((t: any) => (
                <Badge key={t.productTag.id} variant="outline" style={t.productTag.color ? { borderColor: t.productTag.color, color: t.productTag.color } : {}}>{t.productTag.name}</Badge>
              ))}
            </div>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <Field icon={Phone} label="SĐT" value={c.phone} />
            <Field icon={Mail} label="Email" value={c.email} />
            <Field label="Quốc gia" value={c.country?.name} />
            <Field label="Kênh" value={c.channel?.name} />
            <Field label="Nguồn" value={c.source?.name} />
            <Field label="Chi nhánh" value={c.branch?.name} />
            <Field label="Đội nhóm" value={c.team?.name} />
            <Field label="Phụ trách" value={c.assignee?.name} />
            <hr className="my-2" />
            <Field label="Tổng số đơn" value={c.totalOrders} />
            <Field label="Tổng đã chi" value={formatVnd(c.totalSpent)} />
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader><CardTitle>Lịch sử hoạt động</CardTitle></CardHeader>
          <CardContent>
            {events.length === 0 ? (
              <div className="py-10 text-center text-sm text-muted-foreground">Chưa có hoạt động nào.</div>
            ) : (
              <ol className="relative space-y-3 border-l-2 border-orange-100 pl-6">
                {events.map((e, i) => {
                  const Icon = e.icon;
                  return (
                    <li key={i} className="relative">
                      <span className={`absolute -left-[33px] flex h-6 w-6 items-center justify-center rounded-full bg-white border-2 border-orange-200 ${e.color}`}>
                        <Icon className="h-3 w-3" />
                      </span>
                      <div className="text-xs text-muted-foreground">{formatDate(e.at)}</div>
                      <div className="font-medium">{e.title}</div>
                      {e.subtitle && <div className="text-sm text-muted-foreground">{e.subtitle}</div>}
                    </li>
                  );
                })}
              </ol>
            )}
          </CardContent>
        </Card>
      </div>
    </>
  );
}

function Field({ icon: Icon, label, value }: any) {
  return (
    <div className="flex items-start gap-2">
      {Icon && <Icon className="mt-0.5 h-4 w-4 text-muted-foreground" />}
      <div className="flex-1">
        <div className="text-xs uppercase text-muted-foreground">{label}</div>
        <div className="font-medium">{value ?? '—'}</div>
      </div>
    </div>
  );
}
