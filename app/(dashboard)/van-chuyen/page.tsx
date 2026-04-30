import { StubPage } from '@/components/layout/stub-page';
export default function Page() {
  return (
    <StubPage
      title="Vận chuyển"
      breadcrumb={[{ label: 'Vận chuyển' }]}
      description="Quản lý vận đơn GHN/GHTK/Viettel Post/J&T. Tracking giao hàng → cập nhật Order.shippingStatus."
    />
  );
}
