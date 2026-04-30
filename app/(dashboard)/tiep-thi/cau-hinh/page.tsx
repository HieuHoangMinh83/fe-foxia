'use client';

import { Topbar } from '@/components/layout/topbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useEffect, useState } from 'react';
import { Pencil, Trash2 } from 'lucide-react';

const API = process.env.NEXT_PUBLIC_API_URL;

type Resource = { path: string; label: string; fields: { key: string; label: string; type?: string }[] };

const RESOURCES: Resource[] = [
  { path: 'marketing-channels', label: 'Kênh marketing', fields: [{ key: 'name', label: 'Tên' }, { key: 'code', label: 'Code' }, { key: 'color', label: 'Màu', type: 'color' }] },
  { path: 'product-tags',       label: 'Nhãn sản phẩm', fields: [{ key: 'name', label: 'Tên' }, { key: 'color', label: 'Màu', type: 'color' }] },
  { path: 'marketing-teams',    label: 'Đội nhóm',      fields: [{ key: 'name', label: 'Tên' }] },
  { path: 'branches',           label: 'Chi nhánh',     fields: [{ key: 'name', label: 'Tên' }, { key: 'code', label: 'Code' }, { key: 'address', label: 'Địa chỉ' }, { key: 'phone', label: 'SĐT' }, { key: 'email', label: 'Email' }, { key: 'taxCode', label: 'MST' }] },
];

export default function CauHinhPage() {
  return (
    <>
      <Topbar breadcrumb={[{ label: 'Tiếp thị', href: '/tiep-thi' }, { label: 'Cấu hình' }]} />
      <div className="flex-1 overflow-auto p-4">
        <div className="grid gap-4 md:grid-cols-2">
          {RESOURCES.map((r) => <ResourcePanel key={r.path} resource={r} />)}
        </div>
      </div>
    </>
  );
}

function ResourcePanel({ resource }: { resource: Resource }) {
  const [items, setItems] = useState<any[]>([]);
  const [editing, setEditing] = useState<any>(null);

  async function refresh() {
    const r = await fetch(`${API}/${resource.path}`);
    const d = await r.json();
    setItems(d.items ?? []);
  }
  useEffect(() => { refresh(); /* eslint-disable-next-line */ }, []);

  async function save(form: any) {
    const url = form.id ? `${API}/${resource.path}/${form.id}` : `${API}/${resource.path}`;
    const method = form.id ? 'PATCH' : 'POST';
    const { id, ...body } = form;
    await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    setEditing(null); refresh();
  }
  async function remove(id: string) {
    if (!confirm('Xoá?')) return;
    await fetch(`${API}/${resource.path}/${id}`, { method: 'DELETE' });
    refresh();
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>{resource.label}</CardTitle>
          <Button size="sm" className="bg-foxia-orange hover:bg-foxia-orange-dark" onClick={() => setEditing({})}>+ Thêm</Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-1 text-sm">
        {items.map((it) => (
          <div key={it.id} className="flex items-center justify-between rounded-md border px-3 py-1.5 hover:bg-muted/50">
            <div className="flex items-center gap-2">
              {it.color && <span className="h-3 w-3 rounded-full" style={{ background: it.color }} />}
              <span className="font-medium">{it.name}</span>
              {it.code && <Badge variant="outline" className="font-mono text-xs">{it.code}</Badge>}
            </div>
            <div className="flex gap-1">
              <Button size="icon" variant="ghost" onClick={() => setEditing(it)}><Pencil className="h-3 w-3" /></Button>
              <Button size="icon" variant="ghost" onClick={() => remove(it.id)}><Trash2 className="h-3 w-3" /></Button>
            </div>
          </div>
        ))}
        {items.length === 0 && <div className="py-4 text-center text-muted-foreground">Chưa có dữ liệu</div>}
      </CardContent>

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="w-full max-w-md rounded-lg bg-white p-5 shadow-xl">
            <h2 className="mb-3 text-lg font-semibold">{editing.id ? 'Sửa' : 'Tạo'} {resource.label.toLowerCase()}</h2>
            <div className="space-y-2">
              {resource.fields.map((f) => (
                <label key={f.key} className="block">
                  <span className="mb-1 block text-xs uppercase text-muted-foreground">{f.label}</span>
                  <Input type={f.type ?? 'text'} value={editing[f.key] ?? ''} onChange={(e) => setEditing({ ...editing, [f.key]: e.target.value })} />
                </label>
              ))}
            </div>
            <div className="mt-4 flex justify-end gap-2">
              <Button variant="outline" onClick={() => setEditing(null)}>Huỷ</Button>
              <Button className="bg-foxia-orange hover:bg-foxia-orange-dark" onClick={() => save(editing)}>Lưu</Button>
            </div>
          </div>
        </div>
      )}
    </Card>
  );
}
