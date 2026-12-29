/**
 * 날짜 입력 가이드의 DateRangePicker 빠른 기간(quickList)과 최대 일수(maxDays) 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { DateRangePicker } from "@/components/common/form/Form";
import type {
  DateQuickType,
  DateRangeValueType,
} from "@/components/common/form/Form";

/** 조회 기간의 빠른 기간. 7일, 1개월 */
const PERIOD_QUICK_LIST: DateQuickType[] = [
  { count: 7, unit: "D" },
  { count: 1, unit: "M" },
];
// @guide-end

/**
 * 빠른 기간을 바꾸고 31일까지만 고를 수 있는 조회 기간 입력을 그린다.
 */
export function DateRangePickerQuickExample() {
  // @guide-start
  const [period, setPeriod] = useState<DateRangeValueType>({
    start: "",
    end: "",
  });
  // @guide-end

  return (
    // @guide-start
    <DateRangePicker
      name="period"
      label="조회 기간"
      maxDays={31}
      quickList={PERIOD_QUICK_LIST}
      value={period}
      onChange={setPeriod}
    />
    // @guide-end
  );
}
