/**
 * 조회 조건 가이드의 기본 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import {
  SearchBasic,
  SearchPanel,
  SearchRow,
} from "@/components/common/SearchPanel";
import { Input, Select } from "@/components/common/form/Form";
import type { OptionType } from "@/components/common/form/Form";
import { toast } from "@/components/common/toast/Toast";

/** 사용자 목록의 조회 조건 */
type UserFilterType = {
  /** 이름 */
  userNm: string;

  /** 부서 이름 */
  deptNm: string;

  /** 상태 코드. 비면 전체 */
  statusCd: string;
};

/** 조회 조건의 처음 값 */
const INITIAL_USER_FILTER: UserFilterType = {
  userNm: "",
  deptNm: "",
  statusCd: "",
};

/** 상태 선택지 */
const STATUS_OPTION_LIST: OptionType[] = [
  { value: "ACTIVE", label: "활성" },
  { value: "DORMANT", label: "휴면" },
  { value: "BANNED", label: "정지" },
];
// @guide-end

/**
 * 기본 조건 한 줄(1칸씩 3개)과 조회·초기화 버튼을 그린다.
 */
export function SearchPanelBasicExample() {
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
          <Input
            name="userNm"
            label="이름"
            value={filter.userNm}
            onChange={(userNm) => setFilter({ ...filter, userNm })}
          />
          <Input
            name="deptNm"
            label="부서"
            value={filter.deptNm}
            onChange={(deptNm) => setFilter({ ...filter, deptNm })}
          />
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
