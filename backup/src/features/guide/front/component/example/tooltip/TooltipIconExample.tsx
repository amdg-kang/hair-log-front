/**
 * Tooltip 가이드의 아이콘(icon) 예제를 정의한다.
 */
// @guide-start
import { Button } from "@/components/common/Button";
import { Tooltip } from "@/components/common/Tooltip";
// @guide-end

/**
 * 내용 앞에 아이콘이 있는 툴팁을 그린다.
 */
export function TooltipIconExample() {
  return (
    // @guide-start
    <Tooltip icon="info" content="조회한 목록을 엑셀 파일로 내려받습니다.">
      <Button icon="download">엑셀</Button>
    </Tooltip>
    // @guide-end
  );
}
