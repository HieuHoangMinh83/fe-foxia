'use client';
import { Topbar } from '@/components/layout/topbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Endpoints } from '@/lib/api';
import { useState } from 'react';
import { formatVnd } from '@/lib/utils';

export default function MaVach() {
  const [code, setCode] = useState('');
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string>('');

  async function lookup(e: React.FormEvent) {
    e.preventDefault();
    setError(''); setResult(null);
    try { setResult(await Endpoints.products.byBarcode(code)); }
    catch (err: any) { setError(err.message ?? 'Không tìm thấy'); }
  }

  return (
    <>
      <Topbar breadcrumb={[{ label: 'Operation' }, { label: 'Mã vạch' }]} />
      <div className="overflow-auto p-4">
        <Card className="max-w-xl">
          <CardHeader><CardTitle>Quét / Tra mã vạch</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <form className="flex gap-2" onSubmit={lookup}>
              <Input placeholder="Nhập / quét mã vạch (ví dụ 8936001234001)" value={code} onChange={(e) => setCode(e.target.value)} autoFocus />
              <Button type="submit" className="bg-foxia-orange hover:bg-foxia-orange-dark">Tra</Button>
            </form>
            {error && <div className="rounded-md bg-rose-50 p-3 text-sm text-rose-700">{error}</div>}
            {result?.product && (
              <div className="rounded-md border p-4">
                <div className="text-lg font-semibold">{result.product.name}</div>
                <div className="font-mono text-xs text-muted-foreground">SKU: {result.product.sku}</div>
                <div className="mt-2 text-sm">Giá bán: <b>{formatVnd(result.product.basePrice)}</b></div>
                <div className="mt-2 text-sm">Tồn kho:</div>
                <ul className="text-sm">
                  {result.product.stocks.map((s: any) => <li key={s.id}>· {s.warehouse.name}: <b>{s.qty}</b></li>)}
                </ul>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </>
  );
}
