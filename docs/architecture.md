# معماری BankDash

> **وضعیت:** الگوی کانونیک معماری برای همه مراحل پیاده‌سازی.
> **تاریخ:** 2026-12-31
> **محدوده:** سند فنی/معماری؛ پیاده‌سازی هر بخش فقط با prompt صریح همان مرحله و طبق Quality Gates و GitHub workflow مجاز است.
>
> هر prompt پیاده‌سازی در آینده باید به این سند ارجاع دهد. عامل نباید برای فهم الگو مجبور باشد معماری یک صفحه دیگر را کپی یا حدس بزند. در صورت تعارض بین این سند، `PRD.md`، `docs/design-decisions.md` و `AGENTS.md`، توقف و گزارش تعارض الزامی است.

## 1. اصول کلی

- معماری **feature-based** است: هر صفحه محصول یک feature واکنش‌گرا دارد.
- مرزهای ماژول باید روشن باشند: featureها مستقل‌اند، shared فقط چیزهای واقعاً مشترک را دارد و core/i18n نقش زیرساخت سراسری دارند.
- **Server Component پیش‌فرض** است؛ `"use client"` فقط روی کوچک‌ترین جزیره تعاملی لازم قرار می‌گیرد.
- منطق از نمایش جدا است: screen فایل‌ها بخش‌ها را compose می‌کنند و نگرانی‌های منطقی مستقل در hookهای همان feature قرار می‌گیرند.
- داده mock فقط از طریق repository در دسترس است؛ جایگزینی با API واقعی نباید بازنویسی کامپوننت‌ها را لازم کند.
- پکیج جدید فقط با تصمیم صریح؛ تنها پکیج جدید تأییدشده `next-intl` است و نصب آن فقط در مرحله‌ای که prompt صریح اجازه دهد انجام می‌شود.
- هیچ کد پیاده‌سازی خارج از محدوده prompt صریح هر مرحله نوشته یا تغییر داده نمی‌شود.

## 2. ساختار کانونیک پوشه‌ها

```text
src/
  app/
    [locale]/
      layout.tsx
      (dashboard)/
        layout.tsx
        dashboard/
          page.tsx
        transactions/
          page.tsx
        accounts/
          page.tsx
        investments/
          page.tsx
        credit-cards/
          page.tsx
        loans/
          page.tsx
        services/
          page.tsx
        settings/
          page.tsx
  proxy.ts                      # request interception next-intl؛ نه middleware.ts
  core/
    fonts/                      # تعریف فونت‌های محلی Vazir/Geist با next/font/local
    theme/                      # تعریف تم‌ها، توکن‌های معنایی و منطق زمان Automatic
    config/                     # پیکربندی سراسری اپلیکیشن
  i18n/
    routing.ts                  # routing و locales
    request.ts                  # request config
    navigation.ts               # Link/redirect/usePathname و ... سازگار با locale
    server.ts                   # helperهای سمت سرور
  messages/
    fa/
      common.json
      layout.json
      dashboard.json
      transactions.json
      accounts.json
      investments.json
      credit-cards.json
      loans.json
      services.json
      settings.json
    en/
      common.json
      layout.json
      dashboard.json
      transactions.json
      accounts.json
      investments.json
      credit-cards.json
      loans.json
      services.json
      settings.json
  features/
    dashboard/
      Dashboard.tsx
      index.ts
      components/
        index.ts
      hooks/
        index.ts
      data/
        dashboard.repository.ts
        dashboard.mock.ts
      types/
        index.ts
      constants/
        index.ts                # فقط در صورت نیاز
      lib/                      # فقط در صورت نیاز
    transactions/
      ...
    accounts/
      ...
    investments/
      ...
    credit-cards/
      ...
    loans/
      ...
    services/
      ...
    settings/
      Settings.tsx
      index.ts
      components/
        index.ts
      hooks/
        index.ts
      data/
        settings.repository.ts
        settings.mock.ts
      types/
        index.ts
  shared/
    layout/
      DashboardShell/
        components/
          index.ts
        hooks/
          index.ts
        index.ts
      Header/
        components/
          index.ts
        hooks/
          index.ts
        index.ts
      Sidebar/
        components/
          index.ts
        hooks/
          index.ts
        index.ts
      MobileNavigation/
        components/
          index.ts
        hooks/
          index.ts
        index.ts
    components/
      ui/                       # Button, Input, Card, Table, Tabs, Toggle و ...
      banking/                  # کارت بانکی، ردیف تراکنش، primitiveهای بانکی مشترک
      data-display/             # DataTable، Pagination، SummaryCard و ...
      charts/                   # نمودارهای SVG/CSS مشترک
      feedback/                 # Loading/Empty/Error/Success
      toast/                    # Provider/Hook/Viewport سفارشی
      icons/                    # آیکون‌های SVG داخلی
    hooks/                      # هوک‌های مشترک
    lib/                        # فرمت‌کننده‌ها، helperهای تاریخ/ارز/عدد و ...
    types/                      # تایپ‌های مشترک دامنه/UI/API
```

