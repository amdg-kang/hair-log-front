/**
 * Tooltip 가이드의 끄기(disabled) 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { Button, ButtonGroup } from "@/components/common/Button";
import { Tooltip } from "@/components/common/Tooltip";
// @guide-end

/**
 * 버튼으로 툴팁을 켜고 끄는 예제를 그린다.
 */
export function TooltipDisabledExample() {
  // @guide-start
  const [isTooltipDisabled, setIsTooltipDisabled] = useState(false);

  // 꺼져 있으면 켜는 버튼, 켜져 있으면 끄는 버튼
  const toggleLabel = isTooltipDisabled ? "툴팁 켜기" : "툴팁 끄기";

  /**
   * 켜기·끄기 버튼을 누르면 툴팁을 켜고 끈다.
   */
  function handleToggle() {
    setIsTooltipDisabled(!isTooltipDisabled);
  }
  // @guide-end

  return (
    // @guide-start
    <ButtonGroup>
      <Button onClick={handleToggle}>{toggleLabel}</Button>
      <Tooltip disabled={isTooltipDisabled} content="켜져 있을 때만 뜹니다.">
        <Button icon="search">조회</Button>
      </Tooltip>
    </ButtonGroup>
    // @guide-end
  );
}
