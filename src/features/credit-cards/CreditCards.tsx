import {getPageTranslator} from '@/i18n/page-messages';
import type {AppLocale} from '@/i18n/routing';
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
    <section className="space-y-4">
      <h1 className="text-heading-1 font-bold text-fg">{t('title')}</h1>
      <p className="text-body-1 text-fg-muted">{t('description')}</p>
    </section>
  );
}
