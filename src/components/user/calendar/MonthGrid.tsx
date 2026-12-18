import {
  FULLWEEK,
  layoutWeek,
  WEEKDAY_LABELS,
  WORKWEEK,
  type CalendarItem,
  type DayKey,
  type YearMonth,
} from "@/lib/calendar";
import { cn } from "@/lib/cn";
import { CalendarEvent } from "./CalendarEvent";

/**
 * 월간 캘린더 그리드
 * - desktop: 주 7일, 칸 높이 148, 일정 줄 22px + 간격 4px, 최대 4줄
 * - mobile : 주 5일(월~금), 칸 높이 137, 일정 줄 20px + 간격 2px, 최대 4줄, 세로 구분선 없음
 * 줄이 넘치면 마지막 줄에 '+N'을 표시합니다.
 */
type Variant = "desktop" | "mobile";

const CONFIG = {
  desktop: { columns: FULLWEEK, maxLanes: 4 },
  mobile: { columns: WORKWEEK, maxLanes: 4 },
} satisfies Record<Variant, { columns: readonly number[]; maxLanes: number }>;

const GRID_COLS: Record<number, string> = { 5: "grid-cols-5", 7: "grid-cols-7" };

type MonthGridProps = {
  variant: Variant;
  month: YearMonth;
  weeks: DayKey[][];
  items: CalendarItem[];
  today: DayKey;
  className?: string;
};

export function MonthGrid({ variant, month, weeks, items, today, className }: MonthGridProps) {
  const { columns, maxLanes } = CONFIG[variant];
  const mobile = variant === "mobile";
  const cols = GRID_COLS[columns.length];
  const monthPrefix = `${month.year}-${String(month.month).padStart(2, "0")}`;

  return (
    <div className={className}>
      {/* 요일 머리글 */}
      <div aria-hidden className={cn("grid", cols)}>
        {columns.map((dow) => (
          <div
            key={dow}
            className={cn(
              "flex items-center text-xs",
              mobile ? "h-7 justify-center text-text-tertiary" : "h-8 pl-3 font-medium",
              !mobile && (dow === 0 || dow === 6 ? "text-text-tertiary" : "text-text-secondary"),
            )}
          >
            {WEEKDAY_LABELS[dow]}
          </div>
        ))}
      </div>

      <div className={cn(!mobile && "overflow-hidden rounded-lg border border-border-default")}>
        {weeks.map((week, wi) => {
          const days = columns.map((dow) => week[dow]);
          const layout = layoutWeek(days, items, maxLanes);
          const lastRow = wi === weeks.length - 1;

          return (
            <div key={week[0]} className={cn("relative", mobile ? "h-[137px]" : "h-37")}>
              {/* 날짜 칸 */}
              <div className={cn("grid h-full", cols)}>
                {days.map((day, ci) => (
                  <DayCell
                    key={day}
                    day={day}
                    mobile={mobile}
                    outside={!day.startsWith(monthPrefix)}
                    today={day === today}
                    borderRight={!mobile && ci < days.length - 1}
                    borderBottom={mobile || !lastRow}
                  />
                ))}
              </div>

              {/* 일정 */}
              <div
                className={cn(
                  "pointer-events-none absolute inset-x-0 grid",
                  cols,
                  mobile ? "top-[30px] auto-rows-[20px] gap-y-0.5" : "top-9 auto-rows-[22px] gap-y-1",
                )}
              >
                {layout.items.map((item) => (
                  <CalendarEvent
                    key={item.id}
                    item={item}
                    today={today}
                    compact={mobile}
                    className={cn(
                      !item.continuesLeft && (mobile ? "ml-0.5" : "ml-1"),
                      !item.continuesRight && (mobile ? "mr-0.5" : "mr-1"),
                    )}
                    style={{ gridColumn: `${item.col + 1} / span ${item.span}`, gridRow: item.lane + 1 }}
                  />
                ))}
                {Object.entries(layout.hidden).map(([col, count]) => (
                  <span
                    key={`more-${col}`}
                    className={cn("flex items-center text-xs text-text-secondary", mobile ? "px-1.5" : "px-3")}
                    style={{ gridColumn: Number(col) + 1, gridRow: layout.overflowLane + 1 }}
                  >
                    +{count}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

type DayCellProps = {
  day: DayKey;
  mobile: boolean;
  outside: boolean;
  today: boolean;
  borderRight: boolean;
  borderBottom: boolean;
};

function DayCell({ day, mobile, outside, today, borderRight, borderBottom }: DayCellProps) {
  const [, m, d] = day.split("-").map(Number);
  // PC는 매월 1일에 '12월 1일'처럼 월을 함께 표시
  const label = !mobile && d === 1 ? `${m}월 ${d}일` : String(d);

  return (
    <div
      className={cn(
        "border-border-default",
        borderRight && "border-r",
        borderBottom && "border-b",
        outside ? "bg-bg-subtle" : "bg-bg-default",
        mobile && "flex justify-center pt-1",
      )}
    >
      <time
        dateTime={day}
        aria-current={today ? "date" : undefined}
        className={cn(
          "text-xs font-medium",
          today
            ? cn("grid size-6 place-items-center rounded-full bg-bg-accent text-text-on-accent", !mobile && "mt-1.5 ml-1.5")
            : cn(outside ? "text-text-tertiary" : "text-text-default", mobile ? "grid size-6 place-items-center" : "mt-2 ml-3 inline-block"),
        )}
      >
        {label}
      </time>
    </div>
  );
}
