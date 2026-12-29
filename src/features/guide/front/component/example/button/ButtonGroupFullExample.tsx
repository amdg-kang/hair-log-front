/**
 * Button 가이드의 묶음 꽉 채우기(ButtonGroup full) 예제를 정의한다.
 */
// @guide-start
import { Button, ButtonGroup } from "@/components/common/Button";
// @guide-end

/**
 * 버튼들이 같은 너비로 줄을 채우는 묶음을 그린다.
 */
export function ButtonGroupFullExample() {
  return (
    // @guide-start
    <ButtonGroup full>
      <Button action="cancel">취소</Button>
      <Button action="save">저장</Button>
    </ButtonGroup>
    // @guide-end
  );
}
