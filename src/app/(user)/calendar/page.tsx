import type { Metadata } from "next";
import { CalendarTopbar } from "@/components/user/calendar/CalendarTopbar";
import { MobileCalendar } from "@/components/user/calendar/MobileCalendar";
import { MonthGrid } from "@/components/user/calendar/MonthGrid";
import {
  monthWeeks,
  parseYearMonth,
  toCalendarItems,
  todayKey,
} from "@/lib/calendar";
import { documents } from "@/lib/mock-data";

export const metadata: Metadata = { title: "캘린더" };

/**
 * 월간 캘린더
 * - ?month=YYYY-MM 으로 보이는 달을 정합니다(없으면 이번 달).
 * - md 이상: 주 7일 그리드, 상단 바·그리드 최대 너비 max-w-7xl(1280px, 가운데 정렬)
 * - md 미만: 주 5일(월~금) 그리드 + 날짜 바텀 시트 + 새 일정 FAB
 */
export default async function CalendarPage({
  searchParams,
}: PageProps<"/calendar">) {
  const { month: monthParam } = await searchParams;
  const today = todayKey();
  const month = parseYearMonth(
    typeof monthParam === "string" ? monthParam : undefined,
    today,
  );
  const todayMonth = parseYearMonth(undefined, today);
  const weeks = monthWeeks(month);
  const items = toCalendarItems(documents);

  return (
    <div className="md:px-6 lg:px-9">
      <div className="mx-auto w-full max-w-7xl">
        <CalendarTopbar month={month} todayMonth={todayMonth} />

        <MonthGrid
          variant="desktop"
          month={month}
          weeks={weeks}
          items={items}
          today={today}
          className="hidden pb-6 md:block"
        />
        <MobileCalendar
          key={`${month.year}-${month.month}`}
          month={month}
          weeks={weeks}
          items={items}
          today={today}
        />
      </div>
    </div>
  );
}
