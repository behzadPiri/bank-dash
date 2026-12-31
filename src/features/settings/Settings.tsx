import {Link} from '@/i18n/navigation';
import {getPageTranslator} from '@/i18n/page-messages';
import type {AppLocale} from '@/i18n/routing';
import enMessages from '@/messages/en/settings.json';
import faMessages from '@/messages/fa/settings.json';
import type {SettingsTab} from './types';

const messages = {fa: faMessages, en: enMessages};

const tabIds: readonly SettingsTab[] = [
  'edit-profile',
  'preferences',
  'security'
];

const tabMessageKeys = {
  'edit-profile': 'tabs.editProfile',
  preferences: 'tabs.preferences',
  security: 'tabs.security'
} as const satisfies Record<SettingsTab, string>;

/**
 * صفحه placeholder تنظیمات؛ عنوان، توضیح پایه و لینک‌های زبانه‌ها را با حفظ
 * locale و query string نمایش می‌دهد. فرم‌های تنظیمات در مرحله بعدی ساخته می‌شوند.
 * @param props.locale locale فعال برنامه
 * @param props.activeTab زبانه معتبر انتخاب‌شده از query string
 */
export function Settings({
  locale,
  activeTab
}: {
  locale: AppLocale;
  activeTab: SettingsTab;
}) {
  const t = getPageTranslator(locale, messages);

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">{t('title')}</h1>
      <p className="text-slate-600">{t('description')}</p>
      <nav aria-label={t('tabsLabel')} className="flex flex-wrap gap-2">
        {tabIds.map((tab) => (
          <Link
            key={tab}
            href={{pathname: '/settings', query: {tab}}}
            aria-current={tab === activeTab ? 'page' : undefined}
            className="rounded-md border border-slate-300 px-3 py-1 text-sm aria-[current=page]:bg-slate-900 aria-[current=page]:text-white"
          >
            {t(tabMessageKeys[tab])}
          </Link>
        ))}
      </nav>
    </section>
  );
}
