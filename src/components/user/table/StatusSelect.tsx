"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Icon } from "@/components/icons/Icon";
import { StatusTag } from "@/components/ui/StatusTag";
import { cn } from "@/lib/cn";
import { SCHEDULE_STATUS_LABEL, type ScheduleStatus } from "@/types/document";

/**
 * 상태 드롭다운 (Figma Popover / 상태)
 * - 트리거: 상태 태그 + ▾ (▾는 행 호버·포커스·열림 시 표시 → 부모 행에 group/row 필요)
 * - 목록: 시작 전 · 진행 중 · 완료 | 구분선 | 상태 없음, 현재 상태에 체크
 * - 키보드: ↑↓ Home End 이동, Enter·Space 선택, Esc 닫기(트리거로 포커스 복귀)
 * @example <StatusSelect status="doing" title="웹사이트 리뉴얼 기획" onChange={(s) => ...} />
 */
const OPTIONS: ScheduleStatus[] = ["todo", "doing", "done", "none"];

type StatusSelectProps = {
  status: ScheduleStatus;
  /** 일정 제목 (스크린 리더 안내용) */
  title: string;
  onChange: (status: ScheduleStatus) => void;
  /** 상태 변경 후 포커스를 되돌릴 때 찾는 값 */
  triggerKey?: string;
};

export function StatusSelect({ status, title, onChange, triggerKey }: StatusSelectProps) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const listId = useId();

  // 바깥을 누르면 닫기
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  useEffect(() => {
    if (open) listRef.current?.focus();
  }, [open]);

  function show() {
    setActive(OPTIONS.indexOf(status));
    setOpen(true);
  }

  function close() {
    setOpen(false);
    triggerRef.current?.focus();
  }

  function select(next: ScheduleStatus) {
    if (next === status) return close();
    setOpen(false);
    onChange(next);
  }

  function onListKeyDown(e: React.KeyboardEvent) {
    const last = OPTIONS.length - 1;
    const moves: Record<string, number> = {
      ArrowDown: Math.min(active + 1, last),
      ArrowUp: Math.max(active - 1, 0),
      Home: 0,
      End: last,
    };
    if (e.key in moves) {
      e.preventDefault();
      setActive(moves[e.key]);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      select(OPTIONS[active]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "Tab") {
      setOpen(false);
    }
  }

  return (
    <div ref={rootRef} className={cn("relative inline-flex", open ? "z-30" : "z-10")}>
      <button
        ref={triggerRef}
        type="button"
        data-status-trigger={triggerKey}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-label={`${title} 상태: ${SCHEDULE_STATUS_LABEL[status]}`}
        onClick={() => (open ? close() : show())}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            show();
          }
        }}
        className="inline-flex items-center gap-0.5 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-accent"
      >
        <StatusTag status={status} />
        <Icon
          name="expand_more"
          size={16}
          className={cn(
            "text-icon-muted transition-opacity",
            open ? "opacity-100" : "opacity-0 group-hover/row:opacity-100 group-focus-within/row:opacity-100",
          )}
        />
      </button>

      {open ? (
        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          tabIndex={-1}
          aria-label={`${title} 상태 선택`}
          aria-activedescendant={`${listId}-${OPTIONS[active]}`}
          onKeyDown={onListKeyDown}
          className="absolute top-full right-0 mt-1 flex w-55 flex-col gap-0.5 rounded-lg border border-border-default bg-bg-default p-1 shadow-lg outline-none"
        >
          {OPTIONS.map((option, i) => (
            <li key={option} role="presentation" className="contents">
              {option === "none" ? <span aria-hidden className="my-1 h-px bg-border-default" /> : null}
              <div
                id={`${listId}-${option}`}
                role="option"
                aria-selected={option === status}
                onPointerEnter={() => setActive(i)}
                onClick={() => select(option)}
                className={cn(
                  "flex cursor-pointer items-center justify-between rounded-md px-2 py-1.5",
                  i === active && "bg-bg-hover",
                )}
              >
                <StatusTag status={option} />
                {option === status ? <Icon name="check" size={16} className="text-icon-accent" /> : null}
              </div>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
