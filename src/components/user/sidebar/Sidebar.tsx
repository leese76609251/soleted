"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/icons/Icon";
import { Avatar } from "@/components/ui/Avatar";
import { cn } from "@/lib/cn";
import type { Document, Profile } from "@/types/document";
import { SectionHeader, SidebarItem } from "./SidebarItem";

/**
 * Figma: Sidebar (248px)
 * - 데스크톱 고정 사이드바와 모바일 드로어가 같은 내용을 씁니다.
 * - 노트: 폴더 → 하위 문서(들여쓰기), 폴더 없는 문서는 아래에 모아 표시
 * TODO: 검색·새로 만들기·폴더 접기·프로필 전환은 다음 단계에서 연결
 */
type Folder = { id: string; name: string };

type SidebarProps = {
  profile: Profile;
  notes: Document[];
  folders: Folder[];
  className?: string;
  /** 모바일 드로어에서 항목을 누르면 닫기 */
  onNavigate?: () => void;
};

const VIEWS = [
  { href: "/calendar", label: "캘린더", icon: "calendar_today" },
  { href: "/board", label: "보드", icon: "view_column" },
] as const;

export function Sidebar({ profile, notes, folders, className, onNavigate }: SidebarProps) {
  const pathname = usePathname();
  const unfiled = notes.filter((n) => !n.folderId);

  return (
    <div className={cn("flex h-full flex-col gap-4 bg-bg-subtle px-2 py-3", className)}>
      {/* 워크스페이스 로고 */}
      <div className="flex items-center gap-2 rounded-md p-2">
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
          trailing={<kbd className="font-sans text-xs text-text-tertiary">Ctrl K</kbd>}
        />
        <SidebarItem label="새로 만들기" icon="add" accent />
      </div>

      {/* 일정 */}
      <section aria-labelledby="sb-schedule" className="flex flex-col gap-0.5">
        <SectionHeader id="sb-schedule" label="일정" addLabel="새 일정" />
        <nav aria-labelledby="sb-schedule">
          <ul className="flex flex-col gap-0.5">
            {VIEWS.map((v) => (
              <li key={v.href}>
                <SidebarItem
                  label={v.label}
                  icon={v.icon}
                  href={v.href}
                  selected={pathname.startsWith(v.href)}
                  onClick={onNavigate}
                />
              </li>
            ))}
          </ul>
        </nav>
      </section>

      {/* 노트 */}
      <section aria-labelledby="sb-notes" className="flex min-h-0 flex-1 flex-col gap-0.5">
        <SectionHeader id="sb-notes" label="노트" addLabel="새 노트" />
        <div className="-mx-2 flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-2">
          {folders.map((folder) => {
            const items = notes.filter((n) => n.folderId === folder.id);
            return (
              <ul key={folder.id} className="flex flex-col gap-0.5" aria-label={`${folder.name} 폴더`}>
                <li>
                  <SidebarItem label={folder.name} icon="expand_more" />
                </li>
                {items.map((n) => (
                  <li key={n.id}>
                    <NoteItem note={n} pathname={pathname} onNavigate={onNavigate} />
                  </li>
                ))}
              </ul>
            );
          })}
          {unfiled.length > 0 ? (
            <ul className="flex flex-col gap-0.5" aria-label="폴더 없는 노트">
              {unfiled.map((n) => (
                <li key={n.id}>
                  <NoteItem note={n} pathname={pathname} onNavigate={onNavigate} />
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </section>

      {/* 프로필 (Figma: Profile Row) */}
      <button
        type="button"
        className="flex h-10 w-full items-center gap-2 rounded-md p-2 text-left hover:bg-bg-muted"
        aria-label={`프로필: ${profile.name} (전환)`}
      >
        <Avatar name={profile.name} src={profile.avatarUrl} />
        <span className="min-w-0 flex-1 truncate text-sm font-medium text-text-default">{profile.name}</span>
        <Icon name="unfold_more" size={16} className="text-icon-muted" />
      </button>
    </div>
  );
}

function NoteItem({ note, pathname, onNavigate }: { note: Document; pathname: string; onNavigate?: () => void }) {
  const href = `/notes/${note.id}`;
  return <SidebarItem label={note.title} href={href} level="nested" selected={pathname === href} onClick={onNavigate} />;
}
