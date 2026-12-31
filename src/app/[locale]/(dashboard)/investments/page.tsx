import type {Metadata} from 'next';
import {Investments} from '@/features/investments';
import {resolveAppLocale} from '@/i18n/locale';
import {getPageTranslator} from '@/i18n/page-messages';
import enMessages from '@/messages/en/investments.json';
import faMessages from '@/messages/fa/investments.json';

const messages = {fa: faMessages, en: enMessages};

type InvestmentsPageProps = {
  params: Promise<{locale: string}>;
};

export async function generateMetadata({
  params
}: InvestmentsPageProps): Promise<Metadata> {
  const {locale: localeParam} = await params;
  const locale = resolveAppLocale(localeParam);
  const t = getPageTranslator(locale, messages);
  return {title: t('title')};
}

/**
 * route نازک Investments؛ locale را اعتبارسنجی و screen همان feature را رندر می‌کند.
 */
export default async function InvestmentsPage({params}: InvestmentsPageProps) {
  const {locale: localeParam} = await params;
  const locale = resolveAppLocale(localeParam);
  return <Investments locale={locale} />;
}
