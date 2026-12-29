/**
 * 가이드 컴포넌트의 GuideSection·GuideDescription 예제를 정의한다.
 */
// @guide-start
import { GuideDescription, GuideSection } from "@/features/guide/GuidePage";
// @guide-end

/**
 * 제목 아래 설명과 내용이 있는 구역을 그린다.
 */
export function GuideSectionExample() {
  return (
    // @guide-start
    <GuideSection title="예제 구역">
      {/* 첫 번째 자식이면 제목 아래 설명이 됨 */}
      <GuideDescription>
        버전과 설치 방법은 개발 환경에 있습니다.
      </GuideDescription>

      <p className="text-sm">구역의 내용은 설명 아래에 놓입니다.</p>
    </GuideSection>
    // @guide-end
  );
}
