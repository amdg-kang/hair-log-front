/**
 * Button 가이드의 모바일 입력 화면 아래 버튼 예제를 정의한다.
 */
// @guide-start
import { Button, ButtonGroup } from "@/components/common/Button";
// @guide-end

/**
 * 모바일 입력 화면 아래의 취소·저장 버튼을 크게 줄을 채워 그린다.
 */
export function ButtonFormFooterExampleMO() {
  return (
    // @guide-start
    <ButtonGroup full>
      <Button size="lg" action="cancel">
        취소
      </Button>
      <Button size="lg" action="save">
        저장
      </Button>
    </ButtonGroup>
    // @guide-end
  );
}
