/**
 * 알림·확인창·팝업 가이드의 버튼 직접 정하기(buttons) 예제를 정의한다.
 */
// @guide-start
import { Button } from "@/components/common/Button";
import { confirmLayer } from "@/components/common/layerModal/LayerModal";
import { toast } from "@/components/common/toast/Toast";
// @guide-end

/**
 * 누르면 저장할지 세 가지 중에서 고르는 확인창을 여는 버튼을 그린다.
 */
export function LayerConfirmButtonsExample() {
  // @guide-start
  /**
   * 나가기 버튼을 누르면 저장하지 않은 내용을 어떻게 할지 묻는다.
   */
  async function handleClickLeave() {
    const result = await confirmLayer("저장하지 않은 내용이 있습니다.", {
      title: "화면을 나갈까요?",
      buttons: [
        { text: "저장 안 함", value: "discard", action: "delete" },
        { text: "취소", value: "cancel" },
        { text: "저장", value: "save", action: "save" },
      ],
    });

    // 누른 버튼의 value가 옴. X로 닫으면 null
    if (result === "save") toast("저장하고 나갑니다.");
    if (result === "discard") toast("저장하지 않고 나갑니다.", { type: "W" });
  }
  // @guide-end

  return (
    // @guide-start
    <Button onClick={handleClickLeave}>나가기</Button>
    // @guide-end
  );
}
