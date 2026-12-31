/** نام cookie نگهداری ترجیح تم کاربر. */
export const THEME_COOKIE_NAME = 'bankdash-theme';

/** حداکثر عمر cookie تم: یک سال کامل (۳۶۵ روز). */
export const THEME_COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 365;

/** مقدارهای مجاز ترجیح تم. */
export const THEME_PREFERENCES = [
  'morning',
  'afternoon',
  'night',
  'automatic'
] as const;

/** نوع اتحادی ترجیح تم انتخابی کاربر. */
export type ThemePreference = (typeof THEME_PREFERENCES)[number];

/** تم‌های حل‌شده نهایی که روی `html[data-theme]` اعمال می‌شوند. */
export const RESOLVED_THEMES = ['morning', 'afternoon', 'night'] as const;

/** نوع اتحادی تم حل‌شده. */
export type ResolvedTheme = (typeof RESOLVED_THEMES)[number];

/**
 * بررسی می‌کند مقدار ورودی یک ترجیح تم مجاز باشد.
 * @param value مقدار نامشخص (cookie، query یا ورودی کاربر)
 * @returns آیا مقدار در فهرست ترجیح‌های مجاز است
 */
export function isThemePreference(value: unknown): value is ThemePreference {
  return (
    typeof value === 'string' &&
    (THEME_PREFERENCES as readonly string[]).includes(value)
  );
}

/**
 * ترجیح تم را parse می‌کند و مقدار نامعتبر/خالی را به `automatic` برمی‌گرداند.
 * @param value مقدار خام cookie یا null
 * @returns ترجیح تم معتبر
 */
export function parseThemePreference(
  value: string | null | undefined
): ThemePreference {
  return isThemePreference(value) ? value : 'automatic';
}

/**
 * مقدار یک cookie را از رشته `document.cookie` یا هدر Cookie استخراج می‌کند.
 * @param cookieHeader رشته کامل cookieها با جداکننده `;`
 * @param name نام cookie
 * @returns مقدار decodeشده یا `undefined` در نبود cookie
 */
export function getCookieValue(
  cookieHeader: string,
  name: string = THEME_COOKIE_NAME
): string | undefined {
  for (const part of cookieHeader.split(';')) {
    const trimmed = part.trim();
    if (!trimmed.startsWith(`${name}=`)) {
      continue;
    }

    const rawValue = trimmed.slice(name.length + 1);
    try {
      return decodeURIComponent(rawValue);
    } catch {
      return undefined;
    }
  }

  return undefined;
}

/**
 * ترجیح تم را از رشته cookie می‌خواند؛ نبود یا نامعتبر بودن مقدار یعنی Automatic.
 * @param cookieHeader رشته cookieها
 * @returns ترجیح تم معتبر
 */
export function readThemePreference(cookieHeader: string): ThemePreference {
  return parseThemePreference(getCookieValue(cookieHeader));
}

/**
 * بررسی می‌کند شیء Date معتبر باشد.
 * @param date تاریخ ورودی
 * @returns آیا زمان عددی معتبر دارد
 */
function isValidDate(date: Date): boolean {
  return !Number.isNaN(date.getTime());
}

/**
 * بازه Automatic را بر اساس زمان محلی سیستم حل می‌کند:
 * Morning `05:00–12:59`، Afternoon `13:00–18:59` و Night `19:00–04:59`.
 * @param now زمان مرجع؛ پیش‌فرض زمان فعلی سیستم
 * @returns تم حل‌شده Morning/Afternoon/Night؛ برای تاریخ نامعتبر Morning
 */
export function resolveAutomaticTheme(now: Date = new Date()): ResolvedTheme {
  if (!isValidDate(now)) {
    return 'morning';
  }

  const hour = now.getHours();
  if (hour >= 5 && hour <= 12) {
    return 'morning';
  }
  if (hour >= 13 && hour <= 18) {
    return 'afternoon';
  }
  return 'night';
}

/**
 * ترجیح تم را به تم حل‌شده تبدیل می‌کند. انتخاب دستی بر Automatic اولویت دارد
 * و مقدار نامعتبر به Automatic برمی‌گردد.
 * @param preference ترجیح خام یا null
 * @param now زمان مرجع برای Automatic
 * @returns تم نهایی Morning/Afternoon/Night
 */
export function resolveTheme(
  preference: string | null | undefined,
  now: Date = new Date()
): ResolvedTheme {
  const parsed = parseThemePreference(preference);
  return parsed === 'automatic' ? resolveAutomaticTheme(now) : parsed;
}

/**
 * مرز بعدی تغییر خودکار تم را در زمان محلی محاسبه می‌کند.
 * مرزها ساعت‌های ۰۵:۰۰، ۱۳:۰۰ و ۱۹:۰۰ هستند.
 * @param now زمان مرجع
 * @returns تاریخ/زمان مرز بعدی
 */
export function getNextAutomaticBoundary(now: Date = new Date()): Date {
  const current = isValidDate(now) ? now : new Date();

  for (const hour of [5, 13, 19]) {
    const candidate = new Date(
      current.getFullYear(),
      current.getMonth(),
      current.getDate(),
      hour,
      0,
      0,
      0
    );
    if (candidate.getTime() > current.getTime()) {
      return candidate;
    }
  }

  return new Date(
    current.getFullYear(),
    current.getMonth(),
    current.getDate() + 1,
    5,
    0,
    0,
    0
  );
}

/**
 * رشته cookie تم را با ویژگی‌های موردنیاز تولید می‌کند:
 * `Path=/`، `SameSite=Lax` و max age یک‌ساله.
 * @param preference ترجیح تم معتبر
 * @returns رشته آماده برای `document.cookie`
 */
export function getThemeCookieString(preference: ThemePreference): string {
  return `${THEME_COOKIE_NAME}=${preference}; Path=/; SameSite=Lax; Max-Age=${THEME_COOKIE_MAX_AGE_SECONDS}`;
}
