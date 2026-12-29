/**
 * toast · loadingbar 가이드의 토스트 아이콘·시간(icon, duration) 예제를 정의한다.
 */
// @guide-start
import { Button } from "@/components/common/Button";
import { toast } from "@/components/common/toast/Toast";
// @guide-end

/**
 * 누르면 아이콘을 바꾸고 오래 떠 있는 토스트를 띄우는 버튼을 그린다.
 */
export function ToastOptionExample() {
  // @guide-start
  /**
   * 내려받기 버튼을 누르면 내려받기를 시작했다고 5초 동안 알린다.
   */
  function handleDownload() {
    toast("엑셀 파일을 내려받기 시작했습니다. 다운로드 폴더를 확인하세요.", {
      icon: "download",
      duration: 5000,
    });
  }
  // @guide-end

  return (
    // @guide-start
    <Button action="download" onClick={handleDownload}>
      엑셀 내려받기
    </Button>
    // @guide-end
  );
}
