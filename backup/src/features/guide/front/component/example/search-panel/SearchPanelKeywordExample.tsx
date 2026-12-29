/**
 * 조회 조건 가이드의 검색어 종류(Field로 묶기) 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import {
  SearchBasic,
  SearchPanel,
  SearchRow,
} from "@/components/common/SearchPanel";
import { Field, Input, Select } from "@/components/common/form/Form";
import type { OptionType } from "@/components/common/form/Form";
import { toast } from "@/components/common/toast/Toast";

/** 사용자 목록의 조회 조건 */
type UserFilterType = {
  /** 검색어 종류. 검색어를 어느 항목에서 찾을지 */
  keywordType: string;

  /** 검색어 */
  keyword: string;

  /** 상태 코드. 비면 전체 */
  statusCd: string;
};

/** 조회 조건의 처음 값 */
const INITIAL_USER_FILTER: UserFilterType = {
  keywordType: "userNm",
  keyword: "",
  statusCd: "",
};

/** 검색어 종류 선택지 */
const KEYWORD_TYPE_OPTION_LIST: OptionType[] = [
  { value: "userNm", label: "이름" },
  { value: "email", label: "이메일" },
  { value: "deptNm", label: "부서" },
];

/** 상태 선택지 */
const STATUS_OPTION_LIST: OptionType[] = [
  { value: "ACTIVE", label: "활성" },
  { value: "DORMANT", label: "휴면" },
  { value: "BANNED", label: "정지" },
];
// @guide-end

/**
 * 검색어 종류와 검색어를 라벨 하나로 묶은 조건을 그린다.
 */
export function SearchPanelKeywordExample() {
  // @guide-start
  const [filter, setFilter] = useState<UserFilterType>(INITIAL_USER_FILTER);

  /**
   * 조회 버튼이나 Enter를 누르면 지금 조건으로 목록을 다시 받는다.
   */
  function handleSearch() {
    toast(`조회: ${JSON.stringify(filter)}`);
  }

  /**
   * 초기화 버튼을 누르면 조건만 처음 값으로 되돌린다. 조회는 하지 않는다.
   */
  function handleReset() {
    setFilter(INITIAL_USER_FILTER);
  }
  // @guide-end

  return (
    // @guide-start
    <SearchPanel onSearch={handleSearch} onReset={handleReset}>
      <SearchBasic>
        <SearchRow>
          {/* 입력 여러 개는 Field로 묶어 라벨 하나를 닮. 안의 입력에는 라벨을 주지 않음 */}
          <Field label="검색어" full>
            <div className="flex gap-2">
              <Select
                name="keywordType"
                aria-label="검색어 종류"
                options={KEYWORD_TYPE_OPTION_LIST}
                value={filter.keywordType}
                onChange={(keywordType) =>
                  setFilter({ ...filter, keywordType })
                }
                width={120}
              />
              <Input
                name="keyword"
                aria-label="검색어"
                value={filter.keyword}
                onChange={(keyword) => setFilter({ ...filter, keyword })}
                className="flex-1"
              />
            </div>
          </Field>

          <Select
            name="statusCd"
            label="상태"
            placeholder="전체"
            options={STATUS_OPTION_LIST}
            value={filter.statusCd}
            onChange={(statusCd) => setFilter({ ...filter, statusCd })}
          />
        </SearchRow>
      </SearchBasic>
    </SearchPanel>
    // @guide-end
  );
}
