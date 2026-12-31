import type {Metadata} from 'next';
import {Transactions} from '@/features/transactions';
import {resolveAppLocale} from '@/i18n/locale';
import {getPageTranslator} from '@/i18n/page-messages';
import enMessages from '@/messages/en/transactions.json';
import faMessages from '@/messages/fa/transactions.json';

const messages = {fa: faMessages, en: enMessages};

type TransactionsPageProps = {
  params: Promise<{locale: string}>;
};

export async function generateMetadata({
  params
}: TransactionsPageProps): Promise<Metadata> {
  const {locale: localeParam} = await params;
  const locale = resolveAppLocale(localeParam);
  const t = getPageTranslator(locale, messages);
  return {title: t('title')};
}

/**
 * route نازک Transactions؛ locale را اعتبارسنجی و screen همان feature را رندر می‌کند.
 */
export default async function TransactionsPage({params}: TransactionsPageProps) {
  const {locale: localeParam} = await params;
  const locale = resolveAppLocale(localeParam);
  return <Transactions locale={locale} />;
}
