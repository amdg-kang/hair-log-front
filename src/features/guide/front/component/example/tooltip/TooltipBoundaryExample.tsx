/**
 * Tooltip 가이드의 영역(boundary) 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { Button } from "@/components/common/Button";
import { Tooltip } from "@/components/common/Tooltip";
// @guide-end

/**
 * 점선 영역을 넘겨, 그 영역 안에 남은 너비까지 늘어나는 도움말 툴팁을 그린다.
 */
export function TooltipBoundaryExample() {
  // @guide-start
  // 툴팁이 벗어나지 않을 영역
  const [areaElement, setAreaElement] = useState<HTMLDivElement | null>(null);
  // @guide-end

  return (
    // @guide-start
    <div
      ref={setAreaElement}
      className="flex max-w-xl items-center gap-1 rounded-lg border border-dashed border-border-strong p-3 pb-24 text-sm font-semibold text-text"
    >
      정산 기준일
      <Tooltip
        variant="help"
        trigger="click"
        closeButton
        title="정산 기준일"
        icon="circle-question-mark"
        boundary={areaElement}
        content="매달 이 날짜까지 확정된 주문을 모아 다음 달 10일에 정산합니다. 주말이나 공휴일이면 앞의 영업일로 당겨집니다."
      >
        <Button
          variant="ghost"
          size="xs"
          icon="circle-question-mark"
          aria-label="정산 기준일 도움말"
          title=""
        />
      </Tooltip>
    </div>
    // @guide-end
  );
}
