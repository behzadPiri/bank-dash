import {Accounts} from '@/features/accounts';
import {resolveAppLocale} from '@/i18n/locale';
import {createPageMetadata} from '@/i18n/page-metadata';
import enMessages from '@/messages/en/accounts.json';
import faMessages from '@/messages/fa/accounts.json';

const messages = {fa: faMessages, en: enMessages};

type AccountsPageProps = {
  params: Promise<{locale: string}>;
};

export function generateMetadata({params}: AccountsPageProps) {
  return createPageMetadata(params, messages);
}

/**
 * route نازک Accounts؛ locale را اعتبارسنجی و screen همان feature را رندر می‌کند.
 */
export default async function AccountsPage({params}: AccountsPageProps) {
  const {locale: localeParam} = await params;
  const locale = resolveAppLocale(localeParam);
  return <Accounts locale={locale} />;
}
