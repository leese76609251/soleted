import type { Metadata } from "next";

export const metadata: Metadata = { title: "캘린더" };

export default function CalendarPage() {
  return (
    <section aria-labelledby="calendar-title">
      <h1 id="calendar-title" className="text-xl font-bold text-text-primary sm:text-2xl">
        캘린더
      </h1>
      <p className="mt-2 text-sm text-text-secondary">월간 캘린더 화면 (구현 예정)</p>
    </section>
  );
}
