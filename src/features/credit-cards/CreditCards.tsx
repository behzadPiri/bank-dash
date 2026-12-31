import {getPageTranslator} from '@/i18n/page-messages';
import type {AppLocale} from '@/i18n/routing';
import {PagePlaceholder} from '@/shared/components/PagePlaceholder';
import enMessages from '@/messages/en/credit-cards.json';
import faMessages from '@/messages/fa/credit-cards.json';

const messages = {fa: faMessages, en: enMessages};

/**
 * صفحه placeholder CreditCards؛ فقط عنوان و توضیح پایه را نمایش می‌دهد.
 * پیاده‌سازی کامل این صفحه در مرحله بعدی انجام می‌شود.
 * @param props.locale locale فعال برنامه
 */
export function CreditCards({locale}: {locale: AppLocale}) {
  const t = getPageTranslator(locale, messages);

  return (
    <PagePlaceholder title={t('title')} description={t('description')} />
  );
}
