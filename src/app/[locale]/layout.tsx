import type {Metadata} from 'next';
import {NextIntlClientProvider} from 'next-intl';
import {getMessages, getTranslations} from 'next-intl/server';
import {resolveAppLocale} from '@/i18n/locale';
import {getLocaleDirection, routing} from '@/i18n/routing';
import '../globals.css';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({locale}));
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('layout');

  return {
    title: {
      default: t('metadata.title'),
      template: `%s | ${t('metadata.title')}`
    },
    description: t('metadata.description')
  };
}

/**
 * ریشه سند HTML؛ locale را از پارامتر مسیر اعتبارسنجی می‌کند و `lang`/`dir`
 * را مطابق آن روی `<html>` قرار می‌دهد. فقط پیام‌های مشترک `common` و
 * `layout` به client provider داده می‌شوند؛ پیام‌های صفحات در سرور می‌مانند.
 */
export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{locale: string}>;
}) {
  const {locale: localeParam} = await params;
  const locale = resolveAppLocale(localeParam);
  const messages = await getMessages();

  return (
    <html lang={locale} dir={getLocaleDirection(locale)}>
      <body>
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
