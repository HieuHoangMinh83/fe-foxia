import { Topbar } from '@/components/layout/topbar';
import { Endpoints } from '@/lib/api';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { formatVnd, formatDate } from '@/lib/utils';
import Link from 'next/link';

export default async function HoaDon() {
  const data = await Endpoints.invoices.list().catch(() => null);
  return (
    <>
      <Topbar breadcrumb={[{ label: 'Finance' }, { label: 'Hóa đơn' }]} />
      <div className="flex-1 overflow-auto p-4">
        <div className="rounded-lg border bg-white">
          <Table>
            <TableHeader><TableRow><TableHead>Mã HĐ</TableHead><TableHead>Khách hàng</TableHead><TableHead>Đơn hàng</TableHead><TableHead>Trạng thái</TableHead><TableHead className="text-right">Tổng</TableHead><TableHead className="text-right">Đã thanh toán</TableHead><TableHead>Ngày phát hành</TableHead></TableRow></TableHeader>
            <TableBody>
              {(data?.items ?? []).map((inv: any) => (
                <TableRow key={inv.id}>
                  <TableCell className="font-mono text-xs"><Link className="hover:underline" href={`/finance/hoa-don/${inv.id}`}>{inv.code}</Link></TableCell>
                  <TableCell>{inv.customer?.name ?? '—'}</TableCell>
                  <TableCell className="font-mono text-xs">{inv.order?.code ?? '—'}</TableCell>
                  <TableCell><Badge variant={inv.status === 'PAID' ? 'success' : 'warning'}>{inv.status}</Badge></TableCell>
                  <TableCell className="text-right font-semibold">{formatVnd(inv.total)}</TableCell>
                  <TableCell className="text-right">{formatVnd(inv.paidAmount)}</TableCell>
                  <TableCell>{formatDate(inv.issueDate)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </>
  );
}
