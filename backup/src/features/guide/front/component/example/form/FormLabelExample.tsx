/**
 * 폼 입력 가이드의 라벨·필수·도움말·오류(label, required, help, error) 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { Input } from "@/components/common/form/Form";
// @guide-end

/**
 * 라벨과 도움말이 있는 입력, 오류가 있는 입력, 라벨 없이 오류가 있는 입력을 그린다.
 */
export function FormLabelExample() {
  // @guide-start
  const [userNm, setUserNm] = useState("");
  const [email, setEmail] = useState("hong@");
  const [keyword, setKeyword] = useState("");
  // @guide-end

  return (
    <div className="flex max-w-md flex-col gap-2">
      {/* @guide-start */}
      <Input
        name="userNm"
        label="이름"
        required
        help={"실명으로 입력합니다.\n외국인은 여권의 영문 이름을 씁니다."}
        value={userNm}
        onChange={setUserNm}
      />

      <Input
        name="email"
        label="이메일"
        type="email"
        required
        error="이메일 형식을 확인해 주세요. 예) name@example.com"
        value={email}
        onChange={setEmail}
      />

      <Input
        name="keyword"
        placeholder="라벨 없는 검색어"
        error="검색어는 2자 이상 입력해 주세요. 한 글자로는 너무 많은 결과가 나와 조회할 수 없습니다."
        value={keyword}
        onChange={setKeyword}
      />

      {/* @guide-end */}
    </div>
  );
}
