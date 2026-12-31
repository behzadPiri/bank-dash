import {getPageTranslator} from '@/i18n/page-messages';
import type {AppLocale} from '@/i18n/routing';
import enMessages from '@/messages/en/transactions.json';
import faMessages from '@/messages/fa/transactions.json';

const messages = {fa: faMessages, en: enMessages};

/**
 * صفحه placeholder Transactions؛ فقط عنوان و توضیح پایه را نمایش می‌دهد.
 * پیاده‌سازی کامل این صفحه در مرحله بعدی انجام می‌شود.
 * @param props.locale locale فعال برنامه
 */
export function Transactions({locale}: {locale: AppLocale}) {
  const t = getPageTranslator(locale, messages);

  return (
    <section className="space-y-3">
      <h1 className="text-2xl font-bold">{t('title')}</h1>
      <p className="text-slate-600">{t('description')}</p>
    </section>
  );
}
