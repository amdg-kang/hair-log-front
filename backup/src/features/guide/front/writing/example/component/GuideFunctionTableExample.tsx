/**
 * 가이드 컴포넌트의 함수 표(GuideFunctionTable, GuideFunction, GuideParam, GuideReturn, GuideSee) 예제를 정의한다.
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
 * 날짜 유틸 화면의 틀 안에 함수 표와 예제를 그린다.
 *
 * 함수 표는 틀의 path로 유틸 파일을 읽어 행과 견주므로 틀 안에 둔다. 유틸 파일의 함수마다 행이 있어야 한다.
 */
export function GuideFunctionTableExample() {
  return (
    <GuideUtilPage path="utils/dateUtil">
      {/* @guide-start */}
      <GuideFunctionSection>
        <GuideDescription>
          날짜 값은 모두 yyyyMMdd 문자열입니다.
        </GuideDescription>

        <GuideFunctionTable>
          <GuideFunction name="formatDate" example="SampleDateExample">
            날짜 숫자를 서식에 맞춰 보여줍니다.
            <GuideParam name="date" type="string | null | undefined">
              숫자만 있는 날짜
            </GuideParam>
            <GuideParam name="format" type="string" defaultValue='"yyyy-MM-dd"'>
              서식
            </GuideParam>
            <GuideReturn type="string">표시용 문자열</GuideReturn>
            <GuideSee>toDate</GuideSee>
          </GuideFunction>

          {/* @guide-end */}
          <GuideFunction name="toDate" example="SampleDateExample">
            날짜 값을 Date로 바꿉니다.
          </GuideFunction>

          <GuideFunction name="toDateValue" example="SampleDateExample">
            Date를 날짜 값으로 바꿉니다.
          </GuideFunction>
          <GuideFunction name="today" example="SampleDateExample">
            오늘의 날짜 값을 구합니다.
          </GuideFunction>
          <GuideFunction name="validateDate" example="SampleDateExample">
            있는 날짜인지 확인합니다.
          </GuideFunction>
          <GuideFunction name="addDays" example="SampleDateExample">
            날 수를 더합니다.
          </GuideFunction>
          <GuideFunction name="addMonths" example="SampleDateExample">
            개월 수를 더합니다.
          </GuideFunction>
          <GuideFunction name="getMonthStart" example="SampleDateExample">
            그 달의 1일을 구합니다.
          </GuideFunction>
          <GuideFunction name="getDayCount" example="SampleDateExample">
            기간의 날 수를 셉니다.
          </GuideFunction>

          {/* @guide-start */}
        </GuideFunctionTable>
      </GuideFunctionSection>

      {/* @guide-end */}
      <GuideExampleSection>
        <GuideExample file="SampleDateExample" title="날짜 서식" />
      </GuideExampleSection>
    </GuideUtilPage>
  );
}
