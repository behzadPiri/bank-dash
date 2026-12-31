import {createTranslator, type AbstractIntlMessages} from 'next-intl';
import type {AppLocale} from './routing';

/** بسته پیام‌های یک صفحه برای هر دو locale. */
export type PageMessageBundles<T extends AbstractIntlMessages = AbstractIntlMessages> =
  Record<AppLocale, T>;

/**
 * مترجم سمت سرور برای پیام‌های اختصاصی یک صفحه می‌سازد.
 * هر feature فقط JSON همان صفحه را به این تابع می‌دهد تا پیام‌های صفحات دیگر
 * در request config یا خروجی آن route بارگذاری نشوند.
 * @param locale locale فعال
 * @param bundles پیام‌های همان صفحه برای `fa` و `en`
 * @returns مترجم next-intl با قابلیت ICU و قالب‌بندی locale
 */
export function getPageTranslator<const T extends AbstractIntlMessages>(
  locale: AppLocale,
  bundles: PageMessageBundles<T>
) {
  return createTranslator({
    locale,
    messages: bundles[locale]
  });
}
