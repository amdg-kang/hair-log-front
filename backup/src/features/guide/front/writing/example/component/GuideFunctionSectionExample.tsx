/**
 * 가이드 컴포넌트의 GuideFunctionSection 예제를 정의한다.
 */
// @guide-start
import {
  GuideExample,
  GuideExampleSection,
} from "@/features/guide/GuideExample";
import {
  GuideFunction,
  GuideFunctionSection,
  GuideFunctionTable,
  GuideParam,
  GuideReturn,
  GuideSee,
} from "@/features/guide/GuideFunction";
import { GuideDescription } from "@/features/guide/GuidePage";
import { GuideUtilPage } from "@/features/guide/GuideUtilPage";
// @guide-end

/**
 * 조사 유틸 화면의 틀 안에 함수 구역을 그린다.
 *
 * 함수 표는 틀의 path로 유틸 파일을 읽어 행과 견주므로 틀 안에 둔다. 표의 예제 칸이 가리킬 예제 카드도 틀 안에 둔다.
 * 함께 보기(GuideSee)는 같은 표의 다른 함수를 가리키는데, 이 유틸은 함수가 하나라 자기를 가리킨다.
 */
export function GuideFunctionSectionExample() {
  return (
    <GuideUtilPage path="utils/stringUtil">
      {/* @guide-start */}
      <GuideFunctionSection>
        <GuideDescription>말에 맞는 조사를 고릅니다.</GuideDescription>

        <GuideFunctionTable>
          <GuideFunction name="getJosa" example="SampleJosaExample">
            말 뒤에 붙일 조사를 고릅니다.
            <GuideParam name="word" type="string | null | undefined">
              조사를 붙일 말
            </GuideParam>
            <GuideParam name="josa" type='"은" | "는" | "을" | "를"'>
              붙일 조사. 짝 중 어느 쪽이든
            </GuideParam>
            <GuideReturn type="string">말에 맞는 조사</GuideReturn>
            <GuideSee>getJosa</GuideSee>
          </GuideFunction>
        </GuideFunctionTable>
      </GuideFunctionSection>

      {/* @guide-end */}
      <GuideExampleSection>
        <GuideExample file="SampleJosaExample" title="조사 고르기" />
      </GuideExampleSection>
    </GuideUtilPage>
  );
}
