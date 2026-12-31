import {notFound} from 'next/navigation';
import {isAppLocale, type AppLocale} from './routing';

/**
 * locale مسیر را اعتبارسنجی می‌کند و در صورت نامعتبر بودن صفحه ۴۰۴ را برمی‌گرداند.
 * این بررسی دفاعی است؛ proxy مسیرهای locale نامعتبر را پیش‌تر هدایت می‌کند.
 * @param value مقدار خام پارامتر `locale`
 * @returns locale معتبر و تایپ‌شده
 */
export function resolveAppLocale(value: string): AppLocale {
  if (!isAppLocale(value)) {
    notFound();
  }

  return value;
}
