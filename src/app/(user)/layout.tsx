import { UserShell } from "@/components/user/UserShell";

// 사용자 화면 그룹 — (user)는 URL에 포함되지 않습니다. 예) /calendar, /board
export default function UserLayout({ children }: { children: React.ReactNode }) {
  return <UserShell>{children}</UserShell>;
}
