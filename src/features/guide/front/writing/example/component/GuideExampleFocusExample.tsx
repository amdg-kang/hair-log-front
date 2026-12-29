/**
 * 가이드 컴포넌트의 GuideExample focus 예제를 정의한다.
 */
// @guide-start
import {
  GuideExample,
  GuideExampleSection,
} from "@/features/guide/GuideExample";
// @guide-end

/**
 * 예제 코드에서 Badge 태그의 줄을 칠하는 예제 카드를 그린다. 코드 펼치기를 누르면 보인다.
 */
export function GuideExampleFocusExample() {
  return (
    // @guide-start
    <GuideExampleSection>
      <GuideExample file="SampleBadgeExample" title="상태 배지" focus="Badge">
        코드를 펼치면 Badge의 줄이 칠해져 있습니다.
      </GuideExample>
    </GuideExampleSection>
    // @guide-end
  );
}
