import Link from "next/link";
import type { ComponentProps } from "react";
import { Icon } from "@/components/icons/Icon";
import type { IconName } from "@/components/icons/paths";
import { cn } from "@/lib/cn";

/**
 * Figma: Icon Button (11:79)
 * - size: xs 24 (보드 열 머리글, 아이콘 16 권장) / sm 28 (툴바·패널) / md 32 (캘린더 이동), 아이콘 20
 * - variant: ghost(배경 없음) / outline(테두리)
 * - active: 켜진 토글(목차 열림 등) → 회색 배경 + 진한 아이콘, aria-pressed
 * - label은 필수(스크린 리더용 aria-label)
 */
type Size = "xs" | "sm" | "md";
type Variant = "ghost" | "outline";

type CommonProps = {
  icon: IconName;
  label: string;
  size?: Size;
  variant?: Variant;
  iconSize?: number;
};

function classes(size: Size = "md", variant: Variant = "ghost", active = false) {
  return cn(
    "inline-grid shrink-0 place-items-center rounded-md transition-colors hover:bg-bg-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-accent disabled:pointer-events-none disabled:opacity-40",
    size === "xs" ? "size-6" : size === "sm" ? "size-7" : "size-8",
    variant === "outline" && "border border-border-default",
    active ? "bg-bg-hover text-icon-strong" : "text-icon-default",
  );
}

export function IconButton({
  icon,
  label,
  size,
  variant,
  active,
  iconSize = 20,
  className,
  type = "button",
  ...props
}: CommonProps & { active?: boolean } & Omit<ComponentProps<"button">, "children">) {
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      aria-pressed={active}
      className={cn(classes(size, variant, active), className)}
      {...props}
    >
      <Icon name={icon} size={iconSize} />
    </button>
  );
}

export function IconButtonLink({
  icon,
  label,
  size,
  variant,
  iconSize = 20,
  className,
  ...props
}: CommonProps & Omit<ComponentProps<typeof Link>, "children">) {
  return (
    <Link aria-label={label} title={label} className={cn(classes(size, variant), className)} {...props}>
      <Icon name={icon} size={iconSize} />
    </Link>
  );
}
