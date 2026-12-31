# تصمیم‌های طراحی و معماری BankDash

> **تاریخ:** 2026-12-31
> **وضعیت:** ثبت تصمیم‌های تأییدشده، پیشنهادهای تأییدنشده، سوالات باز و تعارض‌های حل‌شده/باز.
>
> این سند مکمل `PRD.md` و `docs/architecture.md` است. تصمیم‌های تأییدشده در این مرحله از دستور صریح مالک محصول آمده‌اند. شواهد `docs/figma/` دست‌نخورده باقی مانده‌اند و مواردی که در آن‌ها «باز/تأییدنشده» ثبت شده بود، فقط در حدی که در این مرحله صریحاً تأیید شده به‌روزرسانی می‌شوند. هیچ سوال باز به‌عنوان تصمیم ارائه نمی‌شود.

## 1. تصمیم‌های تأییدشده (Approved)

### D-01 — دامنه محصول و صفحات

- BankDash یک داشبورد بانکی واکنش‌گرا بر پایه طراحی Figma است.
- صفحات نسخه ۱: Dashboard، Transactions، Accounts، Investments، Credit Cards، Loans، Services و Settings.
- Settings **یک صفحه/feature** با سه زبانه `Edit Profile`، `Preferences` (برچسب Figma: `Preference`) و `Security` است؛ سه صفحه مستقل نیست. زبانه‌ها با query tabs روی یک route نمایش داده می‌شوند: `?tab=edit-profile`، `?tab=preferences` و `?tab=security`. زبانه پیش‌فرض `edit-profile` است و مقدار نامعتبر به `edit-profile` برمی‌گردد.
- مسیر Dashboard در فارسی `/dashboard` و در انگلیسی `/en/dashboard` است.
- `My Privileges` تا تصمیم مالک محصول در navigation نیست و هیچ route یا صفحه placeholder برای آن ساخته نمی‌شود.
- عرض‌های 1440 (دسکتاپ)، 1024 (تبلت) و 375 (موبایل) مرجع طراحی هستند، نه بوم ثابت. پیاده‌سازی در عرض‌های میانی باید سیال باشد و قابلیت‌ها در همه اندازه‌ها حفظ شوند.

### D-02 — زبان، جهت و i18n

- زبان‌ها: `fa` (پیش‌فرض، RTL) و `en` (LTR).
- `fa` پیشوند URL ندارد: `/dashboard`. `en` و هر locale غیرپیش‌فرض آینده پیشوند دارند: `/en/dashboard`. این رفتار با next-intl `localePrefix: "as-needed"` و `defaultLocale: "fa"` است.
- هدایت‌ها: `/fa/dashboard` → `/dashboard`، `/fa` → `/dashboard`، `/` → `/dashboard`، `/en` → `/en/dashboard`، و پیشوند locale پشتیبانی‌نشده مانند `/de/dashboard` → `/dashboard` (معادل فارسی)؛ query string مرتبط در هدایت locale حفظ می‌شود.
- locale فقط از URL تعیین می‌شود؛ تشخیص locale از cookie یا `Accept-Language` غیرفعال است تا URL بدون پیشوند همیشه فارسی باشد.
- تغییر زبان مسیر و queryهای مرتبط را حفظ می‌کند و بدون refresh کامل صفحه با APIهای navigation مربوط به next-intl انجام می‌شود.
- `generateStaticParams` در جایی که برای رندر استاتیک لازم است برای `fa` و `en` تعریف می‌شود.
- زبان و جهت روی `<html>` با `lang` و `dir` منعکس می‌شوند (`fa`/`rtl` و `en`/`ltr`).
- فایل request interception `src/proxy.ts` است، نه `middleware.ts`. wrapper سفارشی فقط برای پیشوند locale پشتیبانی‌نشده و هدایت‌های لازم است و نباید API routes، Next.js internals، static assets، فایل‌های دارای extension یا routeهای معتبر برنامه را intercept کند.
- با Next.js 16.5.3 و next-intl روی Next.js 16.3+، locale به‌صورت پیش‌فرض از `next/root-params` خوانده می‌شود؛ `setRequestLocale` در هر layout/page برنامه‌ریزی نمی‌شود مگر مستندات رسمی همان نسخه نصب‌شده `next-intl` لازم بودن آن را ثابت کند.
- پیام‌ها در `src/messages/{fa,en}/` به‌صورت `common`، `layout` و یک فایل برای هر صفحه تفکیک می‌شوند؛ مجموعه کلیدهای `fa` و `en` باید یکسان باشد.
- هر صفحه فقط `common`، `layout` و پیام‌های همان صفحه را دریافت می‌کند؛ تمام پیام‌های صفحات نباید در هر route یا client provider سراسری بارگذاری شوند. اثبات جداسازی payload باید از خروجی واقعی production ارائه شود، نه صرفاً تفکیک فایل‌ها.
- هیچ رشته کاربرمحور hardcode نمی‌شود؛ شامل metadata، validation، `aria-label` و برچسب‌های نمودار.
- اعداد، ارز، تاریخ و زمان نسبی با `Intl.*` و locale فعال قالب‌بندی می‌شوند؛ چیدمان از propertyهای منطقی CSS استفاده می‌کند.

