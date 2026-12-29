/**
 * Tooltip 가이드의 위치(position) 예제를 정의한다.
 */
// @guide-start
import { Button, ButtonGroup } from "@/components/common/Button";
import { Tooltip } from "@/components/common/Tooltip";
// @guide-end

/**
 * 위, 아래, 왼쪽, 오른쪽에 뜨는 툴팁과 마우스를 따라가는 툴팁을 그린다.
 */
export function TooltipPositionExample() {
  return (
    // @guide-start
    <ButtonGroup align="center">
      <Tooltip position="top" content="위에 표시합니다.">
        <Button>top</Button>
      </Tooltip>
      <Tooltip position="bottom" content="아래에 표시합니다.">
        <Button>bottom</Button>
      </Tooltip>
      <Tooltip position="left" content="왼쪽에 표시합니다.">
        <Button>left</Button>
      </Tooltip>
      <Tooltip position="right" content="오른쪽에 표시합니다.">
        <Button>right</Button>
      </Tooltip>
      <Tooltip position="move" content="마우스를 따라갑니다.">
        <Button>move</Button>
      </Tooltip>
    </ButtonGroup>
    // @guide-end
  );
}
