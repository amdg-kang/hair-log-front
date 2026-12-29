/**
 * 프론트 가이드의 형식 유틸 화면(`/guide/front/util/format`)을 정의한다.
 *
 * `formatUtil`의 함수를 함수 표(파라미터, 반환값, 설명)로 보여주고, 고쳐서 실행할 수 있는 예제(동작 표 포함)와 맞는 쓰임·틀린 쓰임을 보여준다.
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
  GuideSee,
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
 * 형식 유틸 가이드 화면을 그린다.
 */
export default function UtilFormat() {
  return (
    <GuideUtilPage path="utils/formatUtil">
      <GuideFunctionSection>
        <GuideDescription>
          형식이 정해진 값(숫자, 전화번호, 이메일, URL)을 보여주는 함수(
          <code>format</code>)와 형식을 검사하는 함수(<code>validate</code>
          )입니다. 날짜는 <code>dateUtil</code>에 있습니다.
        </GuideDescription>
        <GuideFunctionTable>
          <GuideFunction name="formatNumber" example="FormatNumberExample">
            숫자에 천 단위 콤마를 넣어 보여줍니다.
            <GuideParam name="value" type="number | null | undefined">
              숫자. 값이 없으면 빈 문자열을 돌려줌
            </GuideParam>
            <GuideReturn type="string">
              표시용 문자열. value가 없으면 빈 문자열
            </GuideReturn>
            <GuideSee>formatPhone</GuideSee>
          </GuideFunction>

          <GuideFunction
            name="getPhoneMaxLength"
            example="GetPhoneMaxLengthExample"
          >
            전화번호로 쓸 수 있는 숫자의 최대 길이를 구합니다.
            <GuideParam name="digits" type="string">
              숫자만 있는 전화번호. 앞자리만 있어도 됨
            </GuideParam>
            <GuideReturn type="number">
              최대 길이. 서울(02)은 10, 대표번호(15xx·16xx·18xx)는 8, 그 밖은 11
            </GuideReturn>
            <GuideSee>validatePhone</GuideSee>
          </GuideFunction>

          <GuideFunction name="formatPhone" example="FormatPhoneExample">
            전화번호에 하이픈을 넣어 보여줍니다.
            <GuideParam name="value" type="string | null | undefined">
              전화번호. 숫자가 아닌 글자는 빼고 다룸. 값이 없으면 빈 문자열을
              돌려줌
            </GuideParam>
            <GuideReturn type="string">
              표시용 문자열. value가 없으면 빈 문자열
            </GuideReturn>
            <GuideSee>validatePhone</GuideSee>
            <GuideSee>formatNumber</GuideSee>
          </GuideFunction>

          <GuideFunction name="validatePhone" example="ValidatePhoneExample">
            전화번호의 자릿수가 맞는지 확인합니다.
            <GuideParam name="value" type="string | null | undefined">
              전화번호. 하이픈이 있어도 됨. 값이 없으면 맞지 않는 것으로 봄
            </GuideParam>
            <GuideReturn type="boolean">자릿수가 맞으면 true</GuideReturn>
            <GuideSee>formatPhone</GuideSee>
            <GuideSee>getPhoneMaxLength</GuideSee>
          </GuideFunction>

          <GuideFunction name="validateEmail" example="ValidateEmailExample">
            이메일 형식인지 확인합니다.
            <GuideParam name="value" type="string | null | undefined">
              이메일. 값이 없으면 맞지 않는 것으로 봄
            </GuideParam>
            <GuideReturn type="boolean">
              <code>이름@도메인.최상위</code> 형식이면 true
            </GuideReturn>
            <GuideSee>validateUrl</GuideSee>
          </GuideFunction>

          <GuideFunction name="validateUrl" example="ValidateUrlExample">
            URL 형식인지 확인합니다.
            <GuideParam name="value" type="string | null | undefined">
              URL. 값이 없으면 맞지 않는 것으로 봄
            </GuideParam>
            <GuideReturn type="boolean">
              <code>http://</code> 또는 <code>https://</code>로 시작하고 공백이
              없으면 true
            </GuideReturn>
            <GuideSee>validateEmail</GuideSee>
          </GuideFunction>
        </GuideFunctionTable>
      </GuideFunctionSection>

      <GuideExampleSection>
        <GuideExample file="FormatNumberExample" title="금액 보여주기">
          목록·상세 화면에서 건수, 금액처럼 API가 준 숫자를 보여줄 때 씁니다.
          공통 컴포넌트(<code>Paging</code>의 전체 건수, <code>Tab</code>의
          건수)도 이 함수로 보여줍니다. 소수는 셋째 자리까지 반올림하므로, 소수
          자릿수가 정해진 값(환율, 비율)은 서버가 맞춰 준 값을 보여줍니다. 입력
          칸에서 숫자를 받을 때는 <code>InputNumber</code>를 씁니다. 친 숫자를
          콤마를 넣어 보여줍니다.
          <GuideCase call="formatNumber(1234567)" result='"1,234,567"'>
            천 단위 콤마
          </GuideCase>
          <GuideCase call="formatNumber(-1234.5)" result='"-1,234.5"'>
            음수와 소수
          </GuideCase>
          <GuideCase call="formatNumber(0.12345)" result='"0.123"'>
            소수는 셋째 자리까지 반올림
          </GuideCase>
          <GuideCase call="formatNumber(0)" result='"0"'>
            0도 보여줌
          </GuideCase>
          <GuideCase call="formatNumber(null)" result='""'>
            서버가 빈 컬럼을 null로 준 경우
          </GuideCase>
          <GuideHint>금액을 바꿔 보세요</GuideHint>
        </GuideExample>

        <GuideExample file="GetPhoneMaxLengthExample" title="자릿수 안내">
          앞자리만 보고 정하므로 입력 중인 번호에도 씁니다. 전화번호 입력(
          <code>InputPhone</code>)이 이 길이에서 입력을 막습니다. 친 앞자리로
          최대 자릿수를 알려 줍니다.
          <GuideCase call='getPhoneMaxLength("010")' result="11">
            휴대전화
          </GuideCase>
          <GuideCase call='getPhoneMaxLength("02")' result="10">
            서울 지역번호는 두 자리
          </GuideCase>
          <GuideCase call='getPhoneMaxLength("0311234567")' result="11">
            그 밖의 지역번호는 휴대전화와 같음
          </GuideCase>
          <GuideCase call='getPhoneMaxLength("15881234")' result="8">
            대표번호
          </GuideCase>
          <GuideHint>번호를 02나 1588로 시작해 보세요</GuideHint>
        </GuideExample>

        <GuideExample file="FormatPhoneExample" title="전화번호 보여주기">
          목록·상세 화면에서 API가 준 숫자만 있는 전화번호를 보여줄 때 씁니다.
          전화번호 입력(<code>InputPhone</code>)도 이 함수로 하이픈을 넣습니다.
          자릿수가 맞는지는 확인하지 않습니다. 숫자만 있는 전화번호를 하이픈을
          넣어 보여줍니다.
          <GuideCase call='formatPhone("01012345678")' result='"010-1234-5678"'>
            휴대전화
          </GuideCase>
          <GuideCase call='formatPhone("0101234567")' result='"010-123-4567"'>
            가운데가 세 자리인 번호
          </GuideCase>
          <GuideCase call='formatPhone("0212345678")' result='"02-1234-5678"'>
            서울 지역번호는 두 자리
          </GuideCase>
          <GuideCase call='formatPhone("0311234567")' result='"031-123-4567"'>
            그 밖의 지역번호는 세 자리
          </GuideCase>
          <GuideCase call='formatPhone("15881234")' result='"1588-1234"'>
            대표번호는 네 자리씩
          </GuideCase>
          <GuideCase call='formatPhone("010123")' result='"010-123"'>
            입력 중인 짧은 번호
          </GuideCase>
          <GuideCase
            call='formatPhone("010-1234-5678")'
            result='"010-1234-5678"'
          >
            하이픈이 있으면 빼고 다시 넣음
          </GuideCase>
          <GuideCase call="formatPhone(null)" result='""'>
            값이 없음
          </GuideCase>
          <GuideHint>번호를 바꿔 보세요</GuideHint>
        </GuideExample>

        <GuideExample
          file="ValidatePhoneExample"
          title="엑셀로 받은 전화번호 확인"
        >
          엑셀 업로드 값이나 그리드에서 고친 값처럼 폼 밖에서 받은 전화번호를
          확인할 때 씁니다. 자릿수만 보며, 실제로 있는 번호인지는 알 수
          없습니다. 폼의 <code>InputPhone</code>은 공통 검사(
          <code>validateForm</code>)가 이 함수로 검사하므로 화면에서 다시
          검사하지 않습니다. 자릿수가 맞지 않는 번호를 골라냅니다.
          <GuideCase call='validatePhone("01012345678")' result="true">
            휴대전화 11자리
          </GuideCase>
          <GuideCase call='validatePhone("010-1234-5678")' result="true">
            하이픈이 있어도 됨
          </GuideCase>
          <GuideCase call='validatePhone("0101234567")' result="true">
            가운데가 세 자리인 10자리
          </GuideCase>
          <GuideCase call='validatePhone("021234567")' result="true">
            서울 9자리
          </GuideCase>
          <GuideCase call='validatePhone("15881234")' result="true">
            대표번호 8자리
          </GuideCase>
          <GuideCase call='validatePhone("0101234")' result="false">
            자릿수가 모자람
          </GuideCase>
          <GuideCase call='validatePhone("010123456789")' result="false">
            자릿수가 넘침
          </GuideCase>
          <GuideCase call='validatePhone("010 1234 5678")' result="false">
            숫자와 하이픈 말고 다른 글자가 있음
          </GuideCase>
          <GuideCase call="validatePhone(null)" result="false">
            값이 없음. 빈 문자열도 같음
          </GuideCase>
        </GuideExample>

        <GuideExample
          file="ValidateEmailExample"
          title="받는 사람 여러 명 확인"
        >
          쉼표로 여러 개를 받는 칸이나 엑셀 업로드 값처럼 폼 입력 하나로 검사할
          수 없는 값을 확인할 때 씁니다. 형식만 보며, 실제로 받을 수 있는
          주소인지는 알 수 없습니다. 폼의 <code>{'<Input type="email">'}</code>
          은 공통 검사(<code>validateForm</code>)가 이 함수로 검사하므로
          화면에서 다시 검사하지 않습니다. 쉼표로 나눈 이메일을 하나씩 확인해
          형식이 틀린 것을 알려 줍니다.
          <GuideCase call='validateEmail("name@example.com")' result="true">
            이메일 형식
          </GuideCase>
          <GuideCase call='validateEmail("name@example")' result="false">
            도메인에 점이 없음
          </GuideCase>
          <GuideCase call='validateEmail("name@@example.com")' result="false">
            @가 두 개
          </GuideCase>
          <GuideCase call='validateEmail("na me@example.com")' result="false">
            공백이 있음
          </GuideCase>
          <GuideCase call="validateEmail(null)" result="false">
            값이 없음. 빈 문자열도 같음
          </GuideCase>
          <GuideHint>이메일을 더하거나 고쳐 보세요</GuideHint>
        </GuideExample>

        <GuideExample file="ValidateUrlExample" title="링크 열기 전에 확인">
          받은 값을 링크로 보여주거나 새 창으로 열기 전에 확인할 때 씁니다.
          <code>javascript:</code> 같은 주소를 걸러 내므로, 사용자가 넣은 값을
          링크로 만들 때는 꼭 확인합니다. 폼의{" "}
          <code>{'<Input type="url">'}</code>은 공통 검사(
          <code>validateForm</code>)가 이 함수로 검사하므로 화면에서 다시
          검사하지 않습니다. URL 형식일 때만 링크로 보여줍니다.
          <GuideCase call='validateUrl("https://example.com")' result="true">
            URL 형식
          </GuideCase>
          <GuideCase
            call='validateUrl("http://example.com/a?b=1")'
            result="true"
          >
            경로와 쿼리도 됨
          </GuideCase>
          <GuideCase call='validateUrl("example.com")' result="false">
            http:// 또는 https://가 없음
          </GuideCase>
          <GuideCase call='validateUrl("ftp://example.com")' result="false">
            http, https만 됨
          </GuideCase>
          <GuideCase call='validateUrl("https://exa mple.com")' result="false">
            공백이 있음
          </GuideCase>
          <GuideCase call="validateUrl(undefined)" result="false">
            값이 없음. 빈 문자열도 같음
          </GuideCase>
          <GuideHint>주소를 바꿔 보세요</GuideHint>
        </GuideExample>
      </GuideExampleSection>

      <GuideUsageSection>
        <GuideUsage>
          <GuideGood
            title="숫자는 formatNumber로"
            code={"<td>{formatNumber(order.amount)}</td>"}
          >
            값이 없으면 빈 칸이 되고, 서식을 한 곳에서 고칩니다.
          </GuideGood>
          <GuideBad
            title="toLocaleString을 직접 쓰기"
            code={"<td>{order.amount.toLocaleString()}</td>"}
          >
            값이 null이면 화면이 멈추고, 화면마다 지역 설정을 다르게 쓰게
            됩니다.
          </GuideBad>
        </GuideUsage>
        <GuideUsage>
          <GuideGood
            title="형식 검사는 formatUtil로"
            code={
              'if (!validateEmail(email)) {\n  error.receiver = "이메일 형식을 확인해 주세요.";\n}'
            }
          >
            폼의 공통 검사와 같은 기준으로 검사합니다.
          </GuideGood>
          <GuideBad
            title="정규식을 화면에 쓰기"
            code={
              'if (!/^\\S+@\\S+$/.test(email)) {\n  error.receiver = "이메일 형식을 확인해 주세요.";\n}'
            }
          >
            화면마다 기준이 달라져, 폼에서는 통과한 값이 다른 화면에서는 틀린
            값이 됩니다.
          </GuideBad>
        </GuideUsage>
      </GuideUsageSection>
    </GuideUtilPage>
  );
}
