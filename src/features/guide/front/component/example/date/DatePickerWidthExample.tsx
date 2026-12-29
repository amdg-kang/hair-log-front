/**
 * 날짜 입력 가이드의 너비·높이·배치(width, height, className) 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { DatePicker, DateRangePicker } from "@/components/common/form/Form";
import type { DateRangeValueType } from "@/components/common/form/Form";
// @guide-end

/**
 * 너비를 정한 날짜 입력, 남은 자리를 채우는 기간 입력, 높이를 정한 날짜 입력을 그린다.
 */
export function DatePickerWidthExample() {
  // @guide-start
  const [baseDt, setBaseDt] = useState("");
  const [period, setPeriod] = useState<DateRangeValueType>({
    start: "",
    end: "",
  });
  const [visitDt, setVisitDt] = useState("");
  // @guide-end

  return (
    // @guide-start
    <div className="flex max-w-2xl flex-col gap-2">
      <div className="flex gap-2">
        <DatePicker
          name="baseDt"
          label="기준일"
          width={160}
          value={baseDt}
          onChange={setBaseDt}
        />
        <DateRangePicker
          name="period"
          label="조회 기간"
          className="flex-1"
          value={period}
          onChange={setPeriod}
        />
      </div>
      <DatePicker
        name="visitDt"
        label="방문일"
        height={52}
        value={visitDt}
        onChange={setVisitDt}
      />
    </div>
    // @guide-end
  );
}
