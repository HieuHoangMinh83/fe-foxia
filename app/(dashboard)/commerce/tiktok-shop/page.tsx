import { Topbar } from '@/components/layout/topbar';
import { Endpoints } from '@/lib/api';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { formatVnd, formatDate } from '@/lib/utils';

export default async function TiktokShop() {
  const data = await Endpoints.salesOrders.list({ channel: 'TIKTOK_SHOP', pageSize: 50 }).catch(() => null);
  return (
    <>
      <Topbar breadcrumb={[{ label: 'Commerce' }, { label: 'TikTok Shop' }]} />
      <div className="flex-1 overflow-auto p-4">
        <div className="rounded-lg border bg-white">
          <Table>
            <TableHeader><TableRow><TableHead>Mã đơn</TableHead><TableHead>Mã ngoài</TableHead><TableHead>Khách</TableHead><TableHead>Trạng thái</TableHead><TableHead className="text-right">Tổng</TableHead><TableHead>Ngày</TableHead></TableRow></TableHeader>
            <TableBody>
              {(data?.items ?? []).map((o: any) => (
                <TableRow key={o.id}>
                  <TableCell className="font-mono text-xs">{o.code}</TableCell>
                  <TableCell className="font-mono text-xs">{o.externalCode}</TableCell>
                  <TableCell>{o.customer?.name ?? '—'}</TableCell>
                  <TableCell><Badge>{o.status}</Badge></TableCell>
                  <TableCell className="text-right">{formatVnd(o.total)}</TableCell>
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
