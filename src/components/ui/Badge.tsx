import { cn } from "@/lib/cn";

/**
 * Figma: Badge — 짧은 강조 표시(예: '오늘')
 * - subtle: 연한 주홍 배경 + 주홍 글자 / accent: 주홍 배경 + 흰 글자
 */
export function Badge({
  children,
  tone = "subtle",
  className,
}: {
  children: React.ReactNode;
  tone?: "subtle" | "accent";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex h-[18px] shrink-0 items-center rounded-sm px-1.5 text-xs font-medium",
        tone === "subtle" ? "bg-bg-accent-subtle text-text-accent" : "bg-bg-accent text-text-on-accent",
        className,
      )}
    >
      {children}
    </span>
  );
}
