import { Suspense } from "react";
import { PageFrame } from "@/components/user/PageFrame";

// 노트 상세. PC는 오른쪽 목차(H1~H6) 패널, 모바일은 목차 바텀 시트(구현 예정).
export default function NotePage({ params }: PageProps<"/notes/[id]">) {
  return (
    <PageFrame>
      <Suspense fallback={<p className="text-sm text-text-tertiary">불러오는 중…</p>}>
        <NoteDetail params={params} />
      </Suspense>
    </PageFrame>
  );
}

async function NoteDetail({ params }: Pick<PageProps<"/notes/[id]">, "params">) {
  const { id } = await params;
  return (
    <article className="mx-auto w-full max-w-3xl">
      <h1 className="text-2xl font-bold text-text-primary">노트</h1>
      <p className="mt-2 text-sm text-text-secondary">노트 상세 화면 (구현 예정) · id: {id}</p>
    </article>
  );
}
