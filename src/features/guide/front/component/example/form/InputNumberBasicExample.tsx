/**
 * 폼 입력 가이드의 숫자 입력(InputNumber) 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { InputNumber } from "@/components/common/form/Form";
// @guide-end

/**
 * 금액, 비율, 연도 입력과 지금 값을 그린다.
 */
export function InputNumberBasicExample() {
  // @guide-start
  const [amt, setAmt] = useState<number | null>(1234567);
  const [rate, setRate] = useState<number | null>(null);
  const [year, setYear] = useState<number | null>(2026);
  // @guide-end

  return (
    <div className="flex max-w-md flex-col gap-2">
      {/* @guide-start */}
      <InputNumber
        name="amt"
        label="금액"
        min={0}
        value={amt}
        onChange={setAmt}
      />

      <InputNumber
        name="rate"
        label="비율(%)"
        scale={2}
        min={0}
        max={100}
        value={rate}
        onChange={setRate}
      />

      <InputNumber
        name="year"
        label="연도"
        comma={false}
        scale={0}
        min={1900}
        max={2100}
        value={year}
        onChange={setYear}
      />

      {/* @guide-end */}
      <p className="text-sm text-text-muted">
        amt: {JSON.stringify(amt)} / rate: {JSON.stringify(rate)} / year:{" "}
        {JSON.stringify(year)}
      </p>
    </div>
  );
}
