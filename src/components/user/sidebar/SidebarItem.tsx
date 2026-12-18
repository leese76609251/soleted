import Link from "next/link";
import { Icon } from "@/components/icons/Icon";
import type { IconName } from "@/components/icons/paths";
import { cn } from "@/lib/cn";

/**
 * Figma: Sidebar Item (15:52)
 * - level top: 아이콘 + 글자 / nested: 왼쪽 36px 들여쓰기(문서)
 * - selected: 회색 배경 + 진한 글자(Medium) + aria-current
 * - size: md 32px(PC) / lg 40px(모바일 드로어, 터치 영역 확보)
 * - href가 있으면 링크, 없으면 버튼으로 렌더링합니다.
 */
export type SidebarItemSize = "md" | "lg";

type SidebarItemProps = {
  label: string;
  icon?: IconName;
  href?: string;
  level?: "top" | "nested";
  size?: SidebarItemSize;
  selected?: boolean;
  /** 강조 항목(새로 만들기): 주홍 글자·아이콘 */
  accent?: boolean;
  /** 오른쪽 보조 표시(단축키 등) */
  trailing?: React.ReactNode;
  onClick?: () => void;
};

export function SidebarItem({
  label,
  icon,
  href,
  level = "top",
  size = "md",
  selected = false,
  accent = false,
  trailing,
  onClick,
}: SidebarItemProps) {
  const cls = cn(
    "flex w-full items-center gap-2 rounded-md py-1.5 pr-2 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-border-accent",
    size === "md" ? "h-8" : "h-10",
    level === "top" ? "pl-2" : "pl-9",
    selected
      ? "bg-bg-hover font-medium text-text-primary"
      : cn("hover:bg-bg-muted", accent ? "text-text-brand" : "text-text-default"),
  );
  const iconColor = selected ? "text-icon-strong" : accent ? "text-icon-accent" : "text-icon-default";
  const content = (
    <>
      {icon ? <Icon name={icon} size={20} className={iconColor} /> : null}
      <span className="min-w-0 flex-1 truncate">{label}</span>
      {trailing}
    </>
  );

  return href ? (
    <Link href={href} aria-current={selected ? "page" : undefined} className={cls} onClick={onClick}>
      {content}
    </Link>
  ) : (
    <button type="button" className={cls} onClick={onClick}>
      {content}
    </button>
  );
}

/** Figma: Section Header (15:54) — 섹션 이름 + 추가 버튼 */
export function SectionHeader({
  id,
  label,
  addLabel,
  size = "md",
}: {
  id: string;
  label: string;
  addLabel: string;
  size?: SidebarItemSize;
}) {
  return (
    <div className={cn("flex items-center gap-2 px-2 py-1", size === "md" ? "h-6" : "h-8")}>
      <h2 id={id} className="min-w-0 flex-1 truncate text-xs font-medium text-text-tertiary">
        {label}
      </h2>
      <button
        type="button"
        aria-label={addLabel}
        title={addLabel}
        className="grid size-5 place-items-center rounded-sm text-icon-muted hover:bg-bg-hover"
      >
        <Icon name="add" size={16} />
      </button>
    </div>
  );
}
