'use client';

import {
  useCallback,
  useEffect,
  useRef,
  useSyncExternalStore
} from 'react';
import {
  getNextAutomaticBoundary,
  getThemeCookieString,
  readThemePreference,
  resolveAutomaticTheme,
  resolveTheme,
  type ResolvedTheme,
  type ThemePreference
} from '@/core/theme';

const TRANSITION_CLASS = 'theme-transition';
const TRANSITION_DURATION_MS = 400;
const TRANSITION_CLEANUP_MS = TRANSITION_DURATION_MS + 30;

const themeListeners = new Set<() => void>();

/** مشترک شدن در تغییرات ترجیح تم برای useSyncExternalStore. */
function subscribeTheme(listener: () => void): () => void {
  themeListeners.add(listener);
  return () => {
    themeListeners.delete(listener);
  };
}

/** اعلان تغییر cookie تم به همه مشترکان store. */
function notifyThemeChange(): void {
  for (const listener of themeListeners) {
    listener();
  }
}

/** snapshot سمت client: ترجیح خوانده‌شده از cookie؛ نبود cookie یعنی Automatic. */
function getClientPreferenceSnapshot(): ThemePreference | null {
  if (typeof document === 'undefined') {
    return null;
  }
  return readThemePreference(document.cookie);
}

/** snapshot سمت سرور برای سازگاری hydration؛ مقدار واقعی پس از mount خوانده می‌شود. */
function getServerPreferenceSnapshot(): ThemePreference | null {
  return null;
}

/**
 * مدیریت تم برنامه در سمت client:
 * - خواندن ترجیح از cookie بدون hydration mismatch (با useSyncExternalStore)
 * - اعمال `data-theme` روی `<html>`
 * - ذخیره ترجیح در cookie با `bankdash-theme`
 * - بازبینی Automatic در مرزهای 05:00/13:00/19:00 و visible شدن مجدد تب
 * - افزودن کلاس انتقال موقت فقط برای تغییر تم حل‌شده پس از بارگذاری اولیه
 * @returns ترجیح فعلی و تابع تغییر ترجیح
 */
export function useTheme() {
  const preference = useSyncExternalStore(
    subscribeTheme,
    getClientPreferenceSnapshot,
    getServerPreferenceSnapshot
  );
  const lastResolvedRef = useRef<ResolvedTheme | null>(null);
  const transitionTimerRef = useRef<number | null>(null);
  const initializedRef = useRef(false);

  const applyResolvedTheme = useCallback(
    (nextTheme: ResolvedTheme, animate: boolean) => {
      const html = document.documentElement;
      const changed =
        lastResolvedRef.current !== nextTheme ||
        html.getAttribute('data-theme') !== nextTheme;

      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
        transitionTimerRef.current = null;
      }

      const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;
      const shouldAnimate = animate && changed && !reducedMotion;

      if (shouldAnimate) {
        html.classList.add(TRANSITION_CLASS);
        // خواندن layout تضمین می‌کند مرورگر مقادیر رنگ قبلی را ثبت کرده باشد.
        void html.offsetWidth;
        html.setAttribute('data-theme', nextTheme);
        transitionTimerRef.current = window.setTimeout(() => {
          html.classList.remove(TRANSITION_CLASS);
          transitionTimerRef.current = null;
        }, TRANSITION_CLEANUP_MS);
      } else {
        html.classList.remove(TRANSITION_CLASS);
        html.setAttribute('data-theme', nextTheme);
      }

      lastResolvedRef.current = nextTheme;
    },
    []
  );

  useEffect(() => {
    return () => {
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
        transitionTimerRef.current = null;
      }
      document.documentElement.classList.remove(TRANSITION_CLASS);
    };
  }, []);

  useEffect(() => {
    if (preference === null) {
      return;
    }

    const nextTheme = resolveTheme(preference, new Date());
    applyResolvedTheme(nextTheme, initializedRef.current);
    initializedRef.current = true;
  }, [preference, applyResolvedTheme]);

  useEffect(() => {
    if (preference !== 'automatic') {
      return;
    }

    let boundaryTimer: number | undefined;

    const refreshAutomaticTheme = () => {
      const nextTheme = resolveAutomaticTheme(new Date());
      applyResolvedTheme(nextTheme, true);
    };

    const scheduleBoundary = () => {
      if (boundaryTimer !== undefined) {
        window.clearTimeout(boundaryTimer);
      }
      const now = new Date();
      const boundary = getNextAutomaticBoundary(now);
      const delay = Math.max(0, boundary.getTime() - now.getTime());
      boundaryTimer = window.setTimeout(() => {
        refreshAutomaticTheme();
        scheduleBoundary();
      }, delay);
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        refreshAutomaticTheme();
        scheduleBoundary();
      }
    };

    scheduleBoundary();
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      if (boundaryTimer !== undefined) {
        window.clearTimeout(boundaryTimer);
      }
      document.removeEventListener(
        'visibilitychange',
        handleVisibilityChange
      );
    };
  }, [preference, applyResolvedTheme]);

  const setPreference = useCallback((nextPreference: ThemePreference) => {
    document.cookie = getThemeCookieString(nextPreference);
    notifyThemeChange();
  }, []);

  return {
    preference,
    setPreference
  };
}
