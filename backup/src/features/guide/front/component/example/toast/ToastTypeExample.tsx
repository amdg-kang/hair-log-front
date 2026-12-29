/**
 * toast · loadingbar 가이드의 토스트 종류(type) 예제를 정의한다.
 */
// @guide-start
import { Button, ButtonGroup } from "@/components/common/Button";
import { toast } from "@/components/common/toast/Toast";
// @guide-end

/**
 * 종류마다 토스트를 띄우는 버튼을 그린다.
 */
export function ToastTypeExample() {
  return (
    // @guide-start
    <ButtonGroup>
      <Button onClick={() => toast("메뉴를 저장했습니다.")}>S 성공</Button>
      <Button onClick={() => toast("새 공지가 있습니다.", { type: "I" })}>
        I 정보
      </Button>
      <Button onClick={() => toast("변경한 내용이 없습니다.", { type: "W" })}>
        W 주의
      </Button>
      <Button onClick={() => toast("복사하지 못했습니다.", { type: "D" })}>
        D 위험
      </Button>
    </ButtonGroup>
    // @guide-end
  );
}
