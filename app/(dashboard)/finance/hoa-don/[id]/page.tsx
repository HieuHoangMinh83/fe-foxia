import { Topbar } from '@/components/layout/topbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Endpoints } from '@/lib/api';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { formatVnd, formatDate } from '@/lib/utils';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Printer } from 'lucide-react';

export default async function InvoiceDetail({ params }: { params: { id: string } }) {
  const inv = await Endpoints.invoices.detail(params.id).catch(() => null);
  if (!inv) return notFound();
  return (
    <>
      <Topbar breadcrumb={[{ label: 'Finance' }, { label: 'Hóa đơn', href: '/finance/hoa-don' }, { label: inv.code }]} />
      <div className="overflow-auto p-4">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Hóa đơn {inv.code}</CardTitle>
              <div className="flex items-center gap-2">
                <Badge variant={inv.status === 'PAID' ? 'success' : 'warning'}>{inv.status}</Badge>
                <Button asChild size="sm" className="bg-foxia-orange hover:bg-foxia-orange-dark">
                  <Link href={`/print/invoice/${inv.id}`} target="_blank"><Printer className="mr-2 h-4 w-4" /> In</Link>
                </Button>
              </div>
            </div>
            <div className="text-sm text-muted-foreground">Phát hành: {formatDate(inv.issueDate)}</div>
          </CardHeader>
          <CardContent>
            <div className="mb-4 grid grid-cols-2 gap-4 text-sm">
              <div>
                <div className="text-xs uppercase text-muted-foreground">Khách hàng</div>
                <div className="font-medium">{inv.customer?.name}</div>
                <div>{inv.customer?.phone}</div>
              </div>
              <div>
                <div className="text-xs uppercase text-muted-foreground">Đơn hàng</div>
                <div className="font-mono">{inv.order?.code ?? '—'}</div>
              </div>
            </div>
            {inv.order?.items && (
              <Table>
                <TableHeader><TableRow><TableHead>Sản phẩm</TableHead><TableHead className="text-right">SL</TableHead><TableHead className="text-right">Đơn giá</TableHead><TableHead className="text-right">Thành tiền</TableHead></TableRow></TableHeader>
                <TableBody>
                  {inv.order.items.map((it: any) => (
                    <TableRow key={it.id}>
                      <TableCell>{it.product.name}</TableCell>
                      <TableCell className="text-right">{it.qty}</TableCell>
                      <TableCell className="text-right">{formatVnd(it.unitPrice)}</TableCell>
                      <TableCell className="text-right">{formatVnd(it.total)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
            <div className="mt-4 flex flex-col items-end gap-1 text-sm">
              <div>Tạm tính: <b>{formatVnd(inv.subtotal)}</b></div>
              <div>Thuế: <b>{formatVnd(inv.tax)}</b></div>
              <div className="text-lg">Tổng: <b className="text-foxia-orange">{formatVnd(inv.total)}</b></div>
              <div>Đã thanh toán: <b>{formatVnd(inv.paidAmount)}</b></div>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
