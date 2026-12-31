import {IconBase, type IconProps} from './IconBase';

/** آیکون خانه برای مقصد Dashboard. */
export function DashboardIcon({className, title}: IconProps) {
  return (
    <IconBase className={className} title={title}>
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5" />
      <path d="M9.5 21v-6h5v6" />
    </IconBase>
  );
}
