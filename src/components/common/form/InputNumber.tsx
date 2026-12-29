/**
 * 숫자 입력(`InputNumber`)을 정의한다.
 *
 * 값은 숫자(`number`)이고 비우면 `null`이다. 화면에는 천 단위 콤마를 넣어 보여준다.
 */
import {
  useId,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import type {
  ChangeEvent,
  ComponentProps,
  FocusEvent,
  KeyboardEvent,
} from "react";
import {
  CONTROL_INPUT_CLASS,
  ControlBox,
} from "@/components/common/form/ControlBox";
import { Field } from "@/components/common/form/Field";
import type { FormFieldProps } from "@/components/common/form/formType";
import {
  findCaretIndex,
  formatNumberText,
} from "@/components/common/form/inputUtil";
import {
  getFieldDescribedBy,
  useFieldChange,
} from "@/components/common/form/useFieldChange";
import { useFieldRule } from "@/components/common/form/useFieldRule";

/** `InputNumber`의 props. 그 밖의 `<input>` 속성(`placeholder` 등)도 그대로 받음 */
type InputNumberProps = Omit<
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
  | "step"
  | "inputMode"
> &
  FormFieldProps & {
    /** 값. 비어 있으면 `null`. `undefined`도 빈 값으로 봄 */
    value?: number | null;

    /** 값이 바뀔 때. 바뀐 값을 받음. 비우면 `null` */
    onChange?: (value: number | null) => void;

    /** 천 단위 콤마를 넣는지 여부. 기본 `true`. 연도처럼 콤마가 어색한 값은 `false` */
    comma?: boolean;

    /**
     * 소수 자릿수. `0`이면 정수만.
     *
     * 넘는 자리는 입력되지 않고, 입력을 마치면 이 자릿수로 맞춰 보여줌. 없으면 자릿수 제한 없음
     */
    scale?: number;

    /**
     * 최솟값. 입력을 마칠 때 넘으면 이 값으로 맞춤. 0 이상이면 `-`를 입력할 수 없음.
     *
     * 화면이 넣은 값이 범위 밖이면 공통 검사(`validateForm`)가 오류로 알림
     */
    min?: number;

    /**
     * 최댓값. 입력을 마칠 때 넘으면 이 값으로 맞춤.
     *
     * 화면이 넣은 값이 범위 밖이면 공통 검사(`validateForm`)가 오류로 알림
     */
    max?: number;

    /** 높이. 숫자는 px. `size`보다 우선 */
    height?: number | string;
  };

/**
 * 콤마 없는 숫자 문자열을 값으로 바꾼다.
 *
 * @param raw 콤마 없는 숫자 문자열. 입력 중인 `-`, `.`도 받음
 * @returns 값. 아직 숫자가 아니면 `null`
 */
function toNumber(raw: string) {
  const isIncomplete = raw === "" || raw === "-" || raw === "." || raw === "-.";
  if (isIncomplete) return null;
  return Number(raw);
}

/**
 * 값을 콤마 없는 숫자 문자열로 바꾼다.
 *
 * @param value 값
 * @param scale 소수 자릿수. 있으면 그 자릿수로 맞춤
 * @returns 숫자 문자열. 값이 없으면 빈 문자열
 */
function toNumberText(value: number | null, scale?: number) {
  if (value === null) return "";
  if (scale === undefined) return String(value);
  return value.toFixed(scale);
}

/**
 * 값을 최솟값과 최댓값 사이로 맞춘다.
 *
 * @param value 값
 * @param min 최솟값
 * @param max 최댓값
 * @returns 범위 안의 값
 */
function getNumberInRange(value: number, min?: number, max?: number) {
  if (min !== undefined && value < min) return min;
  if (max !== undefined && value > max) return max;
  return value;
}

/**
 * 숫자 입력을 그린다.
 *
 * 입력하는 동안에도 콤마를 넣고, 콤마가 생기거나 사라져도 커서는 입력하던 자리에 둔다.
 * 키보드 ↑ / ↓로 1씩 늘리고 줄인다.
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
 * @param props.value 값. 비어 있으면 `null`
 * @param props.onChange 값이 바뀔 때
 * @param props.comma 천 단위 콤마를 넣는지 여부. 기본 `true`
 * @param props.scale 소수 자릿수
 * @param props.min 최솟값
 * @param props.max 최댓값
 *
 * @example
 * <InputNumber name="amt" label="금액" value={form.amt} min={0} onChange={handleChangeAmt} />
 * <InputNumber name="rate" label="비율(%)" value={form.rate} scale={2} min={0} max={100} onChange={handleChangeRate} />
 */
export function InputNumber({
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
  value = null,
  onChange,
  comma = true,
  scale,
  min,
  max,
  readOnly = false,
  disabled = false,
  onBlur,
  onKeyDown,
  ref,
  "aria-describedby": ariaDescribedBy,
  ...props
}: InputNumberProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const sendChange = useFieldChange(name, onChange);

  useFieldRule({
    kind: "number",
    name,
    label: label ?? props["aria-label"],
    required,
    disabled,
    value,
    min,
    max,
  });

  const inputRef = useRef<HTMLInputElement>(null);

  // 화면이 넘긴 ref에도 같은 요소를 넘김. 컴포넌트도 요소를 써서 ref를 덮어쓰지 않음
  useImperativeHandle(ref, () => inputRef.current as HTMLInputElement, []);

  // 입력 중인 문자열. `1.`처럼 숫자로 바꾸면 사라지는 모양을 입력하는 동안 남겨 둠
  const [draft, setDraft] = useState<string | null>(null);

  // 다음에 그린 뒤 커서를 둘 자리. 커서 앞의 콤마가 아닌 글자 수
  const caretCountRef = useRef<number | null>(null);

  const allowsNegative = min === undefined || min < 0;
  const allowsFraction = scale === undefined || scale > 0;
  const numberPattern = new RegExp(
    `^${allowsNegative ? "-?" : ""}\\d*${allowsFraction ? "(\\.\\d*)?" : ""}$`,
  );

  // 화면이 값을 바꿨으면(초기화 등) 입력 중인 문자열 대신 새 값을 보여줌
  const isDraftCurrent = draft !== null && toNumber(draft) === value;
  const raw = isDraftCurrent ? draft : toNumberText(value, scale);
  const display = formatNumberText(raw, comma);

  // 휴대폰 자판: 음수를 받으면 `-`가 있는 일반 자판, 아니면 숫자 자판
  let inputMode: "text" | "decimal" | "numeric" = "text";
  if (!allowsNegative) inputMode = allowsFraction ? "decimal" : "numeric";

  // 콤마를 다시 넣은 뒤 커서를 입력하던 글자 뒤로 옮김
  useLayoutEffect(() => {
    const input = inputRef.current;
    const caretCount = caretCountRef.current;
    if (!input || caretCount === null) return;
    caretCountRef.current = null;

    const caretIndex = findCaretIndex(display, caretCount, ",");
    input.setSelectionRange(caretIndex, caretIndex);
  }, [display]);

  /**
   * 입력이 바뀌면 숫자 모양인지 확인하고 값을 넘긴다. 숫자 모양이 아니면 받지 않는다.
   *
   * @param event 입력 이벤트
   */
  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const text = event.target.value;
    const nextRaw = text.replaceAll(",", "");

    // 숫자, 부호, 소수점 외의 글자나 허용하지 않은 부호·소수점은 받지 않음
    if (!numberPattern.test(nextRaw)) return;

    // 소수 자릿수를 넘는 입력은 받지 않음
    const fraction = nextRaw.split(".")[1] ?? "";
    if (scale !== undefined && fraction.length > scale) return;

    const caret = event.target.selectionStart ?? text.length;
    caretCountRef.current = text.slice(0, caret).replaceAll(",", "").length;

    setDraft(nextRaw);
    const nextValue = toNumber(nextRaw);

    // 숫자로는 같은 값(`1` → `1.`)이면 넘기지 않음
    if (nextValue !== value) sendChange(nextValue);
  }

  /**
   * 입력을 마치면 범위 밖의 값을 맞추고, 소수 자릿수에 맞춰 다시 보여준다.
   *
   * @param event 포커스 이벤트
   */
  function handleBlur(event: FocusEvent<HTMLInputElement>) {
    setDraft(null);

    // 비어 있으면 맞출 값이 없음
    if (value !== null) {
      const valueInRange = getNumberInRange(value, min, max);
      if (valueInRange !== value) sendChange(valueInRange);
    }

    onBlur?.(event);
  }

  /**
   * ↑ / ↓ 키로 값을 1씩 늘리고 줄인다.
   *
   * @param event 키보드 이벤트
   */
  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    onKeyDown?.(event);

    const isStepKey = event.key === "ArrowUp" || event.key === "ArrowDown";
    const isEditable = !readOnly && !disabled;
    if (!isStepKey || !isEditable || event.defaultPrevented) return;

    event.preventDefault();
    const step = event.key === "ArrowUp" ? 1 : -1;
    const nextValue = getNumberInRange((value ?? 0) + step, min, max);
    setDraft(null);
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
          type="text"
          inputMode={inputMode}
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
          className={`${CONTROL_INPUT_CLASS} text-right tabular-nums`}
          onChange={handleChange}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
        />
      </ControlBox>
    </Field>
  );
}
