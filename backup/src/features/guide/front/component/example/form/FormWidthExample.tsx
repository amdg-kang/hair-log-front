/**
 * 폼 입력 가이드의 너비·높이·배치(width, height, className) 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { Input, Select, Textarea } from "@/components/common/form/Form";
import type { OptionType } from "@/components/common/form/Form";

/** 검색 대상 선택지 */
const SEARCH_TYPE_OPTION_LIST: OptionType[] = [
  { value: "NM", label: "이름" },
  { value: "EMAIL", label: "이메일" },
];
// @guide-end

/**
 * 너비를 정한 선택과 남은 자리를 채우는 입력을 한 줄에, 그 아래에 높이를 정한 여러 줄 입력을 그린다.
 */
export function FormWidthExample() {
  // @guide-start
  const [searchTypeCd, setSearchTypeCd] = useState("NM");
  const [keyword, setKeyword] = useState("");
  const [memo, setMemo] = useState("");
  // @guide-end

  return (
    // @guide-start
    <div className="flex max-w-xl flex-col gap-2">
      <div className="flex gap-2">
        <Select
          name="searchTypeCd"
          width={120}
          aria-label="검색 대상"
          options={SEARCH_TYPE_OPTION_LIST}
          value={searchTypeCd}
          onChange={setSearchTypeCd}
        />
        <Input
          name="keyword"
          className="flex-1"
          aria-label="검색어"
          placeholder="검색어"
          value={keyword}
          onChange={setKeyword}
        />
      </div>
      <Textarea
        name="memo"
        height={160}
        aria-label="메모"
        placeholder="메모"
        value={memo}
        onChange={setMemo}
      />
    </div>
    // @guide-end
  );
}
