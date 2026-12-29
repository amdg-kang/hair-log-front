/**
 * 조회 조건 가이드의 칸 수(SearchPanel cols·colsMO, SearchRow cols·colsMO) 예제를 정의한다.
 */
// @guide-start
import {
  SearchBasic,
  SearchPanel,
  SearchRow,
} from "@/components/common/SearchPanel";
import { Input } from "@/components/common/form/Form";
// @guide-end
import { toast } from "@/components/common/toast/Toast";

/**
 * 패널의 칸 수와, 한 줄만 다르게 나눈 칸 수를 그린다. 칸 수만 보여주는 예제라 입력은 읽기 전용이다.
 */
export function SearchPanelColsExample() {
  /**
   * 조회 버튼을 누르면 누른 것만 알린다.
   */
  function handleSearch() {
    toast("조회");
  }

  /**
   * 초기화 버튼을 누르면 누른 것만 알린다.
   */
  function handleReset() {
    toast("초기화");
  }

  return (
    // @guide-start
    <SearchPanel
      cols={5}
      colsMO={2}
      onSearch={handleSearch}
      onReset={handleReset}
    >
      <SearchBasic>
        {/* SearchPanel의 cols·colsMO대로 PC 5칸, 모바일 2칸. 첫 줄은 마지막 칸이 버튼이라 조건 4개 */}
        <SearchRow>
          <Input name="col1" label="1칸" value="" readOnly />
          <Input name="col2" label="1칸" value="" readOnly />
          <Input name="col3" label="1칸" value="" readOnly />
          <Input name="col4" label="1칸" value="" readOnly />
        </SearchRow>

        {/* 이 줄만 PC 2칸, 모바일 1칸 */}
        <SearchRow cols={2} colsMO={1}>
          <Input name="col5" label="1칸" value="" readOnly />
          <Input name="col6" label="1칸" value="" readOnly />
        </SearchRow>
      </SearchBasic>
    </SearchPanel>
    // @guide-end
  );
}
