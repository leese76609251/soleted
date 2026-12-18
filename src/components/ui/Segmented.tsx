import Link from "next/link";
import { cn } from "@/lib/cn";

/**
 * Figma: Segment (29:108) — 보기 전환(월·주·목록) 같은 단일 선택 그룹
 * - md: 높이 28, 좌우 14, 글자 14 / sm: 높이 24, 좌우 10, 글자 12
 * - 선택 항목: 흰 배경 + shadow-xs + 진한 글자
 * - disabled 항목은 '준비 중'으로 표시합니다.
 */
export type SegmentItem = {
  label: string;
  href?: string;
  disabled?: boolean;
};

type SegmentedProps = {
  items: SegmentItem[];
  selectedIndex: number;
  label: string;
  size?: "sm" | "md";
  className?: string;
};

export function Segmented({ items, selectedIndex, label, size = "md", className }: SegmentedProps) {
  return (
    <div role="group" aria-label={label} className={cn("flex gap-0.5 rounded-lg bg-bg-muted p-1", className)}>
      {items.map((item, i) => {
        const selected = i === selectedIndex;
        const cls = cn(
          "inline-flex items-center rounded-md whitespace-nowrap transition-colors",
          size === "md" ? "h-7 px-3.5 text-sm" : "h-6 px-2.5 text-xs",
          selected
            ? "bg-bg-default font-medium text-text-primary shadow-xs"
            : "text-text-secondary hover:text-text-default",
          item.disabled && "cursor-not-allowed hover:text-text-secondary",
        );
        if (item.href && !item.disabled) {
          return (
            <Link key={item.label} href={item.href} aria-current={selected ? "page" : undefined} className={cls}>
              {item.label}
            </Link>
          );
        }
        return (
          <span
            key={item.label}
            aria-current={selected ? "page" : undefined}
            aria-disabled={item.disabled || undefined}
            title={item.disabled ? "준비 중" : undefined}
            className={cls}
          >
            {item.label}
          </span>
        );
      })}
    </div>
  );
}
