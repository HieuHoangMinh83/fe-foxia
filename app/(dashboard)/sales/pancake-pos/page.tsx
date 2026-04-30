import { StubPage } from '@/components/layout/stub-page';
export default function Page() {
  return <StubPage title="Pancake POS" breadcrumb={[{ label: 'Sales' }, { label: 'Pancake POS' }]} description="Sync đơn từ Pancake → SalesOrder. Đơn từ Pancake có externalChannel = PANCAKE." />;
}
