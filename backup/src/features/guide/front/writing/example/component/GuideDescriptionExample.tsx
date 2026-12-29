/**
 * 가이드 컴포넌트의 GuideDescription 예제를 정의한다.
 */
// @guide-start
import { GuideDescription, GuideSection } from "@/features/guide/GuidePage";
// @guide-end

/**
 * 구역 제목 아래에 설명을 그린다.
 */
export function GuideDescriptionExample() {
  return (
    // @guide-start
    <GuideSection title="예제 설명 구역">
      <GuideDescription>
        Windows 기준입니다. 아래 프로그램을 먼저 설치합니다.
      </GuideDescription>

      <p className="text-sm">설명 아래에 구역의 내용이 놓입니다.</p>
    </GuideSection>
    // @guide-end
  );
}
