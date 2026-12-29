/**
 * 프론트 가이드의 데이터 유틸 화면(`/guide/front/util/data`)을 정의한다.
 *
 * `dataUtil`의 함수를 함수 표(파라미터, 반환값, 설명)로 보여주고, 고쳐서 실행할 수 있는 예제(동작 표 포함)와 맞는 쓰임·틀린 쓰임을 보여준다.
 */
import {
  GuideCase,
  GuideExample,
  GuideExampleSection,
  GuideHint,
} from "@/features/guide/GuideExample";
import {
  GuideFunction,
  GuideFunctionSection,
  GuideFunctionTable,
  GuideParam,
  GuideReturn,
} from "@/features/guide/GuideFunction";
import { GuideDescription } from "@/features/guide/GuidePage";
import {
  GuideBad,
  GuideGood,
  GuideUsage,
  GuideUsageSection,
} from "@/features/guide/GuideUsage";
import { GuideUtilPage } from "@/features/guide/GuideUtilPage";

/**
 * 데이터 유틸 가이드 화면을 그린다.
 */
export default function UtilData() {
  return (
    <GuideUtilPage path="utils/dataUtil">
      <GuideFunctionSection>
        <GuideDescription>
          화면에서 다루는 값(폼 값, API 응답 등)을 비교하고 정리하는 함수입니다.
        </GuideDescription>
        <GuideFunctionTable>
          <GuideFunction name="hasChanges" example="HasChangesExample">
            현재 값이 원본과 내용이 다른지 비교합니다.
            <GuideParam name="values" type="unknown">
              현재 값. 보통 입력 중인 <code>form</code>
            </GuideParam>
            <GuideParam name="original" type="unknown">
              원본 값. 조회했을 때나 저장을 마쳤을 때의 값 (<code>initial</code>{" "}
              + 대상)
            </GuideParam>
            <GuideReturn type="boolean">내용이 다르면 true</GuideReturn>
          </GuideFunction>
        </GuideFunctionTable>
      </GuideFunctionSection>

      <GuideExampleSection>
        <GuideExample file="HasChangesExample" title="저장 버튼 켜기">
          <p>
            입력 화면에서 저장 버튼을 켤지, 고친 내용이 있는지 정할 때 씁니다.
            객체와 배열은 안쪽 값까지 비교하므로 <code>===</code>나{" "}
            <code>JSON.stringify</code>로 비교하지 않습니다. 앞뒤 공백 제거 같은
            업무별 정리는 부르기 전에 하고, 순환 참조가 있는 값은 넘기지
            않습니다.
          </p>
          <ul className="mt-2 list-disc pl-5">
            <li>
              원시값: <code>Object.is</code>로 비교. <code>1</code>과{" "}
              <code>"1"</code>은 다름
            </li>
            <li>배열: 길이와 같은 자리의 값을 비교. 순서만 바뀌어도 다름</li>
            <li>
              <code>Date</code>: 시각을 비교. 객체가 달라도 시각이 같으면 같음
            </li>
            <li>일반 객체: 키와 값을 비교. 키 순서는 보지 않음</li>
            <li>
              그 밖의 객체(<code>Map</code>, <code>File</code> 등): 같은 객체가
              아니면 다름
            </li>
          </ul>
          원본과 달라졌을 때만 저장·되돌리기를 누를 수 있습니다. 저장하면 저장한
          값이 새 원본이 됩니다.
          <GuideCase call='hasChanges(1, "1")' result="true">
            타입이 다르면 다름
          </GuideCase>
          <GuideCase call='hasChanges("", null)' result="true">
            빈 문자열과 null은 다름
          </GuideCase>
          <GuideCase call='hasChanges(["A", "B"], ["B", "A"])' result="true">
            배열은 순서도 봄
          </GuideCase>
          <GuideCase
            call={"hasChanges({ a: 1, b: 2 }, { b: 2, a: 1 })"}
            result="false"
          >
            객체는 키 순서를 보지 않음
          </GuideCase>
          <GuideCase
            call={"hasChanges({ a: 1, b: undefined }, { a: 1 })"}
            result="true"
          >
            값이 undefined여도 키가 있으면 다름
          </GuideCase>
          <GuideCase
            call="hasChanges(new Date(2026, 0, 1), new Date(2026, 0, 1))"
            result="false"
          >
            객체가 달라도 시각이 같으면 같음
          </GuideCase>
          <GuideCase call="hasChanges(new Map(), new Map())" result="true">
            Map·File 등은 같은 객체가 아니면 다름
          </GuideCase>
          <GuideHint>이름이나 역할을 바꿨다가 되돌려 보세요</GuideHint>
        </GuideExample>
      </GuideExampleSection>

      <GuideUsageSection>
        <GuideUsage>
          <GuideGood
            title="변경 여부는 hasChanges로"
            code="const isDirty = hasChanges(form, initialUser);"
          >
            객체와 배열의 안쪽 값까지 비교합니다.
          </GuideGood>
          <GuideBad
            title="JSON.stringify로 비교"
            code={
              "const isDirty =\n  JSON.stringify(form) !== JSON.stringify(initialUser);"
            }
          >
            키 순서만 바뀌어도 다르다고 나오고, 값이 <code>undefined</code>인
            키는 빠져서 다른 값도 같다고 나옵니다.
          </GuideBad>
        </GuideUsage>
        <GuideUsage>
          <GuideGood
            title="저장한 뒤 원본을 바꾸기"
            code={"await saveUser(form);\nsetInitialUser(form);"}
          >
            저장한 값이 새 원본이 되어 저장 버튼이 다시 꺼집니다.
          </GuideGood>
          <GuideBad title="원본을 그대로 두기" code="await saveUser(form);">
            저장했는데도 고친 내용이 있다고 나와 저장 버튼이 켜져 있습니다.
          </GuideBad>
        </GuideUsage>
      </GuideUsageSection>
    </GuideUtilPage>
  );
}
