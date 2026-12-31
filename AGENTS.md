<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# AGENTS.md — راهنمای پروژه BankDash

> Project agent guide (Persian, with English technical terms). این فایل مرجع اجرایی عامل‌هاست.
>
> **اولویت منابع:** دستور صریح مرحله ← `PRD.md` ← `docs/design-decisions.md` ← `docs/architecture.md` ← همین فایل ← `docs/figma/` و Figma (در صورت دسترسی مجاز). در صورت تعارض، حدس نزنید؛ توقف کنید و تعارض را گزارش دهید.
>
> **قانون محدوده کد:** کد پیاده‌سازی فقط در محدوده prompt صریح همان مرحله مجاز است؛ خارج از آن هیچ کد برنامه، CSS، asset، config، پکیج یا lockfile تغییر نمی‌کند.

## 1. وضعیت فعلی مخزن / Repository snapshot

آخرین بررسی: 2026-12-31

- **فریم‌ورک:** Next.js `16.5.3` با App Router، React `19.3.1`، TypeScript `^5` با `strict: true`.
- **استایل:** Tailwind CSS `4.3.3` و `@tailwindcss/turbopack` از طریق loader سفارشی در `next.config.ts`. هنوز tokens یا استایل داشبوردی ساخته نشده است.
- **پیکربندی Next:** در `next.config.ts` مقدارهای `cacheComponents: true` و `partialPrefetching: true` فعال‌اند. پیش از نوشتن کد، مستندات مربوط در `node_modules/next/dist/docs/` را بخوانید (به‌ویژه `cacheComponents`، `partialPrefetching` و `layouts-and-pages`).
- **کیفیت کد:** ESLint `^10` با flat config و `eslint-config-next` (`core-web-vitals` و TypeScript). اسکریپت‌های موجود: `dev`، `build`، `start`، `lint`. تست و اسکریپت جداگانه typecheck هنوز تعریف نشده‌اند.
- **مدیریت پکیج:** npm (`package-lock.json` موجود است). تنها پکیج جدید تأییدشده `next-intl` است؛ هیچ کتابخانه UI، آیکون، state management، فرم، theme، animation، toast، chart یا validation تأیید نشده است.
- **وضعیت `src/`:** این snapshot مبنای پیش از پیاده‌سازی است؛ وضعیت جاری کد را از درخت مخزن و `git log` بگیرید. تصمیم‌های تأییدشده این سند بر کد جاری حاکم‌اند.
- **Alias:** `@/*` به `./src/*` نگاشت شده است.
- **مستندات پایه:** `PRD.md`، `docs/architecture.md`، `docs/design-decisions.md` و هفت فایل شواهد `docs/figma/` موجودند.
- **README:** `README.md` هنوز متن پیش‌فرض Create Next App است.

> بلوک‌های `nextjs-agent-rules` و `nextjs-agent-upgrade` در ابتدای این فایل توسط ابزار Next.js نگهداری می‌شوند؛ آن‌ها را حذف یا تغییر ندهید.

## 2. محدوده مجاز هر مرحله

- هر prompt فقط همان محدوده فایل/قابلیت را مجاز می‌کند؛ خارج از آن تغییر ندهید.
- فایل‌های نامرتبط، تولیدی، build artifact، `.env` و secret هرگز تغییر/commit نمی‌شوند.
- تصمیم‌های تأییدشده، پیشنهادها و سوالات باز در `PRD.md` و `docs/design-decisions.md` از هم جدا هستند؛ سوال باز را تصمیم‌گرفته‌شده فرض نکنید.
- اگر داده/طراحی در دسترس نیست یا تعارض وجود دارد، توقف و گزارش دقیق الزامی است؛ مقدار حدسی جای داده تأییدشده نگذارید.
- پکیج جدید فقط با تصمیم صریح. تنها پکیج جدید تأییدشده `next-intl` است؛ نصب آن فقط در مرحله‌ای که prompt صریح اجازه دهد و پس از بررسی سازگاری با Next.js `16.5.3` و React `19.3.1` مجاز است. هیچ پکیج animation، toast، icon، chart، state management، form یا validation تأیید نشده است. پکیج تست component/E2E نیازمند تأیید جداگانه است.

## 3. معماری کانونیک / Canonical architecture

**مرجع کامل:** `docs/architecture.md`. الگو را از این سند بگیرید؛ برای فهم معماری، صفحه دیگری را کپی یا حدس نزنید.

- معماری **feature-based** است: یک feature واکنش‌گرا برای هر صفحه: `dashboard`، `transactions`، `accounts`، `investments`، `credit-cards`، `loans`، `services`، `settings`. Settings یک feature و یک route با سه زبانه `Edit Profile`، `Preferences` (برچسب Figma: `Preference`) و `Security` است که با query tabs نمایش داده می‌شوند: `?tab=edit-profile`، `?tab=preferences` و `?tab=security`. پیش‌فرض و fallback مقدار نامعتبر `edit-profile` است. `My Privileges` تا تصمیم مالک محصول در navigation نیست و route/placeholder ندارد.
- routeها زیر `src/app/[locale]/(dashboard)/...` هستند. `page.tsx` نازک است و فقط routing، اعتبارسنجی locale/params، metadata، اتصال اولیه داده سمت سرور و رندر screen همان feature را انجام می‌دهد. مسیر Dashboard فارسی `/dashboard` و انگلیسی `/en/dashboard` است.
- قالب feature:

