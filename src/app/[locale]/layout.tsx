import type {Metadata} from "next";
import {ReactNode} from "react";
import "../globals.css";

import {cookies} from "next/headers";

// Providerهای پروژه
import {ReactQueryProvider} from "@/providers/ReactQueryProvider";
import {ThemeProvider} from "@/providers/ThemeProvider";

// برای i18n (next-intl)
import {NextIntlClientProvider} from "next-intl";
import {getLocale, getMessages, setRequestLocale} from "@/i18n/server";

import {latinSans, vazir} from "@/lib/fonts/fonts";

export const metadata: Metadata = {
    title: "Akadex",
    description: "School admission dashboard",
};

export default async function RootLayout({
                                             children,
                                         }: {
    children: ReactNode;
}) {
    // زبان فعلی را از next-intl می‌گیریم (fa یا en)
    const locale = await getLocale();

    // این خط لازم است تا در Server Components هم locale درست باشد
    setRequestLocale(locale);

    // پیام‌های همان زبان (fa.json یا en.json)
    const messages = await getMessages();
    const dir = locale === "fa" ? "rtl" : "ltr";

    // ⬇️ تم را از روی کوکی می‌خوانیم (سمت سرور)
    const cookieStore = await cookies();
    const themeCookie = cookieStore.get("theme")?.value;
    const initialTheme = themeCookie === "dark" ? "dark" : "light";

    return (
        <html
            lang={locale}
            dir={dir}
            suppressHydrationWarning
            className={`${vazir.variable} ${latinSans.variable} ${
                initialTheme === "dark" ? "dark" : ""
            }`}
        >
        <body className="antialiased">
        {/* i18n روی کل اپ */}
        <NextIntlClientProvider locale={locale} messages={messages}>
            {/* تم روشن/تاریک و state مربوط به تم */}
            <ThemeProvider initialTheme={initialTheme}>
                {/* React Query برای همه‌ی کوئری‌ها */}
                <ReactQueryProvider>
                    {children}
                    {/*<Toaster richColors dir={dir} closeButton/>*/}
                </ReactQueryProvider>
            </ThemeProvider>
        </NextIntlClientProvider>
        </body>
        </html>
    );
}
