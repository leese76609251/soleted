import { MobileMenuButton } from "@/components/user/MobileNav";

/**
 * 일정 보기(보드·테이블) 상단 바 — Figma Desktop Topbar
 * - md 이상: [메뉴(lg 미만)] 제목 + 개수 ··· 동작 버튼
 * - md 미만: 메뉴 · 제목 (모바일 앱 바, 동작은 mobileActions로 전달)
 * @example <ViewTopbar title="보드" count={8} actions={<Button icon="add">새 일정</Button>} />
 */
type ViewTopbarProps = {
  title: string;
  /** 화면에 보이는 일정 수 */
  count: number;
  /** md 이상 오른쪽 버튼들 */
  actions?: React.ReactNode;
  /** md 미만 오른쪽 버튼들 */
  mobileActions?: React.ReactNode;
};

export function ViewTopbar({ title, count, actions, mobileActions }: ViewTopbarProps) {
  return (
    <>
      {/* 모바일 */}
      <header className="flex h-14 items-center gap-1 px-2 md:hidden">
        <MobileMenuButton />
        <h1 className="min-w-0 flex-1 truncate px-1 text-lg font-bold text-text-primary">{title}</h1>
        {mobileActions}
      </header>

      {/* 태블릿·데스크톱 */}
      <header className="hidden flex-wrap items-center justify-between gap-x-6 gap-y-3 py-5 md:flex">
        <div className="flex items-center gap-4">
          <MobileMenuButton />
          <div className="flex items-baseline gap-3 whitespace-nowrap">
            <h1 className="text-2xl font-bold text-text-primary">{title}</h1>
            <p className="text-sm text-text-tertiary">일정 {count}개</p>
          </div>
        </div>
        {actions ? <div className="flex items-center gap-2">{actions}</div> : null}
      </header>
    </>
  );
}