```text
src/features/<feature>/
  <Feature>.tsx
  index.ts
  components/ (+ index.ts)
  hooks/ (+ index.ts)
  data/ (<feature>.repository.ts, <feature>.mock.ts)
  types/ (+ index.ts)
  constants/ (+ index.ts، فقط در صورت نیاز)
  lib/ (فقط در صورت نیاز)
```

- پوشه خالی نسازید.
- کامپوننت مخصوص صفحه داخل همان feature می‌ماند. کامپوننتی که در دو یا چند feature استفاده می‌شود به `src/shared/components` منتقل می‌شود.
- هیچ featureی نباید internalهای feature دیگر (components، hooks، lib، mocks) را import کند.
- `index.ts` هر feature فقط screen و تایپ‌های عمومی لازم را export می‌کند. importهای داخلی نسبی/داخلی هستند. feature هرگز barrel ریشه خودش را import نمی‌کند. barrel تجمیعی `src/features/index.ts` وجود ندارد.
- `DashboardShell`، `Header`، `Sidebar` و `MobileNavigation` در `src/shared/layout` هستند؛ هر کدام در صورت نیاز `components/`، `hooks/` و `index.ts` خود را دارند.
- UI مشترک، banking primitives، data-display، charts، feedback، toast و SVG icons در `src/shared/components`؛ هوک‌های مشترک در `src/shared/hooks`؛ helperهای فرمت‌بندی در `src/shared/lib`؛ تایپ‌های مشترک در `src/shared/types`.
- `src/core` شامل فونت‌های سراسری، تعریف تم‌ها و پیکربندی است. `src/i18n` شامل helperهای next-intl routing/request/navigation/server است. `src/messages` شامل فایل‌های پیام تفکیک‌شده است. فایل request interception آینده `src/proxy.ts` است؛ هرگز `middleware.ts` قدیمی برنامه‌ریزی نشود.
- **جداسازی منطق از نمایش:** screen بخش‌ها را compose می‌کند؛ نگرانی‌های منطقی مستقل hook جداگانه در `hooks/` همان feature دارند. hookها می‌توانند section view-model باشند اما نام‌گذاری رسمی MVVM الزامی نیست. برای کامپوننت صرفاً نمایشی hook نسازید.
- **Server/Client:** Server Component پیش‌فرض است؛ `"use client"` فقط روی کوچک‌ترین جزیره تعاملی لازم (فرم، تب، منو، نمودار تعاملی، کنترل تم/زبان، toast، state محلی UI). در Next.js 16 پارامترهای مسیر (`params` / `searchParams`) Promise هستند؛ از تایپ‌های تولیدشده مثل `PageProps<'/route'>` و `LayoutProps<'/route'>` و مستندات همین نسخه استفاده کنید.
- **داده:** mock داده فقط توسط repositoryها import می‌شود؛ کامپوننت و hook مستقیماً mock را import نمی‌کنند. پیکربندی ثابت UI در `constants` می‌ماند و نباید شامل رکوردهای سرور/mock باشد. جایگزینی mock با API واقعی نباید بازنویسی کامپوننت‌ها را لازم کند.
- **کامپوننت مشترک:** پیش از ساخت هر عنصر، `src/shared/components` و featureهای مرتبط را بررسی کنید. Button، Input، Card، Table، Tabs، Toggle و ... باید نسخه مشترک داشته باشند؛ استثناهای طراحی با prop/variant مستند شوند، نه کپی جدید.
- **تایپ‌ها:** TypeScript سخت‌گیرانه؛ از `any` بدون دلیل استثنایی مستند پرهیز کنید؛ props و داده‌ها را تایپ کنید و برای داده ناموجود/خطا حالت صریح تعریف کنید.

## 4. زبان، تم، فونت و آیکون

### 4.1 زبان و i18n

