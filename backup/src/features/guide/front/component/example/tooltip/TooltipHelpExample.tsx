/**
 * Tooltip 가이드의 도움말 모양(variant="help") 예제를 정의한다.
 */
// @guide-start
import { Button } from "@/components/common/Button";
import { Tooltip } from "@/components/common/Tooltip";
// @guide-end

/**
 * 항목 이름 옆에서 누르면 열리는 도움말을 그린다.
 */
export function TooltipHelpExample() {
  return (
    // @guide-start
    <div className="flex items-center gap-1 text-sm font-semibold text-text">
      비밀번호 만료일
      <Tooltip
        variant="help"
        trigger="click"
        closeButton
        title="비밀번호 만료일"
        icon="circle-question-mark"
        content={
          "마지막으로 비밀번호를 바꾼 날부터 셉니다.\n0을 넣으면 만료되지 않습니다."
        }
      >
        <Button
          variant="ghost"
          size="xs"
          icon="circle-question-mark"
          aria-label="비밀번호 만료일 도움말"
          title=""
        />
      </Tooltip>
    </div>
    // @guide-end
  );
}
