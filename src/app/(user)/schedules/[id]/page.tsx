import { Suspense } from "react";
import { PageFrame } from "@/components/user/PageFrame";

// 일정 상세 (전체 페이지). params는 런타임 값이므로 Suspense 안에서 읽습니다(Cache Components).
export default function SchedulePage({ params }: PageProps<"/schedules/[id]">) {
  return (
    <PageFrame>
      <Suspense fallback={<p className="text-sm text-text-tertiary">불러오는 중…</p>}>
        <ScheduleDetail params={params} />
      </Suspense>
    </PageFrame>
  );
}

async function ScheduleDetail({ params }: Pick<PageProps<"/schedules/[id]">, "params">) {
  const { id } = await params;
  return (
    <article className="mx-auto w-full max-w-3xl">
      <h1 className="text-2xl font-bold text-text-primary">일정</h1>
      <p className="mt-2 text-sm text-text-secondary">일정 상세 화면 (구현 예정) · id: {id}</p>
    </article>
  );
}
