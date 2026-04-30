'use client';
import { Topbar } from '@/components/layout/topbar';
import { Endpoints } from '@/lib/api';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useEffect, useState } from 'react';
import { Pencil, Trash2 } from 'lucide-react';

export default function NguonKhachHang() {
  const [items, setItems] = useState<any[]>([]);
  const [channels, setChannels] = useState<any[]>([]);
  const [editing, setEditing] = useState<any>(null);

  async function refresh() {
    const d = await Endpoints.sources.list().catch(() => ({ items: [] } as any));
    setItems(d.items);
  }
  useEffect(() => {
    refresh();
    Endpoints.channels.list().then((d) => setChannels(d.items)).catch(() => {});
  }, []);

  async function save(form: any) {
    if (form.id) {
      await fetch(`${process.env.NEXT_PUBLIC_API_URL}/customer-sources/${form.id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
    } else {
      await fetch(`${process.env.NEXT_PUBLIC_API_URL}/customer-sources`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
    }
    setEditing(null); refresh();
  }
  async function remove(id: string) {
    if (!confirm('Xoá nguồn này?')) return;
    await fetch(`${process.env.NEXT_PUBLIC_API_URL}/customer-sources/${id}`, { method: 'DELETE' });
    refresh();
  }

  return (
    <>
      <Topbar breadcrumb={[{ label: 'Tiếp thị', href: '/tiep-thi' }, { label: 'Nguồn khách hàng' }]} />
      <div className="flex-1 overflow-auto p-3">
        <div className="flex items-center gap-3 rounded-t-lg border-b bg-white px-4 py-3">
          <Button onClick={() => setEditing({ name: '', utmSource: '', utmMedium: '', utmCampaign: '' })} className="bg-foxia-orange hover:bg-foxia-orange-dark">Mới</Button>
          <div className="font-semibold">Nguồn khách hàng</div>
        </div>
        <div className="rounded-b-lg bg-white">
          <Table>
            <TableHeader><TableRow><TableHead>Tên nguồn</TableHead><TableHead>Kênh</TableHead><TableHead>UTM Source</TableHead><TableHead>UTM Medium</TableHead><TableHead>UTM Campaign</TableHead><TableHead className="w-24"></TableHead></TableRow></TableHeader>
            <TableBody>
              {items.map((s) => (
                <TableRow key={s.id}>
                  <TableCell className="font-medium">{s.name}</TableCell>
                  <TableCell>{s.channel?.name ?? '—'}</TableCell>
                  <TableCell>{s.utmSource ?? '—'}</TableCell>
                  <TableCell>{s.utmMedium ?? '—'}</TableCell>
                  <TableCell>{s.utmCampaign ?? '—'}</TableCell>
                  <TableCell className="flex gap-1">
                    <Button size="icon" variant="ghost" onClick={() => setEditing(s)}><Pencil className="h-4 w-4" /></Button>
                    <Button size="icon" variant="ghost" onClick={() => remove(s.id)}><Trash2 className="h-4 w-4" /></Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="w-full max-w-md rounded-lg bg-white p-5 shadow-xl">
            <h2 className="mb-3 text-lg font-semibold">{editing.id ? 'Sửa' : 'Tạo'} nguồn</h2>
            <div className="space-y-3 text-sm">
              <Field label="Tên *"><Input value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} /></Field>
              <Field label="Kênh">
                <select className="h-9 w-full rounded-md border px-2 text-sm" value={editing.channelId ?? ''} onChange={(e) => setEditing({ ...editing, channelId: e.target.value || undefined })}>
                  <option value="">—</option>
                  {channels.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </Field>
              <Field label="UTM Source"><Input value={editing.utmSource ?? ''} onChange={(e) => setEditing({ ...editing, utmSource: e.target.value })} /></Field>
              <Field label="UTM Medium"><Input value={editing.utmMedium ?? ''} onChange={(e) => setEditing({ ...editing, utmMedium: e.target.value })} /></Field>
              <Field label="UTM Campaign"><Input value={editing.utmCampaign ?? ''} onChange={(e) => setEditing({ ...editing, utmCampaign: e.target.value })} /></Field>
            </div>
            <div className="mt-4 flex justify-end gap-2">
              <Button variant="outline" onClick={() => setEditing(null)}>Huỷ</Button>
              <Button className="bg-foxia-orange hover:bg-foxia-orange-dark" onClick={() => save(editing)}>Lưu</Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function Field({ label, children }: any) {
  return <label className="block"><span className="mb-1 block text-xs font-medium uppercase text-muted-foreground">{label}</span>{children}</label>;
}
