"use client";

import {
    createContext,
    useContext,
    useEffect,
    useState,
    useRef,
    type ReactNode,
} from "react";

// نوع تم‌ها
type ThemeMode = "light" | "dark";

// تایپ کانتکست
interface ThemeContextType {
    mode: ThemeMode;                 // تم فعلی
    toggleTheme: () => void;         // سوئیچ بین لایت و دارک
    setTheme: (mode: ThemeMode) => void; // ست مستقیم تم
}

interface ThemeProviderProps {
    children: ReactNode;
    initialTheme?: ThemeMode; // مقدار اولیه‌ای که از سرور (layout) می‌گیریم
}

// مقدار پیش‌فرض کانتکست (فقط برای تایپ؛ مقدار واقعی در Provider ست می‌شود)
const ThemeContext = createContext<ThemeContextType>({
    mode: "light",
    toggleTheme: () => {},
    setTheme: () => {},
});

export function ThemeProvider({ children, initialTheme = "light" }: ThemeProviderProps) {
    // ⚠️ اینجا دیگه از window استفاده نمی‌کنیم که SSR به مشکل نخوره
    const [mode, setMode] = useState<ThemeMode>(initialTheme);
    const isFirstRender = useRef(true);

    // 📌 همگام‌سازی اولیه با localStorage (اگر موجود بود)
    useEffect(() => {
        if (typeof window === "undefined") return;

        const stored = window.localStorage.getItem("theme");
        if (stored === "dark" || stored === "light") {
            setMode(stored);
        } else {
            setMode(initialTheme);
        }
    }, [initialTheme]);

    // 📌 هر بار mode عوض شد:
    // - کلاس dark روی <html> ست/حذف می‌شود
    // - تم در localStorage ذخیره می‌شود
    // - در cookie ذخیره می‌شود (برای SSR)
    // - برای تغییرات بعد از رندر اول، انیمیشن theme-transition اجرا می‌شود
    useEffect(() => {
        if (typeof document === "undefined") return;

        const root = document.documentElement;

        // کلاس دارک/لایت
        root.classList.toggle("dark", mode === "dark");

        // ذخیره در localStorage
        window.localStorage.setItem("theme", mode);

        // ذخیره در کوکی برای استفاده سمت سرور
        document.cookie = `theme=${mode}; path=/; max-age=31536000`;

        // بار اول انیمیشن نداشته باشیم (برای جلوگیری از فِلَش موقع لود اولیه)
        if (isFirstRender.current) {
            isFirstRender.current = false;
            return;
        }

        // فعال کردن انیمیشن تم
        root.classList.add("theme-transition");
        const timeout = window.setTimeout(() => {
            root.classList.remove("theme-transition");
        }, 250);

        return () => {
            window.clearTimeout(timeout);
        };
    }, [mode]);

    // 📌 تابع سوئیچ تم (برای دکمه toggle)
    const toggleTheme = () => {
        setMode((prev) => (prev === "light" ? "dark" : "light"));
    };

    // 📌 اگر جایی خواستی مستقیم بگی "dark" یا "light"
    const setTheme = (next: ThemeMode) => {
        setMode(next);
    };

    return (
        <ThemeContext.Provider value={{ mode, toggleTheme, setTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

// هوک کمکی برای استفاده داخل کامپوننت‌ها
export const useThemeApp = () => {
    const ctx = useContext(ThemeContext);
    if (!ctx) {
        throw new Error("useThemeApp must be used within ThemeProvider");
    }
    return ctx;
};
