/**
 * 폼 입력 가이드의 글자 입력(Input) 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { Input } from "@/components/common/form/Form";
// @guide-end

/**
 * 이름 입력과 검색어 입력을 그린다.
 */
export function InputBasicExample() {
  // @guide-start
  const [userNm, setUserNm] = useState("");
  const [keyword, setKeyword] = useState("");
  // @guide-end

  return (
    <div className="flex max-w-md flex-col gap-2">
      {/* @guide-start */}
      <Input
        name="userNm"
        label="이름"
        placeholder="홍길동"
        value={userNm}
        onChange={setUserNm}
      />

      <Input
        name="keyword"
        type="search"
        icon="search"
        placeholder="이름, 이메일로 검색"
        value={keyword}
        onChange={setKeyword}
      />

      {/* @guide-end */}
    </div>
  );
}
