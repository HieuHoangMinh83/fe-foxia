import { Topbar } from '@/components/layout/topbar';
import { Endpoints } from '@/lib/api';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { formatVnd } from '@/lib/utils';

export default async function ChiPhiHangNgay() {
  const data = await Endpoints.adDailyCosts.list().catch(() => null);
  return (
    <>
      <Topbar breadcrumb={[{ label: 'Ads', href: '/ads' }, { label: 'Chi phí quảng cáo hàng ngày' }]} />
      <div className="flex-1 overflow-auto p-3">
        <div className="flex items-center gap-3 rounded-t-lg border-b bg-white px-4 py-3">
          <Button asChild className="bg-foxia-orange hover:bg-foxia-orange-dark"><Link href="/ads/chi-phi-hang-ngay/new">Mới</Link></Button>
          <div className="font-semibold">Chi phí quảng cáo hàng ngày</div>
          <div className="ml-auto text-xs text-muted-foreground">{data ? `${data.total} bản ghi` : '—'}</div>
        </div>
        <div className="overflow-auto rounded-b-lg bg-white">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Ngày chi phí</TableHead>
                <TableHead>Kết nối tài khoản QC</TableHead>
                <TableHead>Bài quảng cáo</TableHead>
                <TableHead>Chiến dịch</TableHead>
                <TableHead>Nguồn khách hàng</TableHead>
                <TableHead className="text-right">Chi phí</TableHead>
                <TableHead className="text-right">% Phí thuê</TableHead>
                <TableHead className="text-right">Phí thuê</TableHead>
                <TableHead className="text-right">% Thuế</TableHead>
                <TableHead className="text-right">Thuế</TableHead>
                <TableHead className="text-right">% Phí phát sinh</TableHead>
                <TableHead className="text-right">Phí phát sinh</TableHead>
                <TableHead className="text-right">Tổng</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {(data?.items ?? []).map((r: any) => (
                <TableRow key={r.id}>
                  <TableCell>{new Date(r.date).toLocaleDateString('vi-VN')}</TableCell>
                  <TableCell>{r.adAccount?.name ?? '—'}</TableCell>
                  <TableCell>{r.ad?.name ?? '—'}</TableCell>
                  <TableCell>{r.campaign?.name ?? '—'}</TableCell>
                  <TableCell>{r.source?.name ?? '—'}</TableCell>
                  <TableCell className="text-right">{formatVnd(r.cost)}</TableCell>
                  <TableCell className="text-right">{r.serviceFeePct}%</TableCell>
                  <TableCell className="text-right">{formatVnd(r.serviceFee)}</TableCell>
                  <TableCell className="text-right">{r.taxPct}%</TableCell>
                  <TableCell className="text-right">{formatVnd(r.tax)}</TableCell>
                  <TableCell className="text-right">{r.extraFeePct}%</TableCell>
                  <TableCell className="text-right">{formatVnd(r.extraFee)}</TableCell>
                  <TableCell className="text-right font-semibold">{formatVnd(r.total)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </>
  );
}