**نکته:** پوشه خالی ساخته نمی‌شود. زیرپوشه‌هایی مثل `components/`، `hooks/`، `constants/` و `lib/` فقط وقتی ایجاد می‌شوند که محتوای واقعی داشته باشند. نام featureها دقیقاً همان‌هایی است که در بخش ۳ آمده‌اند.

## 3. Featureها و routeها

### 3.1 فهرست featureها

| صفحه | Feature | Route segment پیشنهادی/کانونیک | توضیح |
| --- | --- | --- | --- |
| Dashboard | `dashboard` | `dashboard` | نمای کلی |
| Transactions | `transactions` | `transactions` | تراکنش‌ها |
| Accounts | `accounts` | `accounts` | حساب‌ها |
| Investments | `investments` | `investments` | سرمایه‌گذاری‌ها |
| Credit Cards | `credit-cards` | `credit-cards` | کارت‌های اعتباری |
| Loans | `loans` | `loans` | وام‌ها |
| Services | `services` | `services` | خدمات |
| Settings | `settings` | `settings` | یک feature با سه زبانه Edit Profile / Preferences / Security |

مسیر Dashboard در فارسی `/dashboard` و در انگلیسی `/en/dashboard` است. Settings روی یک route با query tabs است: `?tab=edit-profile`، `?tab=preferences` و `?tab=security`؛ زبانه پیش‌فرض `edit-profile` است و مقدار نامعتبر به آن برمی‌گردد. `My Privileges` تا تصمیم مالک محصول در navigation نیست و route یا صفحه placeholder ندارد. مسیر `/` به `/dashboard`، `/fa` و `/fa/dashboard` به `/dashboard`، `/en` به `/en/dashboard` و پیشوند locale پشتیبانی‌نشده مانند `/de/dashboard` به `/dashboard` هدایت می‌شود.

### 3.2 قواعد `page.tsx`

فایل‌های `page.tsx` زیر `src/app/[locale]/(dashboard)/...` **نازک** هستند و فقط این مسئولیت‌ها را دارند:

1. routing و تعیین صفحه.
2. اعتبارسنجی locale/params و هدایت locale نامعتبر به معادل `fa`.
3. تعریف metadata (از پیام‌های i18n، بدون رشته hardcode).
4. اتصال اولیه داده سمت سرور (از طریق repository یا لایه داده feature).
5. رندر کردن screen همان feature (import از `src/features/<feature>`).

صفحه‌ها نباید منطق تجاری، محاسبات پیچیده، mock داده یا جزئیات UI feature را در خود نگه دارند. در Next.js 16 پارامترهای مسیر (`params` / `searchParams`) Promise هستند و باید از تایپ‌های تولیدشده مثل `PageProps<'/route'>` و `LayoutProps<'/route'>` استفاده شود؛ جزئیات دقیق از `node_modules/next/dist/docs/` خوانده شود.

## 4. قالب کانونیک هر feature

