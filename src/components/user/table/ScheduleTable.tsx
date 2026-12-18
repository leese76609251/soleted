import Link from "next/link";
import { Icon } from "@/components/icons/Icon";
import type { IconName } from "@/components/icons/paths";
import { StatusTag } from "@/components/ui/StatusTag";
import { dateRangeLabel } from "@/lib/calendar";
import { cn } from "@/lib/cn";
import type { StatusGroup } from "@/lib/schedule";
import { SCHEDULE_STATUS_LABEL, type ScheduleStatus } from "@/types/document";
import { StatusSelect } from "./StatusSelect";

/**
 * 상태 그룹 하나 (Figma Table Group Header · Table Header · Table Row / Table Row (Mobile))
 * - md 이상: 테이블. 열 이름(가변, 말줄임) · 날짜 240 · 상태 140, 상태는 드롭다운
 * - md 미만: 한 줄 목록. 이름 + 날짜(아래), 상태 태그 + ▾를 누르면 바텀 시트(onOpenSheet)
 * - 행 전체가 일정 상세 링크이고, 상태 버튼은 링크 위에 놓입니다.
 * - 상태 버튼에 data-status-trigger={id}를 달아 상태 변경 뒤 포커스를 되돌립니다.
 */
type ScheduleTableProps = {
  group: StatusGroup;
  onStatusChange: (id: string, status: ScheduleStatus) => void;
  onOpenSheet: (id: string) => void;
  /** 바텀 시트가 열린 일정(모바일 행 강조) */
  activeId: string | null;
};

const COLUMNS: { label: string; icon: IconName; className?: string }[] = [
  { label: "이름", icon: "description" },
  { label: "날짜", icon: "event", className: "w-60" },
  { label: "상태", icon: "adjust", className: "w-35" },
];

/** 링크 영역을 행 전체로 확장(after) */
const STRETCHED_LINK =
  "outline-none after:absolute after:inset-0 focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-border-accent";

export function ScheduleTable({ group, onStatusChange, onOpenSheet, activeId }: ScheduleTableProps) {
  const headingId = `table-group-${group.status}`;

  return (
    <section aria-labelledby={headingId}>
      <h2 id={headingId} className="flex h-9 items-center gap-2 px-1">
        <StatusTag status={group.status} />
        <span className="text-xs text-text-tertiary">
          {group.items.length}
          <span className="sr-only">개</span>
        </span>
      </h2>

      {/* 태블릿·데스크톱 */}
      <table aria-labelledby={headingId} className="hidden w-full table-fixed border-collapse text-sm md:table">
        <colgroup>
          {COLUMNS.map((col) => (
            <col key={col.label} className={col.className} />
          ))}
        </colgroup>
        <thead>
          <tr className="h-9 border-y border-border-default">
            {COLUMNS.map((col) => (
              <th key={col.label} scope="col" className="px-3 text-left text-xs font-normal text-text-secondary">
                <span className="flex items-center gap-1.5">
                  <Icon name={col.icon} size={16} className="shrink-0 text-icon-muted" />
                  {col.label}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {group.items.map((item) => (
            <tr
              key={item.id}
              className="group/row relative h-11 border-b border-border-default transition-colors hover:bg-bg-subtle has-aria-expanded:bg-bg-subtle"
            >
              <td className="px-3">
                <Link href={`/schedules/${item.id}`} className={cn("block truncate font-medium text-text-primary", STRETCHED_LINK)}>
                  {item.title}
                </Link>
              </td>
              <td className="truncate px-3 text-text-secondary">{dateRangeLabel(item.start, item.end)}</td>
              <td className="px-3">
                <StatusSelect
                  status={item.status}
                  title={item.title}
                  triggerKey={item.id}
                  onChange={(status) => onStatusChange(item.id, status)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* TODO: 해당 상태로 새 일정 만들기 */}
      <button
        type="button"
        className="hidden h-10 w-full items-center gap-1.5 px-3 text-sm text-text-tertiary transition-colors hover:bg-bg-subtle focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-border-accent md:flex"
      >
        <Icon name="add" size={16} className="text-icon-muted" />
        새 일정
      </button>

      {/* 모바일 */}
      <ul className="md:hidden">
        {group.items.map((item) => (
          <li
            key={item.id}
            className={cn(
              "relative flex items-center gap-3 border-b border-border-default py-3 transition-colors active:bg-bg-subtle",
              activeId === item.id && "bg-bg-subtle",
            )}
          >
            <span className="flex min-w-0 flex-1 flex-col gap-0.5">
              <Link href={`/schedules/${item.id}`} className={cn("truncate text-base font-medium text-text-primary", STRETCHED_LINK)}>
                {item.title}
              </Link>
              <span className="text-xs text-text-secondary">{dateRangeLabel(item.start, item.end)}</span>
            </span>
            {/* 누르기 쉽도록 위아래 여백으로 터치 영역을 넓힘 */}
            <button
              type="button"
              data-status-trigger={item.id}
              aria-haspopup="dialog"
              aria-label={`${item.title} 상태: ${SCHEDULE_STATUS_LABEL[item.status]}, 바꾸기`}
              onClick={() => onOpenSheet(item.id)}
              className="relative z-10 -my-2 inline-flex items-center gap-0.5 rounded-sm py-2 pl-2 focus-visible:outline-2 focus-visible:outline-border-accent"
            >
              <StatusTag status={item.status} />
              <Icon name="expand_more" size={16} className="text-icon-muted" />
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
