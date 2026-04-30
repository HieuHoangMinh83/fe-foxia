import { Topbar } from '@/components/layout/topbar';
import { Endpoints } from '@/lib/api';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { formatVnd } from '@/lib/utils';

export default async function TonKho() {
  const data = await Endpoints.products.list().catch(() => null);
  return (
    <>
      <Topbar breadcrumb={[{ label: 'Operation' }, { label: 'Tồn kho' }]} />
      <div className="flex-1 overflow-auto p-4">
        <div className="rounded-lg border bg-white">
          <Table>
            <TableHeader><TableRow><TableHead>SKU</TableHead><TableHead>Sản phẩm</TableHead><TableHead>Đơn vị</TableHead><TableHead className="text-right">Giá bán</TableHead><TableHead className="text-right">Giá vốn</TableHead><TableHead>Tồn kho</TableHead></TableRow></TableHeader>
            <TableBody>
              {(data?.items ?? []).map((p: any) => {
                const totalQty = (p.stocks ?? []).reduce((s: number, st: any) => s + st.qty, 0);
                return (
                  <TableRow key={p.id}>
                    <TableCell className="font-mono text-xs">{p.sku}</TableCell>
                    <TableCell className="font-medium">{p.name}</TableCell>
                    <TableCell>{p.unit ?? '—'}</TableCell>
                    <TableCell className="text-right">{formatVnd(p.basePrice)}</TableCell>
                    <TableCell className="text-right">{formatVnd(p.costPrice)}</TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <span className="font-semibold">{totalQty}</span>
                        <span className="ml-2 text-xs text-muted-foreground">
                          ({(p.stocks ?? []).map((st: any) => `${st.warehouse.name}: ${st.qty}`).join(' · ')})
                        </span>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </div>
    </>
  );
}
