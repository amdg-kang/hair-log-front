/**
 * 가이드 컴포넌트의 GuideComponentPage 예제를 정의한다.
 */
// @guide-start
import { GuideComponentPage } from "@/features/guide/GuideComponentPage";
import { GuideDescription } from "@/features/guide/GuidePage";
// @guide-end

/**
 * Badge 화면의 틀과 가져오기 구역을 그린다.
 */
export function GuideComponentPageExample() {
  return (
    // @guide-start
    <GuideComponentPage path="components/common/Badge">
      {/* 첫 번째 자식의 설명은 가져오기 구역의 설명이 됨 */}
      <GuideDescription>
        상태나 구분처럼 짧은 값을 보여줄 때 씁니다.
      </GuideDescription>
    </GuideComponentPage>
    // @guide-end
  );
}
