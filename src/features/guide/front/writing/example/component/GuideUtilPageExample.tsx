/**
 * 가이드 컴포넌트의 GuideUtilPage 예제를 정의한다.
 */
// @guide-start
import { GuideDescription } from "@/features/guide/GuidePage";
import { GuideUtilPage } from "@/features/guide/GuideUtilPage";
// @guide-end

/**
 * 날짜 유틸 화면의 틀과 가져오기 구역을 그린다.
 */
export function GuideUtilPageExample() {
  return (
    // @guide-start
    <GuideUtilPage path="utils/dateUtil">
      <GuideDescription>날짜 값은 모두 yyyyMMdd 문자열입니다.</GuideDescription>
    </GuideUtilPage>
    // @guide-end
  );
}