### D-03 — تم‌ها و توکن‌ها

- تم‌های محصول: Morning (مبنای Figma)، Afternoon (روشن گرم مشتق از Morning)، Night (سرمه‌ای تیره مشتق از Morning) و Automatic.
- مقدارهای ترجیح تم: `morning`، `afternoon`، `night` و `automatic`. انتخاب دستی تم بر Automatic اولویت دارد و بازگشت به Automatic ممکن است.
- بازه‌های Automatic بر اساس زمان محلی سیستم تأیید شده‌اند: Morning از `05:00` تا `12:59`، Afternoon از `13:00` تا `18:59`، Night از `19:00` تا `04:59`.
- ترجیح تم در cookie با نام `bankdash-theme`، `Path=/`، `SameSite=Lax` و max age یک‌ساله ذخیره می‌شود؛ `localStorage` منبع اصلی ترجیح تم نیست. در نبود cookie معتبر، ترجیح `automatic` است.
- تم حل‌شده پیش از اولین paint روی `<html data-theme="...">` اعمال می‌شود تا FOUC/hydration mismatch رخ ندهد.
- Automatic در عبور از مرز بازه‌ها و هنگام visible شدن مجدد تب بازبینی می‌شود و تایمرها/listenerها cleanup می‌شوند.
- تغییر تم بدون refresh و بدون layout shift اعمال می‌شود. فقط هنگام تغییر تم حل‌شده پس از بارگذاری اولیه، کلاس انتقال موقت روی `<html>` افزوده می‌شود؛ فقط رنگ‌های مرتبط (مانند `background-color`، `color`، `border-color`، `box-shadow`، `fill`، `stroke`) حدود ۴۰۰ms با easing نرم انتقال می‌یابند، `transition: all` ممنوع است و کلاس پس از پایان حذف می‌شود. بارگذاری اولیه انیمیشن ندارد و با `prefers-reduced-motion: reduce` تغییر فوری است.
- رنگ‌ها در توکن‌های معنایی CSS متمرکز می‌شوند؛ کامپوننت‌ها هرگز بر اساس نام تم برای رنگ شاخه‌بندی نمی‌کنند.
- Night صرفاً حالت تیره `prefers-color-scheme` نیست؛ یک تم کامل با توکن‌های مستقل است.

### D-04 — معماری feature-based

