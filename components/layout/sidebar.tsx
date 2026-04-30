'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard, Home, Megaphone, Users, UserPlus, Workflow, GitBranch, PieChart, Settings,
  MessageCircle, FileText, Target, Calendar, ShoppingCart, Boxes, Barcode, FileSpreadsheet,
  Receipt, Image, UsersRound, Building2, FolderKanban, Layers,
} from 'lucide-react';

interface NavItem {
  label: string;
  href?: string;
  icon?: React.ComponentType<any>;
  children?: NavItem[];
  group?: string;
}

const NAV: NavItem[] = [
  { group: 'HOME', label: 'Trang chủ', href: '/trang-chu', icon: Home },
  { group: 'DASHBOARD', label: 'Báo cáo tổng quan', href: '/bao-cao-tong-quan', icon: LayoutDashboard },
  {
    group: 'MARKETING', label: 'Tiếp thị', icon: Megaphone,
    children: [
      { label: 'Khách hàng', href: '/tiep-thi/khach-hang', icon: Users },
      { label: 'Nhập khách hàng', href: '/tiep-thi/nhap-khach-hang', icon: UserPlus },
      { label: 'Nguồn khách hàng', href: '/tiep-thi/nguon-khach-hang', icon: Workflow },
      { label: 'Đường dẫn khách hàng', href: '/tiep-thi/duong-dan-khach-hang', icon: GitBranch },
      { label: 'Phân tích chuyên sâu (BI)', href: '/tiep-thi/phan-tich-bi', icon: PieChart },
      { label: 'Cấu hình', href: '/tiep-thi/cau-hinh', icon: Settings },
    ],
  },
  { label: 'Zalo OA', href: '/zalo-oa', icon: MessageCircle },
  { label: 'FoxiaChat', href: '/foxia-chat', icon: MessageCircle },
  { label: 'Page Pancake', href: '/page-pancake', icon: FileText },
  {
    group: 'ADS', label: 'Ads', icon: Target,
    children: [
      { label: 'Báo cáo', href: '/ads/bao-cao', icon: PieChart },
      { label: 'Chi phí quảng cáo hàng ngày', href: '/ads/chi-phi-hang-ngay', icon: Receipt },
      { label: 'Chiến dịch', href: '/ads/chien-dich', icon: FolderKanban },
      { label: 'Tài khoản quảng cáo', href: '/ads/tai-khoan', icon: UsersRound },
      { label: 'Tài nguyên Ads', href: '/ads/tai-nguyen', icon: Image },
    ],
  },
  {
    group: 'SALES', label: 'CRM', icon: Users, href: '/sales/crm',
    children: [
      { label: 'CRM', href: '/sales/crm', icon: Users },
      { label: 'Bán hàng', href: '/sales/ban-hang', icon: ShoppingCart },
      { label: 'Pancake POS', href: '/sales/pancake-pos', icon: Receipt },
      { label: 'Lịch hẹn', href: '/sales/lich-hen', icon: Calendar },
    ],
  },
  {
    group: 'OPERATION', label: 'Mua hàng', icon: ShoppingCart, href: '/operation/mua-hang',
    children: [
      { label: 'Mua hàng', href: '/operation/mua-hang', icon: ShoppingCart },
      { label: 'Tồn kho', href: '/operation/ton-kho', icon: Boxes },
      { label: 'Mã vạch', href: '/operation/ma-vach', icon: Barcode },
    ],
  },
  {
    group: 'COMMERCE', label: 'Tiktok Shop', icon: Layers, href: '/commerce/tiktok-shop',
    children: [
      { label: 'Tiktok Shop', href: '/commerce/tiktok-shop', icon: Layers },
      { label: 'Shopee', href: '/commerce/shopee', icon: Layers },
    ],
  },
  {
    group: 'FINANCE', label: 'Hóa đơn', icon: FileSpreadsheet, href: '/finance/hoa-don',
    children: [{ label: 'Hóa đơn', href: '/finance/hoa-don', icon: FileSpreadsheet }],
  },
  {
    group: 'SYSTEM', label: 'Cấu hình hệ thống', icon: Building2, href: '/system/branches',
    children: [
      { label: 'Chi nhánh', href: '/system/branches', icon: Building2 },
      { label: 'Người dùng', href: '/system/users', icon: Users },
    ],
  },
];

export function Sidebar() {
  const path = usePathname();
  return (
    <aside className="flex h-screen w-64 flex-col border-r bg-white">
      <div className="flex h-14 items-center px-4">
        <Link href="/" className="text-2xl font-extrabold tracking-tight text-foxia-orange">FOXIA</Link>
      </div>
      <div className="px-4 pb-2">
        <input placeholder="Tìm kiếm" className="h-8 w-full rounded-md border bg-muted/50 px-3 text-sm placeholder:text-muted-foreground focus:outline-none" />
      </div>
      <nav className="flex-1 space-y-1 overflow-y-auto px-2 pb-4 text-sm">
        {NAV.map((item, i) => (
          <div key={i}>
            {item.group && (
              <div className="px-3 pb-1 pt-3 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{item.group}</div>
            )}
            {item.href && !item.children && (
              <Link href={item.href} className={cn('flex items-center gap-2 rounded-md px-3 py-1.5 hover:bg-orange-50', path === item.href && 'bg-orange-100 font-medium text-foxia-orange')}>
                {item.icon && <item.icon className="h-4 w-4" />} {item.label}
              </Link>
            )}
            {item.children && (
              <div>
                <div className="flex items-center gap-2 px-3 py-1.5 font-medium text-foxia-orange">
                  {item.icon && <item.icon className="h-4 w-4" />} {item.label}
                </div>
                <div className="ml-6 space-y-0.5">
                  {item.children.map((c) => (
                    <Link key={c.href} href={c.href!} className={cn('block rounded-md px-3 py-1.5 hover:bg-orange-50', path === c.href && 'bg-orange-100 font-medium text-foxia-orange')}>
                      {c.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </nav>
    </aside>
  );
}
