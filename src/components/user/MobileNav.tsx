"use client";

import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { IconButton } from "@/components/ui/IconButton";
import { Sidebar } from "@/components/user/sidebar/Sidebar";
import type { Document, Profile } from "@/types/document";

/**
 * 모바일 메뉴 드로어 (Figma: Mobile / 메뉴 드로어)
 * - lg 미만에서만 사용. 각 페이지 상단 바의 <MobileMenuButton />으로 엽니다.
 * - 네이티브 <dialog>(showModal)로 포커스 가두기·Esc 닫기·배경 비활성화를 처리합니다.
 * - 배경(scrim)을 누르거나, 링크로 이동하거나, 화면이 lg 이상으로 커지면 닫힙니다.
 */
type MobileNavContextValue = { open: boolean; setOpen: (open: boolean) => void };

const MobileNavContext = createContext<MobileNavContextValue | null>(null);

function useMobileNav() {
  const ctx = useContext(MobileNavContext);
  if (!ctx) throw new Error("MobileNavProvider 안에서 사용해야 합니다.");
  return ctx;
}

type MobileNavProviderProps = {
  children: React.ReactNode;
  profile: Profile;
  notes: Document[];
  folders: { id: string; name: string }[];
};

export function MobileNavProvider({ children, profile, notes, folders }: MobileNavProviderProps) {
  const [open, setOpen] = useState(false);
  return (
    <MobileNavContext.Provider value={{ open, setOpen }}>
      {children}
      <MobileDrawer profile={profile} notes={notes} folders={folders} />
    </MobileNavContext.Provider>
  );
}

/** 사이드바(드로어) 열기 버튼 — lg 이상에서는 숨깁니다. */
export function MobileMenuButton({ className = "lg:hidden" }: { className?: string }) {
  const { open, setOpen } = useMobileNav();
  return (
    <IconButton
      icon="menu"
      label="메뉴 열기"
      aria-haspopup="dialog"
      aria-expanded={open}
      onClick={() => setOpen(true)}
      className={className}
    />
  );
}

function MobileDrawer({ profile, notes, folders }: Omit<MobileNavProviderProps, "children">) {
  const { open, setOpen } = useMobileNav();
  const ref = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();
  const close = useCallback(() => setOpen(false), [setOpen]);

  // 상태 → dialog 동기화
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  // 페이지가 바뀌면 닫기
  useEffect(() => {
    close();
  }, [pathname, close]);

  // lg 이상으로 커지면 닫기 (데스크톱 사이드바가 보이므로)
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 64rem)");
    const onChange = (e: MediaQueryListEvent) => e.matches && close();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [close]);

  return (
    <dialog
      ref={ref}
      aria-label="메뉴"
      onClose={close}
      // 배경(scrim)을 누르면 닫기: dialog 자신이 클릭 대상이면 바깥 영역
      onClick={(e) => e.target === e.currentTarget && close()}
      className="fixed inset-y-0 left-0 m-0 h-dvh max-h-none w-75 max-w-[85vw] -translate-x-full border-r border-border-default bg-bg-subtle p-0 shadow-drawer transition-[translate,overlay,display] transition-discrete duration-200 ease-out backdrop:bg-bg-strong/40 backdrop:opacity-0 backdrop:transition-[opacity,overlay,display] backdrop:transition-discrete backdrop:duration-200 open:translate-x-0 open:backdrop:opacity-100 starting:open:-translate-x-full starting:open:backdrop:opacity-0 motion-reduce:transition-none lg:hidden"
    >
      <Sidebar profile={profile} notes={notes} folders={folders} variant="drawer" onNavigate={close} />
    </dialog>
  );
}
