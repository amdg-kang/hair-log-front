/**
 * toast · loadingbar 가이드의 로딩 표시(loadingbar) 예제를 정의한다.
 */
// @guide-start
import { Button } from "@/components/common/Button";
import { loadingbar } from "@/components/common/loadingBar/LoadingBar";
import { toast } from "@/components/common/toast/Toast";
// @guide-end

/**
 * 시간이 걸리는 작업을 흉내 낸다. 예제에서 서버 대신 쓴다.
 *
 * @param ms 걸리는 시간(ms)
 */
function waitSample(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * 누르면 2초 동안 화면을 잠그는 버튼을 그린다.
 */
export function LoadingBarBasicExample() {
  // @guide-start
  /**
   * 계산 버튼을 누르면 계산하는 동안 화면을 잠근다.
   */
  async function handleClickCalculate() {
    const id = loadingbar(true);

    // 작업이 실패해도 잠금이 풀리도록 finally에서 끔
    try {
      await waitSample(2000);
    } finally {
      loadingbar(false, { id });
    }

    toast("정산을 다시 계산했습니다.");
  }
  // @guide-end

  return (
    // @guide-start
    <Button icon="refresh-cw" onClick={handleClickCalculate}>
      정산 다시 계산
    </Button>
    // @guide-end
  );
}
