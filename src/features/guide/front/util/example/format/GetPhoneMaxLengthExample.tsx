/**
 * 형식 유틸 가이드의 getPhoneMaxLength 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { Input } from "@/components/common/form/Form";
import { getPhoneMaxLength } from "@/utils/formatUtil";
// @guide-end

/**
 * 친 전화번호의 최대 자릿수를 안내한다.
 */
export function GetPhoneMaxLengthExample() {
  // @guide-start
  const [telNo, setTelNo] = useState("010");

  /**
   * 전화번호를 치면 숫자만 남긴다.
   *
   * @param value 친 값
   */
  function handleChangeTelNo(value: string) {
    setTelNo(value.replace(/\D/g, ""));
  }

  const maxLength = getPhoneMaxLength(telNo);
  // @guide-end

  return (
    <div className="flex max-w-md flex-col gap-2">
      {/* @guide-start */}
      <Input
        name="telNo"
        label="전화번호 (숫자만)"
        value={telNo}
        onChange={handleChangeTelNo}
      />

      <p className="text-sm">
        {telNo.length} / {maxLength}자리
      </p>

      {/* @guide-end */}
    </div>
  );
}
