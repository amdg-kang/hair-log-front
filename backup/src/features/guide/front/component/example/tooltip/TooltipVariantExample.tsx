/**
 * Tooltip 가이드의 모양(variant) 예제를 정의한다.
 */
// @guide-start
import { Button, ButtonGroup } from "@/components/common/Button";
import { Tooltip } from "@/components/common/Tooltip";
// @guide-end

/** 예제의 긴 설명. 모양마다 줄이 바뀌는 너비를 비교함 */
const LONG_CONTENT =
  "마지막으로 비밀번호를 바꾼 날부터 셉니다. 0을 넣으면 만료되지 않고, 만료되면 다음 로그인 때 비밀번호를 바꾸는 화면이 먼저 열립니다.";

/**
 * 같은 설명을 모양만 다르게 보여주는 버튼들을 그린다.
 */
export function TooltipVariantExample() {
  return (
    // @guide-start
    <ButtonGroup>
      <Tooltip variant="basic" content={LONG_CONTENT}>
        <Button>basic</Button>
      </Tooltip>
      <Tooltip variant="help" content={LONG_CONTENT}>
        <Button>help</Button>
      </Tooltip>
    </ButtonGroup>
    // @guide-end
  );
}
