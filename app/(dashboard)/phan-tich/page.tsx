import { StubPage } from '@/components/layout/stub-page';
export default function Page() {
  return (
    <StubPage
      title="Phân tích"
      breadcrumb={[{ label: 'Phân tích' }]}
      description="Cohort, retention, LTV. Aggregations dựa trên Customer + Order. Hiện đang dùng /reports/bi và /reports/overview."
    />
  );
}
