/**
 * 폼 입력 가이드의 여러 줄 입력(Textarea) 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { Textarea } from "@/components/common/form/Form";
// @guide-end

/**
 * 세 줄 높이이고 글자 수를 보여주는 설명 입력을 그린다.
 */
export function TextareaBasicExample() {
  // @guide-start
  const [memo, setMemo] = useState("");
  // @guide-end

  return (
    <div className="flex max-w-md flex-col gap-2">
      {/* @guide-start */}
      <Textarea
        name="memo"
        label="설명"
        rows={3}
        max={300}
        placeholder="100자 이하로 입력합니다."
        value={memo}
        onChange={setMemo}
      />

      {/* @guide-end */}
    </div>
  );
}
