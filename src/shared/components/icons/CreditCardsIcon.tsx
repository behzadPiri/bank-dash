import {IconBase, type IconProps} from './IconBase';

/** آیکون کارت بانکی برای مقصد Credit Cards. */
export function CreditCardsIcon({className, title}: IconProps) {
  return (
    <IconBase className={className} title={title}>
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="M3 10h18" />
      <path d="M7 15h4" />
    </IconBase>
  );
}
