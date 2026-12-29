/**
 * 조회 조건 가이드의 배치(className) 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import {
  SearchBasic,
  SearchPanel,
  SearchRow,
} from "@/components/common/SearchPanel";
import { Input } from "@/components/common/form/Form";
import { toast } from "@/components/common/toast/Toast";
// @guide-end

/**
 * 아래 내용과 간격을 둔 조회 조건을 그린다. 아래 점선 상자는 예제용 틀이다.
 */
export function SearchPanelClassNameExample() {
  // @guide-start
  const [keyword, setKeyword] = useState("");

  /**
   * 조회 버튼이나 Enter를 누르면 지금 조건으로 목록을 다시 받는다.
   */
  function handleSearch() {
    toast(`조회: ${keyword}`);
  }

  /**
   * 초기화 버튼을 누르면 조건만 처음 값으로 되돌린다. 조회는 하지 않는다.
   */
  function handleReset() {
    setKeyword("");
  }
  // @guide-end

  return (
    <div>
      {/* @guide-start */}
      <SearchPanel
        onSearch={handleSearch}
        onReset={handleReset}
        className="mb-5"
      >
        <SearchBasic>
          <SearchRow>
            <Input
              name="keyword"
              label="검색어"
              value={keyword}
              onChange={setKeyword}
            />
          </SearchRow>
        </SearchBasic>
      </SearchPanel>

      {/* @guide-end */}
      <div className="rounded-xl border border-dashed border-border-strong p-6 text-center text-sm text-text-subtle">
        목록 자리
      </div>
    </div>
  );
}
