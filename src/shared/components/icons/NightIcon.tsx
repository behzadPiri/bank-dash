import {IconBase, type IconProps} from './IconBase';

/** آیکون هلال ماه برای تم Night. */
export function NightIcon({className, title}: IconProps) {
  return (
    <IconBase className={className} title={title}>
      <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5 8.5 8.5 0 1 0 20.5 14.5Z" />
    </IconBase>
  );
}