```text
src/features/<feature>/
  <Feature>.tsx                  # screen؛ بخش‌ها را compose می‌کند
  index.ts                       # فقط screen و تایپ‌های عمومی لازم را export می‌کند
  components/
    index.ts                     # export کامپوننت‌های داخلی feature
    ...                          # کامپوننت‌های مخصوص همین صفحه
  hooks/
    index.ts
    ...                          # هوک‌های نگرانی‌های منطقی مستقل همین feature
  data/
    <feature>.repository.ts      # قرارداد/پیاده‌سازی repository
    <feature>.mock.ts            # mock داده تایپ‌شده
  types/
    index.ts
  constants/
    index.ts                     # فقط در صورت نیاز؛ پیکربندی ثابت UI، بدون داده mock/سرور
  lib/
    ...                          # فقط در صورت نیاز؛ منطق خالص مخصوص feature
```

قواعد feature:

- **Settings** یک feature است و سه زبانه را در همان feature مدیریت می‌کند؛ سه feature یا سه صفحه مستقل نسازید.
- کامپوننت‌های مخصوص یک صفحه داخل همان feature می‌مانند.
- کامپوننتی که در **دو یا چند feature** استفاده می‌شود باید به `src/shared/components` منتقل شود.
- هیچ featureی نباید کامپوننت، hook، lib یا mock داخلی feature دیگر را import کند.
- `index.ts` ریشه feature فقط screen و تایپ‌های عمومی لازم را export می‌کند؛ همه چیزهای داخلی با import نسبی/داخلی استفاده می‌شوند.
- یک feature هرگز نباید barrel ریشه خودش را import کند (import از `src/features/<feature>` در داخل خودش ممنوع است).
- هیچ barrel تجمیعی `src/features/index.ts` وجود ندارد.
- پوشه‌های خالی ایجاد نمی‌شوند.

## 5. جداسازی منطق از نمایش

- فایل screen فقط بخش‌ها (sections) را compose می‌کند و تا حد امکان نمایشی/ترکیبی است.
- هر نگرانی منطقی مستقل (مثل فیلتر جدول، صفحه‌بندی، فرم، وضعیت منو، منطق نمودار) فایل hook جداگانه در `hooks/` همان feature دارد.
- hookها می‌توانند نقش section view-model را داشته باشند، اما نام‌گذاری رسمی MVVM الزامی نیست.
- برای یک کامپوننت صرفاً نمایشی (presentational) hook نسازید.
- منطق خالص و قابل تست (تبدیل داده، فرمت، تشخیص زمان تم) در `lib/` یا helperهای مناسب قرار می‌گیرد، نه داخل JSX.

## 6. مرز Server/Client

- پیش‌فرض **Server Component** است.
- `"use client"` فقط روی کوچک‌ترین جزیره تعاملی لازم قرار می‌گیرد؛ نمونه‌ها:
  - فرم‌ها
  - tabs
  - menus
  - نمودارهایی که تعامل دارند
  - کنترل‌های تم و زبان
  - toast
  - state محلی UI
- تا حد امکان داده و ساختار صفحه در Server Component بماند و فقط بخش تعاملی client شود.
- در Next.js 16.5.3 مقدارهای `cacheComponents: true` و `partialPrefetching: true` فعال‌اند؛ الگوهای caching/Suspense باید مطابق مستندات همان نسخه در `node_modules/next/dist/docs/` پیاده شوند.

## 7. داده، repository و mock

- mock داده فقط توسط `data/<feature>.repository.ts` (یا لایه repository) import می‌شود.
- کامپوننت‌ها و hookها هرگز `*.mock.ts` را مستقیماً import نمی‌کنند.
- repositoryها قرارداد تایپ‌شده ارائه می‌دهند تا جایگزینی mock با API واقعی بدون بازنویسی UI ممکن باشد.
- پیکربندی ثابت UI در `constants/` می‌ماند و نباید شامل رکوردهای mock/سرور باشد.
- داده ناقص/ناموجود/خطا باید در تایپ‌ها و UI حالت صریح داشته باشد.
- دامنه Auth/API واقعی باز است؛ هیچ endpoint یا احراز هویتی حدس زده نمی‌شود.

## 8. Layout و shared

