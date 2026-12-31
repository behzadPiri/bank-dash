'use client';

import {
  useEffect,
  useId,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode
} from 'react';
import {CloseIcon} from '@/shared/components/icons/CloseIcon';
import {MenuIcon} from '@/shared/components/icons/MenuIcon';

/** برچسب‌های ترجمه‌شده کنترل‌های drawer موبایل. */
export type MobileNavigationLabels = {
  openMenu: string;
  closeMenu: string;
  navigationLabel: string;
};

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])'
].join(',');

const DESKTOP_MEDIA_QUERY = '(min-width: 64rem)';

/**
 * ناوبری موبایل: دکمه منو در header و drawer کشویی از inline-start.
 * مسئولیت‌ها: قفل اسکرول body با جبران عرض scrollbar، انتقال focus به داخل
 * drawer و بازگشت به دکمه منو، محدود نگه داشتن Tab، بستن با Escape/overlay/
 * انتخاب مسیر و بستن خودکار در عبور به breakpoint دسکتاپ.
 * @param props.labels برچسب‌های باز/بستن و نام گفت‌وگو
 * @param props.brand برند بالای drawer (Server Component)
 * @param props.children فهرست ناوبری مشترک (Server Component)
 * @param props.footer کنترل‌های زبان/تم پایین drawer
 */
export function MobileNavigation({
  labels,
  brand,
  children,
  footer
}: {
  labels: MobileNavigationLabels;
  brand: ReactNode;
  children: ReactNode;
  footer: ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const drawerId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const drawer = drawerRef.current;
    const triggerElement = triggerRef.current;
    closeButtonRef.current?.focus();

    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;
    const previousOverflow = document.body.style.overflow;
    const previousPaddingInlineEnd = document.body.style.paddingInlineEnd;

    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingInlineEnd = `${scrollbarWidth}px`;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setIsOpen(false);
        return;
      }

      if (event.key !== 'Tab' || !drawer) {
        return;
      }

      const focusableElements = Array.from(
        drawer.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      ).filter(
        (element) =>
          !element.hasAttribute('inert') &&
          element.getAttribute('aria-hidden') !== 'true'
      );

      if (focusableElements.length === 0) {
        event.preventDefault();
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey) {
        if (
          document.activeElement === firstElement ||
          !drawer.contains(document.activeElement)
        ) {
          event.preventDefault();
          lastElement.focus();
        }
      } else if (
        document.activeElement === lastElement ||
        !drawer.contains(document.activeElement)
      ) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingInlineEnd = previousPaddingInlineEnd;
      triggerElement?.focus();
    };
  }, [isOpen]);

  useEffect(() => {
    const mediaQuery = window.matchMedia(DESKTOP_MEDIA_QUERY);
    const handleMediaChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setIsOpen(false);
      }
    };

    mediaQuery.addEventListener('change', handleMediaChange);
    return () => mediaQuery.removeEventListener('change', handleMediaChange);
  }, []);

  function handleDrawerClick(event: MouseEvent<HTMLElement>) {
    const target = event.target;
    if (target instanceof Element && target.closest('a[href]')) {
      setIsOpen(false);
    }
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-label={labels.openMenu}
        aria-expanded={isOpen}
        aria-controls={drawerId}
        aria-haspopup="dialog"
        onClick={() => setIsOpen(true)}
        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-fg-secondary transition-colors hover:bg-surface-subtle hover:text-fg active:bg-primary-soft disabled:pointer-events-none disabled:opacity-50"
      >
        <MenuIcon className="h-5 w-5" />
      </button>

      <div
        aria-hidden="true"
        onClick={() => setIsOpen(false)}
        className={`fixed inset-0 z-(--z-overlay) bg-overlay transition-opacity duration-200 motion-reduce:transition-none lg:hidden ${
          isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      <aside
        ref={drawerRef}
        id={drawerId}
        role="dialog"
        aria-modal="true"
        aria-label={labels.navigationLabel}
        aria-hidden={isOpen ? undefined : true}
        inert={!isOpen}
        data-open={isOpen ? 'true' : 'false'}
        onClick={handleDrawerClick}
        className="mobile-drawer fixed inset-y-0 start-0 z-(--z-modal) flex w-72 max-w-full flex-col bg-surface shadow-elevated lg:hidden"
      >
        <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-4">
          {brand}
          <button
            ref={closeButtonRef}
            type="button"
            aria-label={labels.closeMenu}
            onClick={() => setIsOpen(false)}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-fg-secondary transition-colors hover:bg-surface-subtle hover:text-fg active:bg-primary-soft"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-4 py-5">
          {children}
        </div>

        <div className="border-t border-line px-4 py-4">
          <div className="flex flex-col gap-3">{footer}</div>
        </div>
      </aside>
    </>
  );
}
