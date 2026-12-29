/**
 * 프론트 가이드의 날짜 입력 화면(`/guide/front/component/date`)을 정의한다.
 *
 * `DatePicker`와 `DateRangePicker`의 props, 고쳐서 실행할 수 있는 예제, 맞는 쓰임과 틀린 쓰임을 보여준다.
 */
import {
  GuideComponentPage,
  GuidePropsSection,
} from "@/features/guide/GuideComponentPage";
import {
  GuideExample,
  GuideExampleSection,
  GuideHint,
} from "@/features/guide/GuideExample";
import { GuideDescription } from "@/features/guide/GuidePage";
import { GuideProp, GuidePropsTable } from "@/features/guide/GuidePropsTable";
import {
  GuideBad,
  GuideGood,
  GuideUsage,
  GuideUsageSection,
} from "@/features/guide/GuideUsage";

/** 두 날짜 입력이 함께 받는 폼 입력 공통 props의 행. 여러 props 표가 함께 씀 */
const FORM_FIELD_PROP_ROWS = (
  <>
    <GuideProp name="label" type="string" example="DatePickerBasicExample">
      입력 위에 보여줄 이름. 있으면 오류가 없어도 그 아래에 오류 문구 자리를
      비워 둡니다. 달력 시트의 제목으로도 씁니다.
    </GuideProp>
    <GuideProp
      name="required"
      type="boolean"
      defaultValue="false"
      example="DateRangePickerValidateExample"
    >
      필수 입력. 라벨 옆에 <code>*</code>를 표시하고, 저장할 때 공통 검사(
      <code>validateForm</code>)가 빈 값을 오류로 봅니다. 기간은 시작일과
      종료일이 모두 있어야 통과합니다.
    </GuideProp>
    <GuideProp name="help" type="string" example="DatePickerMinMaxExample">
      라벨 옆 도움말 아이콘을 누르면 보여줄 설명. \n은 줄바꿈
    </GuideProp>
    <GuideProp
      name="error"
      type="string"
      example="DateRangePickerValidateExample"
    >
      오류 문구. 넣은 그대로 빨간 테두리와 입력 아래 한 줄로 보여주고, 비우면
      사라집니다.
    </GuideProp>
    <GuideProp
      name="size"
      type='"xs" | "sm" | "md" | "lg" | "xl"'
      defaultValue='"md"'
      example="DatePickerSizeExample"
    >
      높이 28 · 32 · 38 · 44 · 52px. Button과 같은 단계입니다.
    </GuideProp>
    <GuideProp
      name="width"
      type="number | string"
      example="DatePickerWidthExample"
    >
      너비. 숫자는 px. 없으면 PC는 날짜 길이에 맞춘 너비(
      <code>DatePicker</code> 176px, <code>DateRangePicker</code> 290px)이고, 줄
      안에서도 같습니다. 놓인 칸이 더 좁으면 칸에 맞춥니다. <code>full</code>
      이거나 모바일이면 놓인 칸을 채웁니다.
    </GuideProp>
    <GuideProp
      name="full"
      type="boolean"
      defaultValue="false"
      example="DateRangePickerFullExample"
    >
      줄(<code>FormRow</code>, 조회 조건의 <code>SearchRow</code>)에서 남은 칸을
      차지하고 입력칸도 칸을 채웁니다. 뒤에 오는 입력의 칸은 남깁니다. 주지
      않으면 <code>DatePicker</code>는 1칸, <code>DateRangePicker</code>는 2칸을
      차지하고 입력칸은 날짜 길이에 맞춘 너비입니다. 칸 계산은 줄 바로 아래에 둔
      입력에만 동작합니다. 입력을 <code>Field</code>로 묶었으면 안의 입력이
      아니라 <code>Field</code>에 줍니다.
    </GuideProp>
    <GuideProp
      name="height"
      type="number | string"
      example="DatePickerWidthExample"
    >
      높이. 숫자는 px. <code>size</code>보다 우선합니다.
    </GuideProp>
    <GuideProp
      name="disabled"
      type="boolean"
      defaultValue="false"
      example="DatePickerSizeExample"
    >
      막습니다. 직접 칠 수도, 달력을 열 수도 없습니다.
    </GuideProp>
    <GuideProp name="className" type="string" example="DatePickerWidthExample">
      배치(바깥 여백, 너비, 정렬)에만 씁니다. 라벨과 오류 문구까지 감싼 틀에
      붙습니다.
    </GuideProp>
  </>
);

/**
 * 날짜 입력 가이드 화면을 그린다.
 */