- معماری کانونیک در `docs/architecture.md` تعریف شده است: یک feature واکنش‌گرا برای هر صفحه با نام‌های `dashboard`، `transactions`، `accounts`، `investments`، `credit-cards`، `loans`، `services`، `settings`.
- routeها زیر `src/app/[locale]/(dashboard)/...` قرار می‌گیرند و `page.tsx`ها نازک‌اند: routing، اعتبارسنجی locale/params، metadata، اتصال اولیه داده سمت سرور و رندر screen همان feature.
- قالب هر feature: `<Feature>.tsx`، `index.ts`، `components/`، `hooks/`، `data/<feature>.repository.ts`، `data/<feature>.mock.ts`، `types/` و در صورت نیاز `constants/` و `lib/`. پوشه خالی ساخته نمی‌شود.
- Settings یک feature با سه زبانه است.
- کامپوننت‌های مخصوص صفحه داخل همان feature می‌مانند؛ کامپوننت مشترک بین دو یا چند feature به `src/shared/components` منتقل می‌شود.
- هیچ featureی نباید internalهای feature دیگر (components، hooks، lib، mocks) را import کند.
- `index.ts` هر feature فقط screen و تایپ‌های عمومی لازم را export می‌کند. importهای داخلی نسبی/داخلی هستند؛ feature هرگز barrel ریشه خودش را import نمی‌کند. barrel تجمیعی `src/features/index.ts` وجود ندارد.
- Header، Sidebar، mobile navigation و DashboardShell در `src/shared/layout` هستند؛ هر کدام در صورت نیاز `components/`، `hooks/` و `index.ts` خود را دارند.
- UI مشترک، banking primitives، data-display، charts، feedback، toast و SVG icons در `src/shared/components`؛ هوک‌های مشترک در `src/shared/hooks`؛ helperهای فرمت‌بندی در `src/shared/lib`؛ تایپ‌های مشترک در `src/shared/types`.
- `src/core` شامل فونت‌های سراسری، تعریف تم‌ها و پیکربندی است. `src/i18n` شامل helperهای next-intl routing/request/navigation/server است. `src/messages` شامل پیام‌های تفکیک‌شده است.
- منطق از نمایش جدا است: screen بخش‌ها را compose می‌کند؛ نگرانی‌های منطقی مستقل hook جداگانه در `hooks/` feature دارند. hookها می‌توانند section view-model باشند اما نام‌گذاری رسمی MVVM الزامی نیست. برای کامپوننت صرفاً نمایشی hook ساخته نمی‌شود.
- Server Component پیش‌فرض است؛ `"use client"` فقط روی کوچک‌ترین جزیره تعاملی لازم (فرم، تب، منو، نمودار تعاملی، کنترل تم/زبان، toast و state محلی UI).
- mock داده فقط توسط repositoryها import می‌شود؛ کامپوننت و hook مستقیماً mock را import نمی‌کنند. پیکربندی ثابت UI در `constants` می‌ماند و نباید شامل رکوردهای سرور/mock باشد.

### D-05 — مرز داده نسخه ۱

- داده نسخه ۱ mock تایپ‌شده پشت repositoryها است.
- جایگزینی mock با API واقعی نباید بازنویسی کامپوننت‌ها را لازم کند.
- دامنه Auth/API واقعی در نسخه ۱ باز است و در بخش 3 ثبت شده است.

### D-06 — پکیج‌ها

- تنها پکیج جدید تأییدشده `next-intl` است؛ نصب آن فقط در مرحله‌ای که prompt صریح اجازه دهد و پس از بررسی سازگاری با Next.js `16.5.3` و React `19.3.1` انجام می‌شود.
- هیچ پکیج انیمیشن، toast، icon، chart، state management، form یا validation تأیید نشده است.
- پکیج‌های تست component/E2E نیازمند تأیید جداگانه هستند.

### D-07 — فونت‌ها و آیکون‌ها

- فونت‌ها local و با `next/font/local` از چهار فایل دقیق مالک محصول در `src/core/fonts/` بارگذاری می‌شوند:
  - `Vazir-FD-WOL.woff2` = Vazir regular weight 400.
  - `Vazir-Bold-FD-WOL.woff2` = Vazir bold weight 700.
  - `Geist-Medium.woff2` = Geist medium weight 500.
  - `Geist-Bold.woff2` = Geist bold weight 700.
