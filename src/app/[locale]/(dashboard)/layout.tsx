import {getLocale, getTranslations} from 'next-intl/server';
import {resolveAppLocale} from '@/i18n/locale';
import {
  LanguageSwitcher,
  type LanguageSwitcherLabels
} from '@/shared/layout/LanguageSwitcher';
import {
  ThemeSwitcher,
  type ThemeSwitcherLabels
} from '@/shared/layout/ThemeSwitcher';

/**
 * چیدمان حداقلی skeleton برای routeهای داشبورد.
 * فعلاً فقط برند، سوئیچر زبان و سوئیچر تم را ارائه می‌دهد تا پیاده‌سازی
 * صفحات بعدی بدون ساختن پوسته نهایی شروع شود.
 */
export default async function DashboardSkeletonLayout({
  children
}: {
  children: React.ReactNode;
}) {
  const locale = resolveAppLocale(await getLocale());
  const common = await getTranslations('common');
  const layout = await getTranslations('layout');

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

  return (
    <div className="min-h-screen bg-canvas text-fg">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-line bg-surface px-6 py-4">
        <span className="text-heading-3 font-bold">{common('appName')}</span>
        <div className="flex flex-wrap items-center gap-4">
          <ThemeSwitcher labels={themeLabels} />
          <LanguageSwitcher locale={locale} labels={languageLabels} />
        </div>
      </header>
      <main className="mx-auto w-full max-w-5xl px-6 py-10">
        {children}
      </main>
    </div>
  );
}
