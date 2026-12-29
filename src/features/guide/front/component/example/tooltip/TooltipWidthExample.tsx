/**
 * Tooltip 가이드의 너비(width) 예제를 정의한다.
 */
// @guide-start
import { Button, ButtonGroup } from "@/components/common/Button";
import { Tooltip } from "@/components/common/Tooltip";
// @guide-end

/**
 * 내용에 맞춘 툴팁, 고정 너비 툴팁, 대상 요소와 같은 너비의 툴팁을 그린다.
 */
export function TooltipWidthExample() {
  return (
    // @guide-start
    <ButtonGroup>
      <Tooltip content="내용 길이에 맞춥니다. 길면 최대 512px에서 줄바꿈합니다.">
        <Button>기본</Button>
      </Tooltip>
      <Tooltip
        width={160}
        content="너비를 160px로 고정해 그 안에서 줄바꿈합니다."
      >
        <Button>width 160</Button>
      </Tooltip>
      <Tooltip
        width="target"
        content="버튼과 같은 너비로 표시합니다. 긴 내용은 버튼 너비에서 줄바꿈합니다."
      >
        <Button width={240}>width target</Button>
      </Tooltip>
    </ButtonGroup>
    // @guide-end
  );
}
