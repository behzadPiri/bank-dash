import {IconBase, type IconProps} from './IconBase';

/** آیکون نمودار رشد برای مقصد Investments. */
export function InvestmentsIcon({className, title}: IconProps) {
  return (
    <IconBase className={className} title={title}>
      <path d="M4 19V5" />
      <path d="M4 19h16" />
      <path d="m7 15 4-4 3 3 5-6" />
    </IconBase>
  );
}
