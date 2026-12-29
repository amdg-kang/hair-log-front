/**
 * 여러 줄 글자 입력(`Textarea`)을 정의한다.
 */
import { useId } from "react";
import type { ChangeEvent, ComponentProps } from "react";
import {
  CONTROL_TEXTAREA_CLASS,
  ControlBox,
} from "@/components/common/form/ControlBox";
import { Field } from "@/components/common/form/Field";
import type { FormFieldProps } from "@/components/common/form/formType";
import {
  getFieldDescribedBy,
  useFieldChange,
} from "@/components/common/form/useFieldChange";
import { useFieldRule } from "@/components/common/form/useFieldRule";
import { getMaxLength } from "@/components/common/form/validateUtil";

/**
 * `Textarea`의 props. 그 밖의 `<textarea>` 속성(`placeholder` 등)도 그대로 받음.
 *
 * 길이는 `min`·`max`(byte)로 정하므로 `minLength`·`maxLength`는 받지 않음
 */
type TextareaProps = Omit<
  ComponentProps<"textarea">,
  | "value"
  | "defaultValue"
  | "onChange"
  | "required"
  | "className"
  | "children"
  | "aria-invalid"
  | "aria-required"
  | "minLength"
  | "maxLength"
> &
  FormFieldProps & {
    /**
     * 최소 길이(byte). 공통 검사가 글자 수(÷ 3, 올림)로 바꿔 검사함.
     *
     * 한글·영문·숫자 모두 1글자를 1자로 셈 (`min={30}` → 10자 이상)
     */
    min?: number;

    /**
     * 최대 길이(byte). DB 컬럼 크기를 그대로 줌. 공통 검사가 글자 수(÷ 3, 내림)로 바꿔 검사함.
     *
     * 주면 상자 오른쪽 아래에 `입력한 글자 수 / 최대 글자 수`를 보여주고, 넘으면 글자 수의 색이 바뀜.
     * 입력은 막지 않고 저장할 때 오류로 알림 (`max={300}` → 100자 이하)
     */
    max?: number;

    /** 값. 없으면(`undefined`, `null`) 빈 값으로 봄 */
    value?: string | null;

    /** 값이 바뀔 때. 바뀐 값을 받음 */
    onChange?: (value: string) => void;

    /** 보이는 줄 수. 기본 `4`. 사용자가 아래 모서리를 끌어 늘릴 수 있음 */
    rows?: number;

    /** 높이. 숫자는 px. `rows`보다 우선 */
    height?: number | string;
  };

/**
 * 여러 줄 글자 입력을 그린다.
 *
 * `size`는 글자 크기와 둥근 모서리만 정하고, 높이는 `rows`나 `height`로 정한다.
 * `max`를 주면 상자 안 맨 아래 줄에 글자 수를 보여준다. 글자 영역과 줄이 달라 친 글자와 겹치지 않는다.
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
 * @param props.min 최소 길이(byte)
 * @param props.max 최대 길이(byte). 주면 글자 수를 보여줌
 * @param props.value 값
 * @param props.onChange 값이 바뀔 때
 * @param props.rows 보이는 줄 수. 기본 `4`
 *
 * @example
 * <Textarea name="menuDesc" label="설명" max={300} value={form.menuDesc} onChange={handleChangeMenuDesc} />
 */
export function Textarea({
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
  min,
  max,
  value: rawValue,
  onChange,
  rows = 4,
  readOnly = false,
  disabled = false,
  style,
  "aria-describedby": ariaDescribedBy,
  ...props
}: TextareaProps) {
  const generatedId = useId();
  const textareaId = id ?? generatedId;
  const sendChange = useFieldChange(name, onChange);

  // 값이 없으면 빈 값으로 봄
  const value = rawValue ?? "";

  useFieldRule({
    kind: "text",
    name,
    label: label ?? props["aria-label"],
    required,
    disabled,
    value,
    min,
    max,
  });

  // 최대 글자 수. max가 없으면 글자 수를 보여주지 않음
  const maxLength = max === undefined ? undefined : getMaxLength(max);
  const isOverMax = maxLength !== undefined && value.length > maxLength;

  /**
   * 입력이 바뀌면 바뀐 값을 넘긴다.
   *
   * @param event 입력 이벤트
   */
  function handleChange(event: ChangeEvent<HTMLTextAreaElement>) {
    sendChange(event.target.value);
  }

  return (
    <Field
      id={textareaId}
      label={label}
      required={required}
      help={help}
      error={error}
      width={width}
      className={className}
    >
      <ControlBox
        size={size}
        invalid={!!error}
        readOnly={readOnly}
        disabled={disabled}
        multiline
      >
        {/* 글자 영역과 글자 수를 위아래 두 줄로 나눠, 글자 수가 친 글자와 겹치지 않게 함 */}
        <div className="flex min-w-0 flex-1 flex-col">
          <textarea
            {...props}
            id={textareaId}
            name={name}
            rows={rows}
            value={value}
            readOnly={readOnly}
            disabled={disabled}
            aria-required={required || undefined}
            aria-invalid={!!error}
            aria-describedby={getFieldDescribedBy(
              textareaId,
              !!error,
              ariaDescribedBy,
            )}
            style={{ height, ...style }}
            className={CONTROL_TEXTAREA_CLASS}
            onChange={handleChange}
          />

          {/* 글자 수. 최대 글자 수를 넘으면 입력한 글자 수만 위험 색으로 */}
          {maxLength !== undefined && (
            <p className="px-(--control-px) pb-1.5 text-right text-xs leading-4 text-text-subtle tabular-nums">
              <span
                className={isOverMax ? "font-semibold text-danger-ink" : ""}
              >
                {value.length}
              </span>
              {` / ${maxLength}자`}
            </p>
          )}
        </div>
      </ControlBox>
    </Field>
  );
}
