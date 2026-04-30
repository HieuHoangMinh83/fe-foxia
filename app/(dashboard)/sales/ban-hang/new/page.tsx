'use client';
import { Topbar } from '@/components/layout/topbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Endpoints } from '@/lib/api';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { formatVnd } from '@/lib/utils';
import { Trash2 } from 'lucide-react';

export default function NewOrder() {
  const router = useRouter();
  const [customers, setCustomers] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [customerId, setCustomerId] = useState<string>('');
  const [items, setItems] = useState<{ productId: string; qty: number; unitPrice: number }[]>([]);

  useEffect(() => {
    Endpoints.customers.list({ pageSize: 100 }).then((d) => setCustomers(d.items));
    Endpoints.products.list().then((d) => setProducts(d.items));
  }, []);

  const subtotal = items.reduce((s, it) => s + it.qty * it.unitPrice, 0);

  function addItem() { setItems([...items, { productId: '', qty: 1, unitPrice: 0 }]); }
  function setItem(i: number, patch: any) {
    const copy = [...items]; copy[i] = { ...copy[i], ...patch };
    if (patch.productId) {
      const p = products.find((pr) => pr.id === patch.productId);
      if (p) copy[i].unitPrice = Number(p.basePrice);
    }
    setItems(copy);
  }
  function rmItem(i: number) { setItems(items.filter((_, j) => j !== i)); }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!customerId || items.length === 0) return alert('Chọn khách hàng và ít nhất 1 sản phẩm');
    await Endpoints.salesOrders.create({ customerId, items, channel: 'WEB' });
    router.push('/sales/ban-hang');
  }

  return (
    <>
      <Topbar breadcrumb={[{ label: 'Sales' }, { label: 'Bán hàng', href: '/sales/ban-hang' }, { label: 'Mới' }]} />
      <div className="overflow-auto p-4">
        <Card>
          <CardHeader><CardTitle>Đơn hàng mới</CardTitle></CardHeader>
          <CardContent>
            <form className="space-y-4" onSubmit={submit}>
              <label className="block">
                <span className="mb-1 block text-sm font-medium">Khách hàng</span>
                <select className="h-9 w-full rounded-md border px-2 text-sm" value={customerId} onChange={(e) => setCustomerId(e.target.value)} required>
                  <option value="">— chọn —</option>
                  {customers.map((c) => (<option key={c.id} value={c.id}>{c.name} · {c.phone}</option>))}
                </select>
              </label>
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-medium">Sản phẩm</span>
                  <Button type="button" variant="outline" size="sm" onClick={addItem}>+ Thêm dòng</Button>
                </div>
                <div className="space-y-2">
                  {items.map((it, i) => (
                    <div key={i} className="grid grid-cols-12 gap-2">
                      <select className="col-span-6 h-9 rounded-md border px-2 text-sm" value={it.productId} onChange={(e) => setItem(i, { productId: e.target.value })}>
                        <option value="">— chọn —</option>
                        {products.map((p) => (<option key={p.id} value={p.id}>{p.name}</option>))}
                      </select>
                      <Input className="col-span-2" type="number" value={it.qty} onChange={(e) => setItem(i, { qty: Number(e.target.value) })} />
                      <Input className="col-span-3" type="number" value={it.unitPrice} onChange={(e) => setItem(i, { unitPrice: Number(e.target.value) })} />
                      <Button type="button" variant="ghost" size="icon" onClick={() => rmItem(i)}><Trash2 className="h-4 w-4" /></Button>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-md bg-orange-50 p-3 text-right text-lg font-bold text-foxia-orange">
                Tạm tính: {formatVnd(subtotal)}
              </div>
              <Button type="submit" className="bg-foxia-orange hover:bg-foxia-orange-dark">Lưu đơn</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
