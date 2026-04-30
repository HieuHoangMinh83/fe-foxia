import Link from 'next/link';
import { Topbar } from '@/components/layout/topbar';
import { Endpoints } from '@/lib/api';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ChevronLeft, ChevronRight, Filter, KanbanSquare, List, RefreshCw, Search, Settings2, X, Download } from 'lucide-react';
import { formatDate } from '@/lib/utils';

interface Props {
  searchParams: { page?: string; q?: string; status?: string; notConverted?: string };
}

export default async function NhapKhachHangPage({ searchParams }: Props) {
  const page = Number(searchParams.page ?? 1);
  const data = await Endpoints.customerInputs.list({
    page,
    pageSize: 20,
    q: searchParams.q,
    status: searchParams.status,
    notConverted: searchParams.notConverted ?? 'true',
  }).catch(() => null);

  return (
    <>
      <Topbar
        breadcrumb={[
          { label: 'Tiếp thị', href: '/tiep-thi' },
          { label: 'Nhập khách hàng' },
        ]}
      />
      <div className="flex flex-1 flex-col overflow-hidden p-3">
        <div className="flex items-center gap-3 rounded-t-lg border-b bg-white px-4 py-3">
          <Button asChild className="bg-foxia-orange hover:bg-foxia-orange-dark">
            <Link href="/tiep-thi/nhap-khach-hang/new">Mới</Link>
          </Button>
          <div className="flex items-center gap-2 text-base font-semibold">
            Nhập khách hàng
            <Settings2 className="h-4 w-4 text-muted-foreground" />
          </div>

          <div className="ml-auto flex items-center gap-2">
            <div className="flex items-center gap-2 rounded-md border px-3 py-1.5 text-sm">
              <Search className="h-4 w-4 text-muted-foreground" />
              <Filter className="h-4 w-4 text-foxia-orange" />
              <Badge variant="warning" className="gap-1">
                Chưa tạo khách hàng
                <X className="h-3 w-3" />
              </Badge>
              <input placeholder="Tìm kiếm…" className="w-40 bg-transparent text-sm focus:outline-none" />
            </div>

            <a href="/tiep-thi/nhap-khach-hang" className="rounded-md border bg-orange-50 p-2 text-foxia-orange" title="List view"><List className="h-4 w-4" /></a>
            <Link href="/tiep-thi/nhap-khach-hang/kanban" className="rounded-md border p-2 hover:bg-muted" title="Kanban view"><KanbanSquare className="h-4 w-4" /></Link>
            <a href={`${process.env.NEXT_PUBLIC_API_URL}/customer-inputs/export/csv`} className="rounded-md border p-2 hover:bg-muted" title="Export CSV"><Download className="h-4 w-4" /></a>
            <button className="rounded-md p-2 hover:bg-muted">
              <RefreshCw className="h-4 w-4 text-muted-foreground" />
            </button>
            <span className="text-xs text-muted-foreground">
              {data ? `${(data.page - 1) * data.pageSize + 1}-${Math.min(data.page * data.pageSize, data.total)} / ${data.total}` : '–'}
            </span>
            <button className="rounded-md p-1 hover:bg-muted disabled:opacity-50" disabled={!data || data.page <= 1}>
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button className="rounded-md p-1 hover:bg-muted disabled:opacity-50" disabled={!data || data.page >= data.totalPages}>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto bg-white">
          {!data ? (
            <div className="flex h-full items-center justify-center text-muted-foreground">
              Chưa kết nối được Backend. Hãy chạy <code className="ml-1 rounded bg-muted px-1">npm run start:dev</code> ở thư mục backend.
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-10">
                    <input type="checkbox" />
                  </TableHead>
                  <TableHead>Tên khách hàng</TableHead>
                  <TableHead>Quốc gia</TableHead>
                  <TableHead>Số điện thoại</TableHead>
                  <TableHead>Ngày tạo</TableHead>
                  <TableHead>Nhãn sản phẩm</TableHead>
                  <TableHead>Kênh marketing</TableHead>
                  <TableHead>Nhân viên marketing</TableHead>
                  <TableHead>Đội nhóm marketing</TableHead>
                  <TableHead>Chi nhánh</TableHead>
                  <TableHead>Loại khách hàng</TableHead>
                  <TableHead>Khách hàng</TableHead>
                  <TableHead>Lỗi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.items.map((row) => (
                  <TableRow key={row.id}>
                    <TableCell>
                      <input type="checkbox" />
                    </TableCell>
                    <TableCell className="font-medium">
                      <Link href={`/tiep-thi/nhap-khach-hang/${row.id}`} className="hover:underline">
                        {row.name}
                      </Link>
                    </TableCell>
                    <TableCell>{row.country?.name ?? '—'}</TableCell>
                    <TableCell>{row.phone ?? '—'}</TableCell>
                    <TableCell className="whitespace-nowrap">{formatDate(row.createdAt)}</TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {row.productTags.map((t) => (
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
                    <TableCell>{row.channel?.name ?? '—'}</TableCell>
                    <TableCell>{row.assignee?.name ?? '—'}</TableCell>
                    <TableCell>{row.team?.name ?? '—'}</TableCell>
                    <TableCell>{row.branch?.name ?? '—'}</TableCell>
                    <TableCell>{row.customerType?.name ?? '—'}</TableCell>
                    <TableCell>—</TableCell>
                    <TableCell>
                      {row.errorMessage ? (
                        <Badge variant="destructive">{row.errorMessage}</Badge>
                      ) : (
                        '—'
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </div>
      </div>
    </>
  );
}
