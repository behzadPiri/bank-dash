import type {ReactNode} from 'react';
import {
  AccountsIcon,
  CreditCardsIcon,
  DashboardIcon,
  InvestmentsIcon,
  LoansIcon,
  ServicesIcon,
  SettingsIcon,
  TransactionsIcon
} from '@/shared/components/icons';
import type {LocalizedNavigationItem, NavigationId} from '../navigation';
import {ActiveNavigationLink} from './ActiveNavigationLink';

const navigationIcons: Record<NavigationId, ReactNode> = {
  dashboard: <DashboardIcon className="h-5 w-5" />,
  transactions: <TransactionsIcon className="h-5 w-5" />,
  accounts: <AccountsIcon className="h-5 w-5" />,
  investments: <InvestmentsIcon className="h-5 w-5" />,
  'credit-cards': <CreditCardsIcon className="h-5 w-5" />,
  loans: <LoansIcon className="h-5 w-5" />,
  services: <ServicesIcon className="h-5 w-5" />,
  settings: <SettingsIcon className="h-5 w-5" />
};

/**
 * فهرست ناوبری مشترک sidebar و drawer موبایل.
 * هر دو پوسته از همین کامپوننت و مدل واحد استفاده می‌کنند تا رندر/آیکون/لینک
 * تکرار نشود؛ آیکون‌ها در سمت سرور ساخته می‌شوند.
 * @param props.items مقصدهای محلی‌شده از مدل واحد ناوبری
 * @param props.ariaLabel برچسب دسترس‌پذیر ناوبری
 * @param props.className کلاس اختیاری چیدمان
 */
export function NavigationList({
  items,
  ariaLabel,
  className
}: {
  items: readonly LocalizedNavigationItem[];
  ariaLabel: string;
  className?: string;
}) {
  return (
    <nav aria-label={ariaLabel} className={className}>
      <ul className="flex flex-col gap-1.5">
        {items.map((item) => (
          <li key={item.id}>
            <ActiveNavigationLink
              href={item.href}
              label={item.label}
              icon={navigationIcons[item.id]}
            />
          </li>
        ))}
      </ul>
    </nav>
  );
}
