/**
 * Tooltip 가이드의 맞추는 쪽(align, arrowPosition, arrow) 예제를 정의한다.
 */
// @guide-start
import { Button, ButtonGroup } from "@/components/common/Button";
import { Tooltip } from "@/components/common/Tooltip";
// @guide-end

/**
 * 넓은 버튼에 맞추는 쪽과 꼭지 자리가 다른 툴팁을 그린다.
 */
export function TooltipAlignExample() {
  return (
    // @guide-start
    <ButtonGroup>
      <Tooltip align="left" content="왼쪽 맞춤">
        <Button width={180}>align left</Button>
      </Tooltip>
      <Tooltip align="center" content="가운데 맞춤">
        <Button width={180}>align center</Button>
      </Tooltip>
      <Tooltip align="right" content="오른쪽 맞춤">
        <Button width={180}>align right</Button>
      </Tooltip>
      <Tooltip align="center" arrowPosition="left" content="꼭지만 왼쪽">
        <Button width={180}>arrowPosition left</Button>
      </Tooltip>
      <Tooltip align="left" arrowPosition="center" content="꼭지만 가운데">
        <Button width={180}>arrowPosition center</Button>
      </Tooltip>
      <Tooltip align="center" arrowPosition="right" content="꼭지만 오른쪽">
        <Button width={180}>arrowPosition right</Button>
      </Tooltip>
      <Tooltip arrow={false} content="꼭지 없이 표시합니다.">
        <Button width={180}>arrow false</Button>
      </Tooltip>
    </ButtonGroup>
    // @guide-end
  );
}
