'use client';

import { Topbar } from '@/components/layout/topbar';
import { Endpoints } from '@/lib/api';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { cn, formatDate } from '@/lib/utils';

const COLS = [
  { key: 'NEW',         label: 'Mới',           color: 'bg-blue-100 text-blue-700' },
  { key: 'CONTACTING',  label: 'Đang liên hệ',  color: 'bg-violet-100 text-violet-700' },
  { key: 'QUALIFIED',   label: 'Đủ điều kiện',  color: 'bg-cyan-100 text-cyan-700' },
  { key: 'CONVERTED',   label: 'Đã chốt',       color: 'bg-emerald-100 text-emerald-700' },
  { key: 'LOST',        label: 'Mất',           color: 'bg-slate-100 text-slate-700' },
  { key: 'ERROR',       label: 'Lỗi',           color: 'bg-rose-100 text-rose-700' },
];

export default function KanbanPage() {
  const [items, setItems] = useState<any[]>([]);
  const [draggingId, setDraggingId] = useState<string | null>(null);

  async function refresh() {
    const d = await Endpoints.customerInputs.list({ pageSize: 200 }).catch(() => ({ items: [] } as any));
    setItems(d.items);
  }
  useEffect(() => { refresh(); }, []);

  async function moveTo(id: string, status: string) {
    await Endpoints.customerInputs.update(id, { status });
    refresh();
  }

  return (
    <>
      <Topbar breadcrumb={[{ label: 'Tiếp thị', href: '/tiep-thi' }, { label: 'Nhập khách hàng', href: '/tiep-thi/nhap-khach-hang' }, { label: 'Kanban' }]} />
      <div className="flex flex-1 gap-3 overflow-x-auto p-4">
        {COLS.map((col) => {
          const list = items.filter((i) => i.status === col.key);
          return (
            <div
              key={col.key}
              className="flex w-72 shrink-0 flex-col gap-2 rounded-lg bg-muted/40 p-2"
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => draggingId && moveTo(draggingId, col.key)}
            >
              <div className="flex items-center justify-between px-2">
                <span className={cn('rounded px-2 py-0.5 text-xs font-semibold', col.color)}>{col.label}</span>
                <span className="text-xs text-muted-foreground">{list.length}</span>
              </div>
              {list.map((it) => (
                <div
                  key={it.id}
                  draggable
                  onDragStart={() => setDraggingId(it.id)}
                  onDragEnd={() => setDraggingId(null)}
                  className="cursor-move rounded-md border bg-white p-2 text-sm shadow-sm hover:shadow-md"
                >
                  <Link href={`/tiep-thi/nhap-khach-hang/${it.id}`} className="font-medium hover:underline">{it.name}</Link>
                  <div className="text-xs text-muted-foreground">{it.phone}</div>
                  <div className="mt-1 flex flex-wrap gap-1">
                    {it.productTags.map((t: any) => (
                      <Badge key={t.productTag.id} variant="outline" style={t.productTag.color ? { borderColor: t.productTag.color, color: t.productTag.color } : {}}>{t.productTag.name}</Badge>
                    ))}
                  </div>
                  <div className="mt-1 text-[10px] text-muted-foreground">{formatDate(it.createdAt)}</div>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </>
  );
}
