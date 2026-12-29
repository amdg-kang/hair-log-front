/**
 * 알림·확인창·팝업 가이드의 알림·확인창 크기(size, width) 예제를 정의한다.
 */
// @guide-start
import { Button, ButtonGroup } from "@/components/common/Button";
import { alertLayer } from "@/components/common/layerModal/LayerModal";
// @guide-end

/** 예제의 긴 본문. 문자열의 줄바꿈은 그대로 보임 */
const LONG_MESSAGE =
  "아래 사용자는 다른 부서로 옮겨 권한을 다시 받아야 합니다.\n홍길동(영업1팀 → 영업2팀), 김철수(총무팀 → 인사팀), 이영희(개발팀 → 기획팀)";

/**
 * 크기를 다르게 한 알림창을 여는 버튼들을 그린다.
 */
export function LayerSizeExample() {
  return (
    // @guide-start
    <ButtonGroup>
      <Button onClick={() => alertLayer(LONG_MESSAGE)}>내용에 맞춤</Button>
      <Button onClick={() => alertLayer(LONG_MESSAGE, { size: "xs" })}>
        size="xs"
      </Button>
      <Button onClick={() => alertLayer(LONG_MESSAGE, { size: "sm" })}>
        size="sm"
      </Button>
      <Button onClick={() => alertLayer(LONG_MESSAGE, { size: "md" })}>
        size="md"
      </Button>
      <Button onClick={() => alertLayer(LONG_MESSAGE, { size: "lg" })}>
        size="lg"
      </Button>
      <Button onClick={() => alertLayer(LONG_MESSAGE, { size: "xl" })}>
        size="xl"
      </Button>
      <Button onClick={() => alertLayer(LONG_MESSAGE, { width: 600 })}>
        width=600
      </Button>
    </ButtonGroup>
    // @guide-end
  );
}
