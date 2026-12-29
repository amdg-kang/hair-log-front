/**
 * toast · loadingbar 가이드의 토스트(toast) 예제를 정의한다.
 */
// @guide-start
import { Button } from "@/components/common/Button";
import { toast } from "@/components/common/toast/Toast";
// @guide-end

/**
 * 누르면 복사했다는 토스트를 띄우는 버튼을 그린다.
 */
export function ToastBasicExample() {
  // @guide-start
  /**
   * 복사 버튼을 누르면 복사했다고 잠깐 알린다.
   */
  function handleCopy() {
    toast("주소를 복사했습니다.");
  }
  // @guide-end

  return (
    // @guide-start
    <Button icon="copy" onClick={handleCopy}>
      주소 복사
    </Button>
    // @guide-end
  );
}
