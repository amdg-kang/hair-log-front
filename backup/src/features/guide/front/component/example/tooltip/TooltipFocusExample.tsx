/**
 * Tooltip 가이드의 입력 안내(trigger="focus") 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { Tooltip } from "@/components/common/Tooltip";
import { Input } from "@/components/common/form/Form";
// @guide-end

/**
 * 입력칸에 포커스가 있는 동안 안내가 뜨는 입력을 그린다.
 */
export function TooltipFocusExample() {
  // @guide-start
  const [email, setEmail] = useState("");
  // @guide-end

  return (
    // @guide-start
    <Tooltip trigger="focus" content="회사 이메일을 입력하세요.">
      <Input
        name="email"
        value={email}
        onChange={setEmail}
        placeholder="이메일"
        width={280}
      />
    </Tooltip>
    // @guide-end
  );
}
