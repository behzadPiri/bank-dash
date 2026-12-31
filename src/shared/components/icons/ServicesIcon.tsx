import {IconBase, type IconProps} from './IconBase';

/** آیکون شبکه خدمات برای مقصد Services. */
export function ServicesIcon({className, title}: IconProps) {
  return (
    <IconBase className={className} title={title}>
      <rect x="4" y="4" width="6" height="6" rx="1.5" />
      <rect x="14" y="4" width="6" height="6" rx="1.5" />
      <rect x="4" y="14" width="6" height="6" rx="1.5" />
      <rect x="14" y="14" width="6" height="6" rx="1.5" />
    </IconBase>
  );
}
