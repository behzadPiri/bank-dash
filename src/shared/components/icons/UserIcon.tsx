import {IconBase, type IconProps} from './IconBase';

/** آیکون خنثی کاربر برای آواتار SVG پروفایل. */
export function UserIcon({className, title}: IconProps) {
  return (
    <IconBase className={className} title={title}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </IconBase>
  );
}
