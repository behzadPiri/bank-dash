import {IconBase, type IconProps} from './IconBase';

/** آیکون کیف پول برای مقصد Accounts. */
export function AccountsIcon({className, title}: IconProps) {
  return (
    <IconBase className={className} title={title}>
      <rect x="3" y="6" width="18" height="13" rx="3" />
      <path d="M3 10h18" />
      <path d="M16 14h2.5" />
    </IconBase>
  );
}
