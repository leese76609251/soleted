import type { Metadata } from "next";
import { Icon } from "@/components/icons/Icon";
import { CalendarTopbar } from "@/components/user/calendar/CalendarTopbar";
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
 * - md 이상: 주 7일 그리드, 상단 바·그리드 최대 너비 max-w-5xl(1024px, 가운데 정렬)
 * - md 미만: 주 5일(월~금) 그리드 + 새 일정 FAB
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
      <div className="mx-auto w-full max-w-5xl">
        <CalendarTopbar month={month} todayMonth={todayMonth} />

        <MonthGrid
          variant="desktop"
          month={month}
          weeks={weeks}
          items={items}
          today={today}
          className="hidden pb-6 md:block"
        />
        <MonthGrid
          variant="mobile"
          month={month}
          weeks={weeks}
          items={items}
          today={today}
          className="pb-24 md:hidden"
        />

        {/* 모바일 새 일정 (Figma: FAB) — TODO(2단계): 새 일정 화면 연결 */}
        <button
          type="button"
          aria-label="새 일정"
          className="fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] grid size-14 place-items-center rounded-full bg-bg-accent text-icon-on-accent shadow-lg transition-colors hover:bg-bg-accent-hover md:hidden"
        >
          <Icon name="add" size={24} />
        </button>
      </div>
    </div>
  );
}
