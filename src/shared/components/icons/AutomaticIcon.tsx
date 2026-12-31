import {IconBase, type IconProps} from './IconBase';

/** آیکون درخشش/ستاره‌ها برای حالت خودکار تم. */
export function AutomaticIcon({className, title}: IconProps) {
  return (
    <IconBase className={className} title={title}>
      <path d="m12 3 1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3Z" />
      <path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z" />
      <path d="m5 14 .6 1.4L7 16l-1.4.6L5 18l-.6-1.4L3 16l1.4-.6L5 14Z" />
    </IconBase>
  );
}
