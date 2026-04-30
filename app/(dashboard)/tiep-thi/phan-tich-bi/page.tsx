'use client';

import { Topbar } from '@/components/layout/topbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Endpoints } from '@/lib/api';
import { useEffect, useState } from 'react';
import { Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

export default function BIPage() {
  const [data, setData] = useState<any>(null);
  const [overview, setOverview] = useState<any>(null);

  useEffect(() => {
    Endpoints.reports.bi().then(setData).catch(() => {});
    Endpoints.reports.overview().then(setOverview).catch(() => {});
  }, []);

  return (
    <>
      <Topbar breadcrumb={[{ label: 'Tiếp thị', href: '/tiep-thi' }, { label: 'Phân tích chuyên sâu (BI)' }]} />
      <div className="flex-1 overflow-auto p-4">
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Phễu chuyển đổi (30 ngày)</CardTitle>
            </CardHeader>
            <CardContent style={{ height: 300 }}>
              <ResponsiveContainer>
                <BarChart data={data?.funnel ?? []}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="stage" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="count" fill="#F97316" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Lead theo ngày</CardTitle>
            </CardHeader>
            <CardContent style={{ height: 300 }}>
              <ResponsiveContainer>
                <LineChart data={data?.series ?? []}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line dataKey="count" stroke="#F97316" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle>Lead theo kênh marketing</CardTitle>
            </CardHeader>
            <CardContent style={{ height: 300 }}>
              <ResponsiveContainer>
                <BarChart data={overview?.byChannel ?? []}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="channelName" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="count">
                    {(overview?.byChannel ?? []).map((c: any, i: number) => (
                      <Cell key={i} fill={c.color ?? '#F97316'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
