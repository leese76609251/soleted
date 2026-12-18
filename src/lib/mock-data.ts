import type { Document, Profile, ScheduleStatus } from "@/types/document";

/**
 * 화면 구성용 임시 데이터 (Figma 'Desktop / 캘린더 (월간)'과 같은 내용)
 * TODO: 데이터 저장소 연결 시 교체
 */
export const currentProfile: Profile = { id: "p-work", name: "직장", avatarUrl: null };

const NOW = "2026-12-01T00:00:00+09:00";

function schedule(id: string, title: string, status: ScheduleStatus, start: string, end: string | null = null): Document {
  return {
    id,
    profileId: currentProfile.id,
    type: "schedule",
    title,
    content: null,
    folderId: null,
    schedule: { status, date: { start, end, includeTime: false } },
    linkedDocumentIds: [],
    createdAt: NOW,
    updatedAt: NOW,
  };
}

function note(id: string, title: string, folderId: string | null): Document {
  return {
    id,
    profileId: currentProfile.id,
    type: "note",
    title,
    content: null,
    folderId,
    schedule: null,
    linkedDocumentIds: [],
    createdAt: NOW,
    updatedAt: NOW,
  };
}

export const documents: Document[] = [
  schedule("s-budget", "1분기 예산안 수립", "done", "2026-12-01", "2026-12-04"),
  schedule("s-client", "클라이언트 미팅", "none", "2026-12-03"),
  schedule("s-renewal", "웹사이트 리뉴얼 기획", "doing", "2026-12-07", "2026-12-18"),
  schedule("s-blog", "블로그 포스팅", "done", "2026-12-09"),
  schedule("s-workshop", "팀 워크숍", "none", "2026-12-11"),
  schedule("s-weekly-1", "주간 회의", "none", "2026-12-14"),
  schedule("s-report", "연말 보고서 작성", "doing", "2026-12-15", "2026-12-23"),
  schedule("s-domain", "도메인 갱신 마감", "doing", "2026-12-18"),
  schedule("s-design-system", "디자인 시스템 정리", "todo", "2026-12-21", "2026-12-24"),
  schedule("s-weekly-2", "주간 회의", "none", "2026-12-21"),
  schedule("s-vacation", "연말 휴가", "none", "2026-12-24", "2026-12-26"),
  schedule("s-qa", "QA 테스트", "todo", "2026-12-28", "2026-12-31"),
  schedule("s-weekly-3", "주간 회의", "none", "2026-12-28"),
  schedule("s-new-year", "신년 계획 세우기", "todo", "2027-01-02"),

  note("n-process", "업무 프로세스 가이드", "f-guide"),
  note("n-design-rules", "디자인 작업 규칙", "f-guide"),
  note("n-references", "홈페이지 레퍼런스 모음", "f-reference"),
  note("n-color-type", "컬러·타이포 참고", null),
  note("n-minutes", "회의록 템플릿", null),
  note("n-ideas", "아이디어 메모", null),
];

export const folders = [
  { id: "f-guide", name: "가이드" },
  { id: "f-reference", name: "레퍼런스" },
];
