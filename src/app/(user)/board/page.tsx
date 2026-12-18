import type { Metadata } from "next";
import { PageFrame } from "@/components/user/PageFrame";

export const metadata: Metadata = { title: "보드" };

export default function BoardPage() {
  return (
    <PageFrame>
      <section aria-labelledby="board-title" className="mx-auto w-full max-w-5xl">
        <h1 id="board-title" className="text-xl font-bold text-text-primary sm:text-2xl">
          보드
        </h1>
        <p className="mt-2 text-sm text-text-secondary">
          상태별 보드 화면 (구현 예정 · 모바일은 상태 탭 전환)
        </p>
      </section>
    </PageFrame>
  );
}
