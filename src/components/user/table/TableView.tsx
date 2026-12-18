"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Fab } from "@/components/ui/Fab";
import { IconButton } from "@/components/ui/IconButton";
import { ViewTopbar } from "@/components/user/ViewTopbar";
import type { CalendarItem } from "@/lib/calendar";
import { byStart, groupByStatus } from "@/lib/schedule";
import { BOARD_STATUSES, SCHEDULE_STATUS_LABEL, type ScheduleStatus } from "@/types/document";
import { ScheduleTable } from "./ScheduleTable";
import { StatusSheet } from "./StatusSheet";

/**
 * 테이블 보기 — 상태별 테이블(시작 전 → 진행 중 → 완료), 시작일순
 * - '상태 없음' 일정은 표시하지 않습니다. 상태를 '상태 없음'으로 바꾸면 목록에서 빠집니다.
 * - 상태를 바꾸면 해당 그룹으로 옮기고, 바뀐 행의 상태 버튼으로 포커스를 되돌립니다.
 * - md 이상: 행의 상태 드롭다운 / md 미만: 상태 바텀 시트 + 새 일정 FAB
 * TODO: 지금은 화면 안에서만 바뀝니다(새로고침 시 초기화). 데이터 저장소 연결 시 서버 액션으로 교체
 */
export function TableView({ items: initialItems }: { items: CalendarItem[] }) {
  const [items, setItems] = useState(initialItems);
  /** 상태를 바꾼 행 — 다시 그린 뒤 그 행의 상태 버튼으로 포커스 복귀 */
  const focusIdRef = useRef<string | null>(null);
  const [message, setMessage] = useState("");
  /** 모바일 상태 시트 — 닫는 동안 내용 유지를 위해 id와 open을 따로 둡니다. */
  const [sheetId, setSheetId] = useState<string | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const closeSheet = useCallback(() => setSheetOpen(false), []);

  const groups = useMemo(() => groupByStatus(items, BOARD_STATUSES, byStart), [items]);
  const count = groups.reduce((sum, g) => sum + g.items.length, 0);

  useEffect(() => {
    const id = focusIdRef.current;
    if (!id) return;
    focusIdRef.current = null;
    // 데스크톱·모바일 버튼 중 화면에 보이는 쪽
    const triggers = document.querySelectorAll<HTMLElement>(`[data-status-trigger="${id}"]`);
    [...triggers].find((el) => el.getClientRects().length > 0)?.focus();
  }, [items]);

  function changeStatus(id: string, status: ScheduleStatus) {
    const target = items.find((item) => item.id === id);
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, status } : item)));
    focusIdRef.current = status === "none" ? null : id;
    if (target) {
      setMessage(
        status === "none"
          ? `${target.title}: 상태 없음으로 바꿔 테이블에서 뺐습니다.`
          : `${target.title}: ${SCHEDULE_STATUS_LABEL[status]}(으)로 바꿨습니다.`,
      );
    }
  }

  function openSheet(id: string) {
    setSheetId(id);
    setSheetOpen(true);
  }

  function selectInSheet(status: ScheduleStatus) {
    setSheetOpen(false);
    if (sheetId && status !== items.find((item) => item.id === sheetId)?.status) changeStatus(sheetId, status);
  }

  return (
    <>
      <ViewTopbar
        title="테이블"
        count={count}
        actions={
          <>
            <Button variant="secondary" icon="sort">
              시작일순
            </Button>
            <Button variant="secondary" icon="filter_list">
              필터
            </Button>
            <Button icon="add">새 일정</Button>
          </>
        }
        mobileActions={<IconButton icon="filter_list" label="필터" />}
      />

      <div className="flex flex-col gap-6 px-4 pt-2 pb-24 md:gap-8 md:px-0 md:pt-0 md:pb-10">
        {groups.map((group) => (
          <ScheduleTable
            key={group.status}
            group={group}
            onStatusChange={changeStatus}
            onOpenSheet={openSheet}
            activeId={sheetOpen ? sheetId : null}
          />
        ))}
      </div>

      <StatusSheet
        item={items.find((item) => item.id === sheetId) ?? null}
        open={sheetOpen}
        onSelect={selectInSheet}
        onClose={closeSheet}
      />
      {/* TODO: 새 일정 화면 연결 */}
      <Fab label="새 일정" hidden={sheetOpen} />

      <p className="sr-only" aria-live="polite">
        {message}
      </p>
    </>
  );
}
