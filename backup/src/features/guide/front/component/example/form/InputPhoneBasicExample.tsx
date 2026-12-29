/**
 * 폼 입력 가이드의 전화번호 입력(InputPhone) 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { InputPhone } from "@/components/common/form/Form";
// @guide-end

/**
 * 휴대전화와 팩스 번호 입력, 지금 값을 그린다.
 */
export function InputPhoneBasicExample() {
  // @guide-start
  const [telNo, setTelNo] = useState("01012345678");
  const [faxNo, setFaxNo] = useState("0212345678");
  // @guide-end

  return (
    <div className="flex max-w-md flex-col gap-2">
      {/* @guide-start */}
      <InputPhone
        name="telNo"
        label="연락처"
        placeholder="010-0000-0000"
        value={telNo}
        onChange={setTelNo}
      />

      <InputPhone name="faxNo" label="팩스" value={faxNo} onChange={setFaxNo} />

      {/* @guide-end */}
      <p className="text-sm text-text-muted">
        telNo: {JSON.stringify(telNo)} / faxNo: {JSON.stringify(faxNo)}
      </p>
    </div>
  );
}
