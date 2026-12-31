import type {Metadata} from 'next';
import {NextIntlClientProvider} from 'next-intl';
import {getMessages, getTranslations} from 'next-intl/server';
import {geist, vazir} from '@/core/fonts';
import {themeBootstrapScript} from '@/core/theme';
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
 * ریشه سند HTML؛ locale را از پارامتر مسیر اعتبارسنجی می‌کند، `lang`/`dir`
 * را مطابق آن قرار می‌دهد، فونت‌های محلی Vazir/Geist را با CSS variable متصل
 * می‌کند و اسکریپت bootstrap تم را پیش از اولین paint در head قرار می‌دهد.
 * فقط پیام‌های مشترک `common` و `layout` به client provider داده می‌شوند.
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
    <html
      lang={locale}
      dir={getLocaleDirection(locale)}
      className={`${vazir.variable} ${geist.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{__html: themeBootstrapScript}}
        />
      </head>
      <body>
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
