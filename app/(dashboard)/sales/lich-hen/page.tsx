import { Topbar } from '@/components/layout/topbar';
import { Endpoints } from '@/lib/api';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { formatDate } from '@/lib/utils';

export default async function LichHen() {
  const data = await Endpoints.appointments.list().catch(() => null);
  return (
    <>
      <Topbar breadcrumb={[{ label: 'Sales' }, { label: 'Lịch hẹn' }]} />
      <div className="flex-1 overflow-auto p-4">
        <div className="rounded-lg border bg-white">
          <Table>
            <TableHeader><TableRow><TableHead>Tiêu đề</TableHead><TableHead>Khách hàng</TableHead><TableHead>Phụ trách</TableHead><TableHead>Bắt đầu</TableHead><TableHead>Trạng thái</TableHead></TableRow></TableHeader>
            <TableBody>
              {(data?.items ?? []).map((a: any) => (
                <TableRow key={a.id}>
                  <TableCell className="font-medium">{a.title}</TableCell>
                  <TableCell>{a.customer?.name ?? '—'}</TableCell>
                  <TableCell>{a.assignee?.name ?? '—'}</TableCell>
                  <TableCell>{formatDate(a.startAt)}</TableCell>
                  <TableCell><Badge variant={a.status === 'COMPLETED' ? 'success' : 'info'}>{a.status}</Badge></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </>
  );
}
