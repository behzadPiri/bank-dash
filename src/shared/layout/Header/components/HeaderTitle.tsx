'use client';

import {usePathname} from '@/i18n/navigation';
import {
  isNavigationItemActive,
  type LocalizedNavigationItem
} from '../../navigation';

/**
 * عنوان صفحه در header که با تغییر مسیر/زبان به‌روز می‌شود.
 * فقط همین جزیره کوچک client است چون layout سرور در ناوبری‌های client
 * pathname جدید را دریافت نمی‌کند.
 */
export function HeaderTitle({
  items,
  fallback
}: {
  items: readonly Pick<LocalizedNavigationItem, 'href' | 'title'>[];
  fallback: string;
}) {
  const pathname = usePathname();
  const activeItem = items.find((item) =>
    isNavigationItemActive(item, pathname)
  );

  return (
    <span className="block truncate text-heading-3 font-bold text-fg-secondary">
      {activeItem?.title ?? fallback}
    </span>
  );
}
