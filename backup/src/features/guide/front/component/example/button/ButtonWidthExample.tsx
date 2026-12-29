/**
 * Button 가이드의 너비·높이(width, height) 예제를 정의한다.
 */
// @guide-start
import { Button, ButtonGroup } from "@/components/common/Button";
// @guide-end

/**
 * 너비와 높이를 직접 정한 버튼을 그린다.
 */
export function ButtonWidthExample() {
  return (
    // @guide-start
    <ButtonGroup>
      <Button width={120}>너비 120</Button>
      <Button width="40%">너비 40%</Button>
      <Button height={48}>높이 48</Button>
    </ButtonGroup>
    // @guide-end
  );
}
