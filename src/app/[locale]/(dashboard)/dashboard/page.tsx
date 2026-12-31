import {Dashboard} from '@/features/dashboard';
import {resolveAppLocale} from '@/i18n/locale';
import {createPageMetadata} from '@/i18n/page-metadata';
import enMessages from '@/messages/en/dashboard.json';
import faMessages from '@/messages/fa/dashboard.json';

const messages = {fa: faMessages, en: enMessages};

type DashboardPageProps = {
  params: Promise<{locale: string}>;
};

export function generateMetadata({params}: DashboardPageProps) {
  return createPageMetadata(params, messages);
}

/**
 * route نازک Dashboard؛ locale را اعتبارسنجی و screen همان feature را رندر می‌کند.
 */
export default async function DashboardPage({params}: DashboardPageProps) {
  const {locale: localeParam} = await params;
  const locale = resolveAppLocale(localeParam);
  return <Dashboard locale={locale} />;
}
