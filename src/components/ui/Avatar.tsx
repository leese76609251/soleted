import Image from "next/image";
import { cn } from "@/lib/cn";

/**
 * Figma: Avatar (33:154)
 * - 사진이 있으면 원 안을 채우고, 없으면 이름 첫 글자를 표시합니다.
 * - tone: 프로필별 배경색 (default 진한 회색 / accent 연한 주홍)
 */
type AvatarProps = {
  name: string;
  src?: string | null;
  size?: "sm" | "md";
  tone?: "default" | "accent";
  className?: string;
};

export function Avatar({ name, src, size = "sm", tone = "default", className }: AvatarProps) {
  const px = size === "sm" ? 24 : 32;
  return (
    <span
      aria-hidden
      className={cn(
        "relative inline-grid shrink-0 place-items-center overflow-hidden rounded-full font-medium",
        size === "sm" ? "size-6 text-xs" : "size-8 text-sm",
        tone === "default" ? "bg-bg-strong text-text-on-accent" : "bg-bg-accent-subtle text-text-accent",
        className,
      )}
    >
      {src ? <Image src={src} alt="" width={px} height={px} className="size-full object-cover" /> : name.slice(0, 1)}
    </span>
  );
}
