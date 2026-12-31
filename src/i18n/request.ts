import * as rootParams from 'next/root-params';
import {hasLocale} from 'next-intl';
import {getRequestConfig} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {routing} from './routing';

/**
 * پیکربندی درخواست next-intl برای Server Components.
 * locale از `next/root-params` خوانده می‌شود و فقط پیام‌های مشترک `common` و
 * `layout` در این سطح بارگذاری می‌شوند؛ پیام‌های اختصاصی هر صفحه فقط در همان
 * صفحه/feature بارگذاری می‌شوند تا payload هر route جدا بماند.
 */
export default getRequestConfig(async ({locale}) => {
  let resolvedLocale = locale;

  if (!resolvedLocale) {
    const paramValue = await rootParams.locale();
    if (hasLocale(routing.locales, paramValue)) {
      resolvedLocale = paramValue;
    } else {
      notFound();
    }
  }

  const [common, layout] = await Promise.all([
    import(`../messages/${resolvedLocale}/common.json`),
    import(`../messages/${resolvedLocale}/layout.json`)
  ]);

  return {
    locale: resolvedLocale,
    messages: {
      common: common.default,
      layout: layout.default
    }
  };
});
