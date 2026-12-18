import Link from "next/link";
import type { DayKey, PlacedItem } from "@/lib/calendar";
import { cn } from "@/lib/cn";
import { SCHEDULE_STATUS_LABEL, type ScheduleStatus } from "@/types/document";

/**
 * Figma: Calendar Event (15:131)
 * - bar: 기간 일정. 주를 넘어가면 잘린 쪽 모서리를 0으로 둡니다.
 * - dot: 하루 일정.
 * - 상태별: 시작 전=흰 배경+테두리+그림자 / 진행 중=주홍 / 완료=회색+옅은 글자+취소선 / 없음=회색+기본 글자
 * - 날짜가 지난 '상태 없음' 일정은 50% 투명도
 * - interactive=false: 링크 없이 표시만 합니다(모바일: 칸을 누르면 바텀 시트가 열림).
 */
const BAR: Record<ScheduleStatus, string> = {
  todo: "border border-border-default bg-bg-default text-text-default shadow-xs",
  doing: "bg-bg-accent-subtle text-text-accent",
  done: "bg-bg-muted text-text-tertiary line-through",
  none: "bg-bg-muted text-text-default",
};

const DOT: Record<ScheduleStatus, string> = {
  todo: "border-[1.5px] border-icon-muted",
  doing: "bg-icon-accent",
  done: "bg-icon-muted",
  none: "bg-icon-default",
};

const DOT_TEXT: Record<ScheduleStatus, string> = {
  todo: "text-text-default",
  doing: "text-text-accent",
  done: "text-text-tertiary line-through",
  none: "text-text-default",
};

type CalendarEventProps = {
  item: PlacedItem;
  today: DayKey;
  compact?: boolean;
  interactive?: boolean;
  className?: string;
  /** 그리드 배치(gridColumn·gridRow)용 */
  style?: React.CSSProperties;
};

export function CalendarEvent({
  item,
  today,
  compact = false,
  interactive = true,
  className,
  style,
}: CalendarEventProps) {
  const dimmed = item.status === "none" && item.end < today;
  const label = SCHEDULE_STATUS_LABEL[item.status];
  const bar = item.kind === "bar";

  const cls = cn(
    "flex min-w-0 items-center gap-1.5 text-xs font-medium",
    interactive &&
      "pointer-events-auto transition-[filter] hover:brightness-95 focus-visible:outline-2 focus-visible:outline-border-accent",
    compact ? "h-5 px-1.5" : "h-[22px]",
    bar
      ? cn(BAR[item.status], "rounded-sm", !compact && "px-2")
      : cn("rounded-sm", interactive && "hover:bg-bg-hover", !compact && "px-1.5"),
    bar && item.continuesLeft && "rounded-l-none border-l-0",
    bar && item.continuesRight && "rounded-r-none border-r-0",
    dimmed && "opacity-50",
    className,
  );

  const content = (
    <>
      {bar ? null : <span aria-hidden className={cn("size-[7px] shrink-0 rounded-full", DOT[item.status])} />}
      <span className={cn("min-w-0 flex-1 truncate", !bar && DOT_TEXT[item.status])}>{item.title}</span>
      <span className="sr-only">({label})</span>
    </>
  );

  if (!interactive) {
    return (
      <span aria-hidden style={style} className={cls}>
        {content}
      </span>
    );
  }

  return (
    <Link href={`/schedules/${item.id}`} title={`${item.title} · ${label}`} style={style} className={cls}>
      {content}
    </Link>
  );
}