- `DashboardShell`، `Header`، `Sidebar` و `MobileNavigation` فقط در `src/shared/layout` پیاده‌سازی می‌شوند و هر کدام در صورت نیاز `components/`، `hooks/` و `index.ts` خود را دارند.
- صفحات جدید نباید پوسته داشبورد را دوباره بسازند یا کپی کنند.
- UI مشترک، primitiveهای بانکی، data-display، charts، feedback، toast و آیکون‌های SVG در `src/shared/components` قرار می‌گیرند.
- هوک‌های مشترک در `src/shared/hooks`، helperهای فرمت‌بندی در `src/shared/lib` و تایپ‌های مشترک در `src/shared/types`.
- پیش از ساخت هر عنصر جدید، `src/shared/components` و featureهای مرتبط بررسی می‌شوند. Button، Input، Card، Table، Tabs، Toggle و ... باید نسخه مشترک داشته باشند؛ استثناهای طراحی با prop/variant مستند می‌شوند، نه کپی جدید.
- `src/core` شامل فونت‌های سراسری، تعریف تم‌ها و پیکربندی اپلیکیشن است.
- `src/i18n` شامل helperهای routing/request/navigation/server مربوط به `next-intl` است.
- `src/messages` شامل فایل‌های پیام تفکیک‌شده است.

## 9. پکیج‌ها

- **تنها پکیج جدید تأییدشده:** `next-intl`؛ نصب فقط با مجوز صریح prompt همان مرحله و پس از بررسی سازگاری با Next.js `16.5.3` و React `19.3.1`.
- هیچ پکیج انیمیشن، toast، icon، chart، state management، form یا validation تأیید نشده است.
- کتابخانه‌های تست component/E2E نیازمند تأیید جداگانه هستند.
- پیش از افزودن هر پکیج، نیاز مشخص و گزینه‌های موجود/الزام PRD بررسی و تصمیم ثبت می‌شود.

## 10. i18n، locale و پیام‌ها

### 10.1 Localeها و routing

- localeها: `fa` (پیش‌فرض، RTL) و `en` (LTR).
- `fa` پیشوند URL ندارد (`/dashboard`) و `en` و هر locale غیرپیش‌فرض آینده پیشوند دارند (`/en/dashboard`)؛ این رفتار با next-intl `localePrefix: "as-needed"` و `defaultLocale: "fa"` پیاده می‌شود.
- locale فقط از URL تعیین می‌شود؛ تشخیص locale از cookie یا `Accept-Language` غیرفعال است تا URL بدون پیشوند همیشه فارسی باشد.
- `/` به `/dashboard`، `/fa` و `/fa/dashboard` به `/dashboard`، `/en` به `/en/dashboard` و پیشوند locale پشتیبانی‌نشده مانند `/de/dashboard` به معادل فارسی `/dashboard` هدایت می‌شود؛ query string مرتبط در هدایت locale حفظ می‌شود.
- تغییر زبان باید مسیر و queryهای مرتبط را حفظ کند و بدون refresh کامل صفحه با APIهای navigation مربوط به next-intl انجام شود.
- `generateStaticParams` در جایی که برای رندر استاتیک لازم است برای `fa` و `en` تعریف می‌شود.
- زبان و جهت روی `<html>` با `lang` و `dir` منعکس می‌شوند (`fa`/`rtl` و `en`/`ltr`).
- سوئیچر زبان باید برای صفحه‌خوان و کیبورد قابل استفاده باشد و وضعیت انتخاب‌شده را مشخص کند.

### 10.2 Next.js 16.5.3 و next-intl

- فایل request interception **`src/proxy.ts`** است؛ هرگز `middleware.ts` قدیمی ایجاد نشود. wrapper سفارشی فقط برای پیشوندهای locale پشتیبانی‌نشده و هدایت‌های لازم به کار می‌رود و نباید API routes، Next.js internals، static assets، فایل‌های دارای extension یا routeهای معتبر برنامه را intercept کند.
- برای Next.js 16.3+، `next-intl` به‌صورت پیش‌فرض locale را از `next/root-params` می‌خواند. بنابراین `setRequestLocale` را در هر layout/page برنامه‌ریزی نکنید، مگر اینکه مستندات رسمی همان نسخه نصب‌شده `next-intl` لازم بودن آن را ثابت کند.

### 10.3 فایل‌های پیام

پیام‌ها بر اساس locale و صفحه تفکیک می‌شوند:

