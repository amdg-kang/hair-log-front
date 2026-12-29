/**
 * Tooltip 가이드의 마우스 따라가기(position="move") 예제를 정의한다.
 */
// @guide-start
import { Tooltip } from "@/components/common/Tooltip";
// @guide-end

/**
 * 영역 안에서 마우스를 따라다니는 툴팁을 그린다.
 */
export function TooltipMoveExample() {
  return (
    // @guide-start
    <Tooltip position="move" content="마우스를 따라갑니다.">
      <div className="grid h-24 place-items-center rounded-lg border border-dashed border-border-strong text-sm text-text-muted">
        이 영역 안에서 마우스를 움직여 보세요
      </div>
    </Tooltip>
    // @guide-end
  );
}
