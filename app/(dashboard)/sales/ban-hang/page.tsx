import { Topbar } from '@/components/layout/topbar';
import { Endpoints } from '@/lib/api';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { formatDate, formatVnd } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default async function BanHang() {
  const data = await Endpoints.salesOrders.list().catch(() => null);
  return (
    <>
      <Topbar breadcrumb={[{ label: 'Sales', href: '/sales' }, { label: 'Bán hàng' }]} />
      <div className="flex-1 overflow-auto p-3">
        <div className="flex items-center gap-3 rounded-t-lg border-b bg-white px-4 py-3">
          <Button asChild className="bg-foxia-orange hover:bg-foxia-orange-dark"><Link href="/sales/ban-hang/new">Mới</Link></Button>
          <div className="font-semibold">Bán hàng — Đơn hàng</div>
          <div className="ml-auto text-xs text-muted-foreground">{data?.total ?? 0} đơn</div>
        </div>
        <div className="rounded-b-lg bg-white">
          <Table>
            <TableHeader><TableRow>
              <TableHead>Mã đơn</TableHead><TableHead>Khách hàng</TableHead><TableHead>Kênh ngoài</TableHead>
              <TableHead>Trạng thái</TableHead><TableHead>Thanh toán</TableHead><TableHead>Vận chuyển</TableHead>
              <TableHead className="text-right">Tổng</TableHead><TableHead>Ngày</TableHead>
            </TableRow></TableHeader>
            <TableBody>
              {(data?.items ?? []).map((o: any) => (
                <TableRow key={o.id}>
                  <TableCell className="font-mono text-xs"><Link href={`/sales/ban-hang/${o.id}`} className="hover:underline">{o.code}</Link></TableCell>
                  <TableCell>{o.customer?.name ?? '—'}</TableCell>
                  <TableCell>{o.externalChannel ? <Badge variant="info">{o.externalChannel}</Badge> : '—'}</TableCell>
                  <TableCell><Badge variant={o.status === 'COMPLETED' ? 'success' : 'secondary'}>{o.status}</Badge></TableCell>
                  <TableCell><Badge variant={o.paymentStatus === 'PAID' ? 'success' : 'warning'}>{o.paymentStatus}</Badge></TableCell>
                  <TableCell><Badge variant={o.shippingStatus === 'DELIVERED' ? 'success' : 'secondary'}>{o.shippingStatus}</Badge></TableCell>
                  <TableCell className="text-right font-semibold">{formatVnd(o.total)}</TableCell>
                  <TableCell>{formatDate(o.createdAt)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </>
  );
}
