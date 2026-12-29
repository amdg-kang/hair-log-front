/**
 * 폼 입력 가이드의 선택지 묶기(Field group) 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { Checkbox, Field } from "@/components/common/form/Form";
// @guide-end

/**
 * 켜고 끄는 체크박스 두 개를 라벨 하나로 묶은 수신 동의 입력을 그린다.
 */
export function FieldOptionGroupExample() {
  // @guide-start
  const [isEmailAgreed, setIsEmailAgreed] = useState(false);
  const [isSmsAgreed, setIsSmsAgreed] = useState(false);
  // @guide-end

  return (
    // @guide-start
    <Field label="광고 수신 동의" group>
      <div className="flex gap-6">
        <Checkbox
          name="isEmailAgreed"
          options={[{ label: "이메일" }]}
          value={isEmailAgreed}
          onChange={setIsEmailAgreed}
        />
        <Checkbox
          name="isSmsAgreed"
          options={[{ label: "문자" }]}
          value={isSmsAgreed}
          onChange={setIsSmsAgreed}
        />
      </div>
    </Field>
    // @guide-end
  );
}
