import {IconBase, type IconProps} from './IconBase';

/** نشان گرافیکی داخلی برند BankDash (جایگزین موقت تا دسترسی مجاز Figma). */
export function LogoMarkIcon({className, title}: IconProps) {
  return (
    <IconBase className={className} title={title}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <path d="M8 8.5h4.2a2 2 0 0 1 0 4H8m0 0h4.8a2 2 0 0 1 0 4H8V8.5Z" />
    </IconBase>
  );
}
