// 도메인 타입 — Figma에서 확정된 규칙을 기준으로 합니다.
// - 문서 타입은 '일정'(schedule)과 '노트'(note) 두 가지이며 언제든 바꿀 수 있습니다.
// - 일정 → 노트로 바꾸면 상태·날짜는 숨길 뿐 지우지 않습니다(다시 일정으로 바꾸면 복원).
// - 상태는 진행 관리용 3가지 + '상태 없음'(미팅·휴가 등). 새 일정의 기본값은 '시작 전'.

export type DocumentType = "schedule" | "note";

export type ScheduleStatus = "todo" | "doing" | "done" | "none";

export const DEFAULT_SCHEDULE_STATUS: ScheduleStatus = "todo";

export const SCHEDULE_STATUS_LABEL: Record<ScheduleStatus, string> = {
  todo: "시작 전",
  doing: "진행 중",
  done: "완료",
  none: "상태 없음",
};

/** 보드는 진행 관리 화면이므로 '상태 없음'은 열로 표시하지 않습니다. */
export const BOARD_STATUSES = ["todo", "doing", "done"] as const satisfies readonly ScheduleStatus[];

/** '날짜' 속성 — 시작일 하나에 종료일·시간은 선택 */
export type ScheduleDate = {
  /** ISO 8601 (YYYY-MM-DD 또는 날짜+시간) */
  start: string;
  end: string | null;
  includeTime: boolean;
};

export type ScheduleFields = {
  status: ScheduleStatus;
  date: ScheduleDate;
};

export type Document = {
  id: string;
  profileId: string;
  type: DocumentType;
  title: string;
  /** Tiptap JSON 문서 (에디터 도입 시 JSONContent로 좁힐 예정) */
  content: unknown;
  /** 노트 폴더 (최상위는 null) */
  folderId: string | null;
  /** 일정 속성. 노트로 바뀌어도 값을 보존합니다. */
  schedule: ScheduleFields | null;
  /** 일정 ↔ 노트 연결 */
  linkedDocumentIds: string[];
  createdAt: string;
  updatedAt: string;
};

/** 직장·집처럼 일정과 노트를 분리해 관리하는 단위 */
export type Profile = {
  id: string;
  name: string;
  avatarUrl: string | null;
};
