/**
 * 날짜 유틸 가이드의 addDays 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { DatePicker, InputNumber } from "@/components/common/form/Form";
import { addDays, formatDate } from "@/utils/dateUtil";
// @guide-end

/**
 * 기준일에 날 수를 더한 날짜를 그린다.
 */
export function AddDaysExample() {
  // @guide-start
  const [baseDt, setBaseDt] = useState("20261231");
  const [dayCnt, setDayCnt] = useState<number | null>(1);

  // 기준일이나 날 수가 비어 있으면 계산할 수 없음
  const resultDt = baseDt && dayCnt !== null ? addDays(baseDt, dayCnt) : "";
  // @guide-end

  return (
    <div className="flex max-w-md flex-col gap-2">
      {/* @guide-start */}
      <DatePicker
        name="baseDt"
        label="기준일"
        value={baseDt}
        onChange={setBaseDt}
      />

      <InputNumber
        name="dayCnt"
        label="더할 날 수"
        scale={0}
        value={dayCnt}
        onChange={setDayCnt}
      />

      <p className="text-sm">결과: {formatDate(resultDt)}</p>

      {/* @guide-end */}
      <p className="text-sm text-text-muted">
        resultDt: <code>{JSON.stringify(resultDt)}</code>
      </p>
    </div>
  );
}
