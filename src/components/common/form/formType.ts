/**
 * 폼 입력 컴포넌트가 함께 쓰는 타입을 정의한다.
 *
 * 화면은 이 파일 대신 `@/components/common/form/Form`에서 가져온다.
 */
import type { DateRangeValueType } from "@/components/common/calendar/calendarType";

/** 폼 입력의 크기. `xs` 28px, `sm` 32px, `md` 38px, `lg` 46px, `xl` 52px (Button과 같음) */
export type FormSizeType = "xs" | "sm" | "md" | "lg" | "xl";

/** Select, Checkbox, Radio, Switch의 선택지 하나 */
export type OptionType = {
  /** 고르면 넘어가는 값 */
  value: string;

  /** 화면에 보여줄 이름 */
  label: string;

  /** 고를 수 없는지 여부 */
  disabled?: boolean;
};

/**
 * 폼의 검사 결과. 키는 폼 필드 이름, 값은 오류 문구.
 *
 * 오류가 없는 필드는 키를 넣지 않거나 값을 비움
 *
 * @example
 * { userNm: "이름을 입력해 주세요.", email: "이메일 형식을 확인해 주세요." }
 */
export type FormErrorType = Record<string, string | undefined>;

/**
 * `Form`(`SearchPanel`)의 `ref`로 받는 것. 화면은 직접 쓰지 않고 `validateForm(formRef)`에 넘김
 *
 * @example
 * const formRef = useRef<FormHandleType>(null);
 * <Form ref={formRef} onChange={handleChangeForm}>
 */
export type FormHandleType = {
  /** 안의 입력을 공통 검사해 결과를 돌려줌 */
  validate: () => FormErrorType;
};

/** 모든 입력의 검사 규칙에 공통인 항목 */
type FieldRuleBaseType = {
  /** 폼 필드 이름. 검사 결과의 키 */
  name: string;

  /** 오류 문구에 쓸 이름. 없으면 이름 없이 문구를 만듦 */
  label?: string;

  /** 필수 입력 여부 */
  required: boolean;

  /** 막혀 있는지 여부. 막힌 입력은 고칠 수 없어 검사하지 않음 */
  disabled: boolean;
};

/** 글자 입력(`Input`, `InputPassword`, `Textarea`)의 검사 규칙 */
export type TextFieldRuleType = FieldRuleBaseType & {
  /** 입력 종류 */
  kind: "text";

  /** 값 */
  value: string;

  /** 검사할 형식. `email` 이메일, `url` 주소. 없으면 형식을 검사하지 않음 */
  format?: "email" | "url";

  /** 최소 길이(byte) */
  min?: number;

  /** 최대 길이(byte) */
  max?: number;
};

/** 전화번호 입력(`InputPhone`)의 검사 규칙 */
export type PhoneFieldRuleType = FieldRuleBaseType & {
  /** 입력 종류 */
  kind: "phone";

  /** 값. 숫자만 있는 문자열 */
  value: string;
};

/** 숫자 입력(`InputNumber`)의 검사 규칙 */
export type NumberFieldRuleType = FieldRuleBaseType & {
  /** 입력 종류 */
  kind: "number";

  /** 값. 비어 있으면 `null` */
  value: number | null;

  /** 최솟값 */
  min?: number;

  /** 최댓값 */
  max?: number;
};

/** 날짜 입력(`DatePicker`)의 검사 규칙 */
export type DateFieldRuleType = FieldRuleBaseType & {
  /** 입력 종류 */
  kind: "date";

  /** 값 (`yyyyMMdd`). 비어 있으면 빈 문자열 */
  value: string;

  /** 고를 수 있는 첫 날짜 (`yyyyMMdd`) */
  min?: string;

  /** 고를 수 있는 마지막 날짜 (`yyyyMMdd`) */
  max?: string;
};