- localeها: `fa` (پیش‌فرض، RTL) و `en` (LTR). `fa` پیشوند URL ندارد (`/dashboard`) و `en` و هر locale غیرپیش‌فرض آینده پیشوند دارند (`/en/dashboard`)؛ این رفتار با next-intl `localePrefix: "as-needed"` و `defaultLocale: "fa"` است.
- locale فقط از URL تعیین می‌شود؛ تشخیص cookie/`Accept-Language` غیرفعال است تا URL بدون پیشوند همیشه فارسی باشد.
- هدایت‌ها: `/` → `/dashboard`، `/fa` → `/dashboard`، `/fa/dashboard` → `/dashboard`، `/en` → `/en/dashboard` و پیشوند locale پشتیبانی‌نشده مانند `/de/dashboard` → `/dashboard`؛ query string مرتبط حفظ می‌شود.
- `generateStaticParams` در جایی که برای رندر استاتیک لازم است برای `fa` و `en` تعریف می‌شود. `src/proxy.ts` تنها فایل interception است (نه `middleware.ts`) و wrapper سفارشی فقط برای پیشوند locale پشتیبانی‌نشده/هدایت‌هاست؛ نباید API routes، Next.js internals، static assets، فایل‌های دارای extension یا routeهای معتبر را intercept کند.
- تغییر زبان بدون refresh کامل صفحه و با APIهای navigation مربوط به next-intl و با حفظ مسیر و queryهای مرتبط است. زبان/جهت روی `<html>` با `lang` و `dir` (`fa`/`rtl` و `en`/`ltr`) منعکس می‌شوند.
- با Next.js `16.5.3`، `next-intl` روی Next.js 16.3+ به‌صورت پیش‌فرض locale را از `next/root-params` می‌خواند؛ `setRequestLocale` در هر layout/page برنامه‌ریزی نمی‌شود مگر مستندات رسمی همان نسخه نصب‌شده لازم بودن آن را ثابت کند.
- پیام‌ها: `src/messages/fa/{common,layout,dashboard,transactions,accounts,investments,credit-cards,loans,services,settings}.json` و مجموعه یکسان زیر `src/messages/en/`.
- هر صفحه فقط `common`، `layout` و پیام‌های همان صفحه را دریافت می‌کند؛ همه پیام‌های صفحات نباید در هر route یا client provider سراسری بارگذاری شوند. جداسازی payload باید از خروجی واقعی production اثبات شود، نه صرف تفکیک فایل‌ها.
- مجموعه کلیدهای `fa` و `en` باید یکسان باشد. هیچ رشته کاربرمحور hardcode نمی‌شود؛ شامل metadata، validation، `aria-label` و برچسب نمودار.
- اعداد، مبالغ، تاریخ‌ها و زمان نسبی با `Intl.*` و locale فعال قالب‌بندی می‌شوند.
- از propertyهای منطقی استفاده کنید: `ms-*`/`me-*`، `ps-*`/`pe-*`، `start-*`/`end-*`، `text-start`/`text-end`، `border-s`/`border-e`، `rounded-s-*`/`rounded-e-*`. `left`/`right` فیزیکی فقط در موارد استثنایی و مستند (مثل آیکون جهت‌دار یا نمودار).
- آیکون‌های جهت‌دار، جدول‌ها، صفحه‌بندی و نمودارها باید در RTL/LTR درست کار کنند؛ آیکون‌های غیرجهت‌دار بی‌دلیل آینه نشوند. سوئیچر زبان و تم باید صفحه‌خوان/کیبوردپذیر باشد و وضعیت انتخاب‌شده را مشخص کند.

### 4.2 تم‌ها و توکن‌ها

- تم‌های الزامی: **Morning** (Figma)، **Afternoon** (روشن گرم مشتق از Morning)، **Night** (سرمه‌ای تیره مشتق از Morning) و **Automatic**. مقدارهای ترجیح تم: `morning`، `afternoon`، `night`، `automatic`.
- انتخاب دستی بر Automatic اولویت دارد و بازگشت به Automatic ممکن است.
- بازه‌های تأییدشده Automatic بر اساس زمان محلی سیستم: Morning `05:00–12:59`، Afternoon `13:00–18:59`، Night `19:00–04:59`.
- ترجیح تم در cookie با نام `bankdash-theme`، `Path=/`، `SameSite=Lax` و max age یک‌ساله ذخیره می‌شود؛ `localStorage` منبع اصلی نیست. نبود cookie معتبر به معنی `automatic` است.
- Night صرفاً `prefers-color-scheme` تیره نیست؛ تم کامل با توکن مستقل است.
- همه رنگ‌ها، فونت‌ها، اندازه‌ها، فاصله‌ها، radiusها، سایه‌ها و z-indexها در لایه مرکزی به‌صورت CSS custom properties معنایی تعریف می‌شوند (مثل `--color-bg-canvas`، `--color-bg-surface`، `--color-text-primary`، `--color-text-muted`، `--color-border`، `--color-brand`، `--color-accent`، `--color-success`، `--color-danger`، `--radius-card`، `--shadow-card`، `--space-*`، `--font-*`).
- مقادیر خام پالت فقط در تعریف توکن‌ها مجازند. در کامپوننت‌ها hex/px تکراری یا arbitrary value پراکنده ممنوع است؛ از کلاس‌های معنایی Tailwind متصل به توکن استفاده کنید.
- تم‌ها با override توکن‌های معنایی روی `html[data-theme="morning" | "afternoon" | "night"]` اعمال می‌شوند؛ کامپوننت‌ها هرگز بر اساس نام تم برای رنگ شاخه‌بندی نمی‌کنند.
- رنگ نمودارها، وضعیت‌ها (success/warning/danger/info) و اسکلت‌های loading هم توکن دارند.
- تم اولیه پیش از اولین paint روی `<html data-theme="...">` اعمال می‌شود تا FOUC/hydration mismatch رخ ندهد. تغییر تم بدون refresh و بدون layout shift است؛ فقط هنگام تغییر تم حل‌شده پس از بارگذاری اولیه، کلاس انتقال موقت روی `<html>` افزوده می‌شود و فقط رنگ‌های مرتبط (مانند `background-color`، `color`، `border-color`، `box-shadow`، `fill`، `stroke`) حدود ۴۰۰ms با easing نرم انتقال می‌یابند؛ `transition: all` ممنوع است و کلاس پس از پایان حذف می‌شود. بارگذاری اولیه انیمیشن ندارد و `prefers-reduced-motion: reduce` تغییر فوری است. در Automatic، عبور از مرزها و visible شدن مجدد تب تم را بازبینی می‌کند و تایمرها/listenerها cleanup می‌شوند. کنتراست در هر سه تم باید قابل قبول باشد.

