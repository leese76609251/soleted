import { cn } from "@/lib/cn";
import { SCHEDULE_STATUS_LABEL, type ScheduleStatus } from "@/types/document";

/**
 * Figma: Status Tag — 일정 진행 상태
 * - 시작 전: 흰 배경+테두리 / 진행 중: 주홍 / 완료: 회색+옅은 글자+취소선 / 상태 없음: 회색+기본 글자
 */
const STYLE: Record<ScheduleStatus, { box: string; dot: string; text: string }> = {
  todo: { box: "border border-border-default bg-bg-default", dot: "bg-icon-muted", text: "text-text-secondary" },
  doing: { box: "bg-bg-accent-subtle", dot: "bg-bg-accent", text: "text-text-accent" },
  done: { box: "bg-bg-muted", dot: "bg-icon-muted", text: "text-text-tertiary line-through" },
  none: { box: "bg-bg-muted", dot: "bg-icon-default", text: "text-text-default" },
};

export function StatusTag({ status, className }: { status: ScheduleStatus; className?: string }) {
  const s = STYLE[status];
  return (
    <span
      className={cn("inline-flex shrink-0 items-center gap-1.5 rounded-sm px-2 py-0.5 text-xs font-medium", s.box, className)}
    >
      <span aria-hidden className={cn("size-1.5 rounded-full", s.dot)} />
      <span className={s.text}>{SCHEDULE_STATUS_LABEL[status]}</span>
    </span>
  );
}
