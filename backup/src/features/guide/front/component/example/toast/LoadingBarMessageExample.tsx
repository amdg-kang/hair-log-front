/**
 * toast · loadingbar 가이드의 로딩 문구(message) 예제를 정의한다.
 */
// @guide-start
import { Button } from "@/components/common/Button";
import { loadingbar } from "@/components/common/loadingBar/LoadingBar";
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
 * 누르면 문구와 함께 3초 동안 화면을 잠그는 버튼을 그린다.
 */
export function LoadingBarMessageExample() {
  // @guide-start
  /**
   * 올리기 버튼을 누르면 올리는 동안 무엇을 하는지 보여준다.
   */
  async function handleUpload() {
    const id = loadingbar(true, {
      message: "엑셀 파일을 올리는 중입니다. 1분쯤 걸립니다.",
    });

    // 작업이 실패해도 잠금이 풀리도록 finally에서 끔
    try {
      await waitSample(3000);
    } finally {
      loadingbar(false, { id });
    }
  }
  // @guide-end

  return (
    // @guide-start
    <Button action="upload" onClick={handleUpload}>
      엑셀 올리기
    </Button>
    // @guide-end
  );
}
