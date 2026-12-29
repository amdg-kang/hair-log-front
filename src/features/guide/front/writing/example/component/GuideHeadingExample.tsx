/**
 * 가이드 컴포넌트의 GuideHeading 예제를 정의한다.
 */
// @guide-start
import { GuideHeading, GuideSection } from "@/features/guide/GuidePage";
// @guide-end

/**
 * 소제목 두 개가 있는 구역을 그린다.
 */
export function GuideHeadingExample() {
  return (
    // @guide-start
    <GuideSection title="예제 소제목 구역">
      <GuideHeading>로컬</GuideHeading>
      <p className="text-sm">https://local.aws.amdg.kr</p>

      <GuideHeading>개발</GuideHeading>
      <p className="text-sm">https://dev.aws.amdg.kr</p>
    </GuideSection>
    // @guide-end
  );
}
