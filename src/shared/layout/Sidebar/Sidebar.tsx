import {Brand} from '../Brand';
import {NavigationList} from '../NavigationList';
import type {LocalizedNavigationItem} from '../navigation';

/**
 * Sidebar دسکتاپ/تبلت در جریان چیدمان (sticky) که محتوای اصلی را نمی‌پوشاند.
 * در موبایل پنهان است و ناوبری از طریق drawer همان مدل نمایش داده می‌شود.
 * @param props.brandLabel نام برند برای بالای sidebar
 * @param props.navigationLabel برچسب دسترس‌پذیر ناوبری اصلی
 * @param props.items مقصدهای محلی‌شده ناوبری
 */
export function Sidebar({
  brandLabel,
  navigationLabel,
  items
}: {
  brandLabel: string;
  navigationLabel: string;
  items: readonly LocalizedNavigationItem[];
}) {
  return (
    <aside className="hidden lg:sticky lg:top-0 lg:flex lg:h-dvh lg:w-(--layout-sidebar-width) lg:shrink-0 lg:flex-col lg:overflow-y-auto lg:border-e lg:border-line lg:bg-surface lg:px-5 lg:py-10">
      <Brand label={brandLabel} className="px-2" />
      <NavigationList
        items={items}
        ariaLabel={navigationLabel}
        className="mt-10"
      />
    </aside>
  );
}
