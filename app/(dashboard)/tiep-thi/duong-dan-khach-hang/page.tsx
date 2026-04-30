'use client';

import { Topbar } from '@/components/layout/topbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';

const API = process.env.NEXT_PUBLIC_API_URL;

export default function DuongDanPage() {
  const [items, setItems] = useState<any[]>([]);
  const [editing, setEditing] = useState<any>(null);

  async function refresh() {
    const d = await fetch(`${API}/customer-paths`).then((r) => r.json()).catch(() => ({ items: [] }));
    setItems(d.items ?? []);
  }
  useEffect(() => { refresh(); }, []);

  async function save() {
    const { id, ...body } = editing;
    const url = id ? `${API}/customer-paths/${id}` : `${API}/customer-paths`;
    const method = id ? 'PATCH' : 'POST';
    await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    setEditing(null); refresh();
  }
  async function remove(id: string) {
    if (!confirm('Xoá đường dẫn?')) return;
    await fetch(`${API}/customer-paths/${id}`, { method: 'DELETE' });
    refresh();
  }

  return (
    <>
      <Topbar breadcrumb={[{ label: 'Tiếp thị', href: '/tiep-thi' }, { label: 'Đường dẫn khách hàng' }]} />
      <div className="flex-1 overflow-auto p-4">
        <div className="mb-3"><Button onClick={() => setEditing({ name: '', description: '', steps: [{ step: 1, name: 'Bước 1', color: '#f59e0b' }] })} className="bg-foxia-orange hover:bg-foxia-orange-dark"><Plus className="mr-1 h-4 w-4" /> Mới</Button></div>
        <div className="grid gap-4 md:grid-cols-2">
          {items.map((p) => (
            <Card key={p.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle>{p.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">{p.description}</p>
                  </div>
                  <div className="flex gap-1">
                    <Button size="icon" variant="ghost" onClick={() => setEditing(p)}><Pencil className="h-4 w-4" /></Button>
                    <Button size="icon" variant="ghost" onClick={() => remove(p.id)}><Trash2 className="h-4 w-4" /></Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap items-center gap-2">
                  {(p.steps ?? []).map((s: any, i: number) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className="rounded-full px-3 py-1 text-xs font-medium text-white" style={{ backgroundColor: s.color ?? '#888' }}>{s.step}. {s.name}</div>
                      {i < p.steps.length - 1 && <span className="text-muted-foreground">→</span>}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-2xl rounded-lg bg-white p-5 shadow-xl">
            <h2 className="mb-3 text-lg font-semibold">{editing.id ? 'Sửa' : 'Tạo'} đường dẫn</h2>
            <div className="space-y-3">
              <Field label="Tên *"><Input value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} /></Field>
              <Field label="Mô tả"><Input value={editing.description ?? ''} onChange={(e) => setEditing({ ...editing, description: e.target.value })} /></Field>
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs uppercase text-muted-foreground">Các bước</span>
                  <Button size="sm" variant="outline" onClick={() => setEditing({ ...editing, steps: [...(editing.steps ?? []), { step: (editing.steps?.length ?? 0) + 1, name: 'Bước mới', color: '#3b82f6' }] })}><Plus className="mr-1 h-3 w-3" /> Thêm bước</Button>
                </div>
                <div className="space-y-2">
                  {(editing.steps ?? []).map((s: any, i: number) => (
                    <div key={i} className="flex items-center gap-2">
                      <Input className="w-16" type="number" value={s.step} onChange={(e) => {
                        const steps = [...editing.steps]; steps[i] = { ...s, step: Number(e.target.value) }; setEditing({ ...editing, steps });
                      }} />
                      <Input className="flex-1" value={s.name} onChange={(e) => {
                        const steps = [...editing.steps]; steps[i] = { ...s, name: e.target.value }; setEditing({ ...editing, steps });
                      }} />
                      <Input className="w-16" type="color" value={s.color} onChange={(e) => {
                        const steps = [...editing.steps]; steps[i] = { ...s, color: e.target.value }; setEditing({ ...editing, steps });
                      }} />
                      <Button size="icon" variant="ghost" onClick={() => setEditing({ ...editing, steps: editing.steps.filter((_: any, j: number) => j !== i) })}><Trash2 className="h-3 w-3" /></Button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-4 flex justify-end gap-2">
              <Button variant="outline" onClick={() => setEditing(null)}>Huỷ</Button>
              <Button className="bg-foxia-orange hover:bg-foxia-orange-dark" onClick={save}>Lưu</Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function Field({ label, children }: any) {
  return <label className="block"><span className="mb-1 block text-xs uppercase text-muted-foreground">{label}</span>{children}</label>;
}
