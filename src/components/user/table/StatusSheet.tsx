"use client";

import { useEffect, useId, useRef } from "react";
import { Icon } from "@/components/icons/Icon";
import { StatusTag } from "@/components/ui/StatusTag";
import type { CalendarItem } from "@/lib/calendar";
import { cn } from "@/lib/cn";
import type { ScheduleStatus } from "@/types/document";

/**
 * 상태 변경 바텀 시트 (Figma: Mobile / 테이블 – 상태 선택)
 * - 모달 <dialog>: 배경 어둡게, 포커스 가둠, Esc·배경 누르기·손잡이로 닫기
 * - 선택지 높이 48, 현재 상태에 체크, 구분선 아래 '상태 없음'
 * - md 이상으로 커지면 닫습니다(PC는 드롭다운 사용).
 * 닫힘 애니메이션 동안 내용이 유지되도록 item은 닫힌 뒤에도 그대로 두고 open만 바꿉니다.
 */
const OPTIONS: ScheduleStatus[] = ["todo", "doing", "done", "none"];

type StatusSheetProps = {
  item: CalendarItem | null;
  open: boolean;
  onSelect: (status: ScheduleStatus) => void;
  onClose: () => void;
};

export function StatusSheet({ item, open, onSelect, onClose }: StatusSheetProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 48rem)");
    const onChange = (e: MediaQueryListEvent) => e.matches && onClose();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [onClose]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      aria-describedby={descId}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="fixed inset-x-0 top-auto bottom-0 m-0 w-full max-w-none translate-y-full rounded-t-2xl bg-bg-default px-4 pt-0 pb-[calc(2rem+env(safe-area-inset-bottom))] shadow-bottom-sheet transition-[translate,overlay,display] transition-discrete duration-200 ease-out backdrop:bg-bg-strong/40 backdrop:opacity-0 backdrop:transition-[opacity,overlay,display] backdrop:transition-discrete backdrop:duration-200 open:translate-y-0 open:backdrop:opacity-100 starting:open:translate-y-full starting:open:backdrop:opacity-0 motion-reduce:transition-none md:hidden"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="상태 변경 닫기"
        className="flex h-4 w-full justify-center pt-2 pb-1"
      >
        <span aria-hidden className="h-1 w-9 rounded-full bg-bg-inactive" />
      </button>

      <header className="flex flex-col gap-0.5 py-2">
        <h2 id={titleId} className="text-base font-bold text-text-primary">
          상태 변경
        </h2>
        <p id={descId} className="truncate text-sm text-text-secondary">
          {item?.title}
        </p>
      </header>

      <ul className="flex flex-col">
        {OPTIONS.map((option) => {
          const current = option === item?.status;
          return (
            <li key={option} className={cn(option === "none" && "mt-1 border-t border-border-default pt-1")}>
              <button
                type="button"
                aria-current={current || undefined}
                onClick={() => onSelect(option)}
                className={cn(
                  "flex h-12 w-full items-center justify-between rounded-md px-2 transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-border-accent",
                  current ? "bg-bg-hover" : "active:bg-bg-hover",
                )}
              >
                <StatusTag status={option} />
                {current ? (
                  <>
                    <Icon name="check" size={20} className="text-icon-accent" />
                    <span className="sr-only">현재 상태</span>
                  </>
                ) : null}
              </button>
            </li>
          );
        })}
      </ul>
    </dialog>
  );
}
