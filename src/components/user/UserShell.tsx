import { MobileNavProvider } from "@/components/user/MobileNav";
import { Sidebar } from "@/components/user/sidebar/Sidebar";
import { currentProfile, documents, folders } from "@/lib/mock-data";

/**
 * 사용자 화면 공통 틀
 * - lg 이상: 왼쪽 고정 사이드바(248px, 화면 높이 고정)
 * - lg 미만: 사이드바 숨김. 페이지 상단 바의 <MobileMenuButton />으로 드로어를 엽니다.
 * - 페이지 여백·상단 바는 페이지가 정합니다. (캘린더는 전용 상단 바, 그 외는 PageFrame)
 */
export function UserShell({ children }: { children: React.ReactNode }) {
  const notes = documents.filter((d) => d.type === "note");

  return (
    <MobileNavProvider profile={currentProfile} notes={notes} folders={folders}>
      <div className="flex min-h-dvh">
        <aside
          aria-label="사이드바"
          className="sticky top-0 hidden h-dvh w-62 shrink-0 border-r border-border-default lg:block"
        >
          <Sidebar profile={currentProfile} notes={notes} folders={folders} />
        </aside>
        <main className="flex min-w-0 flex-1 flex-col">{children}</main>
      </div>
    </MobileNavProvider>
  );
}