```text
src/messages/fa/{common,layout,dashboard,transactions,accounts,investments,credit-cards,loans,services,settings}.json
src/messages/en/{common,layout,dashboard,transactions,accounts,investments,credit-cards,loans,services,settings}.json
```

قواعد:

- هدف این است که هر صفحه فقط پیام‌های `common`، `layout` و پیام‌های اختصاصی همان صفحه را دریافت کند.
- **تقسیم فایل‌ها به‌تنهایی بارگذاری سبک‌تر را ثابت نمی‌کند:** اگر request config همه namespaceها را merge کند و client provider همه را دریافت کند، این فقط سازمان‌دهی فایل‌هاست نه کاهش payload.
- مرحله skeleton باید از خروجی build/route بررسی کند کدام پیام‌ها به client هر صفحه می‌رسند و تا ارائه شواهد، ادعای «بارگذاری per-page» نکند.
- مجموعه کلیدهای `fa` و `en` باید یکسان باشد (تست خودکار تطابق کلیدها).
- هیچ رشته کاربرمحور hardcode نمی‌شود؛ شامل metadata، پیام‌های اعتبارسنجی، `aria-label`ها و برچسب‌های نمودار.
- اعداد، ارز، تاریخ و زمان نسبی با `Intl.*` و locale فعال قالب‌بندی می‌شوند.
- چیدمان با propertyهای منطقی CSS انجام می‌شود (`ms-*`/`me-*`، `ps-*`/`pe-*`، `start-*`/`end-*`، `text-start`/`text-end`، `border-s`/`border-e`، `rounded-s-*`/`rounded-e-*`). از `left`/`right` فیزیکی فقط در موارد استثنایی و مستند استفاده شود.
- آیکون‌های جهت‌دار، جدول‌ها، صفحه‌بندی و نمودارها باید در RTL و LTR درست کار کنند؛ آیکون‌های غیرجهت‌دار بی‌دلیل آینه نشوند.

## 11. فونت‌ها

- فونت‌ها **local** و با `next/font/local` بارگذاری می‌شوند. فایل‌های دقیق مالک محصول در `src/core/fonts/` عبارت‌اند از:
  - `Vazir-FD-WOL.woff2` برای Vazir weight 400.
  - `Vazir-Bold-FD-WOL.woff2` برای Vazir weight 700.
  - `Geist-Medium.woff2` برای Geist weight 500.
  - `Geist-Bold.woff2` برای Geist weight 700.
- Geist Regular و فایل Inter در این پروژه وجود ندارند؛ دانلود یا جایگزینی فونت دیگر مجاز نیست.
- متن بدنه انگلیسی از Geist Medium (500) و عنوان/تأکید انگلیسی از Geist Bold (700) استفاده می‌کند. متن فارسی Vazir regular/bold است.
- پشته فونت فارسی: Vazir در اولویت و Geist به‌عنوان fallback برای گلیف‌های لاتین. پشته فونت انگلیسی: Geist در اولویت و Vazir به‌عنوان fallback برای گلیف‌های فارسی.
- `font-synthesis: none` (یا معادل معتبر) اعمال می‌شود تا مرورگر وزن bold/italic ناموجود را جعل نکند.
- CSS variable خانواده فونت‌ها و اندازه‌ها در توکن‌های معنایی متمرکز می‌شوند؛ استفاده از Google Fonts یا font starter قبلی حذف می‌شود.

## 12. تم‌ها و توکن‌ها

