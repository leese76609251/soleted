import { IconButton } from "@/components/ui/IconButton";

/**
 * lg 미만에서 보이는 사이드바(드로어) 열기 버튼
 * TODO(2단계): 드로어 열기 동작 연결
 */
export function MobileMenuButton({ className }: { className?: string }) {
  return <IconButton icon="menu" label="메뉴 열기" className={className ?? "lg:hidden"} />;
}
