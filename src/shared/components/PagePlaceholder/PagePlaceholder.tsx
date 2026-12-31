import type {ReactNode} from 'react';

/**
 * قالب نمایشی مشترک برای صفحات placeholder فعلی.
 * این کامپوننت فقط برای حالت پایه پیش از پیاده‌سازی محتوای کامل هر صفحه است
 * و صفحه‌های نهایی نباید خود را به ساختار آن محدود کنند.
 * @param props.title عنوان صفحه از پیام‌های اختصاصی همان صفحه
 * @param props.description توضیح پایه صفحه از پیام‌های همان صفحه
 * @param props.children محتوای اختیاری همان صفحه مثل زبانه‌های Settings
 */
export function PagePlaceholder({
  title,
  description,
  children
}: {
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <section className="space-y-4">
      <div className="space-y-2">
        <h1 className="text-heading-1 font-bold text-fg">{title}</h1>
        <p className="text-body-1 text-fg-muted">{description}</p>
      </div>
      {children}
    </section>
  );
}
