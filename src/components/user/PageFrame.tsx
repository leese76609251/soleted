import { MobileMenuButton } from "./MobileMenuButton";

/**
 * 일반 페이지 틀 (전용 상단 바가 없는 화면용)
 * - lg 미만: 메뉴 버튼이 있는 앱 바
 * - 본문 여백: 모바일 16 / sm 24 / md 32 / lg 40
 */
export function PageFrame({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className="flex h-14 items-center gap-1 px-2 sm:px-4 lg:hidden">
        <MobileMenuButton />
      </header>
      <div className="flex-1 px-4 pb-8 sm:px-6 md:px-8 lg:px-10 lg:py-8">{children}</div>
    </>
  );
}
