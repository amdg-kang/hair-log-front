/**
 * 조회 조건 가이드의 상세 조건(SearchDetail) 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import {
  SearchBasic,
  SearchDetail,
  SearchPanel,
  SearchRow,
} from "@/components/common/SearchPanel";
import {
  Checkbox,
  DateRangePicker,
  Input,
  Select,
} from "@/components/common/form/Form";
import type {
  DateRangeValueType,
  OptionType,
} from "@/components/common/form/Form";
import { toast } from "@/components/common/toast/Toast";

/** 사용자 목록의 조회 조건 */
type UserFilterType = {
  /** 이름 */
  userNm: string;

  /** 상태 코드. 비면 전체 */
  statusCd: string;

  /** 가입일 기간 */
  regDt: DateRangeValueType;

  /** 부서 코드. 비면 전체 */
  deptCd: string;

  /** 등급 코드 목록. 비면 전체 */
  gradeCdList: string[];
};

/** 조회 조건의 처음 값 */
const INITIAL_USER_FILTER: UserFilterType = {
  userNm: "",
  statusCd: "",
  regDt: { start: "", end: "" },
  deptCd: "",
  gradeCdList: [],
};

/** 상태 선택지 */
const STATUS_OPTION_LIST: OptionType[] = [
  { value: "ACTIVE", label: "활성" },
  { value: "DORMANT", label: "휴면" },
  { value: "BANNED", label: "정지" },
];

/** 부서 선택지 */
const DEPT_OPTION_LIST: OptionType[] = [
  { value: "D1", label: "경영지원팀" },
  { value: "D2", label: "개발팀" },
  { value: "D3", label: "고객지원팀" },
];

/** 등급 선택지 */
const GRADE_OPTION_LIST: OptionType[] = [
  { value: "VIP", label: "VIP" },
  { value: "GOLD", label: "골드" },
  { value: "SILVER", label: "실버" },
];
// @guide-end

/**
 * 늘 보이는 기본 조건과, 상세 조건 버튼으로 펼치는 상세 조건을 그린다.
 */
export function SearchPanelDetailExample() {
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

      <SearchDetail>
        <SearchRow>
          <DateRangePicker
            name="regDt"
            label="가입일"
            value={filter.regDt}
            onChange={(regDt) => setFilter({ ...filter, regDt })}
          />
          <Select
            name="deptCd"
            label="부서"
            placeholder="전체"
            options={DEPT_OPTION_LIST}
            value={filter.deptCd}
            onChange={(deptCd) => setFilter({ ...filter, deptCd })}
          />
          <Checkbox
            name="gradeCdList"
            multiple
            label="등급"
            options={GRADE_OPTION_LIST}
            value={filter.gradeCdList}
            onChange={(gradeCdList) => setFilter({ ...filter, gradeCdList })}
          />
        </SearchRow>
      </SearchDetail>
    </SearchPanel>
    // @guide-end
  );
}
