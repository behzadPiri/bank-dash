'use client';

import type {ReactNode} from 'react';
import {Link, usePathname} from '@/i18n/navigation';
import {isNavigationItemActive, type NavigationHref} from '../navigation';

/**
 * لینک ناوبری با تشخیص مقصد فعال بر اساس pathname بدون پیشوند locale.
 * آیکون به‌صورت ReactNode از Server Component تزریق می‌شود تا SVGها در
 * باندل client قرار نگیرند؛ فقط وضعیت فعال و استایل‌های تعاملی client است.
 */
export function ActiveNavigationLink({
  href,
  label,
  icon
}: {
  href: NavigationHref;
  label: string;
  icon: ReactNode;
}) {
  const pathname = usePathname();
  const active = isNavigationItemActive({href}, pathname);

  return (
    <Link
      href={href}
      aria-current={active ? 'page' : undefined}
      className={[
        'group relative flex min-h-11 items-center gap-3 rounded-field px-4 py-2.5 text-body-2 transition-colors',
        'aria-disabled:pointer-events-none aria-disabled:opacity-50',
        active
          ? 'bg-primary-soft font-bold text-primary'
          : 'text-fg-secondary hover:bg-surface-subtle hover:text-fg active:bg-primary-soft'
      ].join(' ')}
    >
      <span
        aria-hidden="true"
        className={`absolute inset-y-2 start-0 w-1 rounded-full ${
          active ? 'bg-primary' : 'bg-transparent'
        }`}
      />
      <span
        aria-hidden="true"
        className="flex h-5 w-5 shrink-0 items-center justify-center"
      >
        {icon}
      </span>
      <span className="truncate">{label}</span>
    </Link>
  );
}
