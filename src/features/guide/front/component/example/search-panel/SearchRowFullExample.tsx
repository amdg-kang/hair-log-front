/**
 * 조회 조건 가이드의 칸 배치(full) 예제를 정의한다.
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
 * 한 줄에 놓을 수 있는 칸 배치를 모두 그린다. 칸 배치만 보여주는 예제라 입력은 읽기 전용이다.
 * 모바일에서도 `full`의 차이가 보이도록 모바일을 2칸으로 둔다.
 */
export function SearchRowFullExample() {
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
    <SearchPanel colsMO={2} onSearch={handleSearch} onReset={handleReset}>
      <SearchBasic>
        <SearchRow>
          <Input name="col1" label="1칸" value="" readOnly />
          <Input name="col2" label="1칸" value="" readOnly />
          <Input name="col3" label="1칸" value="" readOnly />
        </SearchRow>
        <SearchRow>
          <Input name="col4" label="1칸" value="" readOnly />
          <Input name="col5" label="full" value="" readOnly full />
        </SearchRow>
        <SearchRow>
          <Input name="col6" label="full" value="" readOnly full />
          <Input name="col7" label="1칸" value="" readOnly />
        </SearchRow>
        <SearchRow>
          <Input name="col8" label="full" value="" readOnly full />
        </SearchRow>
        <SearchRow>
          <Input name="col9" label="1칸" value="" readOnly />
        </SearchRow>
        <SearchRow>
          <Input name="col10" label="1칸" value="" readOnly />
          <Input name="col11" label="1칸" value="" readOnly />
        </SearchRow>
      </SearchBasic>
    </SearchPanel>
    // @guide-end
  );
}
