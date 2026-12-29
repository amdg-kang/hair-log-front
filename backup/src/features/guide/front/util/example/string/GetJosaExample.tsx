/**
 * 문자열 유틸 가이드의 getJosa 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { Input } from "@/components/common/form/Form";
import { getJosa } from "@/utils/stringUtil";
// @guide-end

/**
 * 친 이름 뒤에 조사를 붙인 안내 문구를 그린다.
 */
export function GetJosaExample() {
  // @guide-start
  const [label, setLabel] = useState("연락처");
  // @guide-end

  return (
    <div className="flex max-w-md flex-col gap-2">
      <Input name="label" label="항목 이름" value={label} onChange={setLabel} />

      {/* @guide-start */}
      <ul className="flex flex-col gap-1 text-sm">
        <li>
          {label}
          {getJosa(label, "을")} 입력해 주세요.
        </li>
        <li>
          {label}
          {getJosa(label, "은")} 10자 이하로 입력해 주세요.
        </li>
        <li>
          {label}
          {getJosa(label, "이")} 맞지 않습니다.
        </li>
        <li>
          {label}
          {getJosa(label, "과")} 이름을 함께 입력해 주세요.
        </li>
      </ul>

      {/* @guide-end */}
    </div>
  );
}
