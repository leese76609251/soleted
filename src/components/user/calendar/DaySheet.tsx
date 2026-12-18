"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { StatusTag } from "@/components/ui/StatusTag";
import { dateRangeLabel, dayTitle, type CalendarItem, type DayKey } from "@/lib/calendar";

/**
 * 날짜 바텀 시트 (Figma: Mobile / 캘린더 – 날짜 선택)
 * - 달력을 가리지 않는 비모달 시트: 다른 날짜를 누르면 내용만 바뀝니다.
 * - 닫기: 손잡이 누르기, 같은 날짜 다시 누르기, Esc
 * - 높이: 최소 화면의 40%(일정이 적어도 누르기 편하게) ~ 최대 50%, 넘치면 목록만 스크롤
 */
type DaySheetProps = {
  day: DayKey;
  items: CalendarItem[];
  today: DayKey;
  onClose: () => void;
};

export function DaySheet({ day, items, today, onClose }: DaySheetProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const title = dayTitle(day);

  return (
    <section
      aria-label={`${title} 일정`}
      className="fixed inset-x-0 bottom-0 z-30 flex max-h-[50dvh] min-h-[40dvh] flex-col rounded-t-2xl bg-bg-default px-4 pb-[calc(2rem+env(safe-area-inset-bottom))] shadow-bottom-sheet transition-transform duration-200 ease-out starting:translate-y-full motion-reduce:transition-none md:hidden"
    >
      {/* 손잡이 (누르면 닫기) */}
      <button
        type="button"
        onClick={onClose}
        aria-label="일정 목록 닫기"
        className="flex h-4 w-full shrink-0 justify-center pt-2 pb-1"
      >
        <span aria-hidden className="h-1 w-9 rounded-full bg-bg-inactive" />
      </button>

      <header className="flex h-11 shrink-0 items-center gap-2 pt-2 pb-1">
        <h2 className="text-base font-bold text-text-primary">{title}</h2>
        {day === today ? <Badge>오늘</Badge> : null}
        <span className="flex-1" />
        {/* TODO: 선택한 날짜로 새 일정 만들기 */}
        <Button variant="ghost" icon="add">
          새 일정
        </Button>
      </header>

      {items.length > 0 ? (
        <ul className="-mx-4 min-h-0 overflow-y-auto overscroll-contain px-4">
          {items.map((item) => (
            <li key={item.id}>
              <Link
                href={`/schedules/${item.id}`}
                className="flex items-center gap-3 border-b border-border-default py-3 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-border-accent"
              >
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="truncate text-base font-medium text-text-primary">{item.title}</span>
                  <span className="text-xs text-text-secondary">{dateRangeLabel(item.start, item.end)}</span>
                </span>
                <StatusTag status={item.status} />
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="py-6 text-center text-sm text-text-tertiary">이 날짜에 일정이 없습니다.</p>
      )}
    </section>
  );
}
