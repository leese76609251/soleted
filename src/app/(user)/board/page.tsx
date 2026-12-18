import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { IconButton } from "@/components/ui/IconButton";
import { BoardMobile } from "@/components/user/board/BoardMobile";
import { BoardColumn } from "@/components/user/board/BoardColumn";
import { ViewTopbar } from "@/components/user/ViewTopbar";
import { toCalendarItems } from "@/lib/calendar";
import { documents } from "@/lib/mock-data";
import { byDeadline, groupByStatus } from "@/lib/schedule";
import { BOARD_STATUSES } from "@/types/document";

export const metadata: Metadata = { title: "보드" };

/**
 * 보드 — 상태별 열(시작 전 · 진행 중 · 완료), 카드는 마감일순
 * - '상태 없음' 일정은 표시하지 않습니다(안내 문구 없음).
 * - 최대 너비 max-w-5xl(1024px, 가운데 정렬)
 * - md 미만: 상태 탭으로 한 열씩(BoardMobile) + 새 일정 FAB
 * TODO: 정렬·필터·새 일정 동작, 카드 끌어서 상태 변경
 */
export default function BoardPage() {
  const groups = groupByStatus(toCalendarItems(documents), BOARD_STATUSES, byDeadline);
  const count = groups.reduce((sum, g) => sum + g.items.length, 0);

  return (
    <div className="md:px-6 lg:px-9">
      <div className="mx-auto w-full max-w-5xl">
        <ViewTopbar
          title="보드"
          count={count}
          actions={
            <>
              <Button variant="secondary" icon="sort">
                마감일순
              </Button>
              <Button variant="secondary" icon="filter_list">
                필터
              </Button>
              <Button icon="add">새 일정</Button>
            </>
          }
          mobileActions={<IconButton icon="filter_list" label="필터" />}
        />

        <div className="hidden grid-cols-3 items-start gap-4 pb-6 md:grid">
          {groups.map((group) => (
            <BoardColumn key={group.status} group={group} />
          ))}
        </div>
        <BoardMobile groups={groups} />
      </div>
    </div>
  );
}
