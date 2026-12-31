/** شناسه‌های یکتای مقصدهای ناوبری اصلی برنامه. */
export type NavigationId =
  | 'dashboard'
  | 'transactions'
  | 'accounts'
  | 'investments'
  | 'credit-cards'
  | 'loans'
  | 'services'
  | 'settings';

/** مسیرهای داخلی معتبر ناوبری (بدون پیشوند locale). */
export type NavigationHref =
  | '/dashboard'
  | '/transactions'
  | '/accounts'
  | '/investments'
  | '/credit-cards'
  | '/loans'
  | '/services'
  | '/settings';

/** کلیدهای پیام برچسب ناوبری در namespace پیام‌های `layout`. */
export type NavigationLabelKey =
  | 'navigation.items.dashboard'
  | 'navigation.items.transactions'
  | 'navigation.items.accounts'
  | 'navigation.items.investments'
  | 'navigation.items.creditCards'
  | 'navigation.items.loans'
  | 'navigation.items.services'
  | 'navigation.items.settings';

/** کلیدهای پیام عنوان header در namespace پیام‌های `layout`. */
export type NavigationTitleKey =
  | 'header.titles.overview'
  | 'header.titles.transactions'
  | 'header.titles.accounts'
  | 'header.titles.investments'
  | 'header.titles.creditCards'
  | 'header.titles.loans'
  | 'header.titles.services'
  | 'header.titles.settings';

/** تعریف خالص یک مقصد ناوبری؛ مستقل از React و قابل تست در Node. */
export type NavigationItem = {
  id: NavigationId;
  href: NavigationHref;
  labelKey: NavigationLabelKey;
  titleKey: NavigationTitleKey;
};

/** مقصد ناوبری با برچسب و عنوان محلی‌شده برای رندر/search. */
export type LocalizedNavigationItem = {
  id: NavigationId;
  href: NavigationHref;
  label: string;
  title: string;
};

/**
 * مدل واحد ناوبری برای sidebar و drawer موبایل.
 * دقیقاً هشت مسیر پیاده‌سازی‌شده را شامل می‌شود و My Privileges در آن نیست.
 * Dashboard در ناوبری «داشبورد/Dashboard» و در عنوان header به‌عنوان
 * «نمای کلی/Overview» (تمایز ثبت‌شده Figma) نگاشت می‌شود.
 */
export const NAVIGATION_ITEMS = [
  {
    id: 'dashboard',
    href: '/dashboard',
    labelKey: 'navigation.items.dashboard',
    titleKey: 'header.titles.overview'
  },
  {
    id: 'transactions',
    href: '/transactions',
    labelKey: 'navigation.items.transactions',
    titleKey: 'header.titles.transactions'
  },
  {
    id: 'accounts',
    href: '/accounts',
    labelKey: 'navigation.items.accounts',
    titleKey: 'header.titles.accounts'
  },
  {
    id: 'investments',
    href: '/investments',
    labelKey: 'navigation.items.investments',
    titleKey: 'header.titles.investments'
  },
  {
    id: 'credit-cards',
    href: '/credit-cards',
    labelKey: 'navigation.items.creditCards',
    titleKey: 'header.titles.creditCards'
  },
  {
    id: 'loans',
    href: '/loans',
    labelKey: 'navigation.items.loans',
    titleKey: 'header.titles.loans'
  },
  {
    id: 'services',
    href: '/services',
    labelKey: 'navigation.items.services',
    titleKey: 'header.titles.services'
  },
  {
    id: 'settings',
    href: '/settings',
    labelKey: 'navigation.items.settings',
    titleKey: 'header.titles.settings'
  }
] as const satisfies readonly NavigationItem[];

/** تعیین می‌کند آیا pathname بدون پیشوند locale متعلق به این مقصد است. */
export function isNavigationItemActive(
  item: Pick<NavigationItem, 'href'>,
  pathname: string
): boolean {
  const normalizedPathname =
    pathname.length > 1 && pathname.endsWith('/')
      ? pathname.slice(0, -1)
      : pathname;

  return (
    normalizedPathname === item.href ||
    normalizedPathname.startsWith(`${item.href}/`)
  );
}

/** مقصد فعال را از روی pathname بدون پیشوند locale پیدا می‌کند. */
export function getNavigationItemByPathname(
  pathname: string
): (typeof NAVIGATION_ITEMS)[number] | undefined {
  return NAVIGATION_ITEMS.find((item) =>
    isNavigationItemActive(item, pathname)
  );
}

/** نرمال‌سازی متن برای جستجوی فارسی/انگلیسی بدون حساسیت به حروف و فاصله. */
function normalizeSearchValue(value: string): string {
  return value
    .trim()
    .normalize('NFKC')
    .replace(/\u064A/g, '\u06CC')
    .replace(/\u0643/g, '\u06A9')
    .toLowerCase();
}

/**
 * فیلتر خالص مقصدهای ناوبری بر اساس برچسب یا عنوان محلی‌شده.
 * query خالی همه مقصدها را برمی‌گرداند تا listbox بتواند همه صفحه‌ها را نشان دهد.
 */
export function filterNavigationItems<
  T extends Pick<LocalizedNavigationItem, 'label' | 'title'>
>(items: readonly T[], query: string): T[] {
  const normalizedQuery = normalizeSearchValue(query);

  if (!normalizedQuery) {
    return [...items];
  }

  return items.filter(
    (item) =>
      normalizeSearchValue(item.label).includes(normalizedQuery) ||
      normalizeSearchValue(item.title).includes(normalizedQuery)
  );
}
