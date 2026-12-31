import {getLocale, getTranslations} from 'next-intl/server';
import {resolveAppLocale} from '@/i18n/locale';
import {
  LanguageSwitcher,
  type LanguageSwitcherLabels
} from '@/shared/layout/LanguageSwitcher';

/**
 * چیدمان حداقلی skeleton برای routeهای داشبورد.
 * فعلاً فقط برند و سوئیچر زبان را ارائه می‌دهد تا پیاده‌سازی صفحات بعدی
 * بدون ساختن پوسته نهایی شروع شود.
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

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-white px-6 py-4">
        <span className="text-lg font-bold">{common('appName')}</span>
        <LanguageSwitcher locale={locale} labels={languageLabels} />
      </header>
      <main className="mx-auto w-full max-w-5xl px-6 py-10">{children}</main>
    </div>
  );
}
