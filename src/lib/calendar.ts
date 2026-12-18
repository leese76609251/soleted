import type { Document, ScheduleStatus } from "@/types/document";

/**
 * 월간 캘린더 계산 유틸
 * - 날짜는 'YYYY-MM-DD' 문자열(DayKey)로 다룹니다. 시간대 오차를 피하려고 계산은 UTC 기준입니다.
 * - 주 시작: 일요일. 모바일 주 5일 보기는 월~금 열만 사용합니다.
 */
export type DayKey = string;

export const APP_TIME_ZONE = "Asia/Seoul";
export const WEEKDAY_LABELS = ["일", "월", "화", "수", "목", "금", "토"] as const;
/** 요일 인덱스: 주 7일 / 주 5일(월~금) */
export const FULLWEEK = [0, 1, 2, 3, 4, 5, 6] as const;
export const WORKWEEK = [1, 2, 3, 4, 5] as const;

const pad = (n: number) => String(n).padStart(2, "0");

export function toKey(d: Date): DayKey {
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
}

export function fromKey(key: DayKey): Date {
  const [y, m, d] = key.slice(0, 10).split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

export function addDays(key: DayKey, days: number): DayKey {
  const d = fromKey(key);
  d.setUTCDate(d.getUTCDate() + days);
  return toKey(d);
}

/** 서비스 기준 시간대(한국)의 오늘 */
export function todayKey(timeZone = APP_TIME_ZONE): DayKey {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

export type YearMonth = { year: number; month: number }; // month: 1~12

/** '?month=2026-12' 값을 읽고, 없거나 잘못되면 fallback 날짜의 월을 씁니다. */
export function parseYearMonth(value: string | undefined, fallback: DayKey): YearMonth {
  const match = value?.match(/^(\d{4})-(\d{2})$/);
  if (match) {
    const month = Number(match[2]);
    if (month >= 1 && month <= 12) return { year: Number(match[1]), month };
  }
  const [y, m] = fallback.split("-").map(Number);
  return { year: y, month: m };
}

export function shiftMonth({ year, month }: YearMonth, delta: number): YearMonth {
  const d = new Date(Date.UTC(year, month - 1 + delta, 1));
  return { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1 };
}

export const formatYearMonth = ({ year, month }: YearMonth) => `${year}-${pad(month)}`;
export const yearMonthLabel = ({ year, month }: YearMonth) => `${year}년 ${month}월`;

/** 해당 월을 덮는 주 목록(각 주 7일, 일요일 시작) */
export function monthWeeks({ year, month }: YearMonth): DayKey[][] {
  const first = new Date(Date.UTC(year, month - 1, 1));
  const last = new Date(Date.UTC(year, month, 0));
  let cursor = addDays(toKey(first), -first.getUTCDay());
  const end = addDays(toKey(last), 6 - last.getUTCDay());
  const weeks: DayKey[][] = [];
  while (cursor <= end) {
    weeks.push(Array.from({ length: 7 }, (_, i) => addDays(cursor, i)));
    cursor = addDays(cursor, 7);
  }
  return weeks;
}

/* ───────────── 일정 배치 ───────────── */

export type CalendarItem = {
  id: string;
  title: string;
  status: ScheduleStatus;
  start: DayKey;
  end: DayKey;
};

export type PlacedItem = CalendarItem & {
  /** 'bar' = 기간 일정, 'dot' = 하루 일정 */
  kind: "bar" | "dot";
  col: number; // 0부터
  span: number;
  lane: number;
  continuesLeft: boolean;
  continuesRight: boolean;
};

export type WeekLayout = {
  days: DayKey[];
  items: PlacedItem[];
  /** 칸에 다 보여주지 못한 일정 수 (열 인덱스 → 개수) */
  hidden: Record<number, number>;
  /** '+N' 표시가 들어갈 줄 */
  overflowLane: number;
};

/** 일정 문서를 캘린더 항목으로 변환 (일정 타입 + 날짜가 있는 것만) */
export function toCalendarItems(docs: Document[]): CalendarItem[] {
  return docs.flatMap((doc) => {
    if (doc.type !== "schedule" || !doc.schedule) return [];
    const start = doc.schedule.date.start.slice(0, 10);
    const rawEnd = (doc.schedule.date.end ?? doc.schedule.date.start).slice(0, 10);
    return [{ id: doc.id, title: doc.title, status: doc.schedule.status, start, end: rawEnd < start ? start : rawEnd }];
  });
}

/**
 * 한 주(보이는 열 days)에 일정을 줄(lane)로 배치합니다.
 * - 이어지는 일정 → 시작 열 → 긴 일정 순으로, 비어 있는 가장 위 줄에 놓습니다.
 * - maxLanes를 넘으면 마지막 줄을 '+N' 표시용으로 비웁니다.
 */
export function layoutWeek(days: DayKey[], items: CalendarItem[], maxLanes: number): WeekLayout {
  const first = days[0];
  const last = days[days.length - 1];

  const candidates = items
    .filter((it) => it.end >= first && it.start <= last)
    .map((it) => {
      const startIdx = days.findIndex((d) => d >= it.start);
      let endIdx = -1;
      for (let i = days.length - 1; i >= 0; i--) {
        if (days[i] <= it.end) {
          endIdx = i;
          break;
        }
      }
      return { it, startIdx, endIdx };
    })
    // 주 5일 보기에서 주말에만 있는 일정은 제외
    .filter(({ startIdx, endIdx }) => startIdx !== -1 && endIdx !== -1 && startIdx <= endIdx)
    // 지난주에서 이어지는 일정 → 시작 열이 빠른 순 → 긴 일정 순
    .sort(
      (a, b) =>
        Number(b.it.start < first) - Number(a.it.start < first) ||
        a.startIdx - b.startIdx ||
        b.endIdx - b.startIdx - (a.endIdx - a.startIdx),
    );

  const occupied: boolean[][] = [];
  const placed: PlacedItem[] = [];
  for (const { it, startIdx, endIdx } of candidates) {
    let lane = 0;
    while (occupied[lane]?.slice(startIdx, endIdx + 1).some(Boolean)) lane++;
    occupied[lane] ??= Array<boolean>(days.length).fill(false);
    for (let c = startIdx; c <= endIdx; c++) occupied[lane][c] = true;
    placed.push({
      ...it,
      kind: it.start === it.end ? "dot" : "bar",
      col: startIdx,
      span: endIdx - startIdx + 1,
      lane,
      continuesLeft: it.start < days[startIdx],
      continuesRight: it.end > days[endIdx],
    });
  }

  const overflow = occupied.length > maxLanes;
  const visibleLanes = overflow ? maxLanes - 1 : maxLanes;
  const hidden: Record<number, number> = {};
  for (const p of placed) {
    if (p.lane < visibleLanes) continue;
    for (let c = p.col; c < p.col + p.span; c++) hidden[c] = (hidden[c] ?? 0) + 1;
  }

  return { days, items: placed.filter((p) => p.lane < visibleLanes), hidden, overflowLane: visibleLanes };
}

/* ───────────── 날짜별 목록(바텀 시트) ───────────── */

/** 해당 날짜에 걸친 일정 (시작일 → 긴 일정 순) */
export function itemsOnDay(items: CalendarItem[], day: DayKey): CalendarItem[] {
  return items
    .filter((it) => it.start <= day && day <= it.end)
    .sort((a, b) => a.start.localeCompare(b.start) || b.end.localeCompare(a.end));
}

/** '12월 18일', withYear면 '2027년 1월 2일' */
const monthDay = (key: DayKey, withYear = false) => {
  const [y, m, d] = key.split("-").map(Number);
  return withYear ? `${y}년 ${m}월 ${d}일` : `${m}월 ${d}일`;
};

const yearOf = (key: DayKey) => key.slice(0, 4);

/**
 * '12월 18일 금요일' — 올해가 아니면 '2027년 1월 2일 토요일'
 * @param thisYear 기준 연도(YYYY). 생략하면 한국 시간 기준 올해
 */
export function dayTitle(key: DayKey, thisYear = yearOf(todayKey())): string {
  return `${monthDay(key, yearOf(key) !== thisYear)} ${WEEKDAY_LABELS[fromKey(key).getUTCDay()]}요일`;
}

/**
 * '12월 7일 → 12월 18일' 또는 '12월 18일'
 * - 올해가 아닌 날짜에는 연도를 붙입니다: '2027년 1월 2일', '2027년 1월 2일 → 1월 5일'
 * - 해를 넘기는 기간은 종료일에 연도: '12월 28일 → 2027년 1월 2일'
 * @param thisYear 기준 연도(YYYY). 생략하면 한국 시간 기준 올해
 */
export function dateRangeLabel(start: DayKey, end: DayKey, thisYear = yearOf(todayKey())): string {
  const from = monthDay(start, yearOf(start) !== thisYear);
  if (start === end) return from;
  return `${from} → ${monthDay(end, yearOf(end) !== yearOf(start))}`;
}