### 4.3 فونت و آیکون

- فونت‌ها local و با `next/font/local` از چهار فایل دقیق مالک محصول در `src/core/fonts/` بارگذاری می‌شوند: `Vazir-FD-WOL.woff2` (Vazir 400)، `Vazir-Bold-FD-WOL.woff2` (Vazir 700)، `Geist-Medium.woff2` (Geist 500) و `Geist-Bold.woff2` (Geist 700). Geist Regular و فایل Inter وجود ندارند؛ دانلود یا جایگزینی مجاز نیست.
- متن بدنه انگلیسی Geist Medium (500) و عنوان/تأکید انگلیسی Geist Bold (700) است. متن فارسی Vazir regular/bold است. پشته فارسی Vazir با fallback Geist برای لاتین و پشته انگلیسی Geist با fallback Vazir برای گلیف‌های فارسی است. `font-synthesis: none` (یا معادل معتبر) اعمال می‌شود تا مرورگر bold/italic ناموجود را جعل نکند.
- CSS variable خانواده فونت‌ها در توکن‌های معنایی تعریف می‌شود؛ usage فونت‌های Google/starter قبلی حذف می‌شود.
- آیکون‌ها کامپوننت SVG داخلی با `currentColor`، stroke/size/accessibility یکسان هستند؛ icon font یا پکیج آیکون ممنوع است.
- آیکون‌ها/شکل‌های برداری فقط در صورت دسترسی مجاز Figma به‌صورت SVG واقعی استخراج می‌شوند؛ اسکرین‌شات یا برش تصویری UI ممنوع است. `viewBox` حفظ می‌شود، رنگ‌های قابل تغییر با `currentColor`/توکن هم‌راستا می‌شوند و از ID تکراری پرهیز می‌شود.
- تصاویر واقعاً رستری (آواتار، تصویر کارت، illustration) با `next/image` و ابعاد/`alt` مناسب استفاده می‌شوند.

## 5. Feedback، Toast و Charts

- **Feedback مشترک:** Loading (اسکلت هم‌شکل صفحه/بخش)، Empty (SVG animated ملایم + action)، Error (SVG animated + پیام واضح + retry) و Success (انیمیشن check drawing با حرکت حرفه‌ای/کنترل‌شده). همه با CSS/SVG و بدون پکیج انیمیشن.
- **Toast:** Provider/Hook/Viewport سفارشی مشترک با انواع success/error/warning/info؛ صف با محدودیت نمایش کم؛ auto-dismiss با progress؛ توقف روی hover/focus؛ close و action اختیاری؛ `aria-live`؛ جای‌گذاری درست RTL/LTR؛ سازگار با سه تم.
- **Charts:** SVG/CSS سفارشی؛ انیمیشن در اولین مشاهده و تغییر داده با `transform`/`opacity`/`stroke`؛ هر نمودار جایگزین متنی/جدولی یا خلاصه دسترس‌پذیر دارد؛ `prefers-reduced-motion` رعایت می‌شود.

## 6. کارایی، Lazy Loading و مرزها

