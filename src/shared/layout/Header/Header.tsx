import type {ReactNode} from 'react';
import {Link} from '@/i18n/navigation';
import type {AppLocale} from '@/i18n/routing';
import {SettingsIcon} from '@/shared/components/icons/SettingsIcon';
import {UserIcon} from '@/shared/components/icons/UserIcon';
import {
  LanguageSwitcher,
  type LanguageSwitcherLabels
} from '../LanguageSwitcher';
import {
  ThemeSwitcher,
  type ThemeSwitcherLabels
} from '../ThemeSwitcher';
import type {LocalizedNavigationItem} from '../navigation';
import {
  HeaderSearch,
  type HeaderSearchLabels
} from './components/HeaderSearch';
import {HeaderTitle} from './components/HeaderTitle';

/** برچسب‌های ترجمه‌شده اقدام‌های header. */
export type HeaderLabels = {
  settingsAction: string;
  profileAction: string;
};

/**
 * Header پوسته: عنوان صفحه، جستجوی ناوبری، کنترل‌های زبان/تم/تنظیمات و
 * آواتار خنثی پروفایل. در موبایل دکمه منو + عنوان وسط‌چین + آواتار در ردیف اول
 * و جستجو در ردیف بعدی قرار می‌گیرد؛ در دسکتاپ/تبلت یک ردیف با ارتفاع توکن
 * پوسته است. هیچ دکمه اعلان مرده‌ای رندر نمی‌شود.
 */
export function Header({
  locale,
  navigationItems,
  brandLabel,
  labels,
  searchLabels,
  themeLabels,
  languageLabels,
  mobileNavigation
}: {
  locale: AppLocale;
  navigationItems: readonly LocalizedNavigationItem[];
  brandLabel: string;
  labels: HeaderLabels;
  searchLabels: HeaderSearchLabels;
  themeLabels: ThemeSwitcherLabels;
  languageLabels: LanguageSwitcherLabels;
  mobileNavigation: ReactNode;
}) {
  return (
    <header className="sticky top-0 z-(--z-header) border-b border-line bg-surface">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-3 px-(--layout-main-padding) py-3 lg:min-h-(--layout-header-height) lg:flex-nowrap lg:gap-x-4 lg:py-0">
        <div className="order-1 flex shrink-0 items-center lg:hidden">
          {mobileNavigation}
        </div>

        <div className="order-2 min-w-0 flex-1 text-center lg:order-1 lg:max-w-40 lg:flex-none lg:text-start">
          <HeaderTitle items={navigationItems} fallback={brandLabel} />
        </div>

        <div className="order-last w-full min-w-0 basis-full lg:order-2 lg:w-auto lg:max-w-xs lg:flex-1 lg:basis-auto">
          <HeaderSearch
            locale={locale}
            items={navigationItems}
            labels={searchLabels}
          />
        </div>

        <div className="order-3 ms-auto flex shrink-0 items-center gap-2">
          <div className="hidden items-center gap-2 lg:flex">
            <ThemeSwitcher labels={themeLabels} variant="header" />
            <LanguageSwitcher locale={locale} labels={languageLabels} />
            <Link
              href="/settings"
              aria-label={labels.settingsAction}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-fg-secondary transition-colors hover:bg-surface-subtle hover:text-fg active:bg-primary-soft"
            >
              <SettingsIcon className="h-5 w-5" />
            </Link>
          </div>

          <Link
            href={{pathname: '/settings', query: {tab: 'edit-profile'}}}
            aria-label={labels.profileAction}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-primary-soft text-primary transition-colors hover:border-primary active:bg-primary/10 lg:h-10 lg:w-10"
          >
            <UserIcon className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </header>
  );
}
