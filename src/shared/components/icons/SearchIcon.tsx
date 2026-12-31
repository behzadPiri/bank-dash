import {IconBase, type IconProps} from './IconBase';

/** آیکون ذره‌بین برای جستجوی صفحه‌ها و ورودی جستجو. */
export function SearchIcon({className, title}: IconProps) {
  return (
    <IconBase className={className} title={title}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </IconBase>
  );
}
