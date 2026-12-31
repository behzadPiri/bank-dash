import {Loans} from '@/features/loans';
import {resolveAppLocale} from '@/i18n/locale';
import {createPageMetadata} from '@/i18n/page-metadata';
import enMessages from '@/messages/en/loans.json';
import faMessages from '@/messages/fa/loans.json';

const messages = {fa: faMessages, en: enMessages};

type LoansPageProps = {
  params: Promise<{locale: string}>;
};

export function generateMetadata({params}: LoansPageProps) {
  return createPageMetadata(params, messages);
}

/**
 * route نازک Loans؛ locale را اعتبارسنجی و screen همان feature را رندر می‌کند.
 */
export default async function LoansPage({params}: LoansPageProps) {
  const {locale: localeParam} = await params;
  const locale = resolveAppLocale(localeParam);
  return <Loans locale={locale} />;
}
