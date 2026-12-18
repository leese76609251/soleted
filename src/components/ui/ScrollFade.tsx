"use client";

import { useEffect, useRef, useState, type ComponentProps } from "react";
import { cn } from "@/lib/cn";

/**
 * 스크롤바 없이 세로 스크롤 + 넘치는 쪽 가장자리를 그라디언트로 가리기
 * - 위로 더 볼 내용이 있으면 위쪽, 아래로 더 있으면 아래쪽만 흐려집니다(마스크라 배경색과 무관).
 * - 높이가 정해진 flex 자식으로 쓰세요(예: className="min-h-0 flex-1").
 * - 스타일은 globals.css의 scroll-fade 유틸리티
 * @example <ScrollFade className="min-h-0 flex-1">{긴 목록}</ScrollFade>
 */
export function ScrollFade({ className, children, ...props }: ComponentProps<"div">) {
  const ref = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ top: false, bottom: false });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const update = () => {
      // 소수점 스크롤 오차를 감안해 1px 여유
      const top = el.scrollTop > 1;
      const bottom = el.scrollTop + el.clientHeight < el.scrollHeight - 1;
      setEdges((prev) => (prev.top === top && prev.bottom === bottom ? prev : { top, bottom }));
    };

    update();
    el.addEventListener("scroll", update, { passive: true });
    // 창 크기·목록 변경(폴더 접기, 노트 추가) 시 다시 계산
    const resize = new ResizeObserver(update);
    resize.observe(el);
    const mutation = new MutationObserver(update);
    mutation.observe(el, { childList: true, subtree: true });

    return () => {
      el.removeEventListener("scroll", update);
      resize.disconnect();
      mutation.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      data-fade-top={edges.top || undefined}
      data-fade-bottom={edges.bottom || undefined}
      className={cn("scroll-fade overflow-y-auto overscroll-contain", className)}
      {...props}
    >
      {children}
    </div>
  );
}
