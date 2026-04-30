import { Topbar } from '@/components/layout/topbar';
import { Endpoints } from '@/lib/api';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

export default async function UsersPage() {
  const data = await Endpoints.users.list().catch(() => null);
  return (
    <>
      <Topbar breadcrumb={[{ label: 'System' }, { label: 'Người dùng' }]} />
      <div className="flex-1 overflow-auto p-4">
        <div className="rounded-lg border bg-white">
          <Table>
            <TableHeader><TableRow><TableHead>Tên</TableHead><TableHead>Email</TableHead><TableHead>Vai trò</TableHead><TableHead>Chi nhánh</TableHead><TableHead>Đội nhóm</TableHead><TableHead>Trạng thái</TableHead></TableRow></TableHeader>
            <TableBody>
              {(data?.items ?? []).map((u: any) => (
                <TableRow key={u.id}>
                  <TableCell className="font-medium">{u.name}</TableCell>
                  <TableCell>{u.email}</TableCell>
                  <TableCell><Badge variant="info">{u.role}</Badge></TableCell>
                  <TableCell>{u.branch?.name ?? '—'}</TableCell>
                  <TableCell>{u.team?.name ?? '—'}</TableCell>
                  <TableCell><Badge variant={u.isActive ? 'success' : 'secondary'}>{u.isActive ? 'Active' : 'Disabled'}</Badge></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </>
  );
}