- Geist Regular و فایل Inter در این پروژه وجود ندارند؛ دانلود یا جایگزینی فونت دیگر مجاز نیست.
- متن بدنه انگلیسی Geist Medium و عنوان/تأکید انگلیسی Geist Bold است. متن فارسی Vazir regular/bold است.
- پشته فونت فارسی: Vazir در اولویت و Geist به‌عنوان fallback برای گلیف‌های لاتین. پشته فونت انگلیسی: Geist در اولویت و Vazir به‌عنوان fallback برای گلیف‌های فارسی.
- synthetic bold/italic غیرفعال می‌شود (`font-synthesis: none` یا معادل معتبر) تا مرورگر وزن ناموجود را جعل نکند.
- CSS variable خانواده فونت‌ها در لایه توکن معنایی تعریف می‌شود.
- آیکون‌ها کامپوننت‌های SVG داخلی با `currentColor`، stroke/size/accessibility یکسان هستند؛ icon font و پکیج آیکون مجاز نیستند.
- آیکون‌ها/شکل‌های برداری در صورت دسترسی مجاز Figma به‌صورت SVG واقعی استخراج می‌شوند؛ اسکرین‌شات یا برش تصویری UI ممنوع است.

### D-08 — Feedback، Toast و Charts

- Loading، Empty، Error و Success کامپوننت‌های مشترک animated با CSS/SVG و بدون پکیج انیمیشن هستند:
  - Loading: اسکلت هم‌شکل صفحه/بخش.
  - Empty: SVG animated ملایم + action.
  - Error: SVG animated + پیام واضح + retry.
  - Success: انیمیشن check drawing با حرکت حرفه‌ای و کنترل‌شده.
- Toast یک Provider/Hook/Viewport سفارشی مشترک است با انواع success/error/warning/info، صف با محدودیت نمایش کم، auto-dismiss با progress، توقف روی hover/focus، close و action اختیاری، `aria-live`، جای‌گذاری درست RTL/LTR و سازگاری با سه تم.
- نمودارها SVG/CSS سفارشی هستند، در اولین مشاهده و تغییر داده با `transform`/`opacity`/`stroke` انیمیت می‌شوند، جایگزین متنی/جدولی یا خلاصه دسترس‌پذیر دارند و `prefers-reduced-motion` را رعایت می‌کنند.

### D-09 — کارایی، Lazy Loading و تعامل

- Route-level code splitting الزامی است.
- بخش‌های سنگین below-fold، نمودارهای تعاملی، مودال‌ها و پنل‌ها dynamic و نزدیک viewport با اسکلت هم‌اندازه بارگذاری می‌شوند.
- پوسته حیاتی، header، sidebar، عنوان صفحه و محتوای above-fold بلافاصله رندر می‌شوند و مصنوعی lazy نمی‌شوند.
- تصاویر below-fold lazy هستند؛ تصاویر حیاتی ابعاد را reserve می‌کنند.
- لیست‌ها/جدول‌های طولانی در صورت مادی‌بودن هزینه DOM/حافظه از pagination/virtualization استفاده می‌کنند؛ لیست‌های کوتاه ثابت virtualize نمی‌شوند.
- بخش‌های مستقل صفحه به‌صورت موازی با Suspense/loading/empty/error boundary جداگانه بارگذاری می‌شوند؛ یک بخش کند/خطادار نباید کل صفحه را متوقف یا خراب کند. از waterfall پرهیز می‌شود.
- کامپوننت‌ها صرفاً به‌دلیل خروج از viewport unmount نمی‌شوند؛ تایمرها/listenerها/observerها/درخواست‌های abortشده cleanup می‌شوند؛ cacheها محدود و بدون کپی تکراری داده هستند.
- تقسیم کد به chunkهای معنادار بر اساس route، feature، بخش سنگین، modal/panel و shared primitive؛ فایل‌های بزرگ چندمسئولیتی ممنوع.
- `memo`، `useMemo`، `useCallback`، `useTransition`، `useDeferredValue` و مشابه آن فقط برای حل مشکل واقعی رندر/identity/محاسبه سنگین/responsiveness استفاده می‌شوند؛ memoization پیش‌فرض ممنوع است.
- واکنش‌گرایی و تعامل: قابلیت‌ها و حالت‌ها در دسکتاپ/تبلت/موبایل یکسان؛ hover فقط در دستگاه دارای hover؛ focus-visible، active/pressed، selected، disabled، loading، error، success؛ محدوده لمسی و کیبورد قابل استفاده؛ شبکه سیال/min-max/wrapping/truncation برای عرض‌های میانی و برچسب‌های بلند فارسی؛ مقیاس‌کردن بوم ثابت 1440 ممنوع.
- دسترس‌پذیری: HTML معنایی، label، مدیریت focus منو/مودال/تب، focus visible، کنتراست در همه تم‌ها/زبان‌ها، reduced motion و اعلام async برای screen reader.

