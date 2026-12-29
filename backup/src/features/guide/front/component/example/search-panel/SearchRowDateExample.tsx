/**
 * 조회 조건 가이드의 날짜·기간 칸 배치 예제를 정의한다.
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
  DatePicker,
  DateRangePicker,
  Input,
  Select,
} from "@/components/common/form/Form";
import type {
  DateRangeValueType,
  OptionType,
} from "@/components/common/form/Form";
import { toast } from "@/components/common/toast/Toast";

/** 주문 목록의 조회 조건 */
type OrderFilterType = {
  /** 주문일 기간 */
  orderDt: DateRangeValueType;

  /** 주문자 이름 */
  orderUserNm: string;

  /** 결제일 기간 */
  payDt: DateRangeValueType;

  /** 배송 예정일 */
  deliveryDt: string;

  /** 주문 상태 코드. 비면 전체 */
  orderStatusCd: string;
};

/** 조회 조건의 처음 값 */
const INITIAL_ORDER_FILTER: OrderFilterType = {
  orderDt: { start: "20261201", end: "20261214" },
  orderUserNm: "",
  payDt: { start: "", end: "" },
  deliveryDt: "",
  orderStatusCd: "",
};

/** 주문 상태 선택지 */
const ORDER_STATUS_OPTION_LIST: OptionType[] = [
  { value: "ORDER", label: "주문" },
  { value: "PAY", label: "결제 완료" },
  { value: "DELIVERY", label: "배송 중" },
];
// @guide-end

/**
 * 기간은 기본 2칸, 날짜는 1칸에 입력값 폭으로 놓고, full을 준 기간은 남은 칸을 채우는 조회 조건을 그린다.
 */
export function SearchRowDateExample() {
  // @guide-start
  const [filter, setFilter] = useState<OrderFilterType>(INITIAL_ORDER_FILTER);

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
    setFilter(INITIAL_ORDER_FILTER);
  }
  // @guide-end

  return (
    // @guide-start
    <SearchPanel onSearch={handleSearch} onReset={handleReset}>
      <SearchBasic>
        {/* 기간은 기본 2칸. 입력칸은 날짜 두 개가 들어가는 폭 */}
        <SearchRow>
          <DateRangePicker
            name="orderDt"
            label="주문일"
            value={filter.orderDt}
            onChange={(orderDt) => setFilter({ ...filter, orderDt })}
          />
          <Input
            name="orderUserNm"
            label="주문자"
            value={filter.orderUserNm}
            onChange={(orderUserNm) => setFilter({ ...filter, orderUserNm })}
          />
        </SearchRow>
      </SearchBasic>

      <SearchDetail>
        {/* 날짜는 1칸. 입력칸은 날짜 하나가 들어가는 폭 */}
        <SearchRow>
          <DatePicker
            name="deliveryDt"
            label="배송 예정일"
            value={filter.deliveryDt}
            onChange={(deliveryDt) => setFilter({ ...filter, deliveryDt })}
          />
          <Select
            name="orderStatusCd"
            label="주문 상태"
            placeholder="전체"
            options={ORDER_STATUS_OPTION_LIST}
            value={filter.orderStatusCd}
            onChange={(orderStatusCd) =>
              setFilter({ ...filter, orderStatusCd })
            }
          />
        </SearchRow>

        {/* full: 남은 칸을 모두 차지하고 입력칸도 칸을 채움 */}
        <SearchRow>
          <DateRangePicker
            name="payDt"
            label="결제일"
            full
            value={filter.payDt}
            onChange={(payDt) => setFilter({ ...filter, payDt })}
          />
        </SearchRow>
      </SearchDetail>
    </SearchPanel>
    // @guide-end
  );
}
