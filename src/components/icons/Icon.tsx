import { iconPaths, type IconName } from "./paths";

type IconProps = {
  name: IconName;
  /** px 단위. 기본 20 (Figma: 16 / 18 / 20 / 24) */
  size?: number;
  className?: string;
  /** 지정하면 스크린 리더가 읽는 아이콘이 되고, 생략하면 장식용(aria-hidden)으로 처리됩니다. */
  title?: string;
};

/**
 * Material Icons(Filled) SVG 아이콘
 * 색상은 currentColor를 따르므로 text-icon-default 같은 클래스로 지정합니다.
 * @example <Icon name="calendar_today" size={20} className="text-icon-default" />
 */
export function Icon({ name, size = 20, className, title }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      <path d={iconPaths[name]} />
    </svg>
  );
}
