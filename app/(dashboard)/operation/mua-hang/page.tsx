import { Topbar } from '@/components/layout/topbar';
import { Endpoints } from '@/lib/api';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { formatVnd, formatDate } from '@/lib/utils';

export default async function MuaHang() {
  const data = await Endpoints.purchaseOrders.list().catch(() => null);
  return (
    <>
      <Topbar breadcrumb={[{ label: 'Operation' }, { label: 'Mua hàng' }]} />
      <div className="flex-1 overflow-auto p-4">
        <div className="rounded-lg border bg-white">
          <Table>
            <TableHeader><TableRow><TableHead>Mã PO</TableHead><TableHead>NCC</TableHead><TableHead>Trạng thái</TableHead><TableHead className="text-right">Tổng</TableHead><TableHead>Ngày</TableHead></TableRow></TableHeader>
            <TableBody>
              {(data?.items ?? []).map((po: any) => (
                <TableRow key={po.id}>
                  <TableCell className="font-mono text-xs">{po.code}</TableCell>
                  <TableCell>{po.supplierName}</TableCell>
                  <TableCell><Badge variant={po.status === 'RECEIVED' ? 'success' : 'secondary'}>{po.status}</Badge></TableCell>
                  <TableCell className="text-right font-semibold">{formatVnd(po.total)}</TableCell>
                  <TableCell>{formatDate(po.createdAt)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </>
  );
}
