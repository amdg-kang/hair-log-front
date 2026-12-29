/**
 * 가이드 컴포넌트의 GuideExampleSection 예제를 정의한다.
 */
// @guide-start
import {
  GuideExample,
  GuideExampleSection,
} from "@/features/guide/GuideExample";
import { GuideDescription } from "@/features/guide/GuidePage";
// @guide-end

/**
 * 예제 카드 하나가 있는 예제 구역을 그린다.
 */
export function GuideExampleSectionExample() {
  return (
    // @guide-start
    <GuideExampleSection>
      <GuideDescription>상태 배지의 예입니다.</GuideDescription>

      <GuideExample file="SampleBadgeExample" title="상태 배지">
        활성·휴면·정지를 색으로 구분합니다.
      </GuideExample>
    </GuideExampleSection>
    // @guide-end
  );
}
