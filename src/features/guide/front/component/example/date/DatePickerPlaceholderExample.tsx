/**
 * 날짜 입력 가이드의 DatePicker 빈 값 글자(placeholder) 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { DatePicker } from "@/components/common/form/Form";
// @guide-end

/**
 * 비워 두면 무기한인 만료일 입력을 그린다.
 */
export function DatePickerPlaceholderExample() {
  // @guide-start
  const [expireDt, setExpireDt] = useState("");
  // @guide-end

  return (
    // @guide-start
    <DatePicker
      name="expireDt"
      label="만료일"
      placeholder="비우면 무기한"
      value={expireDt}
      onChange={setExpireDt}
    />
    // @guide-end
  );
}