/** 기간 입력(`DateRangePicker`)의 검사 규칙 */
export type DateRangeFieldRuleType = FieldRuleBaseType & {
  /** 입력 종류 */
  kind: "dateRange";

  /** 값. 날짜는 `yyyyMMdd`, 비어 있으면 빈 문자열 */
  value: DateRangeValueType;

  /** 고를 수 있는 첫 날짜 (`yyyyMMdd`) */
  min?: string;

  /** 고를 수 있는 마지막 날짜 (`yyyyMMdd`) */
  max?: string;

  /** 기간의 최대 일수. 시작일·종료일 포함 */
  maxDays?: number;
};

/** 고르는 입력(`Select`, `Checkbox`, `Radio`, `Switch`)의 검사 규칙 */
export type OptionFieldRuleType = FieldRuleBaseType & {
  /** 입력 종류 */
  kind: "option";

  /** 값. 고르지 않았으면 빈 문자열, `null`, `false`, 빈 배열 */
  value: boolean | string | string[] | null;
};

/**
 * 입력 하나의 검사 규칙. 입력이 받은 props에서 검사에 쓰는 것만 모은 것.
 *
 * 입력이 그려질 때 감싼 `Form`에 올려 두고, 화면이 `validateForm(formRef)`를 부르면 `Form`이 이것으로 검사함
 */
export type FieldRuleType =
  | TextFieldRuleType
  | PhoneFieldRuleType
  | NumberFieldRuleType
  | DateFieldRuleType
  | DateRangeFieldRuleType
  | OptionFieldRuleType;

/** Checkbox·Radio의 선택지 방향. `H` 가로, `V` 세로 */
export type OptionDirectionType = "H" | "V";

/**
 * Checkbox·Radio를 가로로 놓을 때 선택지 하나의 너비.
 *
 * - `column`: 열마다 그 열에서 가장 긴 선택지에 맞춤
 * - `auto`: 선택지마다 글자 길이만큼
 * - `max`: 모든 선택지를 가장 긴 선택지에 맞춤
 * - 숫자: 그 너비(px). 넘치는 글자는 말줄임
 */
export type OptionItemWidthType = "column" | "auto" | "max" | number;

/** 모든 폼 입력이 받는 props. 라벨, 도움말, 오류, 크기, 배치 */
export type FormFieldProps = {
  /** 입력 위에 보여줄 이름. 있으면 그 아래에 오류 문구 자리를 늘 비워 둠 */
  label?: string;

  /** 필수 입력 여부. `true`면 라벨 옆에 `*` 표시. 공통 검사(`validateForm`)가 빈 값을 오류로 봄 */
  required?: boolean;

  /** 라벨 옆 도움말 아이콘을 누르면 보여줄 설명. 문자열의 `\n`은 줄바꿈 */
  help?: string;

  /**
   * 폼 필드 이름. 보통 컬럼명 (예: `userNm`). 필수.
   *
   * 값이 바뀌면 감싼 `Form`의 `onChange`가 이 이름과 바뀐 값을 받음
   */
  name: string;

  /** 오류 문구. 넣은 그대로 보여줌. 비우면 사라짐 */
  error?: string;

  /** 크기. 기본 `md` */
  size?: FormSizeType;

  /** 너비. 숫자는 px. 없으면 놓인 자리의 너비를 채움 */
  width?: number | string;

  /**
   * 줄(`FormRow`, 조회 조건의 `SearchRow`)에서 남은 칸을 채우는지 여부. 뒤에 오는 입력에는 한 칸씩 남김.
   *
   * 줄 바로 아래에 둔 입력에만 동작함. 입력을 `Field`로 묶었으면 안의 입력이 아니라 `Field`에 줌.
   * 그 밖의 자리(줄 없는 `Form` 안, `Field` 안, 다른 태그 안)에서는 아무 일도 하지 않음
   */
  full?: boolean;

  /** 배치(바깥 여백, 너비, 정렬)에 쓸 클래스. 라벨과 오류 문구까지 감싼 틀에 붙음 */
  className?: string;
};
