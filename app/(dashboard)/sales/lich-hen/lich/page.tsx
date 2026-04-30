'use client';

import { Topbar } from '@/components/layout/topbar';
import { Endpoints } from '@/lib/api';
import { useEffect, useMemo, useState } from 'react';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function CalendarPage() {
  const [appts, setAppts] = useState<any[]>([]);
  const [cursor, setCursor] = useState(new Date());

  useEffect(() => {
    Endpoints.appointments.list().then((d) => setAppts(d.items)).catch(() => {});
  }, []);

  const grid = useMemo(() => {
    const first = new Date(cursor.getFullYear(), cursor.getMonth(), 1);
    const startDay = (first.getDay() + 6) % 7; // Mon-first
    const start = new Date(first); start.setDate(first.getDate() - startDay);
    return Array.from({ length: 42 }, (_, i) => {
      const d = new Date(start); d.setDate(start.getDate() + i);
      return d;
    });
  }, [cursor]);

  function apptsOn(d: Date) {
    return appts.filter((a) => {
      const x = new Date(a.startAt);
      return x.toDateString() === d.toDateString();
    });
  }

  return (
    <>
      <Topbar breadcrumb={[{ label: 'Sales' }, { label: 'Lịch hẹn', href: '/sales/lich-hen' }, { label: 'Lịch' }]} />
      <div className="flex-1 overflow-auto p-4">
        <div className="mb-3 flex items-center gap-2">
          <Button size="icon" variant="outline" onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() - 1, 1))}><ChevronLeft className="h-4 w-4" /></Button>
          <h2 className="text-lg font-semibold">{cursor.toLocaleString('vi-VN', { month: 'long', year: 'numeric' })}</h2>
          <Button size="icon" variant="outline" onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1))}><ChevronRight className="h-4 w-4" /></Button>
          <Button variant="outline" size="sm" onClick={() => setCursor(new Date())}>Hôm nay</Button>
        </div>
        <div className="grid grid-cols-7 gap-px overflow-hidden rounded-lg border bg-border">
          {['T2','T3','T4','T5','T6','T7','CN'].map((d) => (
            <div key={d} className="bg-muted px-2 py-1 text-xs font-semibold text-muted-foreground">{d}</div>
          ))}
          {grid.map((d) => {
            const inMonth = d.getMonth() === cursor.getMonth();
            const today = d.toDateString() === new Date().toDateString();
            const list = apptsOn(d);
            return (
              <div key={d.toISOString()} className={cn('min-h-[100px] bg-white p-1 text-xs', !inMonth && 'bg-muted/30 text-muted-foreground', today && 'ring-2 ring-foxia-orange ring-inset')}>
                <div className="px-1 font-medium">{d.getDate()}</div>
                {list.map((a) => (
                  <div key={a.id} className="mt-1 truncate rounded bg-orange-100 px-1 text-[10px] text-foxia-orange" title={a.title}>
                    {new Date(a.startAt).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })} {a.title}
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
