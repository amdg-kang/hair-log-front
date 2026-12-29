/**
 * 가이드 컴포넌트의 GuideHint 예제를 정의한다.
 */
// @guide-start
import {
  GuideExample,
  GuideExampleSection,
  GuideHint,
} from "@/features/guide/GuideExample";
// @guide-end

/**
 * 예제 카드의 코드 위에 한 줄 도움말을 둔다.
 */
export function GuideHintExample() {
  return (
    // @guide-start
    <GuideExampleSection>
      <GuideExample file="SampleBadgeExample" title="상태 배지">
        활성·휴면·정지를 색으로 구분합니다.
        <GuideHint>color 값을 바꿔 보세요</GuideHint>
      </GuideExample>
    </GuideExampleSection>
    // @guide-end
  );
}
