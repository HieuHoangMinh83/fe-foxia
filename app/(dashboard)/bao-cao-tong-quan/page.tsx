'use client';

import { Topbar } from '@/components/layout/topbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Endpoints } from '@/lib/api';
import { useEffect, useState } from 'react';
import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { formatVnd } from '@/lib/utils';

const STATUS_COLORS: Record<string, string> = {
  NEW: '#3b82f6',
  CONTACTING: '#8b5cf6',
  QUALIFIED: '#06b6d4',
  CONVERTED: '#10b981',
  LOST: '#94a3b8',
  ERROR: '#ef4444',
};

export default function BaoCaoTongQuan() {
  const [d, setD] = useState<any>(null);
  useEffect(() => { Endpoints.reports.overview().then(setD).catch(() => {}); }, []);

  return (
    <>
      <Topbar breadcrumb={[{ label: 'Báo cáo tổng quan' }]} />
      <div className="flex-1 overflow-auto p-4">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Card><CardContent className="pt-6"><Stat label="Tổng lead" value={d?.kpis?.totalLeads ?? 0} /></CardContent></Card>
          <Card><CardContent className="pt-6"><Stat label="Đã convert" value={d?.kpis?.leadsConverted ?? 0} /></CardContent></Card>
          <Card><CardContent className="pt-6"><Stat label="Conversion rate" value={`${(d?.kpis?.conversionRate ?? 0).toFixed(1)}%`} /></CardContent></Card>
          <Card><CardContent className="pt-6"><Stat label="Khách hàng" value={d?.kpis?.totalCustomers ?? 0} /></CardContent></Card>
          <Card><CardContent className="pt-6"><Stat label="Tổng số đơn" value={d?.kpis?.totalOrders ?? 0} /></CardContent></Card>
          <Card><CardContent className="pt-6"><Stat label="Tổng doanh thu" value={formatVnd(d?.kpis?.totalSpent ?? 0)} /></CardContent></Card>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader><CardTitle>Lead theo trạng thái</CardTitle></CardHeader>
            <CardContent style={{ height: 320 }}>
              <ResponsiveContainer>
                <PieChart>
                  <Tooltip />
                  <Pie data={d?.byStatus ?? []} dataKey="count" nameKey="status" cx="50%" cy="50%" outerRadius={100} label>
                    {(d?.byStatus ?? []).map((s: any, i: number) => (
                      <Cell key={i} fill={STATUS_COLORS[s.status] ?? '#888'} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Lead theo đội nhóm</CardTitle></CardHeader>
            <CardContent style={{ height: 320 }}>
              <ResponsiveContainer>
                <BarChart data={d?.byTeam ?? []}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="teamName" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="count" fill="#F97316" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}

function Stat({ label, value }: { label: string; value: any }) {
  return (
    <>
      <div className="text-sm text-muted-foreground">{label}</div>
      <div className="mt-1 text-2xl font-bold">{value}</div>
    </>
  );
}
