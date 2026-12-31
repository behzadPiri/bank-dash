import type {ReactNode} from 'react';

/** ویژگی‌های مشترک همه آیکون‌های SVG داخلی BankDash. */
export type IconProps = {
  /** کلاس‌های اندازه/رنگ/چیدمان که به svg داده می‌شوند. */
  className?: string;
  /** عنوان دسترس‌پذیر؛ در صورت نبودن، آیکون تزئینی و aria-hidden است. */
  title?: string;
};

/**
 * پوسته مشترک آیکون‌های داخلی: SVG خطی با currentColor، ضخامت یکنواخت و
 * سر/گوشه گرد. به‌صورت پیش‌فرض aria-hidden="true" است و فقط با title
 * به عنصر معنادار تصویری تبدیل می‌شود.
 */
export function IconBase({
  children,
  className,
  title
}: IconProps & {children: ReactNode}) {
  const labelled = Boolean(title);

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      role={labelled ? 'img' : undefined}
      aria-hidden={labelled ? undefined : true}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      {children}
    </svg>
  );
}
