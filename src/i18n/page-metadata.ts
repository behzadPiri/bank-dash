import type {Metadata} from 'next';
import type {AbstractIntlMessages} from 'next-intl';
import {resolveAppLocale} from './locale';
import type {PageMessageBundles} from './page-messages';

type PageMessagesWithTitle = AbstractIntlMessages & {title: string};

/**
 * metadata عنوان یک صفحه را از پیام‌های همان صفحه و locale مسیر می‌سازد.
 * هر route فقط JSON صفحه خودش را به این helper می‌دهد تا payload صفحات
 * دیگر وارد خروجی آن نشود و منطق تکراری metadata در pageها کاهش یابد.
 * @param params Promise پارامترهای مسیر شامل locale
 * @param messages پیام‌های همان صفحه برای `fa` و `en`
 * @returns metadata محلی‌شده صفحه
 */
export async function createPageMetadata<const T extends PageMessagesWithTitle>(
  params: Promise<{locale: string}>,
  messages: PageMessageBundles<T>
): Promise<Metadata> {
  const {locale: localeParam} = await params;
  const locale = resolveAppLocale(localeParam);
  return {title: messages[locale].title};
}