- تم‌ها: **Morning** (Figma)، **Afternoon** (روشن گرم مشتق از Morning)، **Night** (سرمه‌ای تیره مشتق از Morning) و **Automatic**.
- انتخاب دستی بر Automatic اولویت دارد و بازگشت به Automatic ممکن است.
- بازه‌های تأییدشده Automatic بر اساس زمان محلی سیستم: Morning `05:00–12:59`، Afternoon `13:00–18:59`، Night `19:00–04:59`.
- ترجیح تم در cookie با نام `bankdash-theme`، `Path=/`، `SameSite=Lax` و max age یک‌ساله ذخیره می‌شود؛ `localStorage` منبع اصلی نیست. نبود cookie معتبر به معنی `automatic` است.
- مقدارهای ترجیح تم: `morning`، `afternoon`، `night` و `automatic`. تم حل‌شده پیش از اولین paint روی `<html data-theme="...">` اعمال می‌شود.
- رنگ‌ها، فونت‌ها، اندازه‌ها، فاصله‌ها، radiusها، سایه‌ها و z-indexها در یک لایه مرکزی به‌صورت **CSS custom properties معنایی** تعریف می‌شوند (مثلاً `--color-bg-canvas`، `--color-bg-surface`، `--color-text-primary`، `--color-text-muted`، `--color-border`، `--color-brand`، `--color-accent`، `--color-success`، `--color-warning`، `--color-danger`، `--color-info`، `--radius-card`، `--shadow-card`، `--space-*`، `--font-*`).
- مقادیر خام پالت فقط در تعریف توکن‌ها مجازند؛ در کامپوننت‌ها hex/px تکراری یا arbitrary valueهای پراکنده ممنوع است. از کلاس‌های معنایی Tailwind متصل به توکن‌ها استفاده شود.
- تم‌ها با override کردن توکن‌های معنایی روی `html[data-theme="morning" | "afternoon" | "night"]` اعمال می‌شوند؛ کامپوننت‌ها هرگز برای رنگ بر اساس نام تم شاخه‌بندی نمی‌کنند.
- رنگ نمودارها، وضعیت‌ها (success/warning/danger/info) و اسکلت‌های loading هم توکن دارند.
- ترجیح تم ماندگار است و تم اولیه پیش از اولین paint مشخص می‌شود تا FOUC/hydration mismatch رخ ندهد.
- در Automatic، عبور از مرز بازه‌ها و visible شدن مجدد تب تم را بازبینی می‌کند و تایمرها/listenerها cleanup می‌شوند.
- تغییر تم کاربر یا Automatic بدون refresh و بدون layout shift است. فقط هنگام تغییر تم حل‌شده پس از بارگذاری اولیه، کلاس انتقال موقت روی `<html>` افزوده می‌شود؛ فقط رنگ‌های مرتبط (مانند `background-color`، `color`، `border-color`، `box-shadow`، `fill`، `stroke`) حدود ۴۰۰ms با easing نرم انتقال می‌یابند، `transition: all` ممنوع است و کلاس پس از پایان حذف می‌شود. بارگذاری اولیه انیمیشن ندارد و `prefers-reduced-motion: reduce` تغییر فوری را تضمین می‌کند.
- کنتراست متن/کنترل‌ها در هر سه تم باید قابل قبول باشد.
- Night صرفاً `prefers-color-scheme` تیره نیست؛ یک تم کامل با توکن‌های مستقل است.
- توکن‌های رسمی Figma ناشناخته‌اند و تعارض آبی اصلی (`#1814F3` نمونه در برابر `#2D60FF` ثبت قبلی) حل‌نشده است؛ هیچ مقدار حدسی به‌عنوان توکن رسمی ثبت نمی‌شود. استفاده از `#1814F3` در Morning فقط به‌عنوان مقدار موقت measured/نمونه‌برداری‌شده مجاز است.
- فراخوانی Figma MCP فقط با مجوز صریح prompt همان مرحله و در صورت وجود سهمیه/دسترسی مجاز است؛ در غیر این صورت شواهد `docs/figma/` با حفظ برچسب‌های measured/sampled/inferred و تعارض‌های حل‌نشده مبناست.

## 13. آیکون‌ها

- آیکون‌ها کامپوننت‌های SVG داخلی هستند.
- از `currentColor` برای رنگ‌های قابل تغییر استفاده می‌شود.
- stroke، size و قواعد دسترس‌پذیری یکسان دارند (آیکون تزئینی `aria-hidden`؛ آیکون معنادار با عنوان/`aria-label` مناسب).
- icon font یا پکیج آیکون مجاز نیست.
- آیکون‌ها و شکل‌های برداری باید از Figma به‌صورت SVG واقعی استخراج شوند؛ اسکرین‌شات یا برش تصویری UI ممنوع است. `viewBox` حفظ می‌شود، رنگ‌ها با `currentColor`/توکن هم‌راستا می‌شوند و از ID تکراری پرهیز می‌شود.
- تصاویر واقعاً رستری (آواتار، تصویر کارت، illustration) با `next/image` و ابعاد/`alt` مناسب استفاده می‌شوند.

