import { Topbar } from '@/components/layout/topbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Endpoints } from '@/lib/api';
import { Badge } from '@/components/ui/badge';
import { formatDate } from '@/lib/utils';
import { notFound } from 'next/navigation';

export default async function LeadDetail({ params }: { params: { id: string } }) {
  const lead = await Endpoints.customerInputs.detail(params.id).catch(() => null);
  if (!lead) return notFound();

  return (
    <>
      <Topbar
        breadcrumb={[
          { label: 'Tiếp thị', href: '/tiep-thi' },
          { label: 'Nhập khách hàng', href: '/tiep-thi/nhap-khach-hang' },
          { label: lead.name },
        ]}
      />
      <div className="grid gap-4 overflow-auto p-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>{lead.name}</CardTitle>
            <div className="flex flex-wrap gap-1">
              <Badge variant={lead.status === 'CONVERTED' ? 'success' : 'warning'}>{lead.status}</Badge>
              {lead.productTags.map((t) => (
                <Badge
                  key={t.productTag.id}
                  variant="outline"
                  style={t.productTag.color ? { borderColor: t.productTag.color, color: t.productTag.color } : {}}
                >
                  {t.productTag.name}
                </Badge>
              ))}
            </div>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-y-3 text-sm">
            <Field label="Số điện thoại" value={lead.phone} />
            <Field label="Email" value={lead.email} />
            <Field label="Quốc gia" value={lead.country?.name} />
            <Field label="Ngày tạo" value={formatDate(lead.createdAt)} />
            <Field label="Kênh" value={lead.channel?.name} />
            <Field label="Nguồn" value={lead.source?.name} />
            <Field label="Loại KH" value={lead.customerType?.name} />
            <Field label="Chi nhánh" value={lead.branch?.name} />
            <Field label="Đội nhóm" value={lead.team?.name} />
            <Field label="Nhân viên" value={lead.assignee?.name} />
            {lead.errorMessage && <Field label="Lỗi" value={lead.errorMessage} />}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Thao tác</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p>Convert lead → khách hàng thật bằng API <code className="rounded bg-muted px-1">POST /customer-inputs/{params.id}/convert</code>.</p>
            <p>Cập nhật trạng thái: <code className="rounded bg-muted px-1">PATCH /customer-inputs/{params.id}</code> với <code>status</code>.</p>
          </CardContent>
        </Card>
      </div>
    </>
  );
}

function Field({ label, value }: { label: string; value?: any }) {
  return (
    <div>
      <div className="text-xs uppercase text-muted-foreground">{label}</div>
      <div className="font-medium">{value ?? '—'}</div>
    </div>
  );
}
