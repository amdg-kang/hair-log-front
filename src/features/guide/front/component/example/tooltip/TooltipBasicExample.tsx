/**
 * Tooltip 가이드의 기본 예제를 정의한다.
 */
// @guide-start
import { Badge } from "@/components/common/Badge";
import { Tooltip } from "@/components/common/Tooltip";
// @guide-end

/**
 * 마우스를 올리거나 Tab으로 포커스하면 설명이 뜨는 상태 배지를 그린다.
 */
export function TooltipBasicExample() {
  return (
    // @guide-start
    <div className="flex items-center gap-2">
      <Tooltip content="1년 동안 로그인하지 않아 잠긴 계정입니다.">
        <Badge color="gray" dot tabIndex={0}>
          휴면
        </Badge>
      </Tooltip>
      <Tooltip
        content={
          "관리자가 이용을 막은 계정입니다.\n해제하면 사용자에게 알림이 갑니다."
        }
      >
        <Badge color="danger" dot tabIndex={0}>
          정지
        </Badge>
      </Tooltip>
    </div>
    // @guide-end
  );
}
