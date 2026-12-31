import {IconBase, type IconProps} from './IconBase';

/** آیکون بستن برای drawer و پاپ‌اورها. */
export function CloseIcon({className, title}: IconProps) {
  return (
    <IconBase className={className} title={title}>
      <path d="M6 6l12 12" />
      <path d="M18 6 6 18" />
    </IconBase>
  );
}
