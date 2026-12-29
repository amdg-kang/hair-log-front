/**
 * 날짜 유틸 가이드의 validateDate 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { Input } from "@/components/common/form/Form";
import { validateDate } from "@/utils/dateUtil";
// @guide-end

/**
 * 직접 친 숫자가 있는 날짜인지 확인해 오류 문구로 보여준다.
 */
export function ValidateDateExample() {
  // @guide-start
  const [birthday, setBirthday] = useState("20260230");

  /**
   * 생일을 치면 숫자 8자리까지만 받는다.
   *
   * @param value 친 값
   */
  function handleChangeBirthday(value: string) {
    setBirthday(value.replace(/\D/g, "").slice(0, 8));
  }

  // 비어 있으면 아직 확인할 값이 없음
  const isInvalid = birthday !== "" && !validateDate(birthday);
  // @guide-end

  return (
    <div className="flex max-w-md flex-col gap-2">
      {/* @guide-start */}
      <Input
        name="birthday"
        label="생일 (숫자 8자리)"
        value={birthday}
        error={isInvalid ? "없는 날짜입니다." : undefined}
        onChange={handleChangeBirthday}
      />

      {/* @guide-end */}
      <p className="text-sm text-text-muted">
        validateDate: <code>{JSON.stringify(validateDate(birthday))}</code>
      </p>
    </div>
  );
}
