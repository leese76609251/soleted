import Link from "next/link";
import type { ComponentProps } from "react";
import { Icon } from "@/components/icons/Icon";
import type { IconName } from "@/components/icons/paths";
import { cn } from "@/lib/cn";

/**
 * Figma: Button (11:41)
 * - primary: 화면당 1개(새 일정) / secondary: 보조 동작(필터·오늘) / ghost: 텍스트형 동작
 * - 높이 32, 좌우 12, 아이콘 16, 글자 14 Medium
 */
export type ButtonVariant = "primary" | "secondary" | "ghost";

const VARIANT: Record<ButtonVariant, { box: string; icon: string }> = {
  primary: {
    box: "bg-bg-accent text-text-on-accent hover:bg-bg-accent-hover",
    icon: "text-icon-on-accent",
  },
  secondary: {
    box: "border border-border-default bg-bg-default text-text-default hover:bg-bg-hover",
    icon: "text-icon-default",
  },
  ghost: {
    box: "text-text-default hover:bg-bg-hover",
    icon: "text-icon-default",
  },
};

const BASE =
  "inline-flex h-8 shrink-0 items-center justify-center gap-1.5 rounded-md px-3 text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-accent disabled:pointer-events-none disabled:opacity-40";

type CommonProps = {
  variant?: ButtonVariant;
  icon?: IconName;
};

export function Button({
  variant = "primary",
  icon,
  className,
  children,
  type = "button",
  ...props
}: CommonProps & ComponentProps<"button">) {
  return (
    <button type={type} className={cn(BASE, VARIANT[variant].box, className)} {...props}>
      {icon ? <Icon name={icon} size={16} className={VARIANT[variant].icon} /> : null}
      {children}
    </button>
  );
}

/** 이동용 버튼 (Next Link) */
export function ButtonLink({
  variant = "primary",
  icon,
  className,
  children,
  ...props
}: CommonProps & ComponentProps<typeof Link>) {
  return (
    <Link className={cn(BASE, VARIANT[variant].box, className)} {...props}>
      {icon ? <Icon name={icon} size={16} className={VARIANT[variant].icon} /> : null}
      {children}
    </Link>
  );
}
