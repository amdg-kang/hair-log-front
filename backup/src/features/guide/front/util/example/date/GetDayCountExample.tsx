/**
 * 날짜 유틸 가이드의 getDayCount 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { DateRangePicker } from "@/components/common/form/Form";
import type { DateRangeValueType } from "@/components/common/form/Form";
import { getDayCount } from "@/utils/dateUtil";
// @guide-end

/**
 * 휴가 기간과 그 날 수를 그린다.
 */
export function GetDayCountExample() {
  // @guide-start
  const [period, setPeriod] = useState<DateRangeValueType>({
    start: "20261224",
    end: "20261226",
  });

  // 시작일과 종료일이 모두 있어야 셀 수 있음
  const isPeriodFilled = period.start !== "" && period.end !== "";
  const dayCnt = isPeriodFilled ? getDayCount(period.start, period.end) : 0;
  // @guide-end

  return (
    <div className="flex flex-col gap-2">
      {/* @guide-start */}
      <DateRangePicker
        name="period"
        label="휴가 기간"
        value={period}
        onChange={setPeriod}
      />

      <p className="text-sm">휴가 일수: {dayCnt}일</p>

      {/* @guide-end */}
    </div>
  );
}
