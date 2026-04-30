import { StubPage } from '@/components/layout/stub-page';
export default function Page() {
  return (
    <StubPage
      title="Bán hàng"
      breadcrumb={[{ label: 'Bán hàng' }]}
      description="Đơn hàng, báo giá, hợp đồng. Sẽ mở rộng schema Order/OrderItem khi cần."
    />
  );
}
