/**
 * 날짜 입력 가이드의 조회 조건 기간 칸(기본 2칸, full) 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import {
  SearchBasic,
  SearchPanel,
  SearchRow,
} from "@/components/common/SearchPanel";
import { DateRangePicker, Input } from "@/components/common/form/Form";
import type { DateRangeValueType } from "@/components/common/form/Form";
// @guide-end
import { toast } from "@/components/common/toast/Toast";

/**
 * 기본 2칸인 기간과, full로 남은 칸을 채운 기간을 조회 조건 줄에 나란히 그린다.
 */
export function DateRangePickerFullExample() {
  // @guide-start
  const [regDt, setRegDt] = useState<DateRangeValueType>({
    start: "",
    end: "",
  });
  const [userNm, setUserNm] = useState("");
  const [payDt, setPayDt] = useState<DateRangeValueType>({
    start: "",
    end: "",
  });
  // @guide-end

  /**
   * 조회 버튼을 누르면 누른 것만 알린다.
   */
  function handleSearch() {
    toast("조회");
  }

  /**
   * 초기화 버튼을 누르면 조건을 비운다.
   */
  function handleReset() {
    setRegDt({ start: "", end: "" });
    setUserNm("");
    setPayDt({ start: "", end: "" });
  }

  return (
    <SearchPanel onSearch={handleSearch} onReset={handleReset}>
      {/* @guide-start */}
      <SearchBasic>
        {/* 기본: 2칸, 입력칸은 날짜 두 개가 들어가는 폭 */}
        <SearchRow>
          <DateRangePicker
            name="regDt"
            label="가입일"
            value={regDt}
            onChange={setRegDt}
          />
          <Input
            name="userNm"
            label="이름"
            value={userNm}
            onChange={setUserNm}
          />
        </SearchRow>

        {/* full: 남은 칸을 모두 차지하고 입력칸도 칸을 채움 */}
        <SearchRow>
          <DateRangePicker
            name="payDt"
            label="결제일"
            value={payDt}
            onChange={setPayDt}
            full
          />
        </SearchRow>
      </SearchBasic>

      {/* @guide-end */}
    </SearchPanel>
  );
}
