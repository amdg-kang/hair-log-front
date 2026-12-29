/**
 * 가이드 컴포넌트의 GuideExample·GuideHint 예제를 정의한다.
 */
// @guide-start
import {
  GuideExample,
  GuideExampleSection,
  GuideHint,
} from "@/features/guide/GuideExample";
// @guide-end

/**
 * 설명과 도움말이 있는 예제 카드를 그린다.
 */
export function GuideExampleBasicExample() {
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
