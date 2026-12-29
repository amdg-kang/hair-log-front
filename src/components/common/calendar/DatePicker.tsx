/**
 * 날짜 선택 입력(`DatePicker`)을 정의한다.
 *
 * 값은 `yyyyMMdd`이고, 화면에는 `yyyy-MM-dd`로 보여준다. 기간은 `DateRangePicker`를 쓴다.
 */
import { useId, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import {
  Calendar,
  CalendarPopup,
  DateInputButtons,
  DateTextInput,
} from "@/components/common/calendar/Calendar";
import { ControlBox } from "@/components/common/form/ControlBox";
import { Field } from "@/components/common/form/Field";
import type { FormFieldProps } from "@/components/common/form/formType";
import {
  getFieldMessageId,
  useFieldChange,
} from "@/components/common/form/useFieldChange";
import { useFieldRule } from "@/components/common/form/useFieldRule";
import { useDevice } from "@/hooks/useDevice";

/**
 * PC의 기본 너비(px). 날짜 10자가 들어가는 폭.
 *
 * `full`이 아니면 줄(`FormRow`, `SearchRow`) 안에서도 이 폭이고, 칸이 더 좁으면 칸에 맞춤
 */
const DEFAULT_WIDTH = 176;

/** `DatePicker`의 props */
type DatePickerProps = FormFieldProps & {
  /** 라벨과 연결할 id. 없으면 자동으로 만듦 */
  id?: string;

  /** 날짜 (`yyyyMMdd`). 없으면 빈 문자열. `undefined`, `null`도 빈 값으로 봄 */
  value?: string | null;

  /** 날짜를 고르거나 끝까지 타이핑했을 때, 지웠을 때. `yyyyMMdd` 또는 빈 문자열을 받음 */
  onChange?: (value: string) => void;

  /** 이 날짜(`yyyyMMdd`) 전은 고를 수 없음. 화면이 넣은 값이 범위 밖이면 공통 검사(`validateForm`)가 오류로 알림 */
  min?: string;

  /** 이 날짜(`yyyyMMdd`) 뒤는 고를 수 없음. 화면이 넣은 값이 범위 밖이면 공통 검사(`validateForm`)가 오류로 알림 */
  max?: string;

  /** 빈 값일 때 보여줄 글자. 기본 `yyyy-MM-dd` */
  placeholder?: string;

  /** 막는지 여부 */
  disabled?: boolean;

  /** 높이. 숫자는 px. `size`보다 우선 */
  height?: number | string;

  /** 화면 낭독기가 읽을 이름. 라벨이 없을 때 줌 */
  "aria-label"?: string;
};

/**
 * 날짜 선택 입력을 그린다.
 *
 * 숫자를 직접 쳐도 되고(`20261208` → `2026-12-08`), 달력에서 골라도 된다.
 * PC는 입력칸 아래에, 모바일은 아래에서 올라오는 시트로 달력을 띄우고, 고르면 바로 닫는다.
 *
 * @param props 입력 속성
 * @param props.label 입력 위에 보여줄 이름
 * @param props.required 필수 입력 여부
 * @param props.help 라벨 옆 도움말
 * @param props.name 폼 필드 이름
 * @param props.error 오류 문구
 * @param props.size 크기. 기본 `md`
 * @param props.width 너비. 숫자는 px. 없으면 PC는 176(놓인 칸보다 넓으면 칸에 맞춤), `full`이거나 모바일이면 칸을 채움
 * @param props.full 줄(`FormRow`, `SearchRow`) 바로 아래에서 남은 칸을 차지하고 입력칸도 칸을 채우는지 여부. `Field`로 묶었으면 `Field`에 줌
 * @param props.height 높이. 숫자는 px
 * @param props.className 배치에 쓸 클래스
 * @param props.id 라벨과 연결할 id
 * @param props.value 날짜 (`yyyyMMdd`)
 * @param props.onChange 날짜가 바뀔 때
 * @param props.min 고를 수 있는 첫 날짜
 * @param props.max 고를 수 있는 마지막 날짜
 * @param props.placeholder 빈 값일 때 보여줄 글자
 * @param props.disabled 막는지 여부
 *
 * @example
 * <DatePicker name="visitDt" label="방문일" required value={form.visitDt} error={formError.visitDt} onChange={(visitDt) => setForm({ ...form, visitDt })} />
 * <DatePicker name="rsvDt" label="예약일" min={today} value={form.rsvDt} onChange={(rsvDt) => setForm({ ...form, rsvDt })} />
 */
export function DatePicker({
  label,
  required = false,
  help,
  error,
  size = "md",
  width,
  full = false,
  height,
  className,
  id,
  name,
  value: rawValue,
  onChange,
  min,
  max,
  placeholder = "yyyy-MM-dd",
  disabled = false,
  "aria-label": ariaLabel,
}: DatePickerProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const sendChange = useFieldChange(name, onChange);

  // 값이 없으면 빈 값으로 봄
  const value = rawValue ?? "";

  useFieldRule({
    kind: "date",
    name,
    label: label ?? ariaLabel,
    required,
    disabled,
    value,
    min,
    max,
  });

  const { isMobile } = useDevice();

  const [isOpen, setIsOpen] = useState(false);

  // 키보드(↓)로 열었는지 여부. 열 때 날짜 칸에 포커스를 줌
  const [isKeyboardOpen, setIsKeyboardOpen] = useState(false);

  const anchorRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const calendarRef = useRef<HTMLDivElement>(null);

  const describedBy = error ? getFieldMessageId(inputId) : undefined;

  /**
   * 달력을 연다.
   *
   * @param keyboard 키보드로 여는지 여부. 날짜 칸에 포커스를 줌
   */
  function openCalendar(keyboard: boolean) {
    setIsKeyboardOpen(keyboard);
    setIsOpen(true);
  }

  /**
   * 입력칸을 누르면 달력을 연다. 열린 채로 계속 타이핑할 수 있다.
   */
  function handleClickInput() {
    // 이미 열려 있으면 그대로 둠
    if (isOpen) return;
    openCalendar(false);
  }

  /**
   * 입력칸에서 ↓를 누르면 달력을 열고 날짜 칸으로 포커스를 옮긴다.
   *
   * @param event 키보드 이벤트
   */
  function handleKeyDownInput(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key !== "ArrowDown") return;
    event.preventDefault();

    // 열려 있으면 달력 안의 날짜 칸으로, 닫혀 있으면 열면서 옮김
    if (isOpen) {
      calendarRef.current
        ?.querySelector<HTMLButtonElement>('[data-value][tabindex="0"]')
        ?.focus();
      return;
    }
    openCalendar(true);
  }

  /**
   * 달력 버튼을 누르면 달력을 열거나 닫는다.
   */
  function handleClickCalendar() {
    // 열려 있으면 닫음
    if (isOpen) {
      setIsOpen(false);
      return;
    }
    openCalendar(false);
  }

  /**
   * 지우기 버튼을 누르면 값을 비운다.
   */
  function handleClickClear() {
    sendChange("");
  }

  /**
   * 달력에서 날짜를 누르면 값으로 넘기고 닫는다.
   *
   * @param selectedValue 누른 날짜
   */
  function handleSelect(selectedValue: string) {
    sendChange(selectedValue);
    setIsOpen(false);
  }

  const controlBox = (
    <ControlBox
      ref={anchorRef}
      size={size}
      height={height}
      invalid={!!error}
      disabled={disabled}
      end={
        <DateInputButtons
          clearable={value !== ""}
          disabled={disabled}
          open={isOpen}
          onClickClear={handleClickClear}
          onClickCalendar={handleClickCalendar}
        />
      }
    >
      <DateTextInput
        id={inputId}
        value={value}
        min={min}
        max={max}
        placeholder={placeholder}
        disabled={disabled}
        // 모바일은 자판 대신 시트로 고름
        readOnly={isMobile}
        required={required}
        invalid={!!error}
        describedBy={describedBy}
        aria-label={ariaLabel}
        inputRef={inputRef}
        onChange={(nextValue) => sendChange(nextValue)}
        onClick={handleClickInput}
        onKeyDown={handleKeyDownInput}
      />
    </ControlBox>
  );

  return (
    <Field
      id={inputId}
      label={label}
      required={required}
      help={help}
      error={error}
      // full이거나 모바일이면 놓인 칸을 채움. 그 밖의 PC는 날짜 길이에 맞춘 너비
      width={width ?? (full || isMobile ? undefined : DEFAULT_WIDTH)}
      className={className}
    >
      <CalendarPopup
        open={isOpen}
        mobile={isMobile}
        title={label ?? ariaLabel ?? "날짜 선택"}
        anchor={controlBox}
        anchorRef={anchorRef}
        returnFocusRef={inputRef}
        onChangeOpen={setIsOpen}
      >
        <Calendar
          // 열린 채로 날짜를 쳐 넣으면 그 달을 보여주도록 다시 그림
          key={value}
          ref={calendarRef}
          start={value}
          min={min}
          max={max}
          mobile={isMobile}
          autoFocus={isKeyboardOpen}
          onSelect={handleSelect}
        />
      </CalendarPopup>
    </Field>
  );
}
