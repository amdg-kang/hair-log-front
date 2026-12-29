/**
 * Tooltip 가이드의 닫히는 시간(closeDelay) 예제를 정의한다.
 */
// @guide-start
import { Button, ButtonGroup } from "@/components/common/Button";
import { Tooltip } from "@/components/common/Tooltip";
// @guide-end

/**
 * 마우스가 벗어나면 바로 닫히는 툴팁과 잠시 기다리는 툴팁을 그린다.
 */
export function TooltipCloseDelayExample() {
  return (
    // @guide-start
    <ButtonGroup>
      <Tooltip content="마우스가 벗어나면 바로 닫힙니다.">
        <Button>기본</Button>
      </Tooltip>
      <Tooltip
        closeDelay={600}
        content="0.6초 기다립니다. 그 사이 툴팁 위로 옮기면 닫히지 않습니다."
      >
        <Button>closeDelay 600</Button>
      </Tooltip>
    </ButtonGroup>
    // @guide-end
  );
}
