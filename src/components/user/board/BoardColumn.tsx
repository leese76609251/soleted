import { Icon } from "@/components/icons/Icon";
import { IconButton } from "@/components/ui/IconButton";
import { StatusTag } from "@/components/ui/StatusTag";
import type { StatusGroup } from "@/lib/schedule";
import { SCHEDULE_STATUS_LABEL } from "@/types/document";
import { BoardCard } from "./BoardCard";

/**
 * 보드 열 (Figma column/todo·doing·done)
 * - 머리글: 상태 태그 · 개수 · 더보기 · 추가 (높이 32)
 * - 카드 목록 + '새 일정' 행
 * TODO: 더보기 메뉴, 새 일정(해당 상태로 생성) 연결
 */
export function BoardColumn({ group }: { group: StatusGroup }) {
  const headingId = `board-column-${group.status}`;
  const label = SCHEDULE_STATUS_LABEL[group.status];

  return (
    <section
      aria-labelledby={headingId}
      className="flex min-w-0 flex-col gap-2 rounded-xl bg-bg-subtle p-2"
    >
      <div className="flex h-8 items-center gap-2 px-1">
        <h2 id={headingId} className="flex min-w-0 flex-1 items-center gap-2">
          <StatusTag status={group.status} />
          <span className="text-xs font-medium text-text-tertiary">
            {group.items.length}
            <span className="sr-only">개</span>
          </span>
        </h2>
        <IconButton size="xs" iconSize={16} icon="more_horiz" label={`${label} 열 옵션`} />
        <IconButton size="xs" iconSize={16} icon="add" label={`${label} 일정 추가`} />
      </div>

      {group.items.length > 0 ? (
        <ul className="flex flex-col gap-2">
          {group.items.map((item) => (
            <li key={item.id}>
              <BoardCard item={item} />
            </li>
          ))}
        </ul>
      ) : null}

      <button
        type="button"
        className="flex w-full items-center gap-1.5 rounded-md px-2 py-1.5 text-sm text-text-tertiary transition-colors hover:bg-bg-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-accent"
      >
        <Icon name="add" size={16} className="text-icon-muted" />
        새 일정
      </button>
    </section>
  );
}
