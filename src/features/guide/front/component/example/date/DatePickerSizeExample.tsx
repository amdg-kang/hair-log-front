/**
 * 날짜 입력 가이드의 DatePicker 크기(size)와 비활성(disabled) 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { DatePicker } from "@/components/common/form/Form";
// @guide-end

/**
 * 크기가 다른 날짜 입력과 막힌 날짜 입력을 나란히 그린다.
 */
export function DatePickerSizeExample() {
  // @guide-start
  const [startDt, setStartDt] = useState("20261201");
  // @guide-end

  return (
    // @guide-start
    <div className="flex flex-wrap items-end gap-3">
      <DatePicker
        name="startDt"
        size="xs"
        aria-label="xs 날짜"
        value={startDt}
        onChange={setStartDt}
      />
      <DatePicker
        name="startDt"
        size="sm"
        aria-label="sm 날짜"
        value={startDt}
        onChange={setStartDt}
      />
      <DatePicker
        name="startDt"
        size="md"
        aria-label="md 날짜"
        value={startDt}
        onChange={setStartDt}
      />
      <DatePicker
        name="startDt"
        size="lg"
        aria-label="lg 날짜"
        value={startDt}
        onChange={setStartDt}
      />
      <DatePicker
        name="startDt"
        size="xl"
        aria-label="xl 날짜"
        value={startDt}
        onChange={setStartDt}
      />
      <DatePicker
        name="startDt"
        disabled
        aria-label="막힌 날짜"
        value={startDt}
      />
    </div>
    // @guide-end
  );
}
