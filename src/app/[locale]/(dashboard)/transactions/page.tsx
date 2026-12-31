import {Transactions} from '@/features/transactions';
import {resolveAppLocale} from '@/i18n/locale';
import {createPageMetadata} from '@/i18n/page-metadata';
import enMessages from '@/messages/en/transactions.json';
import faMessages from '@/messages/fa/transactions.json';

const messages = {fa: faMessages, en: enMessages};

type TransactionsPageProps = {
  params: Promise<{locale: string}>;
};

export function generateMetadata({params}: TransactionsPageProps) {
  return createPageMetadata(params, messages);
}

/**
 * route نازک Transactions؛ locale را اعتبارسنجی و screen همان feature را رندر می‌کند.
 */
export default async function TransactionsPage({params}: TransactionsPageProps) {
  const {locale: localeParam} = await params;
  const locale = resolveAppLocale(localeParam);
  return <Transactions locale={locale} />;
}
