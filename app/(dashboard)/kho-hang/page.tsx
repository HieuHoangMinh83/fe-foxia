import { StubPage } from '@/components/layout/stub-page';
export default function Page() {
  return (
    <StubPage
      title="Kho hàng"
      breadcrumb={[{ label: 'Kho hàng' }]}
      description="Sản phẩm, tồn kho, nhập xuất. Sẽ mở rộng schema Product/Stock/Warehouse."
    />
  );
}
