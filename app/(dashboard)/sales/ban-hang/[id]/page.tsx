import { Topbar } from '@/components/layout/topbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Endpoints } from '@/lib/api';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { formatVnd } from '@/lib/utils';
import { notFound } from 'next/navigation';

export default async function OrderDetail({ params }: { params: { id: string } }) {
  const o = await Endpoints.salesOrders.detail(params.id).catch(() => null);
  if (!o) return notFound();
  return (
    <>
      <Topbar breadcrumb={[{ label: 'Sales' }, { label: 'Bán hàng', href: '/sales/ban-hang' }, { label: o.code }]} />
      <div className="grid gap-4 p-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>{o.code}</CardTitle>
            <div className="flex flex-wrap gap-1">
              <Badge>{o.status}</Badge>
              <Badge variant="info">{o.paymentStatus}</Badge>
              <Badge variant="secondary">{o.shippingStatus}</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader><TableRow><TableHead>Sản phẩm</TableHead><TableHead className="text-right">SL</TableHead><TableHead className="text-right">Đơn giá</TableHead><TableHead className="text-right">Thành tiền</TableHead></TableRow></TableHeader>
              <TableBody>
                {o.items.map((it: any) => (
                  <TableRow key={it.id}>
                    <TableCell>{it.product.name}</TableCell>
                    <TableCell className="text-right">{it.qty}</TableCell>
                    <TableCell className="text-right">{formatVnd(it.unitPrice)}</TableCell>
                    <TableCell className="text-right">{formatVnd(it.total)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <div className="mt-4 flex justify-end text-lg font-bold">Tổng: {formatVnd(o.total)}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Khách hàng</CardTitle></CardHeader>
          <CardContent className="text-sm">
            <div className="font-medium">{o.customer?.name ?? '—'}</div>
            <div>{o.customer?.phone}</div>
            <div className="text-muted-foreground">{o.customer?.email}</div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
