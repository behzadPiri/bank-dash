import type {Metadata} from 'next';
import {Loans} from '@/features/loans';
import {resolveAppLocale} from '@/i18n/locale';
import {getPageTranslator} from '@/i18n/page-messages';
import enMessages from '@/messages/en/loans.json';
import faMessages from '@/messages/fa/loans.json';

const messages = {fa: faMessages, en: enMessages};

type LoansPageProps = {
  params: Promise<{locale: string}>;
};

export async function generateMetadata({
  params
}: LoansPageProps): Promise<Metadata> {
  const {locale: localeParam} = await params;
  const locale = resolveAppLocale(localeParam);
  const t = getPageTranslator(locale, messages);
  return {title: t('title')};
}

/**
 * route نازک Loans؛ locale را اعتبارسنجی و screen همان feature را رندر می‌کند.
 */
export default async function LoansPage({params}: LoansPageProps) {
  const {locale: localeParam} = await params;
  const locale = resolveAppLocale(localeParam);
  return <Loans locale={locale} />;
}
