/**
 * 가이드 컴포넌트의 GuidePage 예제를 정의한다.
 */
// @guide-start
import {
  GuideDescription,
  GuidePage,
  GuideSection,
} from "@/features/guide/GuidePage";
// @guide-end

/**
 * 구역 두 개가 있는 시작하기 화면의 틀을 그린다. 화면 머리에는 지금 연 메뉴의 제목이 보인다.
 */
export function GuidePageExample() {
  return (
    // @guide-start
    <GuidePage>
      <GuideSection title="사전 준비">
        <GuideDescription>Windows 기준입니다.</GuideDescription>
        <p className="text-sm">아래 프로그램을 먼저 설치합니다.</p>
      </GuideSection>

      <GuideSection title="저장소 받기">
        <p className="text-sm">워크스페이스 저장소를 받습니다.</p>
      </GuideSection>
    </GuidePage>
    // @guide-end
  );
}
