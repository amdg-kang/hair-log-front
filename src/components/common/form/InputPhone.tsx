/**
 * 전화번호 입력(`InputPhone`)을 정의한다.
 *
 * 값은 숫자만 있는 문자열(`01012345678`)이고, 화면에는 하이픈을 넣어 보여준다.
 */
import { useId, useImperativeHandle, useLayoutEffect, useRef } from "react";
import type { ChangeEvent, ComponentProps } from "react";
import {
  CONTROL_INPUT_CLASS,
  ControlBox,
} from "@/components/common/form/ControlBox";
import { Field } from "@/components/common/form/Field";
import type { FormFieldProps } from "@/components/common/form/formType";
import { findCaretIndex } from "@/components/common/form/inputUtil";
import {
  getFieldDescribedBy,
  useFieldChange,
} from "@/components/common/form/useFieldChange";
import { useFieldRule } from "@/components/common/form/useFieldRule";
import { formatPhone, getPhoneMaxLength } from "@/utils/formatUtil";

/** `InputPhone`의 props. 그 밖의 `<input>` 속성(`placeholder` 등)도 그대로 받음 */
type InputPhoneProps = Omit<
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
  | "maxLength"
  | "inputMode"
> &
  FormFieldProps & {
    /** 값. 숫자만 있는 문자열. 없으면(`undefined`, `null`) 빈 값으로 봄 */
    value?: string | null;

    /** 값이 바뀔 때. 숫자만 있는 문자열을 받음 */
    onChange?: (value: string) => void;

    /** 높이. 숫자는 px. `size`보다 우선 */
    height?: number | string;
  };

/**
 * 전화번호 입력을 그린다.
 *
 * 숫자만 받고, 하이픈은 번호 모양(휴대전화, 서울 02, 대표번호 15xx 등)에 맞춰 넣는다.
 * 하이픈이 생기거나 사라져도 커서는 입력하던 자리에 둔다.
 * 번호를 끝까지 쳤는지는 공통 검사(`validateForm`)가 검사한다.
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
 * @param props.value 값. 숫자만 있는 문자열
 * @param props.onChange 값이 바뀔 때
 *
 * @example
 * <InputPhone name="telNo" label="연락처" value={form.telNo} error={formError.telNo} onChange={handleChangeTelNo} />
 */
export function InputPhone({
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
  value,
  onChange,
  readOnly = false,
  disabled = false,
  ref,
  "aria-describedby": ariaDescribedBy,
  ...props
}: InputPhoneProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const sendChange = useFieldChange(name, onChange);

  useFieldRule({
    kind: "phone",
    name,
    label: label ?? props["aria-label"],
    required,
    disabled,
    value: value ?? "",
  });

  const inputRef = useRef<HTMLInputElement>(null);

  // 화면이 넘긴 ref에도 같은 요소를 넘김. 컴포넌트도 요소를 써서 ref를 덮어쓰지 않음
  useImperativeHandle(ref, () => inputRef.current as HTMLInputElement, []);

  // 다음에 그린 뒤 커서를 둘 자리. 커서 앞의 숫자 수
  const caretCountRef = useRef<number | null>(null);

  const display = formatPhone(value);

  // 하이픈을 다시 넣은 뒤 커서를 입력하던 숫자 뒤로 옮김
  useLayoutEffect(() => {
    const input = inputRef.current;
    const caretCount = caretCountRef.current;
    if (!input || caretCount === null) return;
    caretCountRef.current = null;

    const caretIndex = findCaretIndex(display, caretCount, "-");
    input.setSelectionRange(caretIndex, caretIndex);
  }, [display]);

  /**
   * 입력에서 숫자만 남겨 최대 길이까지 넘긴다.
   *
   * @param event 입력 이벤트
   */
  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const text = event.target.value;
    const digits = text.replace(/\D/g, "");
    const nextValue = digits.slice(0, getPhoneMaxLength(digits));

    const caret = event.target.selectionStart ?? text.length;
    const caretCount = text.slice(0, caret).replace(/\D/g, "").length;
    caretCountRef.current = Math.min(caretCount, nextValue.length);

    sendChange(nextValue);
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
      >
        <input
          {...props}
          ref={inputRef}
          id={inputId}
          name={name}
          type="tel"
          inputMode="numeric"
          autoComplete={props.autoComplete ?? "tel"}
          value={display}
          readOnly={readOnly}
          disabled={disabled}
          aria-required={required || undefined}
          aria-invalid={!!error}
          aria-describedby={getFieldDescribedBy(
            inputId,
            !!error,
            ariaDescribedBy,
          )}
          className={`${CONTROL_INPUT_CLASS} tabular-nums`}
          onChange={handleChange}
        />
      </ControlBox>
    </Field>
  );
}
