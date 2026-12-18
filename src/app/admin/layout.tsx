import type { Metadata } from "next";

// 관리자 화면 — URL은 /admin 아래. 디자인 전이므로 최소 틀만 둡니다.
export const metadata: Metadata = {
  title: { default: "관리자", template: "%s | Soleted 관리자" },
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="flex h-14 items-center border-b border-border-default px-4 sm:px-6 lg:px-8">
        <span className="text-base font-bold text-text-primary">Soleted 관리자</span>
      </header>
      <main className="flex-1 px-4 py-6 sm:px-6 md:px-8 lg:px-10">{children}</main>
    </div>
  );
}
