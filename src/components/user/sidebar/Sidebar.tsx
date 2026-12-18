"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useId } from "react";
import { Icon } from "@/components/icons/Icon";
import { Avatar } from "@/components/ui/Avatar";
import { ScrollFade } from "@/components/ui/ScrollFade";
import { cn } from "@/lib/cn";
import type { Document, Profile } from "@/types/document";
import { SectionHeader, SidebarItem } from "./SidebarItem";

/**
 * Figma: Sidebar (PC 248px) / Sidebar (Mobile) (드로어 300px)
 * - variant desktop: 항목 32px, 단축키 표시
 * - variant drawer : 항목 40px(터치), 위쪽 48px 여백(상태 표시줄), 단축키 숨김
 * - 노트: 폴더 → 하위 문서(들여쓰기), 폴더 없는 문서는 아래에 모아 표시
 * - 프로필은 맨 아래 고정. 노트 목록만 스크롤(스크롤바 없음, 넘치는 쪽 가장자리 그라디언트)
 * TODO: 검색·새로 만들기·폴더 접기·프로필 전환 연결
 */
type Folder = { id: string; name: string };

type SidebarProps = {
  profile: Profile;
  notes: Document[];
  folders: Folder[];
  variant?: "desktop" | "drawer";
  className?: string;
  /** 드로어에서 링크를 누르면 닫기 */
  onNavigate?: () => void;
};

const VIEWS = [
  { href: "/calendar", label: "캘린더", icon: "calendar_today" },
  { href: "/board", label: "보드", icon: "view_column" },
  { href: "/table", label: "테이블", icon: "table_chart" },
] as const;

export function Sidebar({ profile, notes, folders, variant = "desktop", className, onNavigate }: SidebarProps) {
  const pathname = usePathname();
  const uid = useId();
  const drawer = variant === "drawer";
  const size = drawer ? "lg" : "md";
  const unfiled = notes.filter((n) => !n.folderId);
  const scheduleId = `${uid}-schedule`;
  const notesId = `${uid}-notes`;

  return (
    <div
      className={cn(
        "flex h-full flex-col gap-4 bg-bg-subtle",
        drawer ? "px-3 pt-12 pb-[calc(2rem+env(safe-area-inset-bottom))]" : "px-2 py-3",
        className,
      )}
    >
      {/* 워크스페이스 로고 */}
      <div className={cn("flex items-center gap-2 rounded-md px-2", drawer ? "h-12" : "py-2")}>
        <Link href="/calendar" onClick={onNavigate} className="shrink-0" aria-label="Soleted 홈">
          {/* 원본 SVG 크기(94×26) 유지 */}
          <Image src="/brand/soleted-logo.svg" alt="" width={94} height={26} priority unoptimized />
        </Link>
        <span className="flex-1" />
        <Icon name="more_horiz" size={16} className="text-icon-muted" />
      </div>

      {/* 빠른 동작 */}
      <div className="flex flex-col gap-0.5">
        <SidebarItem
          label="검색"
          icon="search"
          size={size}
          trailing={drawer ? null : <kbd className="font-sans text-xs text-text-tertiary">Ctrl K</kbd>}
        />
        <SidebarItem label="새로 만들기" icon="add" size={size} accent />
      </div>

      {/* 일정 */}
      <section aria-labelledby={scheduleId} className="flex flex-col gap-0.5">
        <SectionHeader id={scheduleId} label="일정" addLabel="새 일정" size={size} />
        <nav aria-labelledby={scheduleId}>
          <ul className="flex flex-col gap-0.5">
            {VIEWS.map((v) => (
              <li key={v.href}>
                <SidebarItem
                  label={v.label}
                  icon={v.icon}
                  href={v.href}
                  size={size}
                  selected={pathname.startsWith(v.href)}
                  onClick={onNavigate}
                />
              </li>
            ))}
          </ul>
        </nav>
      </section>

      {/* 노트 */}
      <section aria-labelledby={notesId} className="flex min-h-0 flex-1 flex-col gap-0.5">
        <SectionHeader id={notesId} label="노트" addLabel="새 노트" size={size} />
        <ScrollFade className="-mx-2 flex min-h-0 flex-1 flex-col gap-4 px-2">
          {folders.map((folder) => {
            const items = notes.filter((n) => n.folderId === folder.id);
            return (
              <ul key={folder.id} className="flex flex-col gap-0.5" aria-label={`${folder.name} 폴더`}>
                <li>
                  <SidebarItem label={folder.name} icon="expand_more" size={size} />
                </li>
                {items.map((n) => (
                  <li key={n.id}>
                    <NoteItem note={n} pathname={pathname} size={size} onNavigate={onNavigate} />
                  </li>
                ))}
              </ul>
            );
          })}
          {unfiled.length > 0 ? (
            <ul className="flex flex-col gap-0.5" aria-label="폴더 없는 노트">
              {unfiled.map((n) => (
                <li key={n.id}>
                  <NoteItem note={n} pathname={pathname} size={size} onNavigate={onNavigate} />
                </li>
              ))}
            </ul>
          ) : null}
        </ScrollFade>
      </section>

      {/* 프로필 (Figma: Profile Row) */}
      <button
        type="button"
        className="flex h-10 w-full shrink-0 items-center gap-2 rounded-md p-2 text-left hover:bg-bg-muted"
        aria-label={`프로필: ${profile.name} (전환)`}
      >
        <Avatar name={profile.name} src={profile.avatarUrl} />
        <span className="min-w-0 flex-1 truncate text-sm font-medium text-text-default">{profile.name}</span>
        <Icon name="unfold_more" size={16} className="text-icon-muted" />
      </button>
    </div>
  );
}

function NoteItem({
  note,
  pathname,
  size,
  onNavigate,
}: {
  note: Document;
  pathname: string;
  size: "md" | "lg";
  onNavigate?: () => void;
}) {
  const href = `/notes/${note.id}`;
  return (
    <SidebarItem
      label={note.title}
      href={href}
      level="nested"
      size={size}
      selected={pathname === href}
      onClick={onNavigate}
    />
  );
}
