/**
 * 프론트 가이드의 날짜 유틸 화면(`/guide/front/util/date`)을 정의한다.
 *
 * `dateUtil`의 함수를 함수 표(파라미터, 반환값, 설명)로 보여주고, 고쳐서 실행할 수 있는 예제(동작 표 포함)와 맞는 쓰임·틀린 쓰임을 보여준다.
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
 * 날짜 유틸 가이드 화면을 그린다.
 */
export default function UtilDate() {
  return (
    <GuideUtilPage path="utils/dateUtil">
      <GuideFunctionSection>
        <GuideDescription>
          날짜 값은 모두 <code>yyyyMMdd</code> 문자열입니다. 길이가 같아 문자열
          그대로 크기를 비교할 수 있습니다.
        </GuideDescription>
        <GuideFunctionTable>
          <GuideFunction name="toDate" example="ToDateExample">
            날짜 값(<code>yyyyMMdd</code>)을 그 날 0시의 <code>Date</code>로
            바꿉니다.
            <GuideParam name="value" type="string">
              날짜 (<code>yyyyMMdd</code>)
            </GuideParam>
            <GuideReturn type="Date">
              그 날 0시(브라우저 시간대)의 Date
            </GuideReturn>
            <GuideSee>toDateValue</GuideSee>
            <GuideSee>validateDate</GuideSee>
          </GuideFunction>

          <GuideFunction name="toDateValue" example="ToDateValueExample">
            <code>Date</code>를 날짜 값(<code>yyyyMMdd</code>)으로 바꿉니다.
            <GuideParam name="date" type="Date">
              날짜
            </GuideParam>
            <GuideReturn type="string">
              날짜 (<code>yyyyMMdd</code>)
            </GuideReturn>
            <GuideSee>toDate</GuideSee>
            <GuideSee>today</GuideSee>
          </GuideFunction>

          <GuideFunction name="today" example="TodayExample">
            오늘의 날짜 값을 구합니다.
            <GuideReturn type="string">
              오늘 (<code>yyyyMMdd</code>)
            </GuideReturn>
            <GuideSee>addDays</GuideSee>
            <GuideSee>addMonths</GuideSee>
          </GuideFunction>

          <GuideFunction name="validateDate" example="ValidateDateExample">
            있는 날짜인지 확인합니다.
            <GuideParam name="value" type="string | null | undefined">
              확인할 값. 숫자 8자리여야 함. 값이 없으면 없는 날짜로 봄
            </GuideParam>
            <GuideReturn type="boolean">있는 날짜면 true</GuideReturn>
            <GuideSee>toDate</GuideSee>
            <GuideSee>formatDate</GuideSee>
          </GuideFunction>

          <GuideFunction name="formatDate" example="FormatDateExample">
            날짜 값을 화면에 보여줄 서식으로 바꿉니다.
            <GuideParam name="date" type="string | null | undefined">
              숫자만 있는 날짜 (<code>yyyyMMdd</code>). 8자리보다 짧아도 됨.
              값이 없으면 빈 문자열을 돌려줌
            </GuideParam>
            <GuideParam name="format" type="string" defaultValue='"yyyy-MM-dd"'>
              서식. <code>yyyy</code>, <code>MM</code>, <code>dd</code>와 그
              사이 글자
            </GuideParam>
            <GuideReturn type="string">
              표시용 문자열. date가 비어 있거나 없으면 빈 문자열
            </GuideReturn>
            <GuideSee>validateDate</GuideSee>
          </GuideFunction>

          <GuideFunction name="addDays" example="AddDaysExample">
            날짜에 날 수를 더합니다. 음수면 뺍니다.
            <GuideParam name="value" type="string">
              날짜 (<code>yyyyMMdd</code>)
            </GuideParam>
            <GuideParam name="dayCount" type="number">
              더할 날 수. 음수면 뺌
            </GuideParam>
            <GuideReturn type="string">
              더한 날짜 (<code>yyyyMMdd</code>)
            </GuideReturn>
            <GuideSee>addMonths</GuideSee>
            <GuideSee>getDayCount</GuideSee>
          </GuideFunction>

          <GuideFunction name="addMonths" example="AddMonthsExample">
            날짜에 개월 수를 더합니다. 음수면 뺍니다. DB의{" "}
            <code>ADD_MONTHS</code>와 결과가 같습니다.
            <GuideParam name="value" type="string">
              날짜 (<code>yyyyMMdd</code>)
            </GuideParam>
            <GuideParam name="monthCount" type="number">
              더할 개월 수. 음수면 뺌. 1년은 12
            </GuideParam>
            <GuideReturn type="string">
              더한 날짜 (<code>yyyyMMdd</code>)
            </GuideReturn>
            <GuideSee>addDays</GuideSee>
          </GuideFunction>

          <GuideFunction name="getMonthStart" example="GetMonthStartExample">
            그 날이 든 달의 1일을 구합니다.
            <GuideParam name="value" type="string">
              날짜 (<code>yyyyMMdd</code>)
            </GuideParam>
            <GuideReturn type="string">
              그 달 1일 (<code>yyyyMM01</code>)
            </GuideReturn>
            <GuideSee>today</GuideSee>
            <GuideSee>addMonths</GuideSee>
          </GuideFunction>

          <GuideFunction name="getDayCount" example="GetDayCountExample">
            기간의 날 수를 셉니다. 시작일과 종료일을 모두 셉니다.
            <GuideParam name="start" type="string">
              시작일 (<code>yyyyMMdd</code>)
            </GuideParam>
            <GuideParam name="end" type="string">
              종료일 (<code>yyyyMMdd</code>)
            </GuideParam>
            <GuideReturn type="number">날 수. 같은 날이면 1</GuideReturn>
            <GuideSee>addDays</GuideSee>
          </GuideFunction>
        </GuideFunctionTable>
      </GuideFunctionSection>

      <GuideExampleSection>
        <GuideExample file="ToDateExample" title="요일 구하기">
          요일을 구하거나 <code>Date</code>를 받는 라이브러리에 넘길 때 씁니다.
          날짜끼리 비교하거나 날 수·개월 수를 더할 때는 <code>Date</code>로
          바꾸지 않고 문자열 그대로 비교하거나 <code>addDays</code>·
          <code>addMonths</code>를 씁니다. 형식을 검사하지 않아 빈 문자열이나
          없는 날짜를 넘기면 오류 없이 엉뚱한 날짜가 되므로, 사용자가 친 값은
          먼저 <code>validateDate</code>로 확인합니다.
          <code>Date</code>로 바꿔 <code>getDay()</code>로 요일을 구합니다.
          <GuideCase call='toDate("20261209")' result="2026-12-09 00:00 (수)">
            그 날 0시
          </GuideCase>
          <GuideCase call='toDate("20260230")' result="2026-03-02 00:00">
            없는 날짜는 다음 달로 넘어감
          </GuideCase>
          <GuideCase call='toDate("")' result="1899-11-30 00:00">
            빈 문자열도 오류 없이 엉뚱한 날짜가 됨
          </GuideCase>
          <GuideHint>방문일을 바꿔 보세요</GuideHint>
        </GuideExample>

        <GuideExample file="ToDateValueExample" title="이번 달로 기간 채우기">
          <code>Date</code>로 만든 날짜를 폼 값이나 API에 넘길 때 씁니다. 시각은
          버리고 브라우저 시간대의 날짜만 남깁니다. <code>toISOString()</code>은
          UTC로 바꾸므로 한국 시간 0시~9시에는 전날이 됩니다. 날짜 값을 만들 때
          쓰지 않습니다. 이번 달 1일과 말일을 Date로 만들어 날짜 값으로
          바꿉니다.
          <GuideCase
            call="toDateValue(new Date(2026, 0, 5))"
            result='"20260105"'
          >
            월은 0부터 (0 = 1월). 한 자리 월·일은 앞에 0을 채움
          </GuideCase>
          <GuideCase
            call="toDateValue(new Date(2026, 12, 0))"
            result='"20261231"'
          >
            다음 달의 0일은 이번 달의 마지막 날
          </GuideCase>
          <GuideCase
            call="toDateValue(new Date(2026, 1, 30))"
            result='"20260302"'
          >
            Date가 없는 날짜를 다음 달로 넘긴 뒤 바꿈
          </GuideCase>
        </GuideExample>

        <GuideExample file="TodayExample" title="기본값과 최솟값">
          입력의 기본값이나 기간 계산의 기준으로 씁니다. 브라우저(사용자 PC)의
          날짜라 PC 시계가 틀리면 결과도 틀리므로, 저장할 때 기준이 되는
          날짜(등록일 등)는 서버가 정합니다. 함수 이름은 네이밍 규칙의 예외로{" "}
          <code>today()</code>이고, 같은 곳에서 오늘 값을 담는 변수는{" "}
          <code>todayValue</code>로 씁니다. 신청일은 오늘로 채워 두고, 희망일은
          오늘부터 고르게 합니다.
          <GuideHint>희망일 달력을 열어 보세요</GuideHint>
        </GuideExample>

        <GuideExample file="ValidateDateExample" title="직접 친 날짜 확인">
          숫자 8자리이고 달력에 있는 날짜일 때만 <code>true</code>입니다. 직접
          친 값이나 엑셀 업로드 값처럼 형식을 믿을 수 없는 값을 다른 날짜 함수에
          넘기기 전에 씁니다. <code>DatePicker</code>는 바른 날짜만 넘기므로 그
          값은 다시 확인하지 않아도 됩니다. 없는 날짜를 치면 오류 문구를
          보여줍니다.
          <GuideCase call='validateDate("20260228")' result="true">
            있는 날짜
          </GuideCase>
          <GuideCase call='validateDate("20260230")' result="false">
            2월 30일은 없음
          </GuideCase>
          <GuideCase call='validateDate("20280229")' result="true">
            윤년의 2월 29일
          </GuideCase>
          <GuideCase call="validateDate(undefined)" result="false">
            값이 없으면 없는 날짜
          </GuideCase>
          <GuideCase call='validateDate("2026-12-09")' result="false">
            구분 글자가 있으면 숫자 8자리가 아님
          </GuideCase>
          <GuideCase call='validateDate("2026120")' result="false">
            8자리가 아님
          </GuideCase>
          <GuideHint>생일을 바꿔 보세요</GuideHint>
        </GuideExample>

        <GuideExample file="FormatDateExample" title="서식 바꾸기">
          목록·상세 화면에서 API가 준 <code>yyyyMMdd</code>를 보여줄 때 씁니다.
          서식의 <code>yyyy</code>, <code>MM</code>, <code>dd</code> 자리에
          연·월·일을 넣고 그 사이 글자는 그대로 둡니다. 날짜 입력이 입력 중인
          값을 보여줄 때도 쓰는 함수라 8자리보다 짧은 숫자도 받고, 사이 글자는
          그 뒤 자리의 숫자가 있을 때만 붙습니다. 있는 날짜인지는 확인하지
          않습니다. 같은 값을 여러 서식으로 보여줍니다.
          <GuideCase call='formatDate("20261209")' result='"2026-12-09"'>
            기본 서식
          </GuideCase>
          <GuideCase call="formatDate(null)" result='""'>
            서버가 빈 컬럼을 null로 준 경우
          </GuideCase>
          <GuideCase
            call='formatDate("20261209", "yyyy.MM.dd")'
            result='"2026.12.09"'
          >
            사이 글자를 바꿈
          </GuideCase>
          <GuideCase
            call='formatDate("20261209", "MM/dd/yyyy")'
            result='"12/09/2026"'
          >
            자리 순서도 바꿀 수 있음
          </GuideCase>
          <GuideCase call='formatDate("20261")' result='"2026-1"'>
            입력 중인 값. 사이 글자는 그 뒤 숫자가 있을 때만 붙음
          </GuideCase>
          <GuideCase
            call='formatDate("2026120", "yyyy년 MM월 dd일")'
            result='"2026년 12월 0"'
          >
            끝의 글자(일)는 8자리를 다 쳤을 때 붙음
          </GuideCase>
          <GuideCase call='formatDate("20260230")' result='"2026-02-30"'>
            있는 날짜인지 확인하지 않음
          </GuideCase>
          <GuideHint>숫자를 지우거나 더 쳐 보세요</GuideHint>
        </GuideExample>

        <GuideExample file="AddDaysExample" title="날 수 더하기">
          월말·연말을 지나면 다음 달·다음 해로 넘어갑니다. 날짜 입력의 일·주
          단위 빠른 기간은 이 함수로 시작일을 구하고, DB의{" "}
          <code>SYSDATE - n</code>과 결과가 같습니다.
          <GuideCase call='addDays("20261209", 1)' result='"20261210"'>
            다음 날
          </GuideCase>
          <GuideCase call='addDays("20261231", 1)' result='"20270101"'>
            해를 넘어감
          </GuideCase>
          <GuideCase call='addDays("20260301", -1)' result='"20260228"'>
            2026년 2월은 28일까지
          </GuideCase>
          <GuideCase call='addDays("20261209", -7)' result='"20261202"'>
            1주 전
          </GuideCase>
          <GuideHint>기준일과 날 수를 바꿔 보세요</GuideHint>
        </GuideExample>

        <GuideExample file="AddMonthsExample" title="개월 수 더하기">
          결과 달에 같은 날이 없으면 그 달의 마지막 날이 되고, 원래 날짜가 그
          달의 마지막 날이면 결과도 마지막 날이 됩니다. 날짜 입력의 월·년 단위
          빠른 기간은 이 함수로 시작일을 구합니다. 서버에서 같은 기간을 계산할
          때도 <code>ADD_MONTHS</code>와 같은 규칙을 써야 화면과 결과가
          같습니다. Java의 <code>LocalDate.minusMonths</code>는 말일을 다르게
          계산합니다. (<code>20260228</code>의 1개월 전: <code>ADD_MONTHS</code>
          는 <code>20260131</code>, <code>minusMonths</code>는{" "}
          <code>20260128</code>)
          <GuideCase call='addMonths("20261209", -1)' result='"20261109"'>
            같은 날
          </GuideCase>
          <GuideCase call='addMonths("20260331", -1)' result='"20260228"'>
            2월에 31일이 없어 그 달의 마지막 날
          </GuideCase>
          <GuideCase call='addMonths("20260130", 1)' result='"20260228"'>
            2월에 30일이 없어 그 달의 마지막 날
          </GuideCase>
          <GuideCase call='addMonths("20260228", -1)' result='"20260131"'>
            마지막 날은 마지막 날로
          </GuideCase>
          <GuideCase call='addMonths("20260430", 1)' result='"20260531"'>
            4월 30일은 마지막 날이라 5월 31일
          </GuideCase>
          <GuideCase call='addMonths("20240229", 12)' result='"20250228"'>
            1년 뒤. 윤년의 2월 29일은 다음 해 2월의 마지막 날
          </GuideCase>
          <GuideHint>기준일과 개월 수를 바꿔 보세요</GuideHint>
        </GuideExample>

        <GuideExample file="GetMonthStartExample" title="이번 달 조회 기간">
          조회 기간의 기본값을 &quot;이번 달&quot;로 채우거나, 달 단위로 묶어
          보여줄 때 씁니다. 지난달 1일은{" "}
          <code>getMonthStart(addMonths(today(), -1))</code>로 구합니다. 조회
          기간의 기본값을 이번 달 1일부터 오늘까지로 채웁니다.
          <GuideCase call='getMonthStart("20261209")' result='"20261201"'>
            그 달 1일
          </GuideCase>
          <GuideCase call='getMonthStart("20260131")' result='"20260101"'>
            말일도 그 달 1일
          </GuideCase>
          <GuideCase call='getMonthStart("20260301")' result='"20260301"'>
            1일이면 그대로
          </GuideCase>
          <GuideHint>조회 기간 달력을 열어 보세요</GuideHint>
        </GuideExample>

        <GuideExample file="GetDayCountExample" title="기간 날 수 세기">
          휴가 일수나 조회 기간 제한(최대 31일 등)처럼 양 끝을 포함한 날 수가
          필요할 때 씁니다. 주말과 공휴일도 셉니다. 종료일이 시작일보다 앞서면 0
          이하가 나오므로, 순서가 맞는지 먼저 확인합니다. 기간 입력(
          <code>DateRangePicker</code>)의 순서와 최대 일수는 공통 검사(
          <code>validateForm</code>)가 검사합니다.
          <GuideCase call='getDayCount("20261209", "20261209")' result="1">
            같은 날도 하루
          </GuideCase>
          <GuideCase call='getDayCount("20261201", "20261231")' result="31">
            한 달
          </GuideCase>
          <GuideCase call='getDayCount("20260101", "20261231")' result="365">
            한 해
          </GuideCase>
          <GuideCase call='getDayCount("20261210", "20261209")' result="0">
            종료일이 앞서면 0 이하
          </GuideCase>
          <GuideHint>휴가 기간을 바꿔 보세요</GuideHint>
        </GuideExample>
      </GuideExampleSection>

      <GuideUsageSection>
        <GuideUsage>
          <GuideGood
            title="날짜 계산은 dateUtil로"
            code="const startDt = addMonths(today(), -1);"
          >
            말일 처리가 DB의 ADD_MONTHS와 같아 서버 검사와 결과가 맞습니다.
          </GuideGood>
          <GuideBad
            title="Date로 직접 계산"
            code={
              "const date = new Date();\ndate.setMonth(date.getMonth() - 1);"
            }
          >
            3월 31일의 1개월 전이 3월 3일이 됩니다. 없는 날짜(2월 31일)를 다음
            달로 넘기기 때문입니다.
          </GuideBad>
        </GuideUsage>
        <GuideUsage>
          <GuideGood
            title="날짜 비교는 문자열 그대로"
            code={
              '// 시작일이 종료일보다 뒤\nif (form.startDt > form.endDt) {\n  formError.endDt = "종료일은 시작일 이후여야 합니다.";\n}'
            }
          >
            <code>yyyyMMdd</code>는 길이가 같아 문자열 크기가 날짜 순서와
            같습니다.
          </GuideGood>
          <GuideBad
            title="new Date(날짜 값)"
            code={
              "if (new Date(form.startDt) > new Date(form.endDt)) {\n  ...\n}"
            }
          >
            <code>new Date("20261209")</code>는 Invalid Date라 비교가 늘{" "}
            <code>false</code>입니다.
          </GuideBad>
        </GuideUsage>
        <GuideUsage>
          <GuideGood
            title="Date는 toDateValue로"
            code="const startDt = toDateValue(startDate);"
          >
            브라우저 시간대의 날짜를 그대로 씁니다.
          </GuideGood>
          <GuideBad
            title="toISOString으로 자르기"
            code='const startDt = startDate.toISOString().slice(0, 10).replaceAll("-", "");'
          >
            UTC로 바뀌어 한국 시간 0시~9시에는 전날이 됩니다.
          </GuideBad>
        </GuideUsage>
        <GuideUsage>
          <GuideGood
            title="보여줄 때는 formatDate"
            code={"<td>{formatDate(user.regDt)}</td>"}
          >
            서식을 바꿀 때 한 곳만 고치면 됩니다.
          </GuideGood>
          <GuideBad
            title="문자열을 잘라 붙이기"
            code={
              "<td>{`${user.regDt.slice(0, 4)}-${user.regDt.slice(4, 6)}-${user.regDt.slice(6)}`}</td>"
            }
          >
            화면마다 다르게 쓰게 되고, 빈 값이면 '--'가 보입니다.
          </GuideBad>
        </GuideUsage>
      </GuideUsageSection>
    </GuideUtilPage>
  );
}
