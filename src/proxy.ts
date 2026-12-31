import createMiddleware from 'next-intl/middleware';
import {NextResponse, type NextRequest} from 'next/server';
import {routing} from './i18n/routing';

const handleI18nRouting = createMiddleware(routing);

const HOME_PATH = '/dashboard';
const LOCALE_LIKE_SEGMENT = /^[a-z]{2}(?:-[a-z]{2})?$/i;

/**
 * هدایت ۳۰۷ داخلی با حفظ query string فعلی.
 * @param request درخواست ورودی
 * @param pathname مسیر مقصد
 * @returns پاسخ هدایت
 */
function redirectTo(request: NextRequest, pathname: string): NextResponse {
  const url = request.nextUrl.clone();
  url.pathname = pathname;
  return NextResponse.redirect(url);
}

/**
 * Proxy برنامه: هدایت‌های صریح root/locale و localeهای پشتیبانی‌نشده را انجام
 * می‌دهد و در بقیه موارد مسیرهای معتبر را به middleware رسمی next-intl می‌سپارد.
 * matcher این فایل API routes، اینترنال‌های Next.js، assetهای استاتیک و
 * فایل‌های دارای extension را از interception خارج می‌کند.
 * @param request درخواست ورودی Next.js
 * @returns پاسخ هدایت، rewrite یا ادامه درخواست
 */
export default function proxy(request: NextRequest) {
  const {pathname} = request.nextUrl;

  if (pathname === '/') {
    return redirectTo(request, HOME_PATH);
  }

  // `/fa` و `/fa/...` باید به معادل بدون پیشوند فارسی هدایت شوند.
  if (pathname === '/fa' || pathname === '/fa/') {
    return redirectTo(request, HOME_PATH);
  }
  if (pathname.startsWith('/fa/')) {
    const rest = pathname.slice('/fa'.length);
    return redirectTo(request, rest.length > 1 ? rest : HOME_PATH);
  }

  // `/en` ریشه انگلیسی به Dashboard انگلیسی هدایت می‌شود؛ `/en/...` معتبر است.
  if (pathname === '/en' || pathname === '/en/') {
    return redirectTo(request, '/en/dashboard');
  }

  const segments = pathname.split('/').filter(Boolean);
  const firstSegment = segments[0];
  if (
    firstSegment &&
    LOCALE_LIKE_SEGMENT.test(firstSegment) &&
    !(routing.locales as readonly string[]).includes(firstSegment.toLowerCase())
  ) {
    const rest = segments.slice(1);
    const target = rest.length > 0 ? `/${rest.join('/')}` : HOME_PATH;
    return redirectTo(request, target);
  }

  return handleI18nRouting(request);
}

export const config = {
  // همه مسیرهای صفحه‌ای به‌جز API routes، اینترنال‌های Next.js و فایل‌های دارای extension
  matcher: ['/((?!api|trpc|_next|_vercel|.*\\..*).*)']
};
