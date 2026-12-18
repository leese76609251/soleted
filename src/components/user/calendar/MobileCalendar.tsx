"use client";

import { useCallback, useState } from "react";
import { Fab } from "@/components/ui/Fab";
import { itemsOnDay, type CalendarItem, type DayKey, type YearMonth } from "@/lib/calendar";
import { DaySheet } from "./DaySheet";
import { MonthGrid } from "./MonthGrid";

/**
 * 모바일 월간 캘린더 (md 미만)
 * - 날짜를 누르면 바텀 시트로 그날 일정 목록을 보여줍니다. 같은 날짜를 다시 누르면 닫힙니다.
 * - 시트가 열려 있으면 FAB를 숨기고(시트에 '새 일정' 버튼이 있음), 아래 여백을 늘려 마지막 주까지 스크롤되게 합니다.
 * - 시트가 닫혀 있으면 아래 여백 없음: FAB는 마지막 주 위에 떠 있습니다(Figma와 동일).
 * - 달이 바뀌면 page에서 key로 초기화합니다.
 */
type MobileCalendarProps = {
  month: YearMonth;
  weeks: DayKey[][];
  items: CalendarItem[];
  today: DayKey;
};

export function MobileCalendar({ month, weeks, items, today }: MobileCalendarProps) {
  const [selected, setSelected] = useState<DayKey | null>(null);
  const close = useCallback(() => setSelected(null), []);
  const toggle = useCallback((day: DayKey) => setSelected((cur) => (cur === day ? null : day)), []);

  return (
    <div className="md:hidden">
      <MonthGrid
        variant="mobile"
        month={month}
        weeks={weeks}
        items={items}
        today={today}
        selectedDay={selected}
        onSelectDay={toggle}
        className={selected ? "pb-[50dvh]" : undefined}
      />

      {selected ? (
        <DaySheet day={selected} items={itemsOnDay(items, selected)} today={today} onClose={close} />
      ) : null}

      {/* TODO: 새 일정 화면 연결 */}
      <Fab label="새 일정" hidden={selected !== null} />
    </div>
  );
}
