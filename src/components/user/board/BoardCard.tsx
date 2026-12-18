import Link from "next/link";
import { Icon } from "@/components/icons/Icon";
import { dateRangeLabel, type CalendarItem } from "@/lib/calendar";
import { cn } from "@/lib/cn";

/**
 * Figma: Board Card (15:133)
 * - 제목 14 Medium + 날짜(event 아이콘 16, 12 Regular)
 * - 완료 열: 제목을 옅은 글자로, 날짜는 숨김(Show Date 끔)
 * 카드를 누르면 일정 상세로 이동합니다.
 */
export function BoardCard({ item }: { item: CalendarItem }) {
  const done = item.status === "done";

  return (
    <Link
      href={`/schedules/${item.id}`}
      className="flex flex-col gap-2 rounded-lg border border-border-default bg-bg-default p-3 shadow-xs transition-colors hover:bg-bg-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-accent"
    >
      <span className={cn("text-sm font-medium break-words", done ? "text-text-tertiary" : "text-text-primary")}>
        {item.title}
      </span>
      {done ? null : (
        <span className="flex items-center gap-1.5 text-xs text-text-secondary">
          <Icon name="event" size={16} className="shrink-0 text-icon-muted" />
          {dateRangeLabel(item.start, item.end)}
        </span>
      )}
    </Link>
  );
}
