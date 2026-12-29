/**
 * 날짜 입력 가이드의 DatePicker 고를 수 있는 범위(min, max) 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { DatePicker } from "@/components/common/form/Form";
import { addMonths, today } from "@/utils/dateUtil";
// @guide-end

/**
 * 오늘부터 1개월 뒤까지만 고를 수 있는 예약일 입력을 그린다.
 */
export function DatePickerMinMaxExample() {
  // @guide-start
  const [rsvDt, setRsvDt] = useState("");
  const todayValue = today();
  // @guide-end

  return (
    // @guide-start
    <DatePicker
      name="rsvDt"
      label="예약일"
      help="오늘부터 1개월 뒤까지 고를 수 있습니다."
      min={todayValue}
      max={addMonths(todayValue, 1)}
      value={rsvDt}
      onChange={setRsvDt}
    />
    // @guide-end
  );
}
