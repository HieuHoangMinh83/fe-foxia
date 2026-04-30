import { Topbar } from '@/components/layout/topbar';
import { Endpoints } from '@/lib/api';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

export default async function Branches() {
  const data = await Endpoints.branches.list().catch(() => null);
  return (
    <>
      <Topbar breadcrumb={[{ label: 'System' }, { label: 'Chi nhánh' }]} />
      <div className="flex-1 overflow-auto p-4">
        <div className="rounded-lg border bg-white">
          <Table>
            <TableHeader><TableRow><TableHead>Mã</TableHead><TableHead>Tên</TableHead><TableHead>Địa chỉ</TableHead><TableHead>SĐT</TableHead><TableHead>Email</TableHead><TableHead>Tax</TableHead></TableRow></TableHeader>
            <TableBody>
              {(data?.items ?? []).map((b: any) => (
                <TableRow key={b.id}>
                  <TableCell className="font-mono text-xs">{b.code}</TableCell>
                  <TableCell className="font-medium">{b.name}</TableCell>
                  <TableCell>{b.address ?? '—'}</TableCell>
                  <TableCell>{b.phone ?? '—'}</TableCell>
                  <TableCell>{b.email ?? '—'}</TableCell>
                  <TableCell className="font-mono text-xs">{b.taxCode ?? '—'}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </>
  );
}