export default function ComponentDate() {
  return (
    <GuideComponentPage
      path={[
        "components/common/calendar/DatePicker",
        "components/common/calendar/DateRangePicker",
      ]}
    >
      <GuidePropsSection>
        <GuideDescription>
          날짜 입력은 폼 입력이라 진입 파일 <code>form/Form</code>에서
          가져옵니다. 표에 없는 <code>id</code>, <code>aria-label</code>
          (라벨이 없을 때)도 받습니다.
        </GuideDescription>

        <GuidePropsTable component="DatePicker">
          <GuideProp
            name="name"
            type="string"
            required
            example="DatePickerBasicExample"
          >
            폼 필드 이름. 보통 컬럼명입니다. 값이 바뀌면 감싼 <code>Form</code>
            의 <code>onChange</code>가 이 이름과 바뀐 값을 받습니다.
          </GuideProp>
          <GuideProp
            name="value"
            type="string"
            example="DatePickerBasicExample"
          >
            날짜 <code>yyyyMMdd</code>. 고르지 않았으면 <code>""</code>. 없으면(
            <code>undefined</code>, <code>null</code>) 빈 값으로 봅니다.
            화면에는 <code>yyyy-MM-dd</code>로 보여줍니다.
          </GuideProp>
          <GuideProp
            name="onChange"
            type="(value: string) => void"
            example="DatePickerBasicExample"
          >
            달력에서 고르거나, 날짜를 끝까지 바르게 쳤거나, 지웠을 때 값만
            넘깁니다. 다 치지 못했거나 없는 날짜, <code>min</code>·
            <code>max</code> 밖의 날짜는 칸을 떠날 때 원래 값으로 되돌리고
            부르지 않습니다.
          </GuideProp>
          <GuideProp name="min" type="string" example="DatePickerMinMaxExample">
            이 날짜(<code>yyyyMMdd</code>) 전은 고를 수 없습니다. 쳐 넣으면 원래
            값으로 되돌립니다. 서버에서 받았거나 화면이 넣은 값이 범위 밖이면
            공통 검사(<code>validateForm</code>)가 오류로 알립니다.
          </GuideProp>
          <GuideProp name="max" type="string" example="DatePickerMinMaxExample">
            이 날짜(<code>yyyyMMdd</code>) 뒤는 고를 수 없습니다. 쳐 넣으면 원래
            값으로 되돌립니다. 서버에서 받았거나 화면이 넣은 값이 범위 밖이면
            공통 검사(<code>validateForm</code>)가 오류로 알립니다.
          </GuideProp>
          <GuideProp
            name="placeholder"
            type="string"
            defaultValue='"yyyy-MM-dd"'
            example="DatePickerPlaceholderExample"
          >
            빈 값일 때 보여줄 글자
          </GuideProp>
          {FORM_FIELD_PROP_ROWS}
        </GuidePropsTable>
        <GuidePropsTable component="DateRangePicker">
          <GuideProp
            name="name"
            type="string"
            required
            example="DateRangePickerBasicExample"
          >
            폼 필드 이름. 보통 컬럼명입니다. 값이 바뀌면 감싼 <code>Form</code>
            의 <code>onChange</code>가 이 이름과 바뀐 값을 받습니다.
          </GuideProp>
          <GuideProp
            name="value"
            type="DateRangeValueType"
            example="DateRangePickerBasicExample"
          >
            기간 <code>{"{ start, end }"}</code>. 날짜는 <code>yyyyMMdd</code>,
            고르지 않았으면 <code>""</code>. 없으면(<code>undefined</code>,{" "}
            <code>null</code>) 빈 기간으로 봅니다.
          </GuideProp>
          <GuideProp
            name="onChange"
            type="(value: DateRangeValueType) => void"
            example={[
              "DateRangePickerValidateExample",
              "DateRangePickerBasicExample",
            ]}
          >
            종료일이나 빠른 기간을 고르거나, 날짜를 끝까지 쳤거나, 지웠을 때
            기간 전체를 넘깁니다. 직접 칠 때는 시작일이 종료일보다 늦거나 최대
            일수를 넘어도 그대로 넘기고, 저장할 때 공통 검사(
            <code>validateForm</code>)가 오류로 알립니다.
          </GuideProp>
          <GuideProp
            name="quick"
            type="boolean"
            defaultValue="true"
            example={[
              "DateRangePickerMonthsExample",
              "DateRangePickerBasicExample",
            ]}
          >
            달력 아래에 빠른 기간 칩을 보일지 여부. 입력 폼처럼 필요 없는 곳에서
            끕니다.
          </GuideProp>
          <GuideProp
            name="quickList"
            type="DateQuickType[]"
            defaultValue="당일 ~ 1년"
            example="DateRangePickerQuickExample"
          >
            빠른 기간 목록. <code>{'{ count: 3, unit: "M" }'}</code>처럼 넘기고,
            칩 이름은 자동으로 만듭니다. 단위는 <code>D</code> 일,{" "}
            <code>W</code> 주, <code>M</code> 개월, <code>Y</code> 년. 기본은
            당일·1주일·1개월·3개월 ·6개월·1년
          </GuideProp>
          <GuideProp
            name="maxDays"
            type="number"
            example="DateRangePickerQuickExample"
          >
            고를 수 있는 최대 일수. 시작일과 종료일을 모두 셉니다. 달력에서
            시작일을 누르면 넘는 날은 고를 수 없게 됩니다. 직접 쳐서 넘긴 기간은
            저장할 때 공통 검사(<code>validateForm</code>)가 오류로 알립니다.
          </GuideProp>
          <GuideProp
            name="months"
            type="2 | 3"
            defaultValue="2"
            example="DateRangePickerMonthsExample"
          >
            PC에서 나란히 보여줄 달 수. 모바일은 늘 한 달입니다.
          </GuideProp>
          <GuideProp
            name="min"
            type="string"
            example="DateRangePickerMinMaxExample"
          >
            이 날짜(<code>yyyyMMdd</code>) 전은 고를 수 없습니다. 쳐 넣으면 원래
            값으로 되돌립니다. 서버에서 받았거나 화면이 넣은 값이 범위 밖이면
            공통 검사(<code>validateForm</code>)가 오류로 알립니다.
          </GuideProp>
          <GuideProp
            name="max"
            type="string"
            example="DateRangePickerMinMaxExample"
          >
            이 날짜(<code>yyyyMMdd</code>) 뒤는 고를 수 없습니다. 쳐 넣으면 원래
            값으로 되돌립니다. 서버에서 받았거나 화면이 넣은 값이 범위 밖이면
            공통 검사(<code>validateForm</code>)가 오류로 알립니다.
          </GuideProp>
          {FORM_FIELD_PROP_ROWS}
        </GuidePropsTable>
      </GuidePropsSection>

      <GuideExampleSection>
        <GuideDescription>
          모바일에서는 자판 대신 아래에서 올라오는 시트로 고릅니다. 모바일
          보기는 폭만 줄여 보여주므로, 시트는 브라우저 폭을 1023px 이하로 줄여
          확인합니다.
        </GuideDescription>

        <GuideExample file="DatePickerBasicExample" title="기본">
          숫자를 바로 쳐도(<code>20261208</code> → <code>2026-12-08</code>)
          되고, 칸이나 달력 버튼을 눌러 달력에서 골라도 됩니다. 값은 늘{" "}
          <code>""</code>이거나 있는 날짜입니다.
          <GuideHint>20261208을 쳐 보세요</GuideHint>
        </GuideExample>

        <GuideExample file="DatePickerMinMaxExample" title="고를 수 있는 범위">
          범위 밖의 날은 달력에서 흐리게 보이고, 쳐 넣으면 원래 값으로
          되돌립니다. 날짜 계산은 <code>@/utils/dateUtil</code>의{" "}
          <code>today()</code>, <code>addDays()</code>, <code>addMonths()</code>
          를 씁니다.
        </GuideExample>

        <GuideExample file="DatePickerSizeExample" title="크기·비활성">
          다른 폼 입력, Button과 같은 높이 단계입니다. 막힌 입력은 달력을 열 수
          없습니다.
          <GuideHint>size="xs"를 지우면 기본 md가 됩니다</GuideHint>
        </GuideExample>

        <GuideExample file="DatePickerPlaceholderExample" title="빈 값 글자">
          기본은 날짜 형식(<code>yyyy-MM-dd</code>)입니다. 비워 둔 값에 뜻이
          있을 때만 바꿉니다.
        </GuideExample>

        <GuideExample file="DatePickerWidthExample" title="너비·높이·배치">
          PC는 줄(<code>FormRow</code>, <code>SearchRow</code>) 안팎 모두 날짜
          길이에 맞춘 너비이고, 모바일은 칸을 채웁니다. 다른 너비·높이는{" "}
          <code>width</code>·<code>height</code>로, 남은 자리 채우기 같은 배치는{" "}
          <code>className</code>으로 줍니다.
        </GuideExample>

        <GuideExample
          file="DateRangePickerFullExample"
          title="조회 조건의 기간 칸"
          device="pc"
        >
          기간은 날짜 두 개라 줄에서 기본 2칸을 차지하고, 입력칸은 날짜 두 개가
          들어가는 폭입니다. <code>full</code>을 주면 뒤 조건의 칸을 남기고 남은
          칸을 모두 차지하며 입력칸도 칸을 채웁니다.
        </GuideExample>

        <GuideExample file="DateRangePickerBasicExample" title="기간 기본">
          달력에서 시작일을 누른 뒤 종료일을 누릅니다. 시작일보다 이른 날을
          누르면 그 날이 새 시작일이 됩니다. 빠른 기간은 오늘을 종료일로 하고,
          개월·년은 DB의 <code>ADD_MONTHS</code>와 같게 계산합니다.
          <GuideHint>1개월 칩을 눌러 보세요</GuideHint>
        </GuideExample>

        <GuideExample file="DateRangePickerQuickExample" title="빠른 기간">
          조회 기간에 제한이 있으면 빠른 기간도 그 안으로 맞춥니다. 시작일을
          고르면 최대 일수를 넘는 날은 고를 수 없습니다.
          <GuideHint>{'{ count: 3, unit: "M" }을 더해 보세요'}</GuideHint>
        </GuideExample>

        <GuideExample
          file="DateRangePickerMonthsExample"
          title="달 수"
          device="pc"
        >
          기본은 두 달이고, 계약 기간처럼 긴 기간은 석 달을 나란히 보여줍니다.
          모바일은 늘 한 달이라 PC 전용입니다. 입력 폼에서는{" "}
          <code>quick={"{false}"}</code>로 빠른 기간을 숨깁니다.
        </GuideExample>

        <GuideExample file="DateRangePickerMinMaxExample" title="기간 범위">
          범위 밖의 날은 달력에서 흐리게 보이고, 쳐 넣으면 원래 값으로
          되돌립니다. 범위를 벗어나는 빠른 기간은 누를 수 없습니다.
        </GuideExample>

        <GuideExample file="DateRangePickerValidateExample" title="검사">
          입력에 <code>name</code>을 주면 값이 바뀔 때 <code>Form</code>의{" "}
          <code>onChange</code>가 그 이름과 값을 받습니다. 저장할 때{" "}
          <code>validateForm(formRef)</code>가 날짜 입력의 props를 검사합니다.
          날짜는 빈 값(<code>required</code>)과 범위(
          <code>min</code>·<code>max</code>)를, 기간은 여기에 더해 시작일 ≤
          종료일과 최대 일수(<code>maxDays</code>)를 봅니다. 직접 쳐서 순서가
          바뀌거나 최대 일수를 넘긴 기간은 입력이 막지 않으므로 여기서 걸립니다.
          다른 칸과 비교하는 검사(발표일이 행사 종료일 뒤인지)는 화면이 결과에
          더합니다. 검사 순서와 오류 문구는 폼 입력 화면의 검사·공통 검사
          규칙에서 봅니다.
          <GuideHint>
            저장을 누르고, 기간을 고쳐 다시 저장해 보세요. 기간을 14일 넘게 쳐
            넣어 보세요
          </GuideHint>
        </GuideExample>
      </GuideExampleSection>

      <GuideUsageSection>
        <GuideUsage>
          <GuideGood
            title="날짜 계산은 dateUtil로"
            code={
              'import { addMonths, today } from "@/utils/dateUtil";\n\nconst todayValue = today();\nconst start = addMonths(todayValue, -1);'
            }
          >
            값은 <code>yyyyMMdd</code> 문자열 그대로 다룹니다. 개월 계산이 DB의{" "}
            <code>ADD_MONTHS</code>와 같아 서버와 결과가 맞습니다.
          </GuideGood>
          <GuideBad
            title="Date로 직접 계산하기"
            code={
              "const date = new Date();\ndate.setMonth(date.getMonth() - 1);\nconst start = date.toISOString().slice(0, 10);"
            }
          >
            월말 계산이 DB와 다르고(03-31의 1개월 전이 03-03),{" "}
            <code>toISOString()</code>은 UTC라 한국 시각 오전 9시 전에는 하루 전
            날짜가 됩니다.
          </GuideBad>
        </GuideUsage>
        <GuideUsage>
          <GuideGood
            title="순서와 최대 일수는 공통 검사에서"
            code={
              '<DateRangePicker\n  name="period"\n  label="조회 기간"\n  maxDays={31}\n  value={filter.period}\n  error={filterError.period}\n/>\n\nconst error = validateForm(searchRef);'
            }
          >
            조회·저장할 때 공통 검사가 시작일 ≤ 종료일과 최대 일수를 검사하고,
            오류는 error로 넘깁니다. 화면에서 순서를 다시 검사하지 않습니다.
          </GuideGood>
          <GuideBad
            title="onChange에서 값을 고쳐 넣기"
            code={
              "onChange={(period) =>\n  setPeriod(period.start > period.end\n    ? { start: period.end, end: period.start }\n    : period)}"
            }
          >
            시작일을 고치는 중에 종료일이 몰래 바뀌어 사용자가 친 값과
            달라집니다.
          </GuideBad>
        </GuideUsage>
      </GuideUsageSection>
    </GuideComponentPage>
  );
}
