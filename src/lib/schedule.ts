import type { CalendarItem } from "@/lib/calendar";
import type { ScheduleStatus } from "@/types/document";

/**
 * 보드·테이블 공통 일정 유틸
 * - 일정 항목은 캘린더와 같은 CalendarItem(start·end는 YYYY-MM-DD, end ≥ start)을 씁니다.
 */

/** 마감일순: 종료일(없으면 시작일) → 시작일 → 제목 */
export function byDeadline(a: CalendarItem, b: CalendarItem): number {
  return a.end.localeCompare(b.end) || a.start.localeCompare(b.start) || a.title.localeCompare(b.title, "ko");
}

/** 시작일순: 시작일 → 종료일 → 제목 */
export function byStart(a: CalendarItem, b: CalendarItem): number {
  return a.start.localeCompare(b.start) || a.end.localeCompare(b.end) || a.title.localeCompare(b.title, "ko");
}

export type StatusGroup<S extends ScheduleStatus = ScheduleStatus> = {
  status: S;
  items: CalendarItem[];
};

/**
 * 상태별로 묶습니다. statuses 순서대로 그룹을 만들고, 목록에 없는 상태(예: 상태 없음)는 빠집니다.
 * @example groupByStatus(items, BOARD_STATUSES, byDeadline)
 */
export function groupByStatus<S extends ScheduleStatus>(
  items: CalendarItem[],
  statuses: readonly S[],
  compare: (a: CalendarItem, b: CalendarItem) => number,
): StatusGroup<S>[] {
  return statuses.map((status) => ({
    status,
    items: items.filter((item) => item.status === status).sort(compare),
  }));
}
