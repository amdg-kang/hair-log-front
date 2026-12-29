/**
 * 날짜 유틸 가이드의 toDate 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { DatePicker } from "@/components/common/form/Form";
import { toDate } from "@/utils/dateUtil";

/** 요일 이름. `Date.getDay()`의 값 순서 (0 = 일요일) */
const WEEKDAY_NM_LIST = ["일", "월", "화", "수", "목", "금", "토"];
// @guide-end

/**
 * 고른 날짜의 요일을 구해 그린다.
 */
export function ToDateExample() {
  // @guide-start
  const [visitDt, setVisitDt] = useState("20261209");

  // 날짜를 지우면 구할 요일이 없음
  const weekdayNm = visitDt ? WEEKDAY_NM_LIST[toDate(visitDt).getDay()] : "";
  // @guide-end

  return (
    <div className="flex flex-col gap-2">
      {/* @guide-start */}
      <DatePicker
        name="visitDt"
        label="방문일"
        value={visitDt}
        onChange={setVisitDt}
      />

      {/* @guide-end */}
      <p className="text-sm text-text-muted">
        요일: <code>{JSON.stringify(weekdayNm)}</code>
      </p>
    </div>
  );
}
