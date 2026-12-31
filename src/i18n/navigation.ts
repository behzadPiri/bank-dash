import {createNavigation} from 'next-intl/navigation';
import {routing} from './routing';

/**
 * APIهای ناوبری سازگار با locale که پیشوند زبان را خودکار مدیریت می‌کنند.
 * این wrapperها روی APIهای Next.js قرار می‌گیرند و pathname داخلی را بدون
 * پیشوند locale دریافت/برمی‌گردانند.
 */
export const {Link, redirect, usePathname, useRouter, getPathname} =
  createNavigation(routing);
