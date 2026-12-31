'use client';

import {usePathname, useRouter} from '@/i18n/navigation';
import {locales, type AppLocale} from '@/i18n/routing';

/** برچسب‌های از پیش ترجمه‌شده زبان‌ها که از Server Component تزریق می‌شوند. */
export type LanguageSwitcherLabels = {
  label: string;
  names: Record<AppLocale, string>;
  switchTo: string;
};

/**
 * سوئیچر زبان بدون refresh کامل صفحه.
 * از router ناوبری next-intl برای تغییر locale استفاده می‌کند و pathname فعلی
 * به‌همراه query string واقعی مرورگر را حفظ می‌کند.
 */
export function LanguageSwitcher({
  locale,
  labels
}: {
  locale: AppLocale;
  labels: LanguageSwitcherLabels;
}) {
  const pathname = usePathname();
  const router = useRouter();

  function changeLocale(nextLocale: AppLocale) {
    if (nextLocale === locale) {
      return;
    }

    const search = window.location.search;
    router.replace(`${pathname}${search}`, {locale: nextLocale, scroll: false});
  }

  return (
    <div role="group" aria-label={labels.label} className="flex items-center gap-2">
      {locales.map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-pressed={code === locale}
          aria-label={labels.switchTo.replace('{language}', labels.names[code])}
          onClick={() => changeLocale(code)}
          className="rounded-md border border-slate-300 px-3 py-1 text-sm aria-pressed:bg-slate-900 aria-pressed:text-white"
        >
          {labels.names[code]}
        </button>
      ))}
    </div>
  );
}
