/**
 * 가이드 컴포넌트의 GuideLink 예제를 정의한다.
 */
// @guide-start
import { GuideLink } from "@/features/guide/GuidePage";
// @guide-end

/**
 * 이 화면의 구역으로 가는 링크를 모양마다 그린다.
 */
export function GuideLinkExample() {
  return (
    // @guide-start
    <div className="flex flex-wrap items-center gap-3 text-sm">
      <GuideLink target="가이드 컴포넌트 목록" variant="text">
        가이드 컴포넌트 목록
      </GuideLink>
      <GuideLink target="GuideLink" variant="chip">
        GuideLink
      </GuideLink>
    </div>
    // @guide-end
  );
}
