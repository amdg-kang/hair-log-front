/**
 * 날짜 유틸 가이드의 toDateValue 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { DateRangePicker } from "@/components/common/form/Form";
import type { DateRangeValueType } from "@/components/common/form/Form";
import { toDateValue } from "@/utils/dateUtil";
// @guide-end

/**
 * 이번 달 1일부터 말일까지로 채운 조회 기간과, 넘어온 값을 그린다.
 */
export function ToDateValueExample() {
  // @guide-start
  const [period, setPeriod] = useState<DateRangeValueType>(() => {
    const now = new Date();
    const year = now.getFullYear();
    const monthIndex = now.getMonth();

    // 다음 달의 0일은 이번 달의 마지막 날
    return {
      start: toDateValue(new Date(year, monthIndex, 1)),
      end: toDateValue(new Date(year, monthIndex + 1, 0)),
    };
  });
  // @guide-end

  return (
    <div className="flex flex-col gap-2">
      {/* @guide-start */}
      <DateRangePicker
        name="period"
        label="조회 기간"
        value={period}
        onChange={setPeriod}
      />

      {/* @guide-end */}
      <p className="text-sm text-text-muted">
        값: <code>{JSON.stringify(period)}</code>
      </p>
    </div>
  );
}
