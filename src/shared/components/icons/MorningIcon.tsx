import {IconBase, type IconProps} from './IconBase';

/** آیکون طلوع/صبح برای تم Morning. */
export function MorningIcon({className, title}: IconProps) {
  return (
    <IconBase className={className} title={title}>
      <path d="M3 18h18" />
      <path d="M7 18a5 5 0 0 1 10 0" />
      <path d="M12 4v3" />
      <path d="m5.6 7.6 2.1 2.1" />
      <path d="m18.4 7.6-2.1 2.1" />
    </IconBase>
  );
}
