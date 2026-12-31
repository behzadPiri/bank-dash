import {IconBase, type IconProps} from './IconBase';

/** آیکون خورشید کامل برای تم Afternoon. */
export function AfternoonIcon({className, title}: IconProps) {
  return (
    <IconBase className={className} title={title}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="M4.93 4.93l1.42 1.42" />
      <path d="m17.65 17.65 1.42 1.42" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="m4.93 19.07 1.42-1.42" />
      <path d="m17.65 6.35 1.42-1.42" />
    </IconBase>
  );
}
