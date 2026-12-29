/**
 * Button 가이드의 기본 예제를 정의한다.
 */
// @guide-start
import { Button, ButtonGroup } from "@/components/common/Button";
import { toast } from "@/components/common/toast/Toast";
// @guide-end

/**
 * 아무 값도 주지 않은 버튼과 화면의 주 작업 버튼을 그린다.
 */
export function ButtonBasicExample() {
  // @guide-start
  /**
   * 저장 버튼을 누르면 저장했다고 알린다.
   */
  function handleSave() {
    toast("저장했습니다.");
  }
  // @guide-end

  return (
    // @guide-start
    <ButtonGroup>
      <Button>취소</Button>
      <Button action="save" onClick={handleSave}>
        저장
      </Button>
    </ButtonGroup>
    // @guide-end
  );
}
