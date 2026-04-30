'use client';

import { Topbar } from '@/components/layout/topbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Endpoints } from '@/lib/api';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function NewLeadPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: '', phone: '', email: '', address: '' });
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await Endpoints.customerInputs.create(form);
      router.push(`/tiep-thi/nhap-khach-hang/${res.id}`);
    } catch (err: any) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Topbar
        breadcrumb={[
          { label: 'Tiếp thị', href: '/tiep-thi' },
          { label: 'Nhập khách hàng', href: '/tiep-thi/nhap-khach-hang' },
          { label: 'Tạo mới' },
        ]}
      />
      <div className="overflow-auto p-4">
        <Card className="max-w-2xl">
          <CardHeader>
            <CardTitle>Lead mới</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-4" onSubmit={submit}>
              <Field label="Tên khách hàng *">
                <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              </Field>
              <Field label="Số điện thoại">
                <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              </Field>
              <Field label="Email">
                <Input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </Field>
              <Field label="Địa chỉ">
                <Input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
              </Field>
              <div className="flex gap-2">
                <Button type="submit" disabled={loading} className="bg-foxia-orange hover:bg-foxia-orange-dark">
                  {loading ? 'Đang lưu…' : 'Lưu'}
                </Button>
                <Button type="button" variant="outline" onClick={() => router.back()}>
                  Huỷ
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium">{label}</span>
      {children}
    </label>
  );
}
