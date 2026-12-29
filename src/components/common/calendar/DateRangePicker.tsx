/**
 * 기간 선택 입력(`DateRangePicker`)을 정의한다.
 *
 * 값은 `{ start, end }`(각각 `yyyyMMdd`)이고, 화면에는 `yyyy-MM-dd ~ yyyy-MM-dd`로 보여준다.
 */
import { useId, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { Badge } from "@/components/common/Badge";
import { Icon } from "@/components/common/Icon";
import {
  Calendar,
  CalendarPopup,
  DateInputButtons,
  DateTextInput,
} from "@/components/common/calendar/Calendar";
import type {
  DateQuickType,
  DateRangeValueType,
} from "@/components/common/calendar/calendarType";
import { ControlBox } from "@/components/common/form/ControlBox";
import { Field } from "@/components/common/form/Field";
import type { FormFieldProps } from "@/components/common/form/formType";
import {
  getFieldMessageId,
  useFieldChange,
} from "@/components/common/form/useFieldChange";
import { useFieldRule } from "@/components/common/form/useFieldRule";
import { useDevice } from "@/hooks/useDevice";
import { formatDate, getDayCount } from "@/utils/dateUtil";

/**
 * PC의 기본 너비(px). 날짜 두 개가 들어가는 폭.
 *
 * `full`이 아니면 줄(`FormRow`, `SearchRow`) 안에서도 이 폭이고, 칸이 더 좁으면 칸에 맞춤
 */
const DEFAULT_WIDTH = 290;

/** 빠른 기간의 기본 목록. 당일, 1주일, 1개월, 3개월, 6개월, 1년 */
const DEFAULT_QUICK_LIST: DateQuickType[] = [
  { count: 0, unit: "D" },
  { count: 1, unit: "W" },
  { count: 1, unit: "M" },
  { count: 3, unit: "M" },
  { count: 6, unit: "M" },
  { count: 1, unit: "Y" },
];

/** 비어 있는 기간 */
const EMPTY_RANGE: DateRangeValueType = { start: "", end: "" };

/** `DateRangePicker`의 props */
type DateRangePickerProps = FormFieldProps & {
  /** 라벨과 연결할 id. 시작일 입력에 붙음. 없으면 자동으로 만듦 */
  id?: string;

  /** 기간. 날짜는 `yyyyMMdd`, 고르지 않았으면 빈 문자열. 없으면(`undefined`, `null`) 빈 기간으로 봄 */
  value?: DateRangeValueType | null;

  /** 기간을 고르거나 날짜를 끝까지 타이핑했을 때, 지웠을 때 */
  onChange?: (value: DateRangeValueType) => void;

  /** PC에서 나란히 보여줄 달 수. 기본 2. 모바일은 늘 1개월 */
  months?: 2 | 3;

  /** 빠른 기간 칩을 보일지 여부. 기본 `true`. 입력 폼처럼 필요 없는 곳에서 `false` */
  quick?: boolean;

  /** 빠른 기간 목록. 기본 당일·1주일·1개월·3개월·6개월·1년 */
  quickList?: DateQuickType[];

  /**
   * 기간으로 고를 수 있는 최대 일수. 시작일·종료일 포함.
   *
   * 달력에서는 넘는 날을 고를 수 없고, 직접 쳐서 넘긴 기간은 공통 검사(`validateForm`)가 오류로 알림
   */
  maxDays?: number;

  /** 이 날짜(`yyyyMMdd`) 전은 고를 수 없음. 화면이 넣은 값이 범위 밖이면 공통 검사(`validateForm`)가 오류로 알림 */
  min?: string;

  /** 이 날짜(`yyyyMMdd`) 뒤는 고를 수 없음. 화면이 넣은 값이 범위 밖이면 공통 검사(`validateForm`)가 오류로 알림 */
  max?: string;

  /** 막는지 여부 */
  disabled?: boolean;

  /** 높이. 숫자는 px. `size`보다 우선 */
  height?: number | string;

  /** 화면 낭독기가 읽을 이름. 라벨이 없을 때 줌 */
  "aria-label"?: string;
};

/**
 * 기간 선택 입력을 그린다.
 *
 * 시작일과 종료일을 한 상자에 두고, 각각 직접 쳐도 되고 달력에서 골라도 된다.
 * 달력에서는 시작일을 누른 뒤 종료일을 누른다. 시작일보다 이른 날을 누르면 그 날이 새 시작일이 된다.
 * 종료일이나 빠른 기간을 고르면 바로 닫는다.
 *
 * @param props 입력 속성
 * @param props.label 입력 위에 보여줄 이름
 * @param props.required 필수 입력 여부
 * @param props.help 라벨 옆 도움말
 * @param props.name 폼 필드 이름
 * @param props.error 오류 문구
 * @param props.size 크기. 기본 `md`
 * @param props.width 너비. 숫자는 px. 없으면 PC는 290(놓인 칸보다 넓으면 칸에 맞춤), `full`이거나 모바일이면 칸을 채움
 * @param props.full 줄(`FormRow`, `SearchRow`) 바로 아래에서 남은 칸을 차지하고 입력칸도 칸을 채우는지 여부. `Field`로 묶었으면 `Field`에 줌
 * @param props.height 높이. 숫자는 px
 * @param props.className 배치에 쓸 클래스
 * @param props.id 라벨과 연결할 id
 * @param props.value 기간
 * @param props.value.start 시작일
 * @param props.value.end 종료일
 * @param props.onChange 기간이 바뀔 때
 * @param props.months 나란히 보여줄 달 수
 * @param props.quick 빠른 기간 칩을 보일지 여부
 * @param props.quickList 빠른 기간 목록
 * @param props.maxDays 최대 일수
 * @param props.min 고를 수 있는 첫 날짜
 * @param props.max 고를 수 있는 마지막 날짜
 * @param props.disabled 막는지 여부
 *
 * @example
 * <DateRangePicker name="period" label="조회 기간" value={filter.period} onChange={(period) => setFilter({ ...filter, period })} />
 * <DateRangePicker name="period" label="조회 기간" maxDays={31} quickList={[{ count: 7, unit: "D" }, { count: 1, unit: "M" }]} value={filter.period} onChange={handleChangePeriod} />
 * <DateRangePicker name="contractPeriod" label="계약 기간" quick={false} months={3} value={form.contractPeriod} onChange={handleChangeContractPeriod} />
 */
export function DateRangePicker({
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
  months = 2,
  quick = true,
  quickList = DEFAULT_QUICK_LIST,
  maxDays,
  min,
  max,
  disabled = false,
  "aria-label": ariaLabel,
}: DateRangePickerProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const sendChange = useFieldChange(name, onChange);

  // 값이 없으면 빈 값으로 봄
  const value = rawValue ?? EMPTY_RANGE;

  useFieldRule({
    kind: "dateRange",
    name,
    label: label ?? ariaLabel,
    required,
    disabled,
    value,
    min,
    max,
    maxDays,
  });

  const { isMobile } = useDevice();

  const [isOpen, setIsOpen] = useState(false);

  // 키보드(↓)로 열었는지 여부. 열 때 날짜 칸에 포커스를 줌
  const [isKeyboardOpen, setIsKeyboardOpen] = useState(false);

  // 달력에서 고르는 중인 기간. 종료일까지 고르면 값이 됨
  const [draft, setDraft] = useState<DateRangeValueType>(EMPTY_RANGE);

  const anchorRef = useRef<HTMLDivElement>(null);
  const startInputRef = useRef<HTMLInputElement>(null);
  const endInputRef = useRef<HTMLInputElement>(null);
  const calendarRef = useRef<HTMLDivElement>(null);

  const describedBy = error ? getFieldMessageId(inputId) : undefined;
  const accessibleName = label ?? ariaLabel ?? "기간";
  const isDraftComplete = draft.start !== "" && draft.end !== "";

  /**
   * 달력을 연다. 고르는 중인 기간은 지금 값에서 시작한다.
   *
   * @param keyboard 키보드로 여는지 여부. 날짜 칸에 포커스를 줌
   */
  function openCalendar(keyboard: boolean) {
    setDraft(value);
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
   * 지우기 버튼을 누르면 시작일과 종료일을 모두 비운다.
   */
  function handleClickClear() {
    sendChange(EMPTY_RANGE);
    setDraft(EMPTY_RANGE);
  }

  /**
   * 시작일이나 종료일을 끝까지 쳤거나 지웠을 때 값으로 넘긴다.
   *
   * 시작일이 종료일보다 늦거나 최대 일수를 넘어도 그대로 넘긴다. 순서와 최대 일수는 공통 검사(`validateForm`)가 검사한다.
   *
   * @param nextValue 바뀐 기간
   */
  function handleChangeText(nextValue: DateRangeValueType) {
    sendChange(nextValue);
    setDraft(nextValue);
  }

  /**
   * 달력에서 날짜를 누른다. 시작일을 고른 상태면 종료일로, 아니면 새 시작일로 둔다.
   *
   * @param selectedValue 누른 날짜
   */
  function handleSelect(selectedValue: string) {
    const isPickingEnd = draft.start !== "" && draft.end === "";

    // 시작일 이후를 누르면 종료일, 시작일보다 이른 날이나 다시 고르기는 새 시작일
    const nextDraft =
      isPickingEnd && selectedValue >= draft.start
        ? { start: draft.start, end: selectedValue }
        : { start: selectedValue, end: "" };

    // 종료일까지 고르면 값으로 넘기고 닫음
    if (nextDraft.end !== "") {
      sendChange(nextDraft);
      setIsOpen(false);
      return;
    }
    setDraft(nextDraft);
  }

  /**
   * 빠른 기간을 누르면 값으로 넘기고 닫는다.
   *
   * @param quickRange 빠른 기간을 바꾼 실제 기간
   */
  function handleSelectQuick(quickRange: DateRangeValueType) {
    sendChange(quickRange);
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
          clearable={value.start !== "" || value.end !== ""}
          disabled={disabled}
          open={isOpen}
          onClickClear={handleClickClear}
          onClickCalendar={handleClickCalendar}
        />
      }
    >
      <DateTextInput
        id={inputId}
        value={value.start}
        min={min}
        max={max}
        placeholder="시작일"
        disabled={disabled}
        // 모바일은 자판 대신 시트로 고름
        readOnly={isMobile}
        required={required}
        invalid={!!error}
        describedBy={describedBy}
        aria-label={`${accessibleName} 시작일`}
        inputRef={startInputRef}
        onChange={(start) => handleChangeText({ ...value, start })}
        onClick={handleClickInput}
        onKeyDown={handleKeyDownInput}
      />
      <span className="shrink-0 text-text-subtle" aria-hidden="true">
        ~
      </span>
      <DateTextInput
        value={value.end}
        min={min}
        max={max}
        placeholder="종료일"
        disabled={disabled}
        readOnly={isMobile}
        required={required}
        invalid={!!error}
        describedBy={describedBy}
        aria-label={`${accessibleName} 종료일`}
        inputRef={endInputRef}
        onChange={(end) => handleChangeText({ ...value, end })}
        onClick={handleClickInput}
        onKeyDown={handleKeyDownInput}
      />
    </ControlBox>
  );

  // PC 아래 줄의 기간 요약. 다 고르면 기간과 일수, 고르는 중이면 다음에 고를 것
  const summary = isDraftComplete ? (
    <span className="flex items-center gap-1.5 text-control-sm font-semibold whitespace-nowrap text-text-muted tabular-nums">
      <span className="text-primary-ink">{formatDate(draft.start)}</span>~
      <span className="text-primary-ink">{formatDate(draft.end)}</span>
      <Badge color="primary">{getDayCount(draft.start, draft.end)}일</Badge>
    </span>
  ) : (
    <span className="text-control-sm whitespace-nowrap text-text-subtle">
      {draft.start ? "종료일을 고르세요" : "시작일을 고르세요"}
      {maxDays !== undefined && ` · 최대 ${maxDays}일`}
    </span>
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
        title={accessibleName}
        anchor={controlBox}
        anchorRef={anchorRef}
        returnFocusRef={startInputRef}
        onChangeOpen={setIsOpen}
      >
        {/* 모바일: 시작일·종료일 상자. 지금 고르는 쪽을 강조함 */}
        {isMobile && <RangeSummaryMO draft={draft} />}

        <Calendar
          // 열린 채로 날짜를 쳐 넣으면 그 달을 보여주도록 다시 그림
          key={`${value.start}-${value.end}`}
          ref={calendarRef}
          range
          start={draft.start}
          end={draft.end}
          months={months}
          min={min}
          max={max}
          maxDays={maxDays}
          quickList={quick ? quickList : undefined}
          mobile={isMobile}
          autoFocus={isKeyboardOpen}
          footer={summary}
          onSelect={handleSelect}
          onSelectQuick={handleSelectQuick}
        />
      </CalendarPopup>
    </Field>
  );
}

/** `RangeSummaryMO`의 props */
type RangeSummaryMOProps = {
  /** 고르는 중인 기간 */
  draft: DateRangeValueType;
};

/**
 * 모바일 시트 위쪽에 시작일·종료일 상자를 그린다. 지금 고르는 쪽을 강조색 테두리로 표시한다.
 *
 * @param props 요약 속성
 * @param props.draft 고르는 중인 기간
 */
function RangeSummaryMO({ draft }: RangeSummaryMOProps) {
  // 시작일만 골랐으면 종료일 차례, 아니면 시작일 차례
  const isPickingEnd = draft.start !== "" && draft.end === "";

  return (
    <div className="mb-3 flex items-center gap-2">
      <RangeSummaryBox
        label="시작일"
        value={draft.start}
        active={!isPickingEnd}
      />
      <Icon name="arrow-right" className="shrink-0 text-text-subtle" />
      <RangeSummaryBox label="종료일" value={draft.end} active={isPickingEnd} />
    </div>
  );
}

/** `RangeSummaryBox`의 props */
type RangeSummaryBoxProps = {
  /** 상자 이름 (시작일, 종료일) */
  label: string;

  /** 날짜 (`yyyyMMdd`). 없으면 빈 문자열 */
  value: string;

  /** 지금 고르는 쪽인지 여부 */
  active: boolean;
};

/**
 * 시작일이나 종료일 상자 하나를 그린다.
 *
 * @param props 상자 속성
 * @param props.label 상자 이름
 * @param props.value 날짜
 * @param props.active 지금 고르는 쪽인지 여부
 */
function RangeSummaryBox({ label, value, active }: RangeSummaryBoxProps) {
  // 지금 고르는 쪽은 강조색 테두리와 흰 바탕
  const activeClass = active
    ? "border-primary bg-surface ring-3 ring-primary/12"
    : "border-border bg-surface-soft";

  return (
    <div
      className={`min-w-0 flex-1 rounded-control border px-3 py-2 ${activeClass}`}
    >
      <span className="block text-xs font-semibold text-text-subtle">
        {label}
      </span>
      <span
        className={`block text-control-xl font-bold tabular-nums ${value ? "" : "font-medium text-text-subtle"}`}
      >
        {value ? formatDate(value) : "선택"}
      </span>
    </div>
  );
}

/**
 * 줄(`FormRow`, `SearchRow`)에서 `full` 없이 차지하는 칸 수.
 *
 * 날짜 두 개(기본 너비 290px)가 1칸에는 들어가지 않는 폭이 많아 2칸을 차지함. 줄이 1칸이면 1칸
 */
DateRangePicker.colSpan = 2;