## 14. بازخوردها (Feedback) و Toast

### 14.1 کامپوننت‌های مشترک Feedback

چهار کامپوننت مشترک animated با CSS/SVG و **بدون پکیج انیمیشن**:

- **Loading:** اسکلت‌های هم‌شکل با صفحه/بخش (page/section-shaped skeletons).
- **Empty:** SVG animated ملایم و یک action مشخص.
- **Error:** SVG animated، پیام واضح و امکان تلاش مجدد.
- **Success:** انیمیشن کشیدن تیک (check drawing) با حرکت حرفه‌ای و کنترل‌شده.

### 14.2 Toast

- Provider/Hook/Viewport سفارشی و مشترک.
- انواع: success، error، warning، info.
- صف با محدودیت نمایش کم.
- auto-dismiss با نمایش پیشرفت (progress).
- توقف روی hover/focus.
- close و action اختیاری.
- `aria-live` مناسب.
- جای‌گذاری درست در RTL و LTR.
- سازگار با هر سه تم.

## 15. نمودارها (Charts)

- نمودارها SVG/CSS سفارشی هستند؛ پکیج chart مجاز نیست.
- انیمیشن در اولین مشاهده (first view) و تغییر داده با تکنیک‌های `transform`/`opacity`/`stroke` انجام می‌شود.
- هر نمودار باید جایگزین متنی/جدولی یا خلاصه دسترس‌پذیر داشته باشد.
- انیمیشن باید `prefers-reduced-motion` را رعایت کند.
- نمودارهای تعاملی در صورت سنگین بودن مطابق قواعد lazy loading بخش 16 بارگذاری می‌شوند.
- داده نمودار از repository/layer داده می‌آید؛ legend و برچسب‌ها از i18n و داده واقعی، نه متن قالب Figma.

## 16. کارایی، Lazy Loading و مرزها

- معماری تمیز، کارایی، باندل کوچک، مصرف حافظه پایین و عدم تکرار کد اولویت‌های صریح پروژه‌اند.
- **Route-level code splitting** الزامی است.
- بخش‌های سنگین below-fold، نمودارهای تعاملی، مودال‌ها و پنل‌ها به‌صورت dynamic بارگذاری می‌شوند و نزدیک viewport mount می‌شوند؛ اسکلت هم‌اندازه برای جلوگیری از layout shift نمایش داده می‌شود.
- پوسته حیاتی (shell)، header، sidebar، عنوان صفحه و محتوای above-fold بلافاصله رندر می‌شوند؛ آن‌ها را به‌صورت مصنوعی lazy نکنید.
- تصاویر below-fold lazy هستند؛ تصاویر حیاتی ابعاد را reserve می‌کنند.
- لیست‌ها/جدول‌های طولانی در صورت مادی‌بودن هزینه DOM/حافظه از pagination یا virtualization استفاده می‌کنند. لیست‌های کوتاه ثابت virtualize نمی‌شوند.
- بخش‌های مستقل صفحه به‌صورت موازی با Suspense، loading، empty و error boundary جداگانه بارگذاری می‌شوند. یک بخش کند یا خطادار نباید کل صفحه را مسدود یا خراب کند. از waterfallهای درخواست پرهیز شود.
- کامپوننت‌ها صرفاً به‌دلیل خروج از viewport unmount نمی‌شوند؛ این کار state/scroll را از بین می‌برد و ممکن است هزینه بیشتری داشته باشد. تایمرها، listenerها، observerها و درخواست‌های abortشده باید cleanup شوند. cacheها محدود بمانند و از کپی‌های تکراری یک داده پرهیز شود.
- کد به chunkهای معنادار بر اساس route، feature، بخش سنگین، modal/panel و shared primitive تقسیم می‌شود. فایل‌های بزرگ چندمسئولیتی ممنوع‌اند.
- از `memo`، `useMemo`، `useCallback`، `useTransition`، `useDeferredValue` و سایر hookها فقط وقتی استفاده شود که مشکل واقعی رندر، identity، محاسبه سنگین یا responsiveness را حل کند. memoize کردن همه‌چیز به‌صورت پیش‌فرض ممنوع است؛ پیچیدگی و هزینه حافظه اضافه می‌کند.

