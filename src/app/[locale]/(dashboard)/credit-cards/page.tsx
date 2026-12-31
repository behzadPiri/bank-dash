import type {Metadata} from 'next';
import {CreditCards} from '@/features/credit-cards';
import {resolveAppLocale} from '@/i18n/locale';
import {getPageTranslator} from '@/i18n/page-messages';
import enMessages from '@/messages/en/credit-cards.json';
import faMessages from '@/messages/fa/credit-cards.json';

const messages = {fa: faMessages, en: enMessages};

type CreditCardsPageProps = {
  params: Promise<{locale: string}>;
};

export async function generateMetadata({
  params
}: CreditCardsPageProps): Promise<Metadata> {
  const {locale: localeParam} = await params;
  const locale = resolveAppLocale(localeParam);
  const t = getPageTranslator(locale, messages);
  return {title: t('title')};
}

/**
 * route نازک CreditCards؛ locale را اعتبارسنجی و screen همان feature را رندر می‌کند.
 */
export default async function CreditCardsPage({params}: CreditCardsPageProps) {
  const {locale: localeParam} = await params;
  const locale = resolveAppLocale(localeParam);
  return <CreditCards locale={locale} />;
}
