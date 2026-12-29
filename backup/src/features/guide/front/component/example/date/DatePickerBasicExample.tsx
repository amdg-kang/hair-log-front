/**
 * 날짜 입력 가이드의 DatePicker 기본 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { DatePicker } from "@/components/common/form/Form";
// @guide-end

/**
 * 방문일을 고르는 날짜 입력과, 넘어온 값을 그린다.
 */
export function DatePickerBasicExample() {
  // @guide-start
  const [visitDt, setVisitDt] = useState("");
  // @guide-end

  return (
    <div className="flex flex-col gap-2">
      {/* @guide-start */}
      <DatePicker
        name="visitDt"
        label="방문일"
        value={visitDt}
        onChange={setVisitDt}
      />

      {/* @guide-end */}
      <p className="text-sm text-text-muted">
        값: <code>{JSON.stringify(visitDt)}</code>
      </p>
    </div>
  );
}
