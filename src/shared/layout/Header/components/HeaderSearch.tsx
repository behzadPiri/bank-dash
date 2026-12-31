'use client';

import {useEffect, useId, useRef, useState} from 'react';
import {useRouter} from '@/i18n/navigation';
import type {AppLocale} from '@/i18n/routing';
import {SearchIcon} from '@/shared/components/icons/SearchIcon';
import {
  filterNavigationItems,
  type LocalizedNavigationItem
} from '../../navigation';

/** برچسب‌های ترجمه‌شده جستجوی صفحه‌ها. */
export type HeaderSearchLabels = {
  label: string;
  placeholder: string;
  resultsLabel: string;
  empty: string;
};

/**
 * جستجوی ناوبری صفحه‌ها روی هشت مقصد پیاده‌سازی‌شده.
 * الگوی combobox/listbox: تایپ فیلتر می‌کند، ArrowUp/ArrowDown انتخاب فعال را
 * جابه‌جا می‌کند، Enter مقصد انتخابی را با حفظ locale باز می‌کند و Escape
 * پاپ‌اور را می‌بندد. انتخاب با ماوس/لمس نیز پشتیبانی می‌شود و پس از انتخاب
 * query پاک و پاپ‌اور بسته می‌شود. هیچ نتیجه بانکی ساختگی نشان داده نمی‌شود.
 */
export function HeaderSearch({
  locale,
  items,
  labels
}: {
  locale: AppLocale;
  items: readonly LocalizedNavigationItem[];
  labels: HeaderSearchLabels;
}) {
  const router = useRouter();
  const popoverId = useId();
  const listboxId = useId();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const results = filterNavigationItems(items, query);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setActiveIndex(-1);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [isOpen]);

  function openResults() {
    setIsOpen(true);
    setActiveIndex(results.length > 0 ? 0 : -1);
  }

  function handleQueryChange(nextQuery: string) {
    setQuery(nextQuery);
    const nextResults = filterNavigationItems(items, nextQuery);
    setIsOpen(true);
    setActiveIndex(nextResults.length > 0 ? 0 : -1);
  }

  function selectItem(item: LocalizedNavigationItem) {
    setQuery('');
    setIsOpen(false);
    setActiveIndex(-1);
    router.push(item.href, {locale});
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (!isOpen) {
        openResults();
        return;
      }
      if (results.length > 0) {
        setActiveIndex((index) => (index + 1 + results.length) % results.length);
      }
      return;
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (!isOpen) {
        openResults();
        return;
      }
      if (results.length > 0) {
        setActiveIndex(
          (index) => (index - 1 + results.length) % results.length
        );
      }
      return;
    }

    if (event.key === 'Enter') {
      if (isOpen && results.length > 0) {
        const item = results[activeIndex] ?? results[0];
        if (item) {
          event.preventDefault();
          selectItem(item);
        }
      }
      return;
    }

    if (event.key === 'Escape') {
      if (isOpen) {
        event.preventDefault();
        setIsOpen(false);
        setActiveIndex(-1);
      }
      return;
    }

    if (event.key === 'Tab') {
      setIsOpen(false);
      setActiveIndex(-1);
    }
  }

  const activeDescendant =
    isOpen && activeIndex >= 0 && results[activeIndex]
      ? `${listboxId}-${results[activeIndex].id}`
      : undefined;

  return (
    <div ref={wrapperRef} className="relative w-full">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 start-4 flex items-center text-fg-muted"
      >
        <SearchIcon className="h-4 w-4" />
      </div>
      <input
        type="text"
        role="combobox"
        aria-label={labels.label}
        aria-expanded={isOpen}
        aria-controls={isOpen ? popoverId : undefined}
        aria-autocomplete="list"
        aria-activedescendant={activeDescendant}
        autoComplete="off"
        spellCheck={false}
        value={query}
        placeholder={labels.placeholder}
        onChange={(event) => handleQueryChange(event.target.value)}
        onFocus={openResults}
        onClick={() => {
          if (!isOpen) {
            openResults();
          }
        }}
        onKeyDown={handleKeyDown}
        className="h-10 w-full rounded-chip border border-transparent bg-surface-subtle ps-11 pe-4 text-body-2 text-fg placeholder:text-fg-muted transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
      />

      {isOpen ? (
        <div
          id={popoverId}
          className="absolute inset-x-0 top-full z-(--z-dropdown) mt-2 overflow-hidden rounded-field border border-line bg-surface p-1.5 shadow-elevated"
        >
          {results.length > 0 ? (
            <div
              id={listboxId}
              role="listbox"
              aria-label={labels.resultsLabel}
              className="max-h-80 overflow-y-auto"
            >
              {results.map((item, index) => {
                const active = index === activeIndex;
                return (
                  <div
                    key={item.id}
                    id={`${listboxId}-${item.id}`}
                    role="option"
                    aria-selected={active}
                    onMouseEnter={() => setActiveIndex(index)}
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => selectItem(item)}
                    className={`flex min-h-11 cursor-pointer items-center justify-between gap-2 rounded-field px-3 py-2 text-body-2 transition-colors ${
                      active
                        ? 'bg-primary-soft text-primary'
                        : 'text-fg hover:bg-surface-subtle'
                    }`}
                  >
                    <span className="truncate">{item.label}</span>
                    {item.title !== item.label ? (
                      <span className="truncate text-body-2 text-fg-muted">
                        {item.title}
                      </span>
                    ) : null}
                  </div>
                );
              })}
            </div>
          ) : (
            <p
              id={listboxId}
              role="status"
              className="px-3 py-3 text-body-2 text-fg-muted"
            >
              {labels.empty}
            </p>
          )}
        </div>
      ) : null}
    </div>
  );
}
