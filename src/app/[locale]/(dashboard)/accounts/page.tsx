import type {Metadata} from 'next';
import {Accounts} from '@/features/accounts';
import {resolveAppLocale} from '@/i18n/locale';
import {getPageTranslator} from '@/i18n/page-messages';
import enMessages from '@/messages/en/accounts.json';
import faMessages from '@/messages/fa/accounts.json';

const messages = {fa: faMessages, en: enMessages};

type AccountsPageProps = {
  params: Promise<{locale: string}>;
};

export async function generateMetadata({
  params
}: AccountsPageProps): Promise<Metadata> {
  const {locale: localeParam} = await params;
  const locale = resolveAppLocale(localeParam);
  const t = getPageTranslator(locale, messages);
  return {title: t('title')};
}

/**
 * route نازک Accounts؛ locale را اعتبارسنجی و screen همان feature را رندر می‌کند.
 */
export default async function AccountsPage({params}: AccountsPageProps) {
  const {locale: localeParam} = await params;
  const locale = resolveAppLocale(localeParam);
  return <Accounts locale={locale} />;
}
