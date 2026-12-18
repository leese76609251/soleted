"use client";

import { useRef, useState } from "react";
import { Fab } from "@/components/ui/Fab";
import { cn } from "@/lib/cn";
import type { StatusGroup } from "@/lib/schedule";
import { SCHEDULE_STATUS_LABEL } from "@/types/document";
import { BoardCard } from "./BoardCard";

/**
 * 모바일 보드 (md 미만) — 상태 탭(시작 전 · 진행 중 · 완료)으로 한 열씩 전체 너비로 표시
 * - 탭 모양은 Segment(Figma 29:108)와 같고, 동작은 WAI-ARIA 탭 패턴(← → Home End)
 * - 새 일정은 FAB
 */
export function BoardMobile({ groups }: { groups: StatusGroup[] }) {
  const [selected, setSelected] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const group = groups[selected];

  function move(index: number) {
    const next = (index + groups.length) % groups.length;
    setSelected(next);
    tabRefs.current[next]?.focus();
  }

  function onKeyDown(e: React.KeyboardEvent) {
    const keys: Record<string, number> = {
      ArrowRight: selected + 1,
      ArrowLeft: selected - 1,
      Home: 0,
      End: groups.length - 1,
    };
    if (e.key in keys) {
      e.preventDefault();
      move(keys[e.key]);
    }
  }

  return (
    <div className="md:hidden">
      <div className="px-4 pb-3">
        <div
          role="tablist"
          aria-label="상태"
          onKeyDown={onKeyDown}
          className="flex gap-0.5 rounded-lg bg-bg-muted p-1"
        >
          {groups.map((g, i) => {
            const active = i === selected;
            return (
              <button
                key={g.status}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`board-tab-${g.status}`}
                aria-selected={active}
                aria-controls="board-tabpanel"
                tabIndex={active ? 0 : -1}
                onClick={() => setSelected(i)}
                className={cn(
                  "inline-flex h-8 flex-1 items-center justify-center gap-1.5 rounded-md text-sm whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-border-accent",
                  active
                    ? "bg-bg-default font-medium text-text-primary shadow-xs"
                    : "text-text-secondary hover:text-text-default",
                )}
              >
                {SCHEDULE_STATUS_LABEL[g.status]}
                <span className="text-xs text-text-tertiary">{g.items.length}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        id="board-tabpanel"
        role="tabpanel"
        aria-labelledby={`board-tab-${group.status}`}
        className="px-4 pb-24"
      >
        {group.items.length > 0 ? (
          <ul className="flex flex-col gap-2">
            {group.items.map((item) => (
              <li key={item.id}>
                <BoardCard item={item} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="py-10 text-center text-sm text-text-tertiary">일정이 없습니다.</p>
        )}
      </div>

      {/* TODO: 선택한 상태로 새 일정 만들기 */}
      <Fab label="새 일정" />
    </div>
  );
}
