/**
 * 날짜 입력 가이드의 DateRangePicker 달 수(months)와 빠른 기간 숨기기(quick) 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { DateRangePicker } from "@/components/common/form/Form";
import type { DateRangeValueType } from "@/components/common/form/Form";
// @guide-end

/**
 * 두 달을 보여주는 조회 기간 입력과, 빠른 기간 없이 석 달을 보여주는 계약 기간 입력을 그린다.
 */
export function DateRangePickerMonthsExample() {
  // @guide-start
  const [searchPeriod, setSearchPeriod] = useState<DateRangeValueType>({
    start: "",
    end: "",
  });
  const [contractPeriod, setContractPeriod] = useState<DateRangeValueType>({
    start: "",
    end: "",
  });
  // @guide-end

  return (
    <div className="flex flex-col gap-4">
      {/* @guide-start */}
      <DateRangePicker
        name="searchPeriod"
        label="조회 기간 (months 2)"
        months={2}
        value={searchPeriod}
        onChange={setSearchPeriod}
      />

      <DateRangePicker
        name="contractPeriod"
        label="계약 기간 (months 3)"
        quick={false}
        months={3}
        value={contractPeriod}
        onChange={setContractPeriod}
      />

      {/* @guide-end */}
    </div>
  );
}
