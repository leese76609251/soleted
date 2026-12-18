import { Icon } from "@/components/icons/Icon";
import type { IconName } from "@/components/icons/paths";
import { cn } from "@/lib/cn";

/**
 * Figma: FAB — 모바일 화면 오른쪽 아래 주요 동작(새 일정)
 * - 56px 원형, 주홍 배경, 아이콘 24, 홈 인디케이터(safe area) 위에 고정
 * - md 이상에서는 숨깁니다(상단 바에 '새 일정' 버튼이 있음).
 * @example <Fab label="새 일정" hidden={sheetOpen} onClick={...} />
 */
type FabProps = {
  label: string;
  icon?: IconName;
  /** 바텀 시트가 열려 있을 때 등 */
  hidden?: boolean;
  onClick?: () => void;
};

export function Fab({ label, icon = "add", hidden, onClick }: FabProps) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={cn(
        "fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-20 grid size-14 place-items-center rounded-full bg-bg-accent text-icon-on-accent shadow-lg transition-colors hover:bg-bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-accent md:hidden",
        hidden && "hidden",
      )}
    >
      <Icon name={icon} size={24} />
    </button>
  );
}