### D-10 — کیفیت کد، کامنت، تست و Quality Gates

- TypeScript سخت‌گیرانه؛ `any` فقط با دلیل استثنایی مستند.
- کامنت/JSDoc فارسی برای کامپوننت‌های عمومی، hookها، توابع، repositoryها و منطق غیرواضح الزامی است: هدف، ورودی‌ها، خروجی‌ها، side effectها و دلیل. کامنت خط‌به‌خط JSX واضح نوشته نمی‌شود. شناسه‌های کد انگلیسی می‌مانند.
- هر مرحله پیاده‌سازی باید `npm run lint`، `npx tsc --noEmit`، تست‌های مرتبط و `npm run build` را اجرا و گزارش کند؛ خطای هر check مرحله را ناتمام می‌کند و باید دقیق گزارش شود.
- راهبرد تست بدون پکیج جدید: Node built-in test runner برای منطق خالص، فرمت‌کننده‌ها، تشخیص زمان تم، تطابق کلید پیام‌ها و تبدیل‌های repository/داده؛ lint/typecheck/build برای integration؛ checkهای دستی مستند برای عرض‌های واکنش‌گرا، RTL/LTR، سه تم، کیبورد/focus، reduced motion، Loading/Empty/Error/Success، toast و انیمیشن نمودار.
- promptهای پیاده‌سازی آینده باید به `docs/architecture.md` ارجاع دهند و عامل نباید مجبور باشد معماری صفحه دیگر را کپی کند.

### D-11 — محتوا و شواهد Figma

- خطاها/داده‌های قالب Figma نباید به‌عنوان محتوای محصول کپی شوند (نمونه‌ها در `PRD.md` و `docs/figma/content-and-interactions.md`).
- توکن‌های رسمی Figma ناشناخته/تأییدنشده‌اند و مقادیر export فقط مرجع موقت‌اند. مقدار نمونه‌برداری‌شده `#1814F3` فقط به‌عنوان مقدار موقت measured برای Morning مجاز است و تعارض با `#2D60FF` باید مستند بماند.
- فراخوانی Figma MCP فقط زمانی مجاز است که prompt صریح همان مرحله آن را مجاز کرده باشد و سهمیه/دسترسی موجود باشد. در غیر این صورت شواهد `docs/figma/` با حفظ برچسب‌های measured/sampled/inferred و تعارض‌های حل‌نشده مبناست و هیچ مقدار نباید «توکن رسمی Figma» نامیده شود.
- کد پیاده‌سازی فقط در محدوده prompt صریح هر مرحله انجام می‌شود.

### D-12 — GitHub workflow (قاعده دائمی)

- در هر مرحله آینده، هر **تغییر منطقی تکمیل‌شده** باید ابتدا تست/verify شود، سپس فقط فایل‌های همان محدوده stage و commit شود و بلافاصله به GitHub push شود.
- شکست هر check، commit و push همان تغییر منطقی را مسدود می‌کند.
- Preflight قبل از ویرایش: ثبت branch/upstream/ahead-behind/status به‌صورت فایل‌به‌فایل، بررسی وجود origin و اتصال آن به GitHub، اجرای `git fetch origin`؛ در صورت نبودن origin، غیرGitHub بودن، خطای authentication یا واگرایی branch، توقف قبل از ویرایش و گزارش دقیق blocker.
- تغییر ندادن/ساختن remote، درخواست نکردن credential در چت، و ممنوعیت merge/rebase/reset/stash/revert/amend/force-push.
- ممنوعیت `git add .`، commit کردن فایل‌های نامرتبط، `.env`، secret یا build artifact.
- push کردن branch فعلی؛ در صورت نبود upstream استفاده از `git push -u origin <branch>` برای اولین push.
- پس از push نهایی: بررسی clean بودن working tree و برابری local HEAD با upstream و گزارش commit hashها، پیام‌ها، branch و نتیجه push.
- در صورت شکست push، گزارش دقیق blocker و وضعیت commitهای قبلی.

