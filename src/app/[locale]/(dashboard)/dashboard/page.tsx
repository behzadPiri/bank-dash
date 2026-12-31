import type {Metadata} from 'next';
import {Dashboard} from '@/features/dashboard';
import {resolveAppLocale} from '@/i18n/locale';
import {getPageTranslator} from '@/i18n/page-messages';
import enMessages from '@/messages/en/dashboard.json';
import faMessages from '@/messages/fa/dashboard.json';

const messages = {fa: faMessages, en: enMessages};

type DashboardPageProps = {
  params: Promise<{locale: string}>;
};

export async function generateMetadata({
  params
}: DashboardPageProps): Promise<Metadata> {
  const {locale: localeParam} = await params;
  const locale = resolveAppLocale(localeParam);
  const t = getPageTranslator(locale, messages);
  return {title: t('title')};
}

/**
 * route نازک Dashboard؛ locale را اعتبارسنجی و screen همان feature را رندر می‌کند.
 */
export default async function DashboardPage({params}: DashboardPageProps) {
  const {locale: localeParam} = await params;
  const locale = resolveAppLocale(localeParam);
  return <Dashboard locale={locale} />;
}
