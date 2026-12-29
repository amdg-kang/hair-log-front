/**
 * 날짜 입력 가이드의 DateRangePicker 기본 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { DateRangePicker } from "@/components/common/form/Form";
import type { DateRangeValueType } from "@/components/common/form/Form";
// @guide-end

/**
 * 빠른 기간 칩이 있는 조회 기간 입력과, 넘어온 값을 그린다.
 */
export function DateRangePickerBasicExample() {
  // @guide-start
  const [period, setPeriod] = useState<DateRangeValueType>({
    start: "",
    end: "",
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
