'use client';

import { Topbar } from '@/components/layout/topbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Endpoints } from '@/lib/api';
import { useEffect, useState } from 'react';
import { formatVnd } from '@/lib/utils';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

export default function BaoCaoAds() {
  const [r, setR] = useState<any>(null);
  useEffect(() => { Endpoints.adDailyCosts.report().then(setR).catch(() => {}); }, []);
  const chart = r ? Object.entries(r.byCampaign).map(([campaign, total]) => ({ campaign, total })) : [];
  return (
    <>
      <Topbar breadcrumb={[{ label: 'Ads', href: '/ads' }, { label: 'Báo cáo' }]} />
      <div className="flex-1 overflow-auto p-4">
        <div className="grid gap-4 md:grid-cols-3">
          <Stat label="Tổng chi phí 30 ngày" value={formatVnd(r?.totalCost ?? 0)} />
          <Stat label="Tổng (đã gồm phí + thuế)" value={formatVnd(r?.totalAll ?? 0)} />
          <Stat label="Số bản ghi" value={r?.count ?? 0} />
        </div>
        <Card className="mt-6">
          <CardHeader><CardTitle>Chi phí theo chiến dịch</CardTitle></CardHeader>
          <CardContent style={{ height: 320 }}>
            <ResponsiveContainer>
              <BarChart data={chart}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="campaign" />
                <YAxis />
                <Tooltip formatter={(v: any) => formatVnd(v)} />
                <Bar dataKey="total" fill="#F97316" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
function Stat({ label, value }: any) {
  return <Card><CardContent className="pt-6"><div className="text-sm text-muted-foreground">{label}</div><div className="mt-1 text-2xl font-bold">{value}</div></CardContent></Card>;
}
