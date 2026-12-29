/**
 * 한 줄 글자 입력(`Input`)을 정의한다.
 *
 * 숫자는 `InputNumber`, 전화번호는 `InputPhone`, 비밀번호는 `InputPassword`를 쓴다.
 */
import { useId } from "react";
import type { ChangeEvent, ComponentProps } from "react";
import {
  CONTROL_INPUT_CLASS,
  ControlBox,
} from "@/components/common/form/ControlBox";
import { Field } from "@/components/common/form/Field";
import type { FormFieldProps } from "@/components/common/form/formType";
import {
  getFieldDescribedBy,
  useFieldChange,
} from "@/components/common/form/useFieldChange";
import { useFieldRule } from "@/components/common/form/useFieldRule";

/** `Input`이 받는 입력 종류. 휴대폰에서 종류에 맞는 자판이 뜸 */
export type InputTypeType = "text" | "email" | "url" | "search";

/**
 * `Input`의 props. 그 밖의 `<input>` 속성(`placeholder`, `autoComplete` 등)도 그대로 받음.
 *
 * 길이는 `min`·`max`(byte)로 정하므로 `minLength`·`maxLength`는 받지 않음
 */
type InputProps = Omit<
  ComponentProps<"input">,
  | "type"
  | "size"
  | "value"
  | "defaultValue"
  | "onChange"
  | "width"
  | "height"
  | "required"
  | "className"
  | "children"
  | "aria-invalid"
  | "aria-required"
  | "min"
  | "max"
  | "minLength"
  | "maxLength"
> &
  FormFieldProps & {
    /**
     * 입력 종류. 기본 `text`.
     *
     * `email`·`url`은 공통 검사(`validateForm`)가 형식도 검사함
     */
    type?: InputTypeType;

    /**
     * 최소 길이(byte). 공통 검사가 글자 수(÷ 3, 올림)로 바꿔 검사함.
     *
     * 한글·영문·숫자 모두 1글자를 1자로 셈 (`min={6}` → 2자 이상)
     */
    min?: number;

    /**
     * 최대 길이(byte). DB 컬럼 크기를 그대로 줌. 공통 검사가 글자 수(÷ 3, 내림)로 바꿔 검사함.
     *
     * 입력은 막지 않고 저장할 때 오류로 알림 (`max={90}` → 30자 이하)
     */
    max?: number;

    /** 값. 없으면(`undefined`, `null`) 빈 값으로 봄 */
    value?: string | null;

    /** 값이 바뀔 때. 바뀐 값을 받음 */
    onChange?: (value: string) => void;

    /** 입력 앞에 둘 Lucide 아이콘 이름 (예: `search`) */
    icon?: string;

    /** 높이. 숫자는 px. `size`보다 우선 */
    height?: number | string;
  };

/**
 * 한 줄 글자 입력을 그린다.
 *
 * @param props 입력 속성
 * @param props.label 입력 위에 보여줄 이름
 * @param props.required 필수 입력 여부
 * @param props.help 라벨 옆 도움말
 * @param props.name 폼 필드 이름
 * @param props.error 오류 문구
 * @param props.size 크기. 기본 `md`
 * @param props.width 너비. 숫자는 px
 * @param props.full 줄(`FormRow`, `SearchRow`) 바로 아래에서 남은 칸을 채우는지 여부. `Field`로 묶었으면 `Field`에 줌
 * @param props.height 높이. 숫자는 px
 * @param props.className 배치에 쓸 클래스
 * @param props.type 입력 종류. 기본 `text`
 * @param props.min 최소 길이(byte)
 * @param props.max 최대 길이(byte)
 * @param props.value 값
 * @param props.onChange 값이 바뀔 때
 * @param props.icon 입력 앞에 둘 아이콘 이름
 *
 * @example
 * <Input name="userNm" label="이름" required max={90} value={form.userNm} error={formError.userNm} onChange={handleChangeUserNm} />
 * <Input name="keyword" icon="search" placeholder="이름, 이메일로 검색" value={keyword} onChange={setKeyword} />
 */
export function Input({
  label,
  required = false,
  help,
  error,
  size = "md",
  width,

  // 줄(FormRow, SearchRow)이 읽는 값. <input>에 붙지 않게 꺼내기만 함
  full: _full,

  height,
  className,
  id,
  name,
  type = "text",
  min,
  max,
  value,
  onChange,
  icon,
  readOnly = false,
  disabled = false,
  "aria-describedby": ariaDescribedBy,
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const sendChange = useFieldChange(name, onChange);

  // 이메일과 주소만 형식을 검사함
  const format = type === "email" || type === "url" ? type : undefined;

  useFieldRule({
    kind: "text",
    name,
    label: label ?? props["aria-label"],
    required,
    disabled,
    value: value ?? "",
    format,
    min,
    max,
  });

  /**
   * 입력이 바뀌면 바뀐 값을 넘긴다.
   *
   * @param event 입력 이벤트
   */
  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    sendChange(event.target.value);
  }

  return (
    <Field
      id={inputId}
      label={label}
      required={required}
      help={help}
      error={error}
      width={width}
      className={className}
    >
      <ControlBox
        size={size}
        height={height}
        invalid={!!error}
        readOnly={readOnly}
        disabled={disabled}
        icon={icon}
      >
        <input
          {...props}
          id={inputId}
          name={name}
          type={type}
          value={value ?? ""}
          readOnly={readOnly}
          disabled={disabled}
          aria-required={required || undefined}
          aria-invalid={!!error}
          aria-describedby={getFieldDescribedBy(
            inputId,
            !!error,
            ariaDescribedBy,
          )}
          className={CONTROL_INPUT_CLASS}
          onChange={handleChange}
        />
      </ControlBox>
    </Field>
  );
}
