import {IconBase, type IconProps} from './IconBase';

/** آیکون فلش رو به پایین برای منوها و انتخابگرها. */
export function ChevronDownIcon({className, title}: IconProps) {
  return (
    <IconBase className={className} title={title}>
      <path d="m6 9 6 6 6-6" />
    </IconBase>
  );
}
