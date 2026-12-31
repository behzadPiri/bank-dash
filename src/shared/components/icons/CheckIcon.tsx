import {IconBase, type IconProps} from './IconBase';

/** آیکون تیک برای نشان دادن گزینه انتخاب‌شده. */
export function CheckIcon({className, title}: IconProps) {
  return (
    <IconBase className={className} title={title}>
      <path d="m5 12 4 4L19 6" />
    </IconBase>
  );
}
