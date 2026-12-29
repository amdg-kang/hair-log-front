/**
 * Button 가이드의 PC 입력 화면 아래 버튼 예제를 정의한다.
 */
// @guide-start
import { Button, ButtonGroup } from "@/components/common/Button";
// @guide-end

/**
 * PC 입력 화면 아래의 취소·저장 버튼을 오른쪽에 모아 그린다.
 */
export function ButtonFormFooterExamplePC() {
  return (
    // @guide-start
    <ButtonGroup align="right">
      <Button action="cancel">취소</Button>
      <Button action="save">저장</Button>
    </ButtonGroup>
    // @guide-end
  );
}
