import {IconBase, type IconProps} from './IconBase';

/** آیکون تبادل/جابه‌جایی برای مقصد Transactions. */
export function TransactionsIcon({className, title}: IconProps) {
  return (
    <IconBase className={className} title={title}>
      <path d="M4 8h13l-3-3" />
      <path d="M20 16H7l3 3" />
    </IconBase>
  );
}
