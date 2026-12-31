import {IconBase, type IconProps} from './IconBase';

/** آیکون پیکان/پیوند خارجی برای اقدام‌های جهت‌دار آینده. */
export function ArrowUpRightIcon({className, title}: IconProps) {
  return (
    <IconBase className={className} title={title}>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </IconBase>
  );
}
