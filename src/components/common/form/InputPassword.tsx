/**
 * 비밀번호 입력(`InputPassword`)을 정의한다.
 *
 * 입력한 글자를 가리고, Caps Lock이 켜져 있으면 입력 아래에 알린다.
 */
import { useId, useState } from "react";
import type {
  ChangeEvent,
  ComponentProps,
  FocusEvent,
  KeyboardEvent,
} from "react";
import { Icon } from "@/components/common/Icon";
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

/**
 * `InputPassword`의 props. 그 밖의 `<input>` 속성(`placeholder`, `autoComplete` 등)도 그대로 받음.
 *
 * 길이는 `min`·`max`(byte)로 정하므로 `minLength`·`maxLength`는 받지 않음
 */
type InputPasswordProps = Omit<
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
     * 최소 길이(byte). 공통 검사가 글자 수(÷ 3, 올림)로 바꿔 검사함.
     *
     * 한글·영문·숫자 모두 1글자를 1자로 셈 (`min={24}` → 8자 이상)
     */
    min?: number;

    /**
     * 최대 길이(byte). 공통 검사가 글자 수(÷ 3, 내림)로 바꿔 검사함.
     *
     * 입력은 막지 않고 저장할 때 오류로 알림 (`max={60}` → 20자 이하)
     */
    max?: number;

    /** 값. 없으면(`undefined`, `null`) 빈 값으로 봄 */
    value?: string | null;

    /** 값이 바뀔 때. 바뀐 값을 받음 */
    onChange?: (value: string) => void;

    /**
     * 눌러서 입력한 글자를 보여주는 눈 버튼을 둘지 여부. 기본 `false`.
     *
     * 절대 보이면 안 되는 값(인증 비밀번호 등)은 켜지 않음
     */
    revealButton?: boolean;

    /** 높이. 숫자는 px. `size`보다 우선 */
    height?: number | string;
  };

/**
 * 비밀번호 입력을 그린다.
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
 * @param props.max 최대 길이(byte)
 * @param props.value 값
 * @param props.onChange 값이 바뀔 때
 * @param props.revealButton 눌러서 글자를 보여주는 눈 버튼을 둘지 여부
 *
 * @example
 * <InputPassword name="newPwd" label="새 비밀번호" required min={24} max={60} revealButton value={form.newPwd} onChange={handleChangeNewPwd} />
 */
export function InputPassword({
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
  value,
  onChange,
  revealButton = false,
  readOnly = false,
  disabled = false,
  onKeyDown,
  onKeyUp,
  onBlur,
  "aria-describedby": ariaDescribedBy,
  ...props
}: InputPasswordProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const sendChange = useFieldChange(name, onChange);

  useFieldRule({
    kind: "text",
    name,
    label: label ?? props["aria-label"],
    required,
    disabled,
    value: value ?? "",
    min,
    max,
  });

  const [isRevealed, setIsRevealed] = useState(false);
  const [isCapsLockOn, setIsCapsLockOn] = useState(false);

  // 버튼을 끄거나 비활성이 되면 글자를 다시 가림
  const isTextShown = revealButton && isRevealed && !disabled;

  const capsLockNotice = isCapsLockOn && (
    <>
      <Icon name="arrow-big-up-dash" size="xs" className="shrink-0" />
      <span>
        <strong className="font-semibold">Caps Lock</strong>이 켜져 있습니다.
      </span>
    </>
  );

  /**
   * 입력이 바뀌면 바뀐 값을 넘긴다.
   *
   * @param event 입력 이벤트
   */
  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    sendChange(event.target.value);
  }

  /**
   * 키를 누를 때 Caps Lock 상태를 확인한다.
   *
   * @param event 키보드 이벤트
   */
  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    setIsCapsLockOn(event.getModifierState("CapsLock"));
    onKeyDown?.(event);
  }

  /**
   * 키를 뗄 때 Caps Lock 상태를 확인한다. Caps Lock 키 자체를 누른 경우를 잡는다.
   *
   * @param event 키보드 이벤트
   */
  function handleKeyUp(event: KeyboardEvent<HTMLInputElement>) {
    setIsCapsLockOn(event.getModifierState("CapsLock"));
    onKeyUp?.(event);
  }

  /**
   * 입력을 떠나면 Caps Lock 안내를 숨긴다.
   *
   * @param event 포커스 이벤트
   */
  function handleBlur(event: FocusEvent<HTMLInputElement>) {
    setIsCapsLockOn(false);
    onBlur?.(event);
  }

  /**
   * 눈 버튼을 누르면 글자를 보이거나 가린다.
   */
  function handleClickReveal() {
    setIsRevealed((prev) => !prev);
  }

  // 눈 버튼. 누를 때 입력의 포커스를 빼앗지 않음
  const revealButtonNode = revealButton && (
    <button
      type="button"
      disabled={disabled}
      aria-controls={inputId}
      aria-label={isTextShown ? "비밀번호 숨기기" : "비밀번호 보기"}
      className="flex h-full w-9 shrink-0 items-center justify-center rounded-[inherit] text-text-subtle hover:text-text focus-visible:outline-2 focus-visible:outline-primary disabled:cursor-not-allowed"
      onMouseDown={(event) => event.preventDefault()}
      onClick={handleClickReveal}
    >
      <Icon name={isTextShown ? "eye-off" : "eye"} />
    </button>
  );

  return (
    <Field
      id={inputId}
      label={label}
      required={required}
      help={help}
      error={error}
      notice={capsLockNotice}
      width={width}
      className={className}
    >
      <ControlBox
        size={size}
        height={height}
        invalid={!!error}
        readOnly={readOnly}
        disabled={disabled}
        end={revealButtonNode}
      >
        <input
          {...props}
          id={inputId}
          name={name}
          type={isTextShown ? "text" : "password"}
          value={value ?? ""}
          readOnly={readOnly}
          disabled={disabled}
          aria-required={required || undefined}
          aria-invalid={!!error}
          aria-describedby={getFieldDescribedBy(
            inputId,
            !!error || isCapsLockOn,
            ariaDescribedBy,
          )}
          // Edge가 자체로 붙이는 보기 버튼은 숨기고 눈 버튼 하나만 둠
          className={`${CONTROL_INPUT_CLASS} [&::-ms-reveal]:hidden`}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onKeyUp={handleKeyUp}
          onBlur={handleBlur}
        />
      </ControlBox>
    </Field>
  );
}
