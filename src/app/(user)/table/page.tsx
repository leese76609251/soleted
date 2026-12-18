import type { Metadata } from "next";
import { TableView } from "@/components/user/table/TableView";
import { toCalendarItems } from "@/lib/calendar";
import { documents } from "@/lib/mock-data";

export const metadata: Metadata = { title: "테이블" };

/**
 * 테이블 — 할 일을 상태별로 훑어보고 상태를 바로 바꾸는 화면
 * - 최대 너비 max-w-3xl(768px, 가운데 정렬)
 */
export default function TablePage() {
  return (
    <div className="md:px-6 lg:px-9">
      <div className="mx-auto w-full max-w-3xl">
        <TableView items={toCalendarItems(documents)} />
      </div>
    </div>
  );
}
