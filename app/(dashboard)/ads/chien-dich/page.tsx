import { Topbar } from '@/components/layout/topbar';
import { Endpoints } from '@/lib/api';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { formatVnd } from '@/lib/utils';

export default async function CampaignsPage() {
  const data = await Endpoints.campaigns.list().catch(() => null);
  return (
    <>
      <Topbar breadcrumb={[{ label: 'Ads', href: '/ads' }, { label: 'Chiến dịch' }]} />
      <div className="flex-1 overflow-auto p-4">
        <div className="rounded-lg border bg-white">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Tên</TableHead>
                <TableHead>Mục tiêu</TableHead>
                <TableHead>Trạng thái</TableHead>
                <TableHead>Tài khoản QC</TableHead>
                <TableHead>Kênh</TableHead>
                <TableHead className="text-right">Ngân sách/ngày</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {(data?.items ?? []).map((c: any) => (
                <TableRow key={c.id}>
                  <TableCell className="font-medium">{c.name}</TableCell>
                  <TableCell>{c.objective ?? '—'}</TableCell>
                  <TableCell><Badge variant={c.status === 'ACTIVE' ? 'success' : 'secondary'}>{c.status}</Badge></TableCell>
                  <TableCell>{c.adAccount?.name ?? '—'}</TableCell>
                  <TableCell>{c.channel?.name ?? '—'}</TableCell>
                  <TableCell className="text-right">{c.budgetDaily ? formatVnd(c.budgetDaily) : '—'}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </>
  );
}
