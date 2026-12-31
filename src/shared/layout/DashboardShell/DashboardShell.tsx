import {getLocale, getTranslations} from 'next-intl/server';
import {resolveAppLocale} from '@/i18n/locale';
import {Brand} from '../Brand';
import {
  Header,
  type HeaderLabels,
  type HeaderSearchLabels
} from '../Header';
import {
  LanguageSwitcher,
  type LanguageSwitcherLabels
} from '../LanguageSwitcher';
import {MobileNavigation} from '../MobileNavigation';
import {NavigationList} from '../NavigationList';
import {Sidebar} from '../Sidebar';
import {
  ThemeSwitcher,
  type ThemeSwitcherLabels
} from '../ThemeSwitcher';
import {
  NAVIGATION_ITEMS,
  type LocalizedNavigationItem
} from '../navigation';

/**
 * پوسته واکنش‌گرای داشبورد: sidebar در جریان چیدمان برای دسکتاپ/تبلت،
 * header چسبان با عنوان/جستجو/کنترل‌ها، drawer موبایل با همان فهرست ناوبری،
 * skip link و ناحیه اصلی با padding و max-width سیال.
 * داده‌های ناوبری از مدل واحد و پیام‌های layout ساخته می‌شوند و فقط
 * جزیره‌های تعاملی کوچک client هستند.
 */
export async function DashboardShell({
  children
}: {
  children: React.ReactNode;
}) {
  const locale = resolveAppLocale(await getLocale());
  const layout = await getTranslations('layout');

  const navigationItems: LocalizedNavigationItem[] = NAVIGATION_ITEMS.map(
    (item) => ({
      id: item.id,
      href: item.href,
      label: layout(item.labelKey),
      title: layout(item.titleKey)
    })
  );

  const languageLabels: LanguageSwitcherLabels = {
    label: layout('language.label'),
    names: {
      fa: layout('language.fa'),
      en: layout('language.en')
    },
    switchTo: layout('language.switchTo')
  };

  const themeLabels: ThemeSwitcherLabels = {
    label: layout('theme.label'),
    names: {
      morning: layout('theme.morning'),
      afternoon: layout('theme.afternoon'),
      night: layout('theme.night'),
      automatic: layout('theme.automatic')
    }
  };

  const headerLabels: HeaderLabels = {
    settingsAction: layout('header.actions.settings'),
    profileAction: layout('header.actions.profile')
  };

  const searchLabels: HeaderSearchLabels = {
    label: layout('header.search.label'),
    placeholder: layout('header.search.placeholder'),
    resultsLabel: layout('header.search.resultsLabel'),
    empty: layout('header.search.empty')
  };

  const brandLabel = layout('header.brandLabel');
  const navigationLabel = layout('navigation.label');

  const mobileNavigation = (
    <MobileNavigation
      labels={{
        openMenu: layout('navigation.openMenu'),
        closeMenu: layout('navigation.closeMenu'),
        navigationLabel
      }}
      brand={<Brand label={brandLabel} className="min-w-0" />}
      footer={
        <>
          <ThemeSwitcher labels={themeLabels} variant="drawer" />
          <LanguageSwitcher locale={locale} labels={languageLabels} />
        </>
      }
    >
      <NavigationList items={navigationItems} ariaLabel={navigationLabel} />
    </MobileNavigation>
  );

  return (
    <div className="flex min-h-screen bg-canvas text-fg">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-(--z-toast) focus:rounded-field focus:bg-surface focus:px-4 focus:py-2 focus:text-body-2 focus:text-primary focus:shadow-elevated"
      >
        {layout('header.skipToContent')}
      </a>

      <Sidebar
        brandLabel={brandLabel}
        navigationLabel={navigationLabel}
        items={navigationItems}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          locale={locale}
          navigationItems={navigationItems}
          brandLabel={brandLabel}
          labels={headerLabels}
          searchLabels={searchLabels}
          themeLabels={themeLabels}
          languageLabels={languageLabels}
          mobileNavigation={mobileNavigation}
        />

        <main
          id="main-content"
          tabIndex={-1}
          className="flex-1 scroll-mt-28 px-(--layout-main-padding) py-6 lg:scroll-mt-(--layout-header-height) lg:py-8"
        >
          <div className="mx-auto w-full max-w-(--layout-content-max-width)">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
