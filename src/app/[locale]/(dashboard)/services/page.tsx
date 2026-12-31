import {Services} from '@/features/services';
import {resolveAppLocale} from '@/i18n/locale';
import {createPageMetadata} from '@/i18n/page-metadata';
import enMessages from '@/messages/en/services.json';
import faMessages from '@/messages/fa/services.json';

const messages = {fa: faMessages, en: enMessages};

type ServicesPageProps = {
  params: Promise<{locale: string}>;
};

export function generateMetadata({params}: ServicesPageProps) {
  return createPageMetadata(params, messages);
}

/**
 * route نازک Services؛ locale را اعتبارسنجی و screen همان feature را رندر می‌کند.
 */
export default async function ServicesPage({params}: ServicesPageProps) {
  const {locale: localeParam} = await params;
  const locale = resolveAppLocale(localeParam);
  return <Services locale={locale} />;
}
