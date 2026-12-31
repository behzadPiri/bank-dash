import {Investments} from '@/features/investments';
import {resolveAppLocale} from '@/i18n/locale';
import {createPageMetadata} from '@/i18n/page-metadata';
import enMessages from '@/messages/en/investments.json';
import faMessages from '@/messages/fa/investments.json';

const messages = {fa: faMessages, en: enMessages};

type InvestmentsPageProps = {
  params: Promise<{locale: string}>;
};

export function generateMetadata({params}: InvestmentsPageProps) {
  return createPageMetadata(params, messages);
}

/**
 * route نازک Investments؛ locale را اعتبارسنجی و screen همان feature را رندر می‌کند.
 */
export default async function InvestmentsPage({params}: InvestmentsPageProps) {
  const {locale: localeParam} = await params;
  const locale = resolveAppLocale(localeParam);
  return <Investments locale={locale} />;
}
