/**
 * Tooltip 가이드의 눌러서 열기(trigger="click") 예제를 정의한다.
 */
// @guide-start
import { Button } from "@/components/common/Button";
import { Tooltip } from "@/components/common/Tooltip";
// @guide-end

/**
 * 누르면 열리고 닫기 버튼이 있는 툴팁을 그린다.
 */
export function TooltipClickExample() {
  return (
    // @guide-start
    <Tooltip
      trigger="click"
      closeButton
      icon="info"
      content="승인 결과는 이메일로 받습니다. 바깥을 누르거나 Esc를 눌러도 닫힙니다."
    >
      <Button icon="circle-question-mark">승인 안내</Button>
    </Tooltip>
    // @guide-end
  );
}
