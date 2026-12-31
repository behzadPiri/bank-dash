import {defineRouting} from 'next-intl/routing';

/** فهرست localeهای پشتیبانی‌شده؛ `fa` پیش‌فرض و بدون پیشوند URL است. */
export const locales = ['fa', 'en'] as const;

/** نوع اتحادی localeهای معتبر برنامه. */
export type AppLocale = (typeof locales)[number];

/** locale پیش‌فرض برنامه که URL آن پیشوند ندارد. */
export const defaultLocale: AppLocale = 'fa';

/**
 * پیکربندی مرکزی مسیریابی چندزبانه.
 * `localePrefix: 'as-needed'` باعث می‌شود `fa` بدون پیشوند و `en` با `/en` باشد.
 * تشخیص locale از cookie و Accept-Language غیرفعال است تا فقط URL تعیین‌کننده باشد.
 */
export const routing = defineRouting({
  locales,
  defaultLocale,
  localePrefix: 'as-needed',
  localeDetection: false,
  localeCookie: false
});

/**
 * بررسی می‌کند مقدار ورودی یک locale معتبر برنامه باشد.
 * @param value مقدار نامشخص (مثلاً پارامتر مسیر)
 * @returns آیا مقدار یکی از localeهای پشتیبانی‌شده است
 */
export function isAppLocale(value: unknown): value is AppLocale {
  return typeof value === 'string' && (locales as readonly string[]).includes(value);
}

/**
 * جهت نوشتار HTML را برای locale مشخص برمی‌گرداند.
 * @param locale locale معتبر برنامه
 * @returns `rtl` برای فارسی و `ltr` برای انگلیسی
 */
export function getLocaleDirection(locale: AppLocale): 'rtl' | 'ltr' {
  return locale === 'fa' ? 'rtl' : 'ltr';
}
