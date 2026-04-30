import { Endpoints } from '@/lib/api';
import { formatVnd, formatDate } from '@/lib/utils';
import { notFound } from 'next/navigation';

export default async function PrintInvoice({ params }: { params: { id: string } }) {
  const inv = await Endpoints.invoices.detail(params.id).catch(() => null);
  if (!inv) return notFound();

  return (
    <div className="mx-auto max-w-3xl bg-white p-10 print:p-0">
      <style>{`@media print { body { background: white !important; } .no-print { display: none !important; } }`}</style>
      <div className="no-print mb-6 flex items-center justify-between">
        <a href="/finance/hoa-don" className="text-sm text-foxia-orange hover:underline">← Về danh sách</a>
        <button onClick={undefined} className="rounded-md bg-foxia-orange px-4 py-2 text-sm text-white" id="print-btn">In hóa đơn</button>
      </div>
      <script dangerouslySetInnerHTML={{ __html: `document.getElementById('print-btn').onclick = () => window.print();` }} />

      <header className="mb-6 flex items-center justify-between border-b pb-4">
        <div>
          <div className="text-3xl font-extrabold text-foxia-orange">FOXIA</div>
          <div className="text-xs text-muted-foreground">Công ty Active life Global · MST 0301234567</div>
          <div className="text-xs text-muted-foreground">Số 1 Lê Duẩn, Q.1, TP.HCM · 0901234567</div>
        </div>
        <div className="text-right">
          <h1 className="text-2xl font-bold">HÓA ĐƠN</h1>
          <div className="text-sm font-mono">{inv.code}</div>
          <div className="text-xs text-muted-foreground">Ngày {formatDate(inv.issueDate)}</div>
        </div>
      </header>

      <section className="mb-6 grid grid-cols-2 gap-6 text-sm">
        <div>
          <div className="text-xs uppercase text-muted-foreground">Khách hàng</div>
          <div className="font-semibold">{inv.customer?.name ?? '—'}</div>
          <div>{inv.customer?.phone}</div>
          <div>{inv.customer?.email}</div>
          <div>{inv.customer?.address}</div>
        </div>
        <div className="text-right">
          <div className="text-xs uppercase text-muted-foreground">Đơn hàng</div>
          <div className="font-mono">{inv.order?.code ?? '—'}</div>
          <div className="mt-2 text-xs uppercase text-muted-foreground">Trạng thái</div>
          <div className={`inline-block rounded-full px-2 py-0.5 text-xs font-semibold ${inv.status === 'PAID' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>{inv.status}</div>
        </div>
      </section>

      <table className="mb-6 w-full text-sm">
        <thead className="border-b text-xs uppercase text-muted-foreground">
          <tr>
            <th className="py-2 text-left">Sản phẩm</th>
            <th className="py-2 text-right">SL</th>
            <th className="py-2 text-right">Đơn giá</th>
            <th className="py-2 text-right">Thành tiền</th>
          </tr>
        </thead>
        <tbody>
          {inv.order?.items?.map((it: any) => (
            <tr key={it.id} className="border-b">
              <td className="py-2">{it.product.name}</td>
              <td className="py-2 text-right">{it.qty}</td>
              <td className="py-2 text-right">{formatVnd(it.unitPrice)}</td>
              <td className="py-2 text-right">{formatVnd(it.total)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="ml-auto w-72 space-y-1 text-sm">
        <div className="flex justify-between"><span>Tạm tính</span><b>{formatVnd(inv.subtotal)}</b></div>
        <div className="flex justify-between"><span>Thuế</span><b>{formatVnd(inv.tax)}</b></div>
        <div className="flex justify-between border-t pt-1 text-lg"><span>Tổng</span><b className="text-foxia-orange">{formatVnd(inv.total)}</b></div>
        <div className="flex justify-between"><span>Đã thanh toán</span><b>{formatVnd(inv.paidAmount)}</b></div>
        <div className="flex justify-between text-rose-600"><span>Còn lại</span><b>{formatVnd(Number(inv.total) - Number(inv.paidAmount))}</b></div>
      </div>

      <footer className="mt-12 grid grid-cols-2 gap-6 text-center text-sm">
        <div><div className="text-xs text-muted-foreground">Người mua hàng</div><div className="mt-12 italic">(Ký, ghi rõ họ tên)</div></div>
        <div><div className="text-xs text-muted-foreground">Người bán hàng</div><div className="mt-12 italic">(Ký, ghi rõ họ tên)</div></div>
      </footer>
    </div>
  );
}
