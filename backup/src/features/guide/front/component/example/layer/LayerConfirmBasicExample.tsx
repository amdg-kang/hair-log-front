/**
 * 알림·확인창·팝업 가이드의 확인창(confirmLayer) 예제를 정의한다.
 */
// @guide-start
import { Button } from "@/components/common/Button";
import { confirmLayer } from "@/components/common/layerModal/LayerModal";
import { toast } from "@/components/common/toast/Toast";
// @guide-end

/**
 * 누르면 삭제를 확인하는 버튼을 그린다.
 */
export function LayerConfirmBasicExample() {
  // @guide-start
  /**
   * 삭제 버튼을 누르면 확인을 받은 뒤 삭제한다.
   */
  async function handleDelete() {
    const isConfirmed = await confirmLayer("하위 메뉴도 함께 삭제됩니다.", {
      title: "메뉴를 삭제할까요?",
      type: "D",
      icon: "trash",
      confirmText: "삭제",
    });

    // 취소를 누르거나 X로 닫으면 삭제하지 않음
    if (!isConfirmed) return;

    toast("메뉴를 삭제했습니다.");
  }
  // @guide-end

  return (
    // @guide-start
    <Button action="delete" onClick={handleDelete}>
      삭제
    </Button>
    // @guide-end
  );
}
