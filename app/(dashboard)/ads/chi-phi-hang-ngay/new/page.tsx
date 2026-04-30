'use client';

import { Topbar } from '@/components/layout/topbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Endpoints } from '@/lib/api';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function NewAdCost() {
  const router = useRouter();
  const [accounts, setAccounts] = useState<any[]>([]);
  const [campaigns, setCampaigns] = useState<any[]>([]);
  const [form, setForm] = useState<any>({
    date: new Date().toISOString().slice(0, 10),
    cost: 0, serviceFeePct: 10, serviceFee: 0, taxPct: 5, tax: 0, extraFeePct: 2, extraFee: 0,
  });

  useEffect(() => {
    Endpoints.adAccounts.list().then((d) => setAccounts(d.items));
    Endpoints.campaigns.list().then((d) => setCampaigns(d.items));
  }, []);

  const total = Number(form.cost) + Number(form.serviceFee) + Number(form.tax) + Number(form.extraFee);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    await Endpoints.adDailyCosts.create({ ...form, total });
    router.push('/ads/chi-phi-hang-ngay');
  }

  return (
    <>
      <Topbar breadcrumb={[{ label: 'Ads', href: '/ads' }, { label: 'Chi phí quảng cáo hàng ngày', href: '/ads/chi-phi-hang-ngay' }, { label: 'Mới' }]} />
      <div className="overflow-auto p-4">
        <Card className="max-w-3xl">
          <CardHeader><CardTitle>Bản ghi chi phí mới</CardTitle></CardHeader>
          <CardContent>
            <form className="grid grid-cols-2 gap-4" onSubmit={submit}>
              <Field label="Ngày chi phí *">
                <Input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required />
              </Field>
              <Field label="Tài khoản QC">
                <select className="h-9 w-full rounded-md border px-2 text-sm" value={form.adAccountId ?? ''} onChange={(e) => setForm({ ...form, adAccountId: e.target.value || undefined })}>
                  <option value="">—</option>
                  {accounts.map((a) => (<option key={a.id} value={a.id}>{a.name}</option>))}
                </select>
              </Field>
              <Field label="Chiến dịch">
                <select className="h-9 w-full rounded-md border px-2 text-sm" value={form.campaignId ?? ''} onChange={(e) => setForm({ ...form, campaignId: e.target.value || undefined })}>
                  <option value="">—</option>
                  {campaigns.map((c) => (<option key={c.id} value={c.id}>{c.name}</option>))}
                </select>
              </Field>
              <Field label="Chi phí *">
                <Input type="number" value={form.cost} onChange={(e) => setForm({ ...form, cost: Number(e.target.value) })} required />
              </Field>
              <Field label="% phí thuê"><Input type="number" value={form.serviceFeePct} onChange={(e) => setForm({ ...form, serviceFeePct: Number(e.target.value) })} /></Field>
              <Field label="Phí thuê"><Input type="number" value={form.serviceFee} onChange={(e) => setForm({ ...form, serviceFee: Number(e.target.value) })} /></Field>
              <Field label="% thuế"><Input type="number" value={form.taxPct} onChange={(e) => setForm({ ...form, taxPct: Number(e.target.value) })} /></Field>
              <Field label="Thuế"><Input type="number" value={form.tax} onChange={(e) => setForm({ ...form, tax: Number(e.target.value) })} /></Field>
              <Field label="% phí phát sinh"><Input type="number" value={form.extraFeePct} onChange={(e) => setForm({ ...form, extraFeePct: Number(e.target.value) })} /></Field>
              <Field label="Phí phát sinh"><Input type="number" value={form.extraFee} onChange={(e) => setForm({ ...form, extraFee: Number(e.target.value) })} /></Field>
              <div className="col-span-2 rounded-md bg-orange-50 p-3 text-right text-lg font-bold text-foxia-orange">
                Tổng: {total.toLocaleString('vi-VN')} đ
              </div>
              <div className="col-span-2 flex gap-2">
                <Button type="submit" className="bg-foxia-orange hover:bg-foxia-orange-dark">Lưu</Button>
                <Button type="button" variant="outline" onClick={() => router.back()}>Huỷ</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="block"><span className="mb-1 block text-sm font-medium">{label}</span>{children}</label>;
}
