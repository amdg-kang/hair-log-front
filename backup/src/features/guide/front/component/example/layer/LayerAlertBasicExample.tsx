/**
 * 알림·확인창·팝업 가이드의 알림창(alertLayer) 예제를 정의한다.
 */
// @guide-start
import { Button } from "@/components/common/Button";
import { alertLayer } from "@/components/common/layerModal/LayerModal";
// @guide-end

/**
 * 누르면 저장 완료 알림창을 여는 버튼을 그린다.
 */
export function LayerAlertBasicExample() {
  // @guide-start
  /**
   * 저장 버튼을 누르면 저장했다고 알린다.
   */
  async function handleSave() {
    await alertLayer("사용자 정보를 저장했습니다.", {
      title: "저장 완료",
      type: "S",
    });
  }
  // @guide-end

  return (
    // @guide-start
    <Button action="save" onClick={handleSave}>
      저장
    </Button>
    // @guide-end
  );
}