## 2. پیشنهادها (Recommendations — تأییدنشده)

موارد زیر توصیه هستند و تصمیم قطعی محسوب نمی‌شوند:

بازه‌های Automatic (R-01)، مکانیزم ماندگاری تم (R-02) و مسیر Dashboard (R-05) به‌عنوان تصمیم تأییدشده به بخش 1 منتقل شدند.

| # | پیشنهاد | دلیل/یادداشت |
| --- | --- | --- |
| R-03 | ساخت پالت Afternoon به‌صورت روشن گرم و Night به‌صورت سرمه‌ای تیره بر پایه توکن‌های Morning | چون Figma فقط تم روشن دارد؛ تا دریافت توکن رسمی، مقادیر باید موقت و مستند باشند. |
| R-04 | استفاده از Node built-in test runner (`node --test`) برای تست‌های pure logic | بدون افزودن پکیج جدید؛ با سیاست پکیج‌ها سازگار است. |
| R-06 | حفظ `common` + `layout` + صفحه در request config با بررسی خروجی build در skeleton | الزام تصمیم D-02 برای اثبات payload؛ صرف تقسیم فایل کافی نیست. |
| R-07 | اعمال تم با `data-theme` روی `<html>` و override متغیرهای معنایی CSS | با تصمیم D-03 و قاعده «بدون شاخه‌بندی تم در کامپوننت» هم‌راستاست. |

## 3. سوالات باز (Open Questions)

هیچ‌کدام از موارد زیر تصمیم‌گرفته‌شده نیستند:

| # | سوال باز | وضعیت/منبع |
| --- | --- | --- |
| O-01 | صفحه `My Privileges`: محتوا، UI و route | در sidebar دیده می‌شود اما فریم ندارد؛ نباید حدس زده شود. |
| O-02 | مقصد و رفتار `View Details` در Services | فریم/مقصد جزئیات خدمت وجود ندارد. |
| O-03 | طراحی منوی باز موبایل (hamburger) | فریم بازشده وجود ندارد. |
| O-04 | پنل‌های search، notification و profile | در فریم‌ها دیده نشده‌اند؛ محتوا/رفتار نامعلوم. |
| O-05 | توکن‌ها/متغیرها/استایل‌های رسمی Figma، تایپوگرافی دقیق (وزن/line-height/letter-spacing)، سایه‌ها و گرادیان کامل | ناشناخته/تأییدنشده؛ مقادیر export مرجع موقت‌اند. |
| O-06 | تعارض آبی اصلی: `#1814F3` (نمونه export، پیکسل‌های مرتبط `#1A16F3`) در برابر `#2D60FF` (Primary 3 ثبت‌شده قبلی) | حل‌نشده؛ هر دو حفظ شده‌اند؛ نباید بی‌صدا یکی انتخاب شود. |
| O-07 | گرادیان کارت بانکی: نمونه `#4B48ED → #1814F3` در برابر ثبت قبلی `#4C49ED → #0A06F4` | تفاوت علامت‌گذاری شده؛ نیازمند تأیید رسمی. |
| O-08 | دامنه Auth/API و اتصال به backend واقعی | باز؛ نسخه ۱ فقط mock پشت repository را تثبیت کرده است. |
| O-14 | ناسازگاری پس‌زمینه موبایل (Dashboard سفید بدون کارت‌های بزرگ در برابر صفحات دیگر با پس‌زمینه خاکستری روشن) و قاعده radius موبایل (`15–20` در برابر `25` دسکتاپ) | مشاهده‌شده در export؛ تصمیم محصولی ندارد. |
| O-15 | طراحی بصری حالت‌های hover/focus/pressed/disabled، Loading/Empty/Error/Success، validation فرم‌ها، dropdown/date picker/modal/tooltip و تعامل نمودارها | در Figma طراحی نشده؛ الزامات عملکردی در architecture آمده اما طراحی بصری نیازمند تصمیم/تکمیل است. |
| O-16 | متن نهایی محصول و ترجمه‌های فارسی/انگلیسی | فقط بخشی از محتوای قابل مشاهده ثبت شده؛ متن کامل/واقعی باید تأیید شود. |
| O-17 | وضعیت آیکون‌ها/دارایی‌های برداری و رستری (SVG/raster، آواتار، کارت، illustration) | متادیتای asset و فایل‌های قابل استخراج از Figma در دسترس نیست. |
| O-18 | چیدمان/رفتار ردیف‌های peeking موبایل (کارت‌های بانکی، متریک‌های Loans، کارت‌های Services): scroll افقی یا carousel؟ | رفتار فقط از export استنتاج شده و تأیید نشده است. |

