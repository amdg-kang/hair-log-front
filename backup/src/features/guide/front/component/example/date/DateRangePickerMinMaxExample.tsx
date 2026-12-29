/**
 * 날짜 입력 가이드의 DateRangePicker 고를 수 있는 범위(min, max) 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { DateRangePicker } from "@/components/common/form/Form";
import type { DateRangeValueType } from "@/components/common/form/Form";
import { addMonths, today } from "@/utils/dateUtil";
// @guide-end

/**
 * 1년 전부터 오늘까지만 고를 수 있는 조회 기간 입력을 그린다.
 */
export function DateRangePickerMinMaxExample() {
  // @guide-start
  const [period, setPeriod] = useState<DateRangeValueType>({
    start: "",
    end: "",
  });
  const todayValue = today();
  // @guide-end

  return (
    // @guide-start
    <DateRangePicker
      name="period"
      label="조회 기간"
      help="1년 전부터 오늘까지 조회할 수 있습니다."
      min={addMonths(todayValue, -12)}
      max={todayValue}
      value={period}
      onChange={setPeriod}
    />
    // @guide-end
  );
}
