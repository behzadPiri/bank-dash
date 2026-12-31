import {Link} from '@/i18n/navigation';
import {LogoMarkIcon} from '@/shared/components/icons/LogoMarkIcon';

/**
 * برند BankDash برای بالای sidebar و drawer موبایل.
 * نشان SVG داخلی با currentColor است و لینک آن به Dashboard محلی می‌رود.
 * @param props.label نام برند از پیام‌های layout
 * @param props.className کلاس اختیاری چیدمان/اندازه
 */
export function Brand({
  label,
  className
}: {
  label: string;
  className?: string;
}) {
  return (
    <Link
      href="/dashboard"
      className={`inline-flex min-w-0 items-center gap-3 rounded-field text-fg transition-colors hover:text-primary ${className ?? ''}`}
    >
      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-field bg-primary text-on-primary shadow-sm">
        <LogoMarkIcon className="h-6 w-6" />
      </span>
      <span className="truncate text-heading-3 font-bold">{label}</span>
    </Link>
  );
}