- معماری تمیز، کارایی، باندل کوچک، مصرف حافظه پایین و عدم تکرار کد اولویت‌های صریح پروژه‌اند.
- Route-level code splitting الزامی است.
- بخش‌های سنگین below-fold، نمودارهای تعاملی، مودال‌ها و پنل‌ها dynamic و نزدیک viewport با اسکلت هم‌اندازه (جلوگیری از layout shift) بارگذاری می‌شوند.
- پوسته حیاتی، header، sidebar، عنوان صفحه و محتوای above-fold بلافاصله رندر می‌شوند؛ آن‌ها را مصنوعی lazy نکنید.
- تصاویر below-fold lazy هستند؛ تصاویر حیاتی ابعاد را reserve می‌کنند.
- لیست‌ها/جدول‌های طولانی در صورت مادی‌بودن هزینه DOM/حافظه از pagination یا virtualization استفاده می‌کنند؛ لیست‌های کوتاه ثابت virtualize نمی‌شوند.
- بخش‌های مستقل صفحه به‌صورت موازی با Suspense/loading/empty/error boundary جداگانه بارگذاری می‌شوند. یک بخش کند/خطادار نباید کل صفحه را متوقف یا خراب کند. از waterfall پرهیز کنید.
- کامپوننت‌ها صرفاً به‌دلیل خروج از viewport unmount نمی‌شوند (از دست رفتن state/scroll)؛ تایمرها، listenerها، observerها و درخواست‌های abortشده cleanup می‌شوند؛ cacheها محدود و بدون کپی تکراری داده هستند.
- کد به chunkهای معنادار بر اساس route، feature، بخش سنگین، modal/panel و shared primitive تقسیم می‌شود؛ فایل‌های بزرگ چندمسئولیتی ممنوع.
- `memo`، `useMemo`، `useCallback`، `useTransition`، `useDeferredValue` و مشابه فقط وقتی استفاده می‌شوند که مشکل واقعی رندر/identity/محاسبه سنگین/responsiveness را حل کنند؛ memoization پیش‌فرض ممنوع است.
- `cacheComponents` و `partialPrefetching` فعال‌اند؛ الگوهای caching/Suspense را مطابق مستندات Next.js 16 همین مخزن پیاده کنید.

## 7. واکنش‌گرایی، تعامل و دسترس‌پذیری

- دسکتاپ، تبلت و موبایل همان قابلیت‌ها و حالت‌های تعاملی را حفظ می‌کنند و فقط به نوع ورودی تطبیق می‌یابند: hover فقط در دستگاه دارای hover، focus-visible، active/pressed، selected، disabled، loading، error، success. محدوده لمسی و کار با کیبورد قابل استفاده بماند.
- شبکه‌های سیال، min/max، wrapping و truncation باید عرض‌های میانی و برچسب‌های بلندتر فارسی را مدیریت کنند. مقیاس‌کردن ثابت بوم 1440 ممنوع است. عرض‌های 1440/1024/375 مرجع طراحی‌اند، نه بوم ثابت.
- دسترس‌پذیری الزامی است: HTML معنایی، label، مدیریت focus برای منو/مودال/تب، focus visible، کنتراست در همه تم‌ها/زبان‌ها، reduced motion و اعلام async برای screen reader. `button` برای اقدام و `Link` برای ناوبری.
- هر بخش داده‌محور باید Loading، Empty، Error با retry، Success و Partial داشته باشد. فرم‌ها باید validation، submitting/disabled، موفقیت و خطا داشته باشند.
- استایل‌ها با Tailwind v4 + متغیرهای CSS؛ استایل inline فقط برای مقادیر پویای واقعی (مثل موقعیت نمودار) مجاز است. سرریز افقی ناخواسته ممنوع است، به‌جز جدول‌های طراحی‌شده.

## 8. قواعد پیاده‌سازی از Figma

1. **پیش‌نیاز:** PRD/تصمیم‌های تأییدشده و در صورت دسترسی به Figma، `node-id` دقیق فریم همان صفحه بررسی و ثبت شده باشد؛ هرگز از حدس یا فریم مشابه استفاده نکنید.
2. **خواندن داده Figma:** فراخوانی‌های Figma MCP فقط زمانی مجازند که prompt صریح همان مرحله آن‌ها را مجاز کرده باشد و سهمیه/دسترسی موجود باشد. در غیر این صورت از شواهد `docs/figma/` استفاده کنید، برچسب‌های measured/sampled/inferred و تعارض‌های حل‌نشده توکن را حفظ کنید و هیچ مقدار را «توکن رسمی Figma» نامید. در صورت خطای quota/اتصال هنگام فراخوانی مجاز، تماس‌ها را متوقف کنید، خطای دقیق را گزارش کنید و رنگ/فاصله/تعامل حدسی نسازید.
3. **تطابق با فریم:** ساختار، سلسله‌مراتب، اندازه‌ها، فاصله‌ها و تایپوگرافی با فریم مرجع همان breakpoint بخواند؛ طراحی را بی‌دلیل بازطراحی/«بهتر» نکنید؛ اختلاف‌ها را مستند کنید.
4. **محتوا:** متن‌های placeholder و غلط‌های Figma (مثل `digita currency`، `Many publishing`، ردیف تکراری `Business loans`، `Dipost`، `Envestment Value`، `Namain Card`، `Change Pic Code`، Lorem Ipsum، legend ناهماهنگ، مجموع نامعتبر Loans، بازده منفی سبز و دکمه outline توضیح‌داده‌نشده) را وارد محصول نکنید. متن از PRD/دیکشنری/داده واقعی بیاید.
5. **حالت‌های اجباری:** Loading/Empty/Error/Partial و فرم validation/submitting/موفقیت/خطا و حالت‌های hover/focus/active/disabled.
6. **ریسپانسیو:** هر سه محدوده و عرض‌های بین آن‌ها درست کار کند؛ layout سیال (flex/grid/minmax/clamp) نه مقیاس ثابت 1440. برای هر صفحه فریم‌های Desktop/Tablet/Mobile رجیستری مبنا هستند.
7. **دسترس‌پذیری:** HTML معنایی، label، focus واضح، کیبورد، `alt`، `prefers-reduced-motion` و کنتراست کافی در همه تم‌ها.
8. **کارایی و مرزها:** Server Component پیش‌فرض، `"use client"` حداقلی، تصاویر/فونت‌ها بهینه، بدون waterfall غیرضروری و state جهانی بی‌دلیل.
9. **استایل:** Tailwind v4 + CSS variables؛ بدون CSS یا وابستگی تکراری.

