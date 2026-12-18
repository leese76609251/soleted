import { redirect } from "next/navigation";

// 첫 화면은 월간 캘린더입니다.
export default function Home() {
  redirect("/calendar");
}
