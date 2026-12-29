/**
 * 조회 조건 가이드의 검사(SearchPanel ref, validateForm, 입력의 required·maxDays·error) 예제를 정의한다.
 */
// @guide-start
import { useRef, useState } from "react";
import {
  SearchBasic,
  SearchPanel,
  SearchRow,
} from "@/components/common/SearchPanel";
import {
  DateRangePicker,
  Input,
  validateForm,
} from "@/components/common/form/Form";
import type {
  DateRangeValueType,
  FormErrorType,
  FormHandleType,
} from "@/components/common/form/Form";
import { toast } from "@/components/common/toast/Toast";

/** 주문 목록의 조회 조건 */
type OrderFilterType = {
  /** 주문일 기간 */
  orderDt: DateRangeValueType;

  /** 주문자 이름 */
  orderUserNm: string;
};

/** 조회 조건의 처음 값. 직접 쳐서 순서가 바뀐 기간 */
const INITIAL_ORDER_FILTER: OrderFilterType = {
  orderDt: { start: "20261220", end: "20261210" },
  orderUserNm: "",
};
// @guide-end

/**
 * 조회할 때 공통 검사로 기간의 순서와 최대 일수를 검사하는 조회 조건을 그린다.
 */
export function SearchPanelErrorExample() {
  // @guide-start
  const searchRef = useRef<FormHandleType>(null);
  const [filter, setFilter] = useState<OrderFilterType>(INITIAL_ORDER_FILTER);
  const [filterError, setFilterError] = useState<FormErrorType>({});

  /**
   * 조건 값이 바뀌면 값을 넣고, 고친 칸의 오류를 지운다. 검사는 하지 않는다.
   *
   * @param name 바뀐 입력의 `name`
   * @param value 바뀐 값
   */
  function handleChangeFilter(name: string, value: unknown) {
    setFilter({ ...filter, [name]: value });
    setFilterError({ ...filterError, [name]: "" });
  }

  /**
   * 조회 버튼이나 Enter를 누르면 조건을 검사하고, 오류가 없으면 목록을 다시 받는다.
   */
  function handleSearch() {
    // 공통 검사. 주문일의 빈 날짜·순서·최대 일수를 검사함
    const error = validateForm(searchRef);
    setFilterError(error);

    // 오류가 하나라도 있으면 조회하지 않음. 첫 번째 오류 칸으로는 입력이 알아서 옮겨 감
    if (Object.values(error).some(Boolean)) return;

    toast(`조회: ${JSON.stringify(filter)}`);
  }

  /**
   * 초기화 버튼을 누르면 조건을 처음 값으로 되돌리고 오류를 지운다. 조회는 하지 않는다.
   */
  function handleReset() {
    setFilter(INITIAL_ORDER_FILTER);
    setFilterError({});
  }
  // @guide-end

  return (
    // @guide-start
    <SearchPanel
      ref={searchRef}
      onChange={handleChangeFilter}
      onSearch={handleSearch}
      onReset={handleReset}
    >
      <SearchBasic>
        <SearchRow>
          <DateRangePicker
            name="orderDt"
            label="주문일"
            required
            maxDays={31}
            value={filter.orderDt}
            error={filterError.orderDt}
          />
          <Input name="orderUserNm" label="주문자" value={filter.orderUserNm} />
        </SearchRow>
      </SearchBasic>
    </SearchPanel>
    // @guide-end
  );
}
