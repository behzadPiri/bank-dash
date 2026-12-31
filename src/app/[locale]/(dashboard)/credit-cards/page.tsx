import {CreditCards} from '@/features/credit-cards';
import {resolveAppLocale} from '@/i18n/locale';
import {createPageMetadata} from '@/i18n/page-metadata';
import enMessages from '@/messages/en/credit-cards.json';
import faMessages from '@/messages/fa/credit-cards.json';

const messages = {fa: faMessages, en: enMessages};

type CreditCardsPageProps = {
  params: Promise<{locale: string}>;
};

export function generateMetadata({params}: CreditCardsPageProps) {
  return createPageMetadata(params, messages);
}

/**
 * route نازک CreditCards؛ locale را اعتبارسنجی و screen همان feature را رندر می‌کند.
 */
export default async function CreditCardsPage({params}: CreditCardsPageProps) {
  const {locale: localeParam} = await params;
  const locale = resolveAppLocale(localeParam);
  return <CreditCards locale={locale} />;
}
