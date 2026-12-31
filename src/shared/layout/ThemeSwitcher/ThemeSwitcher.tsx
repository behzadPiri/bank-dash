'use client';

import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent
} from 'react';
import {
  THEME_PREFERENCES,
  type ThemePreference
} from '@/core/theme';
import {
  AfternoonIcon,
  AutomaticIcon,
  CheckIcon,
  ChevronDownIcon,
  MorningIcon,
  NightIcon
} from '@/shared/components/icons';
import {useTheme} from '@/shared/hooks';

/** برچسب‌های از پیش ترجمه‌شده گزینه‌های تم که از Server Component تزریق می‌شوند. */
export type ThemeSwitcherLabels = {
  label: string;
  names: Record<ThemePreference, string>;
};

const themeIcons = {
  morning: MorningIcon,
  afternoon: AfternoonIcon,
  night: NightIcon,
  automatic: AutomaticIcon
} as const;

/**
 * سوئیچر فشرده و دسترس‌پذیر تم (Morning/Afternoon/Night/Automatic).
 * دکمه، یک listbox باز می‌کند؛ ArrowUp/ArrowDown/Home/End حرکت فعال، Enter/Space
 * انتخاب و Escape/Tab/کلیک بیرون بستن را انجام می‌دهند. انتخاب در cookie ذخیره
 * و بدون refresh با useTheme اعمال می‌شود. در drawer موبایل پاپ‌اور به سمت بالا
 * باز می‌شود تا از کادر خارج نشود.
 * @param props.labels برچسب گروه و نام گزینه‌ها
 * @param props.variant جایگاه header (باز شدن به پایین) یا drawer (به بالا)
 */
export function ThemeSwitcher({
  labels,
  variant = 'header'
}: {
  labels: ThemeSwitcherLabels;
  variant?: 'header' | 'drawer';
}) {
  const {preference, setPreference} = useTheme();
  const listboxId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(
    THEME_PREFERENCES.indexOf(preference ?? 'automatic')
  );
  const isDrawer = variant === 'drawer';
  const SelectedIcon = themeIcons[preference ?? 'automatic'];

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [isOpen]);

  function openMenu() {
    const selectedIndex = THEME_PREFERENCES.indexOf(
      preference ?? 'automatic'
    );
    setActiveIndex(selectedIndex >= 0 ? selectedIndex : 0);
    setIsOpen(true);
  }

  function choose(option: ThemePreference) {
    setPreference(option);
    setIsOpen(false);
  }

  function handleTriggerKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (!isOpen) {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        openMenu();
      }
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex(
        (index) => (index + 1) % THEME_PREFERENCES.length
      );
      return;
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex(
        (index) => (index - 1 + THEME_PREFERENCES.length) % THEME_PREFERENCES.length
      );
      return;
    }

    if (event.key === 'Home') {
      event.preventDefault();
      setActiveIndex(0);
      return;
    }

    if (event.key === 'End') {
      event.preventDefault();
      setActiveIndex(THEME_PREFERENCES.length - 1);
      return;
    }

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      choose(THEME_PREFERENCES[activeIndex] ?? 'automatic');
      return;
    }

    if (event.key === 'Escape') {
      event.preventDefault();
      setIsOpen(false);
      return;
    }

    if (event.key === 'Tab') {
      setIsOpen(false);
    }
  }

  const activeOption = THEME_PREFERENCES[activeIndex] ?? 'automatic';

  return (
    <div ref={rootRef} className={isDrawer ? 'relative w-full' : 'relative'}>
      <button
        type="button"
        role="combobox"
        aria-label={labels.label}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={isOpen ? listboxId : undefined}
        aria-activedescendant={isOpen ? `${listboxId}-${activeOption}` : undefined}
        onClick={() => {
          if (isOpen) {
            setIsOpen(false);
          } else {
            openMenu();
          }
        }}
        onKeyDown={handleTriggerKeyDown}
        className={`inline-flex h-10 items-center gap-2 rounded-chip border border-line bg-surface px-3 text-body-2 text-fg-secondary transition-colors hover:bg-surface-subtle hover:text-fg active:bg-primary-soft disabled:pointer-events-none disabled:opacity-50 ${
          isDrawer ? 'w-full justify-between' : ''
        }`}
      >
        <span className="inline-flex items-center gap-2">
          <SelectedIcon className="h-4 w-4 text-primary" />
          <span>{labels.label}</span>
        </span>
        <ChevronDownIcon
          className={`h-4 w-4 transition-transform motion-reduce:transition-none ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {isOpen ? (
        <ul
          id={listboxId}
          role="listbox"
          aria-label={labels.label}
          className={`absolute z-(--z-dropdown) min-w-44 rounded-field border border-line bg-surface p-1.5 shadow-elevated ${
            isDrawer
              ? 'bottom-full start-0 mb-2 w-full'
              : 'end-0 top-full mt-2'
          }`}
        >
          {THEME_PREFERENCES.map((option, index) => {
            const OptionIcon = themeIcons[option];
            const selected = preference === option;
            const active = activeIndex === index;

            return (
              <li
                key={option}
                id={`${listboxId}-${option}`}
                role="option"
                aria-selected={selected}
                onMouseEnter={() => setActiveIndex(index)}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => choose(option)}
                className={`flex min-h-10 cursor-pointer items-center gap-2 rounded-field px-3 py-2 text-body-2 transition-colors ${
                  active ? 'bg-surface-subtle' : ''
                } ${selected ? 'font-bold text-primary' : 'text-fg'}`}
              >
                <OptionIcon className="h-4 w-4 shrink-0" />
                <span className="truncate">{labels.names[option]}</span>
                {selected ? (
                  <CheckIcon className="ms-auto h-4 w-4 shrink-0" />
                ) : null}
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