## 9. کیفیت کد، کامنت، تست و Quality Gates

- TypeScript سخت‌گیرانه؛ `any` فقط با دلیل استثنایی مستند.
- کامنت/JSDoc فارسی برای کامپوننت‌های عمومی، hookها، توابع، repositoryها و منطق غیرواضح الزامی است: هدف، ورودی‌ها، خروجی‌ها، side effectها و دلیل. کامنت خط‌به‌خط JSX واضح نوشته نمی‌شود. شناسه‌های کد انگلیسی می‌مانند.
- هر مرحله پیاده‌سازی باید این‌ها را اجرا و گزارش کند:

```bash
npm run lint
npx tsc --noEmit
# تست‌های مرتبط (در صورت وجود)
npm run build
```

- مرحله تا وقتی همه checkهای لازم موفق نشده‌اند تمام‌شده نیست؛ خطای دقیق را گزارش کنید و پنهان نکنید.
- راهبرد تست بدون پکیج جدید: Node built-in test runner برای منطق خالص، فرمت‌کننده‌ها، تشخیص زمان تم، تطابق کلید پیام‌ها و تبدیل‌های repository/داده؛ lint/typecheck/build برای integration؛ checkهای دستی مستند برای عرض‌های واکنش‌گرا، RTL/LTR، سه تم، کیبورد/focus، reduced motion، Loading/Empty/Error/Success، toast و انیمیشن نمودار. پکیج‌های component/E2E نیازمند تأیید جداگانه‌اند.
- promptهای پیاده‌سازی آینده باید به `docs/architecture.md` ارجاع دهند؛ عامل نباید مجبور باشد معماری صفحه دیگر را کپی کند یا منتظر دستور «مثل صفحه دیگر بساز» بماند.

## 10. GitHub workflow — قاعده دائمی

**در هر مرحله آینده، هر تغییر منطقی تکمیل‌شده باید verify/test شود، فقط با فایل‌های همان محدوده جداگانه commit شود و بلافاصله توسط عامل به GitHub push شود. شکست هر check، commit و push همان تغییر منطقی را مسدود می‌کند.**

### 10.1 Preflight (قبل از ویرایش)

1. ثبت branch فعلی، upstream، وضعیت ahead/behind و `git status` به‌صورت staged/unstaged/untracked فایل‌به‌فایل.
2. بررسی وجود `origin` و اتصال آن به GitHub. اگر URL اعتبارنامه/توکن داشت، آن را redact کنید و هرگز secret چاپ نکنید.
3. اجرای `git fetch origin`.
4. اگر `origin` وجود ندارد، GitHub نیست، authentication شکست خورد یا branchهای local/remote واگرا شدند: **قبل از ویرایش توقف کنید** و blocker دقیق را گزارش دهید.
5. remote نسازید/تغییر ندهید؛ credential در چت درخواست نکنید؛ merge/rebase/reset/stash/revert/amend/force-push نکنید.

### 10.2 Commit و Push

- فقط فایل‌های همان تغییر منطقی را با مسیر صریح stage کنید. **`git add .` ممنوع است.**
- فایل‌های نامرتبط، `.env`، secret و build artifact هرگز commit نمی‌شوند.
- پس از stage، فهرست فایل‌ها و diff را از نظر محدوده و secret بررسی کنید.
- commit پیام مشخص و محدود داشته باشد؛ push بلافاصله انجام شود.
- branch فعلی به origin push شود؛ اگر upstream ندارد، اولین push با `git push -u origin <current-branch>` انجام شود. force-push ممنوع است.
- در صورت شکست check یا push: آن تغییر را commit/push نکنید؛ تغییر را uncommitted بگذارید، خطای دقیق را گزارش کنید و اگر commit قبلی push شده بود صریحاً اعلام کنید.
- پس از push نهایی: clean بودن working tree و برابری local HEAD با upstream را بررسی و commit hashها، پیام‌ها، branch و نتیجه push را گزارش کنید.

## 11. رجیستری Figma و مرجع توکن‌ها

