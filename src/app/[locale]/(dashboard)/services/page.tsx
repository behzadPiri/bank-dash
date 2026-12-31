import type {Metadata} from 'next';
import {Services} from '@/features/services';
import {resolveAppLocale} from '@/i18n/locale';
import {getPageTranslator} from '@/i18n/page-messages';
import enMessages from '@/messages/en/services.json';
import faMessages from '@/messages/fa/services.json';

const messages = {fa: faMessages, en: enMessages};

type ServicesPageProps = {
  params: Promise<{locale: string}>;
};

export async function generateMetadata({
  params
}: ServicesPageProps): Promise<Metadata> {
  const {locale: localeParam} = await params;
  const locale = resolveAppLocale(localeParam);
  const t = getPageTranslator(locale, messages);
  return {title: t('title')};
}

/**
 * route نازک Services؛ locale را اعتبارسنجی و screen همان feature را رندر می‌کند.
 */
export default async function ServicesPage({params}: ServicesPageProps) {
  const {locale: localeParam} = await params;
  const locale = resolveAppLocale(localeParam);
  return <Services locale={locale} />;
}
