import {DashboardShell} from '@/shared/layout/DashboardShell';

/**
 * چیدمان routeهای داشبورد؛ فقط پوسته مشترک را compose می‌کند و محتوای
 * صفحه‌ها را بدون تغییر در ناحیه اصلی قرار می‌دهد.
 */
export default function DashboardLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return <DashboardShell>{children}</DashboardShell>;
}