- **File key:** `SivHAnR9ib9hlAcosggv2P`
- **URL:** `https://www.figma.com/design/SivHAnR9ib9hlAcosggv2P/BankDash---Dashboard-UI-Kit---Admin-Template-Dashboard---Admin-Dashboard--Community-?node-id=0-1`
- **صفحه مرجع:** `0:1` (نام metadata: `dY~? Design`)
- **محدودیت دسترسی:** در 2026-12-25 سهمیه Figma MCP روی پلن Starter تمام شد؛ در 2026-12-29 اولین `get_metadata` با خطای quota شکست خورد. توکن‌های رسمی Figma ناشناخته/تأییدنشده‌اند. فراخوانی Figma MCP فقط با مجوز صریح prompt همان مرحله و در صورت وجود سهمیه/دسترسی مجاز است؛ در غیر این صورت شواهد `docs/figma/` با حفظ برچسب‌های measured/sampled/inferred و تعارض‌های حل‌نشده مبناست و نباید توکن رسمی ادعا شود. مقدار `#1814F3` در Morning فقط مقدار موقت measured/نمونه‌برداری‌شده است و تعارض با `#2D60FF` حل‌نشده باقی می‌ماند.
- شواهد تفصیلی در `docs/figma/` (هفت فایل: `README.md`، `screen-inventory.md`، `design-tokens.md`، `design-tokens.json`، `components-and-assets.md`، `content-and-interactions.md`، `gaps-and-decisions.md`).

### 11.1 رجیستری نودها (مرجع قبلی؛ نیازمند تطبیق مجدد)

| صفحه | Feature کانونیک | Desktop `node-id` | Tablet `node-id` | Mobile `node-id` | وضعیت |
| --- | --- | --- | --- | --- | --- |
| Main Dashboard | `dashboard` | `78:351` (1440×1175) | `147:4` (1024×936) | `169:3352` (375×1778) | مرجع قبلی؛ تأییدنشده در این مرحله |
| Transaction | `transactions` | `105:0` (1440×1024) | `150:111` (1024×771) | `181:279` (375×1095) | مرجع قبلی؛ تأییدنشده در این مرحله |
| Accounts | `accounts` | `101:0` (1440×1024) | `152:269` (1024×782) | `185:58` (375×1488) | مرجع قبلی؛ تأییدنشده در این مرحله |
| Investments | `investments` | `104:60` (1440×1024) | `152:1134` (1024×795) | `192:165` (375×1577) | مرجع قبلی؛ تأییدنشده در این مرحله |
| Credit Cards | `credit-cards` | `101:371` (1440×1319) | `158:118` (1024×1002) | `196:190` (375×1983) | مرجع قبلی؛ تأییدنشده در این مرحله |
| Loans | `loans` | `101:677` (1440×1024) | `158:819` (1024×784) | `196:681` (375×812) | مرجع قبلی؛ تأییدنشده در این مرحله |
| Services | `services` | `112:941` (1440×1024) | `163:2` (1024×784) | `199:2` (375×812) | مرجع قبلی؛ تأییدنشده در این مرحله |
| Setting Page 1 — Edit Profile | `settings` | `112:279` (1440×1024) | `163:753` (1024×784) | `199:598` (375×1333) | مرجع قبلی؛ تأییدنشده در این مرحله |
| Setting Page 2 — Preference | `settings` | `112:504` (1440×1024) | `163:1191` (1024×784) | `199:815` (375×812) | مرجع قبلی؛ تأییدنشده در این مرحله |
| Setting Page 3 — Security | `settings` | `112:699` (1440×1024) | `163:1463` (1024×784) | `201:2` (375×812) | مرجع قبلی؛ تأییدنشده در این مرحله |

> این اعداد از metadata/export قبلی هستند و در این مرحله با Figma تطبیق داده نشده‌اند. Settings سه زبانه یک صفحه است؛ نگاشت شماره فریم به زبانه نیز در شواهد به‌عنوان استنتاج ثبت شده است.

### 11.2 مرجع توکن‌های استخراج‌شده (مرجع موقت، نه توکن رسمی)

- **ابعاد دسکتاپ:** فریم 1440، Sidebar 250، Header 100، padding محتوا 40، عرض محتوا 1110، پس‌زمینه محتوا `#F5F7FA`، gap غالب 30.
- **رنگ‌های نام‌گذاری‌شده قبلی:** Primary 2 `#343C6A`، Primary 3 `#2D60FF` (**تعارض حل‌نشده** با نمونه `#1814F3`/`#1A16F3`)، Secondery `#FE5C73`، text|dark `#4F4F4F`، icon|light `#EFF3F9`.
- **رنگ‌های نمونه/مشاهده‌شده:** `#718EBF`، `#232323`، `#FFFFFF`، `#F3F3F5`، `#E6EFF5`، `#DFEAF2`، `#16DBCC`، `#41D4A8`، `#FF4B4A`، `#B1B1B1`، `#FC7900`، `#FCAA0B`، `#FA00FF`، `#FF82AC`، tintها `#E7EDFF`/`#FFE0EB`/`#DCFAF8`/`#FFF5D9`؛ گرادیان کارت: نمونه `#4B48ED → #1814F3` در برابر ثبت قبلی `#4C49ED → #0A06F4` (**نیازمند تأیید**).
- **تایپوگرافی قبلی (Inter):** Heading one 28/600، Heading two 22/600، Heading three 18/500، Body one 16/400، Body two 15/400؛ `lineHeight: 100` و `letterSpacing: 0` در خروجی Figma (معادل CSS نامعلوم). تایپوگرافی export استنتاجی است.
- **شکل/سایه:** Shadow 1 رنگ `#E7E4E8CC`، offset `(4,4)`، blur `18`، spread `-2`؛ radius کارت ~25 دسکتاپ و ~15–20 موبایل (استنتاج)؛ radius کپسول 30 (تعمیم تأییدنشده).
- همه مقادیر بالا باید در لایه توکن معنایی تعریف شوند، نه تکرار در کامپوننت‌ها.

