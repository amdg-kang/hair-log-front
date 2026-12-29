/**
 * 가이드 컴포넌트의 GuideCase 예제를 정의한다.
 */
// @guide-start
import {
  GuideCase,
  GuideExample,
  GuideExampleSection,
} from "@/features/guide/GuideExample";
// @guide-end

/**
 * 입력에 따른 결과를 동작 표로 보여주는 예제 카드를 그린다.
 */
export function GuideCaseExample() {
  return (
    // @guide-start
    <GuideExampleSection>
      <GuideExample file="SampleDateExample" title="날짜 서식">
        서식을 주지 않으면 yyyy-MM-dd로 보여줍니다.
        <GuideCase call='formatDate("20261208")' result='"2026-12-08"'>
          기본 서식
        </GuideCase>
        <GuideCase call='formatDate("20261")' result='"2026-1"'>
          입력 중인 짧은 숫자
        </GuideCase>
      </GuideExample>
    </GuideExampleSection>
    // @guide-end
  );
}