## 17. واکنش‌گرایی، تعامل و دسترس‌پذیری

- دسکتاپ، تبلت و موبایل همان قابلیت‌ها و حالت‌های تعاملی محصول را حفظ می‌کنند و فقط به نوع ورودی تطبیق می‌یابند: hover فقط در دستگاه‌های دارای hover، focus-visible، active/pressed، selected، disabled، loading، error و success.
- محدوده‌های لمسی و کار با کیبورد باید قابل استفاده بمانند.
- شبکه‌های سیال، محدودیت‌های min/max، wrapping و قواعد truncation باید عرض‌های میانی و برچسب‌های بلندتر فارسی را پوشش دهند. مقیاس‌کردن ثابت بوم 1440 ممنوع است.
- دسترس‌پذیری الزامی است: HTML معنایی، labelها، مدیریت focus برای منوها/مودال‌ها/تب‌ها، focus visible، کنتراست در همه تم‌ها/زبان‌ها، reduced motion و اعلام async برای screen reader.
- `button` برای اقدام و `Link` برای ناوبری استفاده می‌شود.
- حالت‌های داده‌محور: Loading، Empty، Error با retry، Success و Partial. فرم‌ها: validation، submitting/disabled، موفقیت و خطا.
- از استایل inline فقط برای مقادیر پویای واقعی (مثل موقعیت نمودار) مجاز است؛ استایل‌ها با Tailwind v4 + متغیرهای CSS هستند.

## 18. کیفیت کد، کامنت‌ها و تست

### 18.1 TypeScript و کامنت‌ها

- TypeScript سخت‌گیرانه (`strict: true`)؛ از `any` بدون دلیل استثنایی مستند پرهیز شود.
- props، داده‌های API/repository و حالت‌های ناموجود/خطا باید تایپ صریح داشته باشند.
- کامنت/JSDoc فارسی برای کامپوننت‌های عمومی، hookها، توابع، repositoryها و منطق غیرواضح الزامی است و باید هدف، ورودی‌ها، خروجی‌ها، side effectها و دلیل را توضیح دهد.
- کامنت خط‌به‌خط JSX واضح نوشته نمی‌شود.
- شناسه‌های کد انگلیسی می‌مانند.

### 18.2 تست و Quality Gates

هر مرحله پیاده‌سازی باید این‌ها را اجرا و گزارش کند:

```bash
npm run lint
npx tsc --noEmit
# تست‌های مرتبط (در صورت وجود)
npm run build
```

- مرحله تا وقتی این checkها موفق نشده‌اند تمام‌شده محسوب نمی‌شود؛ در صورت خطا، خطای دقیق گزارش می‌شود و پنهان نمی‌شود.
- راهبرد تست بدون پکیج جدید: **Node built-in test runner** برای منطق خالص، فرمت‌کننده‌ها، تشخیص زمان تم، تطابق کلید پیام‌ها و تبدیل‌های repository/داده.
- lint/typecheck/build برای integration.
- checkهای دستی مستند برای عرض‌های واکنش‌گرا، RTL/LTR، سه تم، کیبورد/focus، reduced motion، Loading/Empty/Error/Success، toast و انیمیشن نمودار.
- پکیج‌های تست component/E2E نیازمند تأیید جداگانه هستند.
- promptهای پیاده‌سازی آینده باید به `docs/architecture.md` ارجاع دهند؛ عامل نباید منتظر دستور «مثل صفحه دیگر بساز» بماند.

## 19. مرز پیاده‌سازی

این سند مرجع معماری است و به‌تنهایی مجوز کدنویسی نیست. ایجاد هر پوشه، فایل `src/`، نصب `next-intl`، افزودن فونت‌ها، توکن‌ها یا تست‌ها فقط در محدوده prompt صریح هر مرحله و پس از رعایت Quality Gates و GitHub workflow مجاز است.
