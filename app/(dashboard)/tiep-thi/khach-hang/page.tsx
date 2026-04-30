import { Topbar } from '@/components/layout/topbar';
import { Endpoints } from '@/lib/api';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { formatDate, formatVnd } from '@/lib/utils';

export default async function KhachHangPage() {
  const data = await Endpoints.customers.list({ pageSize: 50 }).catch(() => null);

  return (
    <>
      <Topbar breadcrumb={[{ label: 'Tiếp thị', href: '/tiep-thi' }, { label: 'Khách hàng' }]} />
      <div className="flex-1 overflow-auto p-4">
        <div className="rounded-lg border bg-white">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Mã KH</TableHead>
                <TableHead>Tên khách hàng</TableHead>
                <TableHead>SĐT</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Loại</TableHead>
                <TableHead>Kênh</TableHead>
                <TableHead className="text-right">Số đơn</TableHead>
                <TableHead className="text-right">Tổng chi</TableHead>
                <TableHead>Tag</TableHead>
                <TableHead>Tạo lúc</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {(data?.items ?? []).map((c) => (
                <TableRow key={c.id}>
                  <TableCell className="font-mono text-xs">{c.code ?? '—'}</TableCell>
                  <TableCell className="font-medium"><a href={`/tiep-thi/khach-hang/${c.id}`} className="hover:underline">{c.name}</a></TableCell>
                  <TableCell>{c.phone ?? '—'}</TableCell>
                  <TableCell>{c.email ?? '—'}</TableCell>
                  <TableCell>{c.customerType?.name ?? '—'}</TableCell>
                  <TableCell>{c.channel?.name ?? '—'}</TableCell>
                  <TableCell className="text-right">{c.totalOrders}</TableCell>
                  <TableCell className="text-right">{formatVnd(c.totalSpent)}</TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {c.productTags.map((t) => (
                        <Badge
                          key={t.productTag.id}
                          variant="outline"
                          style={t.productTag.color ? { borderColor: t.productTag.color, color: t.productTag.color } : {}}
                        >
                          {t.productTag.name}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell>{formatDate(c.createdAt)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          {!data && (
            <div className="p-8 text-center text-muted-foreground">Backend chưa chạy hoặc chưa seed dữ liệu.</div>
          )}
        </div>
      </div>
    </>
  );
}
