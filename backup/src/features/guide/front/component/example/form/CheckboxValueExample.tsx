/**
 * 폼 입력 가이드의 체크박스(Checkbox) 값의 타입 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { Checkbox } from "@/components/common/form/Form";
import type { OptionType } from "@/components/common/form/Form";

/** 권한 선택지 */
const AUTH_OPTION_LIST: OptionType[] = [
  { value: "READ", label: "조회" },
  { value: "REGISTER", label: "등록" },
  { value: "UPDATE", label: "수정" },
  { value: "DELETE", label: "삭제" },
];
// @guide-end

/**
 * 체크 여부, 값 하나, 값 목록을 받는 체크박스와 지금 값을 그린다.
 */
export function CheckboxValueExample() {
  // @guide-start
  const [isAgreed, setIsAgreed] = useState(false);
  const [postTypeCd, setPostTypeCd] = useState<string | null>(null);
  const [authCdList, setAuthCdList] = useState<string[]>(["READ"]);
  // @guide-end

  return (
    <div className="flex flex-col gap-3">
      {/* @guide-start */}
      <Checkbox
        name="isAgreed"
        options={[{ label: "개인정보 수집에 동의" }]}
        value={isAgreed}
        onChange={setIsAgreed}
      />

      <Checkbox
        name="postTypeCd"
        options={[{ value: "NOTICE", label: "공지로 등록" }]}
        value={postTypeCd}
        onChange={setPostTypeCd}
      />

      <Checkbox
        multiple
        label="권한"
        name="authCdList"
        options={AUTH_OPTION_LIST}
        value={authCdList}
        onChange={setAuthCdList}
      />

      {/* @guide-end */}
      <p className="text-sm text-text-muted">
        isAgreed: {JSON.stringify(isAgreed)} / postTypeCd:{" "}
        {JSON.stringify(postTypeCd)} / authCdList: {JSON.stringify(authCdList)}
      </p>
    </div>
  );
}
