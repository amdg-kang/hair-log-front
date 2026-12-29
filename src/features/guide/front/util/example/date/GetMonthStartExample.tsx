/**
 * 날짜 유틸 가이드의 getMonthStart 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { DateRangePicker } from "@/components/common/form/Form";
import type { DateRangeValueType } from "@/components/common/form/Form";
import { getMonthStart, today } from "@/utils/dateUtil";
// @guide-end

/**
 * 조회 기간의 기본값을 이번 달 1일부터 오늘까지로 채운다.
 */
export function GetMonthStartExample() {
  // @guide-start
  const todayValue = today();
  const [period, setPeriod] = useState<DateRangeValueType>({
    start: getMonthStart(todayValue),
    end: todayValue,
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
    </div>
  );
}
