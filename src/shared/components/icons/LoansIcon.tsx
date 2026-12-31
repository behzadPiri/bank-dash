import {IconBase, type IconProps} from './IconBase';

/** آیکون سند وام برای مقصد Loans. */
export function LoansIcon({className, title}: IconProps) {
  return (
    <IconBase className={className} title={title}>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" />
      <path d="M14 3v5h5" />
      <path d="M9 13h6" />
      <path d="M9 17h4" />
    </IconBase>
  );
}
