/**
 * 형식 유틸 가이드의 formatPhone 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { Input } from "@/components/common/form/Form";
import { formatPhone } from "@/utils/formatUtil";
// @guide-end

/**
 * 숫자만 있는 전화번호를 하이픈을 넣어 그린다.
 */
export function FormatPhoneExample() {
  // @guide-start
  const [telNo, setTelNo] = useState("0212345678");
  // @guide-end

  return (
    <div className="flex max-w-md flex-col gap-2">
      <Input
        name="telNo"
        label="API가 준 전화번호"
        value={telNo}
        onChange={setTelNo}
      />

      {/* @guide-start */}
      <p className="text-sm">대표 전화: {formatPhone(telNo)}</p>

      {/* @guide-end */}
    </div>
  );
}
