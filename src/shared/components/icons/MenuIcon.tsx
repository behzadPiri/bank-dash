import {IconBase, type IconProps} from './IconBase';

/** آیکون منوی همبرگری برای باز کردن drawer موبایل. */
export function MenuIcon({className, title}: IconProps) {
  return (
    <IconBase className={className} title={title}>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </IconBase>
  );
}