## 12. موارد مبهم و سوالات باز

جزئیات کامل در `PRD.md` و `docs/design-decisions.md` آمده است. خلاصه موارد باز:

- صفحه `My Privileges`، مقصد `View Details` در Services، منوی باز موبایل، پنل‌های search/notification/profile (فریم/طراحی ندارند).
- توکن‌های رسمی Figma، تایپوگرافی دقیق، گرادیان کامل و سایه‌ها.
- تعارض آبی اصلی `#1814F3` نمونه در برابر `#2D60FF` ثبت قبلی و تفاوت گرادیان کارت.
- دامنه Auth/API واقعی.
- ناسازگاری پس‌زمینه/radius موبایل.
- طراحی حالت‌های تعاملی/فرم/نمودار که در Figma وجود ندارد و متن نهایی محصول/ترجمه‌ها.
- وضعیت assetهای برداری/رستری و رفتار ردیف‌های peeking موبایل.

تصمیم‌های حل‌شده (locale URLs، مسیر Dashboard، query tabs و fallback در Settings، فونت‌های محلی و وزن‌ها، بازه‌های Automatic، ماندگاری تم و قاعده دسترسی Figma) در بخش‌های 4 و 8 و 11 همین سند و در `docs/design-decisions.md` ثبت شده‌اند.

**گزارش اجباری پایان هر مرحله:** فهرست کوتاه اختلاف‌ها/ابهام‌ها، داده در دسترس نبوده Figma، حالت‌های تعریف‌نشده، فرض‌های موقت، تصمیم‌های نیازمند تأیید و تفاوت متن Figma با PRD را گزارش دهید.

## 13. چک‌لیست تحویل هر مرحله

- [ ] محدوده مجاز همان prompt رعایت شده و فایل نامرتبط/کد/پکیج/config تغییر نکرده است.
- [ ] `PRD.md`، `docs/design-decisions.md`، `docs/architecture.md` و `AGENTS.md` رعایت شده‌اند؛ الگوی feature کانونیک استفاده شده و صفحه دیگری کپی نشده است.
- [ ] `node-id` دقیق Desktop/Tablet/Mobile بررسی/ثبت شده یا نبود دسترسی صریحاً گزارش شده است.
- [ ] تطابق Figma در سه breakpoint/عرض‌های میانی بررسی شده؛ مقادیر واقعی از Figma آمده و موارد تأییدنشده علامت‌گذاری شده‌اند.
- [ ] فقط از کامپوننت‌ها، Layout و توکن‌های مشترک استفاده شده؛ هاردکد تکراری یا کپی پوسته وجود ندارد.
- [ ] mock فقط در repository import شده و مرز جایگزینی API حفظ شده است.
- [ ] تم‌های Morning/Afternoon/Night/Automatic، تغییر بدون refresh، ماندگاری، نبود FOUC/hydration mismatch و بازبینی Automatic بررسی شده است.
- [ ] فارسی/RTL و انگلیسی/LTR بدون refresh، با `Intl` و چیدمان منطقی بررسی شده‌اند؛ کلیدهای `fa`/`en` هم‌مجموعه‌اند و رشته hardcode وجود ندارد.
- [ ] حالت‌های Loading/Empty/Error/Success/Partial، فرم‌ها، toast و نمودارها پوشش داده شده‌اند.
- [ ] دسترس‌پذیری کیبورد، focus، label، `alt`، کنتراست و reduced motion بررسی شده است.
- [ ] کارایی/lazy loading، عدم waterfall، cleanupها و نبود memoization بی‌دلیل بررسی شده است.
- [ ] `npm run lint`، `npx tsc --noEmit`، تست‌های مرتبط و `npm run build` موفق‌اند (و در نبود اسکریپت typecheck، `npx tsc --noEmit` اجرا شده است).
- [ ] تغییرات محدود به همان کار است؛ فایل‌های تولیدی/Figma/نامرتبط تغییر نکرده‌اند.
- [ ] هر تغییر منطقی جداگانه commit و push شده، working tree clean است و local HEAD با upstream برابر است.
