'use client';

import {
  THEME_PREFERENCES,
  type ThemePreference
} from '@/core/theme';
import {useTheme} from '@/shared/hooks';

/** برچسب‌های از پیش ترجمه‌شده گزینه‌های تم که از Server Component تزریق می‌شوند. */
export type ThemeSwitcherLabels = {
  label: string;
  names: Record<ThemePreference, string>;
};

/**
 * سوئیچر دسترس‌پذیر چهار گزینه‌ای تم (Morning/Afternoon/Night/Automatic).
 * انتخاب هر گزینه در cookie ذخیره و بدون refresh اعمال می‌شود؛ وضعیت انتخاب
 * با `aria-pressed` برای صفحه‌خوان اعلام می‌شود.
 */
export function ThemeSwitcher({labels}: {labels: ThemeSwitcherLabels}) {
  const {preference, setPreference} = useTheme();

  return (
    <div
      role="group"
      aria-label={labels.label}
      className="flex flex-wrap items-center gap-2"
    >
      {THEME_PREFERENCES.map((option) => {
        const selected = preference === option;
        return (
          <button
            key={option}
            type="button"
            aria-pressed={selected}
            onClick={() => setPreference(option)}
            className={
              selected
                ? 'rounded-chip border border-primary bg-primary px-3 py-1 text-body-2 text-on-primary'
                : 'rounded-chip border border-line bg-surface px-3 py-1 text-body-2 text-fg-muted'
            }
          >
            {labels.names[option]}
          </button>
        );
      })}
    </div>
  );
}
