import { Topbar } from '@/components/layout/topbar';
import { Endpoints } from '@/lib/api';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

export default async function AdAccountsPage() {
  const data = await Endpoints.adAccounts.list().catch(() => null);
  return (
    <>
      <Topbar breadcrumb={[{ label: 'Ads', href: '/ads' }, { label: 'Tài khoản quảng cáo' }]} />
      <div className="flex-1 overflow-auto p-4">
        <div className="rounded-lg border bg-white">
          <Table>
            <TableHeader><TableRow><TableHead>Tên</TableHead><TableHead>Platform</TableHead><TableHead>External ID</TableHead><TableHead>Chi nhánh</TableHead><TableHead>Trạng thái</TableHead></TableRow></TableHeader>
            <TableBody>
              {(data?.items ?? []).map((a: any) => (
                <TableRow key={a.id}>
                  <TableCell className="font-medium">{a.name}</TableCell>
                  <TableCell><Badge>{a.platform}</Badge></TableCell>
                  <TableCell className="font-mono text-xs">{a.externalId ?? '—'}</TableCell>
                  <TableCell>{a.branch?.name ?? '—'}</TableCell>
                  <TableCell><Badge variant={a.isActive ? 'success' : 'secondary'}>{a.isActive ? 'Active' : 'Disabled'}</Badge></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </>
  );
}
