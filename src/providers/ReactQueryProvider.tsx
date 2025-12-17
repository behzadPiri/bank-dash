// این فایل یک "Provider" برای React Query است
// یعنی کاری می‌کند که در کل اپلیکیشن بتوانیم از useQuery/useMutation استفاده کنیم.

"use client";
// چون از useState و Devtools (که فقط در کلاینت معنی دارند) استفاده می‌کنیم
// باید این فایل را به عنوان Client Component علامت بزنیم.

import {ReactNode, useState} from "react";
// ReactNode: تایپ عمومی برای هر چیزی که می‌تواند به عنوان children رندر شود.
// useState: برای ساخت و نگه‌داشتن یک QueryClient پایدار.
import {ReactQueryDevtools} from "@tanstack/react-query-devtools";
// ابزار Debug برای React Query (فقط در زمان توسعه ازش استفاده می‌کنیم).
import {QueryClient, QueryClientProvider,} from "@tanstack/react-query";
// QueryClient: مغز React Query که کش و تنظیمات را نگه می‌دارد.
// QueryClientProvider: کامپوننتی که QueryClient را به کل درخت React تزریق می‌کند.

// تایپ Props برای این Provider: فقط یک children می‌گیرد
type Props = {
    children: ReactNode;
};

// این تابع همان Provider ماست
export function ReactQueryProvider({children}: Props) {
    // اینجا یک state تعریف می‌کنیم که فقط یک بار QueryClient بسازد.
    // از فرم تابعی useState استفاده کردیم تا در هر رندر دوباره ساخته نشود.
    const [queryClient] = useState(
        () =>
            new QueryClient({
                // تنظیمات پیش‌فرض برای همه‌ی کوئری‌ها و میوتیشن‌ها
                defaultOptions: {
                    queries: {
                        staleTime: 1000 * 60,        // داده بعد از ۱ دقیقه "قدیمی" حساب می‌شود
                        gcTime: 1000 * 60 * 5,       // داده تا ۵ دقیقه در کش نگه داشته می‌شود
                        refetchOnWindowFocus: false, // وقتی پنجره دوباره فوکوس شد، خودکار refetch نکند
                        retry: 1,                    // در صورت خطا، فقط یک بار دیگر تلاش کند
                    },
                    mutations: {
                        retry: 1,                    // برای میوتیشن‌ها هم در صورت خطا یک بار retry
                    },
                },
            })
    );

    // این Provider باید children را درون QueryClientProvider قرار دهد
    return (
        <QueryClientProvider client={queryClient}>
            {/* اینجا بقیه‌ی اپلیکیشن رندر می‌شود */}
            {children}

            {/* Devtools فقط در محیط development نمایش داده می‌شود */}
            {/*{process.env.NODE_ENV === "development" && (*/}
            {/*    <ReactQueryDevtools initialIsOpen={false}/>*/}
            {/*)}*/}
        </QueryClientProvider>
    );
}
