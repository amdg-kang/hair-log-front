/**
 * Button 가이드의 비활성(disabled) 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { Button, ButtonGroup } from "@/components/common/Button";
// @guide-end

/**
 * 고른 행이 있을 때만 누를 수 있는 삭제 버튼을 그린다.
 */
export function ButtonDisabledExample() {
  // @guide-start
  const [selectedCnt, setSelectedCnt] = useState(0);

  /**
   * 행 선택 버튼을 누르면 고른 행 수를 하나 늘린다.
   */
  function handleSelect() {
    setSelectedCnt(selectedCnt + 1);
  }
  // @guide-end

  return (
    // @guide-start
    <ButtonGroup>
      <Button icon="plus" onClick={handleSelect}>
        행 선택 ({selectedCnt})
      </Button>
      <Button action="delete" disabled={selectedCnt === 0}>
        선택 삭제
      </Button>
    </ButtonGroup>
    // @guide-end
  );
}
