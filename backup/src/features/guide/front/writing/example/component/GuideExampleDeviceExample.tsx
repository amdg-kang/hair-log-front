/**
 * 가이드 컴포넌트의 GuideExample device 예제를 정의한다.
 */
// @guide-start
import {
  GuideExample,
  GuideExampleSection,
} from "@/features/guide/GuideExample";
// @guide-end

/**
 * PC 전용 예제 카드를 그린다. 기기를 고르지 않고 PC로만 보여준다.
 */
export function GuideExampleDeviceExample() {
  return (
    // @guide-start
    <GuideExampleSection>
      <GuideExample file="SampleBadgeExample" title="PC 전용" device="pc">
        한 기기에서만 동작하는 예제에 씁니다.
      </GuideExample>
    </GuideExampleSection>
    // @guide-end
  );
}
