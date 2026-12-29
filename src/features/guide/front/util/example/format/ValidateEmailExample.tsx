/**
 * 형식 유틸 가이드의 validateEmail 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { Input } from "@/components/common/form/Form";
import { validateEmail } from "@/utils/formatUtil";
// @guide-end

/**
 * 쉼표로 나눈 받는 사람 이메일을 하나씩 확인해 오류 문구로 보여준다.
 */
export function ValidateEmailExample() {
  // @guide-start
  const [receiver, setReceiver] = useState("a@example.com, b@example");

  // 빈 칸은 빼고, 형식이 틀린 이메일만 모음
  const emailList = receiver
    .split(",")
    .map((email) => email.trim())
    .filter((email) => email !== "");
  const invalidEmailList = emailList.filter((email) => !validateEmail(email));

  // 틀린 이메일이 있을 때만 오류 문구를 보여줌
  const receiverError =
    invalidEmailList.length > 0
      ? `이메일 형식을 확인해 주세요: ${invalidEmailList.join(", ")}`
      : undefined;
  // @guide-end

  return (
    <div className="flex max-w-md flex-col gap-2">
      {/* @guide-start */}
      <Input
        name="receiver"
        label="받는 사람 (쉼표로 구분)"
        value={receiver}
        error={receiverError}
        onChange={setReceiver}
      />

      {/* @guide-end */}
    </div>
  );
}
