import { Button, ButtonLink } from "@/components/ui/Button";
import { IconButtonLink } from "@/components/ui/IconButton";
import { Segmented } from "@/components/ui/Segmented";
import { MobileMenuButton } from "@/components/user/MobileMenuButton";
import { formatYearMonth, shiftMonth, yearMonthLabel, type YearMonth } from "@/lib/calendar";

/**
 * 캘린더 상단 바
 * - md 이상(Figma Desktop Topbar): 제목 · 이전/오늘/다음 · 보기 전환 · 필터 · 새 일정
 * - md 미만(Figma Mobile App Bar): 메뉴 · 제목 · 오늘 · 이전/다음 (새 일정은 FAB)
 * 월 이동은 ?month=YYYY-MM 링크라 서버에서 바로 렌더링됩니다.
 */
type CalendarTopbarProps = {
  month: YearMonth;
  /** 오늘 버튼이 이동할 달 */
  todayMonth: YearMonth;
};

const VIEW_ITEMS = [
  { label: "월", href: "/calendar" },
  { label: "주", disabled: true },
  { label: "목록", disabled: true },
];

export function CalendarTopbar({ month, todayMonth }: CalendarTopbarProps) {
  const title = yearMonthLabel(month);
  const prev = `/calendar?month=${formatYearMonth(shiftMonth(month, -1))}`;
  const next = `/calendar?month=${formatYearMonth(shiftMonth(month, 1))}`;
  const today = `/calendar?month=${formatYearMonth(todayMonth)}`;

  return (
    <>
      {/* 모바일 */}
      <header className="flex h-14 items-center gap-1 px-2 md:hidden">
        <MobileMenuButton />
        <h1 className="min-w-0 flex-1 truncate px-1 text-lg font-bold text-text-primary">
          {title}
        </h1>
        <ButtonLink href={today} variant="secondary">
          오늘
        </ButtonLink>
        <IconButtonLink href={prev} icon="chevron_left" label="이전 달" />
        <IconButtonLink href={next} icon="chevron_right" label="다음 달" />
      </header>

      {/* 태블릿·데스크톱 */}
      <header className="hidden flex-wrap items-center justify-between gap-x-6 gap-y-3 py-5 md:flex">
        <div className="flex items-center gap-4">
          <MobileMenuButton />
          <h1 className="text-2xl font-bold whitespace-nowrap text-text-primary">
            {title}
          </h1>
          <nav aria-label="월 이동" className="flex items-center gap-1">
            <IconButtonLink href={prev} icon="chevron_left" label="이전 달" variant="outline" />
            <ButtonLink href={today} variant="secondary">
              오늘
            </ButtonLink>
            <IconButtonLink href={next} icon="chevron_right" label="다음 달" variant="outline" />
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <Segmented items={VIEW_ITEMS} selectedIndex={0} label="보기 전환" />
          {/* TODO(2단계): 필터 팝오버, 새 일정 사이드 피크 */}
          <Button variant="secondary" icon="filter_list">
            필터
          </Button>
          <Button icon="add">새 일정</Button>
        </div>
      </header>
    </>
  );
}
