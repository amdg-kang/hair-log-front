/**
 * 폼 입력 가이드의 비밀번호 입력(InputPassword) 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { InputPassword } from "@/components/common/form/Form";
// @guide-end

/**
 * 현재 비밀번호와, 눈 버튼이 있는 새 비밀번호 입력을 그린다.
 */
export function InputPasswordRevealExample() {
  // @guide-start
  const [currentPwd, setCurrentPwd] = useState("");
  const [newPwd, setNewPwd] = useState("");
  // @guide-end

  return (
    <div className="flex max-w-md flex-col gap-2">
      {/* @guide-start */}
      <InputPassword
        name="currentPwd"
        label="현재 비밀번호"
        autoComplete="current-password"
        value={currentPwd}
        onChange={setCurrentPwd}
      />

      <InputPassword
        name="newPwd"
        label="새 비밀번호"
        revealButton
        autoComplete="new-password"
        value={newPwd}
        onChange={setNewPwd}
      />

      {/* @guide-end */}
    </div>
  );
}