موارد O-09 (منبع/وزن فونت‌ها)، O-10 (بازه‌های Automatic)، O-11 (ماندگاری تم)، O-12 (URL زبانه‌های Settings) و O-13 (مسیر Dashboard) حل و به بخش تصمیم‌های تأییدشده منتقل شده‌اند.

## 4. تعارض‌ها با AGENTS.md قبلی و نحوه حل

| # | قاعده/محتوی قبلی در AGENTS.md | تصمیم/واقعیت جدید | حل تعارض |
| --- | --- | --- | --- |
| C-01 | ساختار هدف پیشنهادی: `src/components/{ui,layout,features}`، `src/hooks`، `src/lib`، `src/styles`، `src/types` و routeهای `(dashboard)/<route>` | معماری feature-based کانونیک: `src/features/<feature>`، `src/shared/{layout,components,hooks,lib,types}`، `src/core`، `src/i18n`، `src/messages` و `src/app/[locale]/(dashboard)/...` | ساختار قبلی صراحتاً «پیشنهادی و هنوز ایجاد نشده» بود؛ ساختار جدید در `docs/architecture.md` جایگزین کانونیک شد و در AGENTS.md بازنویسی شد. |
| C-02 | کتابخانه i18n/راهبرد locale و فونت فارسی «نامشخص/باید پس از PRD تصمیم‌گیری شود» | `next-intl` تنها پکیج جدید تأییدشده برای مرحله بعد؛ `fa` پیش‌فرض RTL و `en` LTR؛ Vazirmatn/Inter local | تصمیم جدید تأیید شد؛ نصب `next-intl` و منبع فایل‌های فونت همچنان باز/معوق ماندند. |
| C-03 | بازه‌های Automatic «پس از PRD تعیین شود»؛ مکانیزم ذخیره‌سازی تم و SSR «تا تأیید PRD» | تم‌ها و رفتار ماندگاری/پیش از paint/بازبینی مرزها تأیید شد؛ بازه‌ها فقط پیشنهاد هستند؛ مکانیزم دقیق ذخیره‌سازی باز است | رفتار تم تأیید و مستند شد؛ بازه‌ها به‌عنوان پیشنهاد (نه تصمیم) و مکانیزم ذخیره‌سازی به‌عنوان سوال باز ثبت شد. |
| C-04 | معماری/MVVM و i18n/themes در `docs/figma/gaps-and-decisions.md` «باز/تأییدنشده» بودند | این مرحله معماری feature-based، i18n، تم‌ها و پکیج‌ها را تأیید کرد؛ MVVM رسمی الزامی نیست و hookها می‌توانند section view-model باشند | `docs/figma/` به‌عنوان شواهد تاریخی دست‌نخورده ماند؛ تصمیم‌های جدید در این سند و PRD/architecture ثبت شدند. تعارض با سند قدیمی با ارجاع به تصمیم جدید حل شد. |
| C-05 | مسیر آیکون‌ها `src/components/icons` ذکر شده بود | آیکون‌ها در `src/shared/components` (زیربخش icons) قرار می‌گیرند | مسیر جدید جایگزین شد و در AGENTS.md به‌روزرسانی شد. |
| C-06 | ترتیب اولویت منابع: `PRD.md` ← AGENTS.md ← Figma | اولویت به‌روزرسانی شد: دستور صریح مرحله ← `PRD.md` ← `docs/design-decisions.md` ← `docs/architecture.md` ← `AGENTS.md` ← `docs/figma/` و Figma (در صورت دسترسی) | AGENTS.md به‌روزرسانی شد؛ در تعارض توقف و گزارش الزامی است. |
| C-07 | جدول نگاشت صفحه به `node-id` عمداً خالی بود تا PRD نهایی شود | PRD اکنون صفحات/featureها را تعیین کرده است؛ `node-id`های قبلی در `docs/figma/` به‌عنوان مرجع ثبت‌شده‌اند اما هنوز با Figma تطبیق مجدد نشده‌اند | جدول AGENTS.md با featureهای کانونیک و `node-id`های مرجع قبلی پر شد و وضعیت هر سطر «مرجع قبلی؛ نیازمند تطبیق مجدد پیش از پیاده‌سازی» علامت‌گذاری شد. |
| C-08 | «هیچ کد یا فایل داشبورد تا دستور صریح بعدی نوشته/تغییر داده نشود» | کد پیاده‌سازی تا دریافت دستور صریح مرحله بعد متوقف است | بدون تعارض؛ در AGENTS.md تأکید مجدد شد. |
| C-09 | `README.md` و `src/app/page.tsx` هنوز پیش‌فرض Create Next App هستند؛ فونت پیش‌فرض با Figma همخوان نیست | این وضعیت در این مرحله تغییر نکرد (محدوده فقط مستندات است) | در snapshot AGENTS.md حفظ شد؛ اصلاح فقط در مرحله پیاده‌سازی مجاز است. |
| C-10 | در AGENTS.md قبلی دو خط دارای trailing double-space برای line break مارک‌داون بودند | `git diff --check` این‌ها را به‌عنوان trailing whitespace گزارش می‌کرد | AGENTS.md بازنویسی شد و trailing whitespace حذف شد؛ محتوای قواعد حفظ و ادغام شد. |
| C-11 | بخش‌هایی از C-02/C-03/C-07/C-09 (locale همیشه با پیشوند، Vazirmatn/Inter، بازه‌های پیشنهادی Automatic، منبع باز فونت، مکانیزم باز ذخیره تم، URL باز Settings/Dashboard، تطبیق اجباری Figma پیش از کد) | تصمیم‌های جدید: `localePrefix: "as-needed"` با `fa` بدون پیشوند؛ فایل‌های دقیق Vazir/Geist و وزن‌ها؛ بازه‌های Automatic و cookie `bankdash-theme` تأییدشده؛ query tabs و fallback Settings؛ مسیر `/dashboard`؛ Figma MCP فقط با مجوز صریح مرحله | این سند، `PRD.md`، `docs/architecture.md` و `AGENTS.md` به‌روزرسانی شدند؛ سطرهای قدیمی صرفاً سابقه تصمیم‌گیری‌اند و مرجع اجرایی نیستند. `docs/figma/` دست‌نخورده می‌ماند. |

## 5. وضعیت شواهد دست‌نخورده

- هفت فایل `docs/figma/` بدون تغییر محتوا در commit جداگانه ثبت و push شدند.
- شواهد و برچسب‌های آن‌ها (Visually confirmed / Measured from export / Sampled color / Inference / Unknown / Proposal) معتبر باقی می‌مانند؛ تصمیم‌های این سند جای شواهد را نمی‌گیرند و توکن رسمی Figma را جعل نمی‌کنند.
- تا زمان اجرای promptهای پیاده‌سازی، هیچ فراخوانی Figma، نصب پکیج، تغییر کد برنامه، تغییر config، تغییر lockfile یا تغییر asset انجام نشد.
