import type {Metadata} from 'next';
import {Suspense} from 'react';
import {Settings, type SettingsTab} from '@/features/settings';
import {resolveAppLocale} from '@/i18n/locale';
import {getPageTranslator} from '@/i18n/page-messages';
import enMessages from '@/messages/en/settings.json';
import faMessages from '@/messages/fa/settings.json';

const messages = {fa: faMessages, en: enMessages};
const settingsTabIds = ['edit-profile', 'preferences', 'security'] as const;

type SettingsPageProps = {
  params: Promise<{locale: string}>;
  searchParams: Promise<{[key: string]: string | string[] | undefined}>;
};

/**
 * مقدار query tab را اعتبارسنجی می‌کند و در صورت نامعتبر بودن به زبانه
 * پیش‌فرض `edit-profile` برمی‌گردد.
 */
function resolveSettingsTab(
  value: string | string[] | undefined
): SettingsTab {
  if (
    typeof value === 'string' &&
    (settingsTabIds as readonly string[]).includes(value)
  ) {
    return value as SettingsTab;
  }

  return 'edit-profile';
}

export async function generateMetadata({
  params
}: SettingsPageProps): Promise<Metadata> {
  const {locale: localeParam} = await params;
  const locale = resolveAppLocale(localeParam);
  const t = getPageTranslator(locale, messages);
  return {title: t('title')};
}

/**
 * بخش پویا وابسته به searchParams؛ طبق cacheComponents داخل Suspense قرار
 * می‌گیرد تا بقیه صفحه بتواند prerender شود.
 */
async function SettingsContent({
  params,
  searchParams
}: SettingsPageProps) {
  const [{locale: localeParam}, query] = await Promise.all([
    params,
    searchParams
  ]);
  const locale = resolveAppLocale(localeParam);
  const activeTab = resolveSettingsTab(query.tab);

  return <Settings locale={locale} activeTab={activeTab} />;
}

/**
 * route نازک Settings؛ query tab را با API Promise محور Next.js 16 می‌خواند،
 * اعتبارسنجی می‌کند و screen تنظیمات را با زبانه معتبر رندر می‌کند.
 */
export default function SettingsPage(props: SettingsPageProps) {
  return (
    <Suspense fallback={<div className="min-h-24" aria-hidden="true" />}>
      <SettingsContent {...props} />
    </Suspense>
  );
}
