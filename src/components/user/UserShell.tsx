import Link from "next/link";
import { Icon } from "@/components/icons/Icon";
import type { IconName } from "@/components/icons/paths";

const NAV: { href: "/calendar" | "/board"; label: string; icon: IconName }[] = [
  { href: "/calendar", label: "캘린더", icon: "calendar_today" },
  { href: "/board", label: "보드", icon: "view_column" },
];

/**
 * 사용자 화면 공통 틀 (임시 골격)
 * - lg 이상: 왼쪽 고정 사이드바(248px)
 * - lg 미만: 상단 앱 바 + 햄버거(드로어는 다음 단계에서 구현)
 */
export function UserShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh">
      <aside className="hidden w-62 shrink-0 flex-col gap-4 bg-bg-subtle px-2 pt-4 pb-3 lg:flex">
        <Link href="/calendar" className="px-2 text-xl font-bold text-text-brand">
          Soleted
        </Link>
        <nav aria-label="일정">
          <ul className="flex flex-col gap-0.5">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="flex h-8 items-center gap-2 rounded-md px-2 text-sm text-text-default hover:bg-bg-hover"
                >
                  <Icon name={item.icon} size={18} className="text-icon-default" />
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 items-center gap-1 border-b border-border-default px-2 sm:px-4 lg:hidden">
          <button
            type="button"
            aria-label="메뉴 열기"
            className="grid size-10 place-items-center rounded-md text-icon-default hover:bg-bg-hover"
          >
            <Icon name="menu" size={24} />
          </button>
          <span className="text-base font-bold text-text-brand">Soleted</span>
        </header>
        <main className="flex-1 px-4 py-6 sm:px-6 md:px-8 lg:px-10">{children}</main>
      </div>
    </div>
  );
}
