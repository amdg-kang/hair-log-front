/**
 * 날짜 입력(`DatePicker`, `DateRangePicker`)이 함께 쓰는 달력(`Calendar`), 달력 팝업(`CalendarPopup`),
 * 날짜 입력칸(`DateTextInput`), 입력칸 안의 버튼(`DateInputButtons`)을 정의한다.
 *
 * 날짜 입력 컴포넌트 안에서만 쓴다.
 */
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type {
  ChangeEvent,
  FocusEvent,
  KeyboardEvent,
  ReactNode,
  Ref,
  RefObject,
  TouchEvent,
} from "react";
import * as Dialog from "@radix-ui/react-dialog";
import * as Popover from "@radix-ui/react-popover";
import { Button } from "@/components/common/Button";
import type { ButtonVariantType } from "@/components/common/Button";
import { Icon } from "@/components/common/Icon";
import { Tooltip } from "@/components/common/Tooltip";
import type {
  DateQuickType,
  DateRangeValueType,
} from "@/components/common/calendar/calendarType";
import {
  buildQuickRange,
  findHoliday,
  formatQuickLabel,
} from "@/components/common/calendar/calendarUtil";
import { CONTROL_INPUT_CLASS } from "@/components/common/form/ControlBox";
import { findCaretIndex } from "@/components/common/form/inputUtil";
import {
  addDays,
  addMonths,
  formatDate,
  validateDate,
  toDate,
  getDayCount,
  getMonthStart,
  today,
} from "@/utils/dateUtil";

/** 요일 이름. 일요일부터 */
const WEEK_LABEL_LIST = ["일", "월", "화", "수", "목", "금", "토"];

/** 키를 눌렀을 때 옮겨 갈 날 수. 좌우는 하루, 위아래는 한 주 */
const DAY_KEY_DELTA: Record<string, number> = {
  ArrowLeft: -1,
  ArrowRight: 1,
  ArrowUp: -7,
  ArrowDown: 7,
};

/**
 * PC에서 나란히 보여주는 달 수별 너비. 한 달 280px, 달 사이 28px.
 *
 * 연·월 고르기로 바꿔도 팝업 크기가 그대로이도록 고정함
 */
const MONTHS_WIDTH_CLASS: Record<number, string> = {
  1: "w-70",
  2: "w-147",
  3: "w-224",
};

/** 모바일에서 좌우로 밀었을 때 달을 넘기는 최소 거리(px) */
const SWIPE_MIN_PX = 50;

/**
 * 그 달이 몇 주에 걸치는지 센다.
 *
 * @param monthStart 그 달 1일 (`yyyyMM01`)
 * @returns 주 수 (4~6)
 */
function getWeekCount(monthStart: string) {
  const firstDayOfWeek = toDate(monthStart).getDay();
  const lastDay = toDate(addDays(addMonths(monthStart, 1), -1)).getDate();
  return Math.ceil((firstDayOfWeek + lastDay) / 7);
}

/**
 * 고를 수 없는 날짜인지 확인한다.
 *
 * @param value 날짜 (`yyyyMMdd`)
 * @param min 고를 수 있는 첫 날짜. 없으면 빈 문자열
 * @param max 고를 수 있는 마지막 날짜. 없으면 빈 문자열
 * @param maxEnd 최대 일수로 정한 마지막 종료일. 없으면 빈 문자열
 * @returns 고를 수 없으면 `true`
 */
function isDisabledDate(
  value: string,
  min: string,
  max: string,
  maxEnd: string,
) {
  const isBeforeMin = !!min && value < min;
  const isAfterMax = !!max && value > max;
  const isOverMaxDays = !!maxEnd && value > maxEnd;
  return isBeforeMin || isAfterMax || isOverMaxDays;
}

/** `Calendar`의 props */
type CalendarProps = {
  /** 기간을 고르는지 여부 */
  range?: boolean;

  /** 고른 날짜(`yyyyMMdd`). 기간이면 시작일. 없으면 빈 문자열 */
  start: string;

  /** 기간의 종료일(`yyyyMMdd`). 없으면 빈 문자열 */
  end?: string;

  /** 나란히 보여줄 달 수 (1~3). 기본 1. 모바일은 늘 1 */
  months?: number;

  /** 이 날짜(`yyyyMMdd`) 전은 고를 수 없음 */
  min?: string;

  /** 이 날짜(`yyyyMMdd`) 뒤는 고를 수 없음 */
  max?: string;

  /** 기간으로 고를 수 있는 최대 일수. 시작일·종료일 포함 */
  maxDays?: number;

  /** 빠른 기간 목록. 없으면 칩을 그리지 않음 */
  quickList?: DateQuickType[];

  /** 모바일 시트 안에 그리는지 여부. 칸을 크게 하고 좌우로 밀어 달을 넘김 */
  mobile?: boolean;

  /** 처음 그릴 때 날짜 칸에 포커스를 줄지 여부. 키보드로 열었을 때 씀 */
  autoFocus?: boolean;

  /**
   * PC 아래 줄의 "오늘" 버튼 오른쪽에 둘 요소 (기간 요약).
   *
   * 모바일은 아래 줄 없이 "오늘" 버튼을 달 제목 줄에 둠
   */
  footer?: ReactNode;

  /** 달력 요소의 ref. 키보드로 날짜 칸에 포커스를 옮길 때 씀 */
  ref?: Ref<HTMLDivElement>;

  /** 날짜를 누를 때 */
  onSelect: (value: string) => void;

  /** 빠른 기간을 누를 때 */
  onSelectQuick?: (range: DateRangeValueType) => void;
};

/**
 * 달력을 그린다.
 *
 * 오늘, 고른 날짜·기간, 토요일·일요일·공휴일을 구분해 보여준다.
 * 달을 넘겨도 팝업 크기와 버튼 위치는 그대로이고, 여러 달을 나란히 둘 때는 줄 수를 가장 긴 달에 맞춘다.
 *
 * @param props 달력 속성
 * @param props.range 기간을 고르는지 여부
 * @param props.start 고른 날짜. 기간이면 시작일
 * @param props.end 기간의 종료일
 * @param props.months 나란히 보여줄 달 수
 * @param props.min 고를 수 있는 첫 날짜
 * @param props.max 고를 수 있는 마지막 날짜
 * @param props.maxDays 기간으로 고를 수 있는 최대 일수
 * @param props.quickList 빠른 기간 목록
 * @param props.mobile 모바일 시트 안에 그리는지 여부
 * @param props.autoFocus 처음 그릴 때 날짜 칸에 포커스를 줄지 여부
 * @param props.footer PC 아래 줄의 "오늘" 버튼 오른쪽에 둘 요소
 * @param props.ref 달력 요소의 ref
 * @param props.onSelect 날짜를 누를 때
 * @param props.onSelectQuick 빠른 기간을 누를 때
 */
export function Calendar({
  range = false,
  start,
  end = "",
  months = 1,
  min,
  max,
  maxDays,
  quickList,
  mobile = false,
  autoFocus = false,
  footer,
  ref,
  onSelect,
  onSelectQuick,
}: CalendarProps) {
  const todayValue = today();

  // 모바일은 화면이 좁아 늘 한 달씩
  const monthCount = mobile ? 1 : months;

  // 처음 보여줄 달. 고른 날짜가 있으면 그 달, 없으면 이번 달
  const [viewMonth, setViewMonth] = useState(() =>
    getMonthStart(start || todayValue),
  );
  const [hoverValue, setHoverValue] = useState("");
  const [focusValue, setFocusValue] = useState(start || todayValue);

  // 연·월 고르기의 첫 칸이 가리키는 달의 1일. 해를 넘기면 12개월씩 옮김. 닫혀 있으면 null
  const [yearMonthView, setYearMonthView] = useState<string | null>(null);

  // 키보드로 움직이는 중인지 여부. 이때만 날짜 칸에 포커스를 옮김
  const isKeyboardRef = useRef(autoFocus);
  const gridRef = useRef<HTMLDivElement>(null);
  const touchStartXRef = useRef<number | null>(null);

  const monthList = Array.from({ length: monthCount }, (_, i) =>
    addMonths(viewMonth, i),
  );
  const lastMonthStart = monthList[monthList.length - 1];
  const lastMonthEnd = addDays(addMonths(lastMonthStart, 1), -1);
  const rowCount = Math.max(...monthList.map(getWeekCount));

  // 기간의 시작일만 고르고 종료일을 고르는 중
  const isPickingEnd = range && start !== "" && end === "";

  // 최대 일수를 넘는 종료일은 막음
  const maxEnd =
    isPickingEnd && maxDays !== undefined ? addDays(start, maxDays - 1) : "";

  // 종료일을 고르는 중이면 마우스를 올린 날까지 미리 보여줌
  const isPreviewable =
    isPickingEnd && hoverValue > start && (!maxEnd || hoverValue <= maxEnd);
  const bandEnd = end || (isPreviewable ? hoverValue : "");

  // 키보드로 처음 들어올 칸. 고른 날이 보이지 않으면 첫 달의 1일
  const isFocusVisible = focusValue >= viewMonth && focusValue <= lastMonthEnd;
  const tabValue = isFocusVisible ? focusValue : viewMonth;

  const canMovePrev = !min || viewMonth > getMonthStart(min);
  const canMoveNext = !max || lastMonthStart < getMonthStart(max);

  // 키보드로 옮긴 날짜 칸에 포커스를 줌. 달이 바뀌어 새로 그린 뒤에 찾음
  useEffect(() => {
    if (!isKeyboardRef.current) return;
    const dayButton = gridRef.current?.querySelector<HTMLButtonElement>(
      `[data-value="${focusValue}"]`,
    );
    dayButton?.focus();
  }, [focusValue, viewMonth]);

  /**
   * 빠른 기간을 고를 수 없는지 확인한다. 고를 수 있는 범위나 최대 일수를 넘으면 막는다.
   *
   * @param quickRange 빠른 기간을 바꾼 실제 기간
   * @param quickRange.start 시작일
   * @param quickRange.end 종료일
   * @returns 고를 수 없으면 `true`
   */
  function isDisabledQuick(quickRange: DateRangeValueType) {
    const isBeforeMin = !!min && quickRange.start < min;
    const isAfterMax = !!max && quickRange.end > max;
    const isOverMaxDays =
      maxDays !== undefined &&
      getDayCount(quickRange.start, quickRange.end) > maxDays;
    return isBeforeMin || isAfterMax || isOverMaxDays;
  }

  /**
   * 보여주는 달을 앞뒤로 옮긴다.
   *
   * @param monthDelta 옮길 개월 수. 음수면 앞으로
   */
  function moveViewMonth(monthDelta: number) {
    setViewMonth(addMonths(viewMonth, monthDelta));
  }

  /**
   * 키보드로 고른 날짜로 포커스를 옮긴다. 보이지 않는 달이면 그 달로 넘긴다.
   *
   * @param value 옮겨 갈 날짜 (`yyyyMMdd`)
   */
  function moveFocus(value: string) {
    setFocusValue(value);

    // 종료일을 고르는 중이면 키보드로 옮긴 날까지 미리 보여줌
    if (isPickingEnd) setHoverValue(value);

    // 앞 달로 넘어가면 그 달을 첫 달로, 뒤 달로 넘어가면 그 달을 마지막 달로
    if (value < viewMonth) {
      setViewMonth(getMonthStart(value));
    } else if (value > lastMonthEnd) {
      setViewMonth(addMonths(getMonthStart(value), -(monthCount - 1)));
    }
  }

  /**
   * 날짜를 누르면 고른다.
   *
   * @param value 누른 날짜 (`yyyyMMdd`)
   */
  function handleClickDay(value: string) {
    setFocusValue(value);
    setHoverValue("");
    onSelect(value);
  }

  /**
   * 날짜 칸에서 화살표·PageUp·PageDown·Home·End 키로 날짜를 옮긴다. 선택은 Enter·Space(버튼 기본 동작)로 한다.
   *
   * @param event 키보드 이벤트
   */
  function handleKeyDownGrid(event: KeyboardEvent<HTMLDivElement>) {
    const dayOfWeek = toDate(focusValue).getDay();
    const dayDelta = DAY_KEY_DELTA[event.key];
    let nextValue = "";

    // 화살표는 하루·한 주, PageUp·PageDown은 한 달(Shift를 누르면 한 해), Home·End는 그 주의 처음·끝
    if (dayDelta !== undefined) {
      nextValue = addDays(focusValue, dayDelta);
    } else if (event.key === "PageUp" || event.key === "PageDown") {
      const direction = event.key === "PageUp" ? -1 : 1;
      const monthDelta = event.shiftKey ? 12 : 1;
      nextValue = addMonths(focusValue, direction * monthDelta);
    } else if (event.key === "Home") {
      nextValue = addDays(focusValue, -dayOfWeek);
    } else if (event.key === "End") {
      nextValue = addDays(focusValue, 6 - dayOfWeek);
    }

    // 날짜를 옮기는 키가 아니면 버튼 기본 동작(Enter·Space로 고르기, Tab)에 맡김
    if (!nextValue) return;

    event.preventDefault();
    isKeyboardRef.current = true;
    moveFocus(nextValue);
  }

  /**
   * "오늘"을 누르면 오늘이 있는 달로 옮긴다. 날짜를 고르지는 않는다.
   */
  function handleClickToday() {
    setYearMonthView(null);
    setViewMonth(getMonthStart(todayValue));
    setFocusValue(todayValue);
  }

  /**
   * 빠른 기간을 누르면 그 기간을 고르고, 종료일(오늘)이 보이도록 달을 옮긴다.
   *
   * @param quick 누른 빠른 기간
   */
  function handleClickQuick(quick: DateQuickType) {
    const quickRange = buildQuickRange(quick, todayValue);
    const startMonth = getMonthStart(quickRange.start);
    const firstMonthForEnd = addMonths(
      getMonthStart(quickRange.end),
      -(monthCount - 1),
    );

    // 기간이 보이는 달 수 안에 들면 시작일의 달부터, 길면 종료일이 마지막 달에 오게 함
    setViewMonth(startMonth > firstMonthForEnd ? startMonth : firstMonthForEnd);
    setYearMonthView(null);
    onSelectQuick?.(quickRange);
  }

  /**
   * 달 제목을 누르면 연·월 고르기를 연다.
   */
  function handleClickTitle() {
    setYearMonthView(viewMonth);
  }

  /**
   * 연·월 고르기에서 해를 앞뒤로 넘긴다. 모든 칸이 함께 움직인다.
   *
   * @param yearDelta 옮길 해 수. 음수면 앞으로
   */
  function handleMoveYear(yearDelta: number) {
    // 연·월 고르기를 연 상태에서만 버튼이 보임
    if (yearMonthView === null) return;
    setYearMonthView(addMonths(yearMonthView, 12 * yearDelta));
  }

  /**
   * 연·월 고르기에서 달을 누르면, 누른 칸이 그 달이 되도록 옮기고 달력으로 돌아간다.
   *
   * 여러 달은 늘 이어져 있으므로 첫 칸은 누른 달에서 칸 순서만큼 앞의 달이 된다.
   *
   * @param monthStart 누른 달의 1일 (`yyyyMM01`)
   * @param columnIndex 누른 칸의 순서. 0부터
   */
  function handleSelectYearMonth(monthStart: string, columnIndex: number) {
    setViewMonth(addMonths(monthStart, -columnIndex));
    setYearMonthView(null);
  }

  /**
   * 손가락을 대면 시작 위치를 기억한다.
   *
   * @param event 터치 이벤트
   */
  function handleTouchStart(event: TouchEvent<HTMLDivElement>) {
    touchStartXRef.current = event.touches[0].clientX;
  }

  /**
   * 손가락을 떼면 좌우로 민 거리만큼 달을 넘긴다.
   *
   * @param event 터치 이벤트
   */
  function handleTouchEnd(event: TouchEvent<HTMLDivElement>) {
    const startX = touchStartXRef.current;
    touchStartXRef.current = null;
    if (startX === null) return;

    const distance = event.changedTouches[0].clientX - startX;

    // 짧게 민 것은 날짜를 누른 것으로 봄
    if (Math.abs(distance) < SWIPE_MIN_PX) return;

    // 왼쪽으로 밀면 다음 달, 오른쪽으로 밀면 이전 달
    if (distance < 0 && canMoveNext) moveViewMonth(1);
    if (distance > 0 && canMovePrev) moveViewMonth(-1);
  }

  // 빠른 기간 칩 줄. 모바일은 한 줄로 두고 넘치면 옆으로 밂
  const quickClass = mobile
    ? "-mx-4 mb-3 flex gap-1.5 overflow-x-auto px-4"
    : "mb-3 flex items-center gap-1.5 border-b border-border pb-3";

  const bodyWidthClass = mobile ? "w-full" : MONTHS_WIDTH_CLASS[monthCount];

  return (
    <div ref={ref}>
      {/* 빠른 기간. 지금 고른 기간과 같은 칩을 강조함 */}
      {quickList && quickList.length > 0 && (
        <div className={quickClass}>
          {quickList.map((quick) => {
            const quickRange = buildQuickRange(quick, todayValue);
            const isActive =
              quickRange.start === start && quickRange.end === end;
            return (
              <Button
                key={`${quick.count}${quick.unit}`}
                size="xs"
                variant={isActive ? "soft" : "line"}
                disabled={isDisabledQuick(quickRange)}
                onClick={() => handleClickQuick(quick)}
              >
                {formatQuickLabel(quick)}
              </Button>
            );
          })}
        </div>
      )}

      {/* 연·월 고르기를 열면 달력 대신 그림. 달력 칸마다 하나씩 나란히 둠 */}
      {yearMonthView !== null && (
        <div className={`flex gap-7 ${bodyWidthClass}`}>
          {monthList.map((monthStart, i) => (
            <CalendarYearMonth
              key={monthStart}
              year={toDate(addMonths(yearMonthView, i)).getFullYear()}
              selectedMonth={monthStart}
              today={todayValue}
              mobile={mobile}
              prev={i === 0}
              next={i === monthList.length - 1}
              onMoveYear={handleMoveYear}
              onSelect={(selectedMonth) =>
                handleSelectYearMonth(selectedMonth, i)
              }
            />
          ))}
        </div>
      )}

      {yearMonthView === null && (
        <div
          ref={gridRef}
          className={`flex gap-7 ${bodyWidthClass}`}
          onKeyDown={handleKeyDownGrid}
          onTouchStart={mobile ? handleTouchStart : undefined}
          onTouchEnd={mobile ? handleTouchEnd : undefined}
        >
          {monthList.map((monthStart, i) => (
            <CalendarMonth
              key={monthStart}
              monthStart={monthStart}
              rowCount={rowCount}
              start={start}
              end={end}
              bandEnd={bandEnd}
              today={todayValue}
              tabValue={tabValue}
              mobile={mobile}
              prev={i === 0}
              next={i === monthList.length - 1}
              prevDisabled={!canMovePrev}
              nextDisabled={!canMoveNext}
              min={min ?? ""}
              max={max ?? ""}
              maxEnd={maxEnd}
              onMove={moveViewMonth}
              onClickTitle={handleClickTitle}
              onClickToday={handleClickToday}
              onClickDay={handleClickDay}
              onHoverDay={setHoverValue}
            />
          ))}
        </div>
      )}

      {/* PC 아래 줄. "오늘" 버튼과 기간 요약. 모바일은 "오늘" 버튼을 달 제목 줄에 둠 */}
      {!mobile && (
        <div className="mt-2.5 flex items-center justify-between gap-3 border-t border-border pt-2.5">
          <Button size="sm" icon="calendar" onClick={handleClickToday}>
            오늘
          </Button>
          {footer}
        </div>
      )}
    </div>
  );
}

/** `CalendarMonth`의 props */
type CalendarMonthProps = {
  /** 그릴 달의 1일 (`yyyyMM01`) */
  monthStart: string;

  /** 줄 수. 나란히 놓은 달끼리 맞춤 */
  rowCount: number;

  /** 고른 날짜. 기간이면 시작일 */
  start: string;

  /** 기간의 종료일 */
  end: string;

  /** 띠를 그릴 끝 날짜. 종료일, 고르는 중이면 마우스를 올린 날 */
  bandEnd: string;

  /** 오늘 */
  today: string;

  /** 키보드로 처음 들어올 날짜 */
  tabValue: string;

  /** 모바일 시트 안에 그리는지 여부 */
  mobile: boolean;

  /** 이전 달 버튼을 둘지 여부. 여러 달 중 첫 달만 */
  prev: boolean;

  /** 다음 달 버튼을 둘지 여부. 여러 달 중 마지막 달만 */
  next: boolean;

  /** 이전 달 버튼을 막는지 여부. 고를 수 있는 첫 날짜의 달이면 막음 */
  prevDisabled: boolean;

  /** 다음 달 버튼을 막는지 여부. 고를 수 있는 마지막 날짜의 달이면 막음 */
  nextDisabled: boolean;

  /** 고를 수 있는 첫 날짜. 없으면 빈 문자열 */
  min: string;

  /** 고를 수 있는 마지막 날짜. 없으면 빈 문자열 */
  max: string;

  /** 최대 일수로 정한 마지막 종료일. 없으면 빈 문자열 */
  maxEnd: string;

  /** 이전·다음 달 버튼을 누를 때. 옮길 개월 수를 받음 */
  onMove: (monthDelta: number) => void;

  /** 달 제목을 누를 때 */
  onClickTitle: () => void;

  /** "오늘" 버튼을 누를 때. 모바일만 제목 줄에 버튼을 둠 */
  onClickToday: () => void;

  /** 날짜를 누를 때 */
  onClickDay: (value: string) => void;

  /** 날짜에 마우스를 올리거나 내릴 때. 내리면 빈 문자열 */
  onHoverDay: (value: string) => void;
};

/**
 * 한 달을 그린다. 제목 줄, 요일 줄, 날짜 칸으로 이뤄진다.
 *
 * @param props 달 속성
 * @param props.monthStart 그릴 달의 1일
 * @param props.rowCount 줄 수
 * @param props.start 고른 날짜. 기간이면 시작일
 * @param props.end 기간의 종료일
 * @param props.bandEnd 띠를 그릴 끝 날짜
 * @param props.today 오늘
 * @param props.tabValue 키보드로 처음 들어올 날짜
 * @param props.mobile 모바일 시트 안에 그리는지 여부
 * @param props.prev 이전 달 버튼을 둘지 여부
 * @param props.next 다음 달 버튼을 둘지 여부
 * @param props.prevDisabled 이전 달 버튼을 막는지 여부
 * @param props.nextDisabled 다음 달 버튼을 막는지 여부
 * @param props.min 고를 수 있는 첫 날짜
 * @param props.max 고를 수 있는 마지막 날짜
 * @param props.maxEnd 최대 일수로 정한 마지막 종료일
 * @param props.onMove 이전·다음 달 버튼을 누를 때
 * @param props.onClickTitle 달 제목을 누를 때
 * @param props.onClickToday "오늘" 버튼을 누를 때
 * @param props.onClickDay 날짜를 누를 때
 * @param props.onHoverDay 날짜에 마우스를 올리거나 내릴 때
 */
function CalendarMonth({
  monthStart,
  rowCount,
  start,
  end,
  bandEnd,
  today,
  tabValue,
  mobile,
  prev,
  next,
  prevDisabled,
  nextDisabled,
  min,
  max,
  maxEnd,
  onMove,
  onClickTitle,
  onClickToday,
  onClickDay,
  onHoverDay,
}: CalendarMonthProps) {
  const monthDate = toDate(monthStart);
  const year = monthDate.getFullYear();
  const month = monthDate.getMonth() + 1;
  const firstDayOfWeek = monthDate.getDay();
  const lastDay = toDate(addDays(addMonths(monthStart, 1), -1)).getDate();
  const cellCount = rowCount * 7;

  const titleButton = (
    <Button
      variant="ghost"
      size="sm"
      aria-label={`${year}년 ${month}월, 연·월 고르기`}
      title=""
      className="tabular-nums"
      onClick={onClickTitle}
    >
      {year}년 {month}월
      <Icon name="chevron-down" size="sm" className="text-text-subtle" />
    </Button>
  );

  // 모바일 제목 줄: 제목은 왼쪽, "오늘"·이전·다음 버튼은 오른쪽. 아래 버튼 줄을 두지 않아 시트가 짧아짐
  const mobileHeader = (
    <div className="mb-1.5 flex h-9 items-center justify-between">
      {titleButton}
      <div className="flex items-center gap-1">
        <Button size="sm" onClick={onClickToday}>
          오늘
        </Button>
        <Button
          variant="ghost"
          size="sm"
          icon="chevron-left"
          aria-label="이전 달"
          disabled={prevDisabled}
          onClick={() => onMove(-1)}
        />
        <Button
          variant="ghost"
          size="sm"
          icon="chevron-right"
          aria-label="다음 달"
          disabled={nextDisabled}
          onClick={() => onMove(1)}
        />
      </div>
    </div>
  );

  return (
    <div className={mobile ? "w-full" : "w-70"}>
      {/* 모바일 제목 줄. 제목은 왼쪽, "오늘"·이전·다음 버튼은 오른쪽 */}
      {mobile && mobileHeader}

      {/* PC 제목 줄. 이전·다음 버튼을 양끝에 고정해 달이 바뀌어도 위치가 그대로 */}
      {!mobile && (
        <div className="relative mb-1.5 flex h-8 items-center justify-center">
          <span
            // 여러 달 중 첫 달이 아니면 자리만 비워 둠
            className={`absolute top-0 left-0 ${prev ? "" : "invisible"}`}
          >
            <Button
              variant="ghost"
              size="sm"
              icon="chevron-left"
              aria-label="이전 달"
              disabled={prevDisabled}
              onClick={() => onMove(-1)}
            />
          </span>
          {titleButton}
          <span
            // 여러 달 중 마지막 달이 아니면 자리만 비워 둠
            className={`absolute top-0 right-0 ${next ? "" : "invisible"}`}
          >
            <Button
              variant="ghost"
              size="sm"
              icon="chevron-right"
              aria-label="다음 달"
              disabled={nextDisabled}
              onClick={() => onMove(1)}
            />
          </span>
        </div>
      )}

      {/* 요일 줄. 일요일은 빨강, 토요일은 파랑 */}
      <div className="grid grid-cols-7" aria-hidden="true">
        {WEEK_LABEL_LIST.map((weekLabel) => (
          <span
            key={weekLabel}
            className="grid h-6.5 place-items-center text-xs font-semibold text-text-subtle first:text-holiday last:text-saturday"
          >
            {weekLabel}
          </span>
        ))}
      </div>

      <div
        className="grid grid-cols-7"
        role="grid"
        aria-label={`${year}년 ${month}월`}
      >
        {Array.from({ length: cellCount }, (_, i) => {
          const day = i - firstDayOfWeek + 1;
          const cellHeightClass = mobile ? "h-12.5" : "h-11";

          // 앞뒤 달의 날은 비워 둠. 여러 달을 나란히 두면 같은 날이 두 번 보여 헷갈림
          if (day < 1 || day > lastDay) {
            return <div key={i} className={cellHeightClass} />;
          }

          const value = `${monthStart.slice(0, 6)}${String(day).padStart(2, "0")}`;
          const dayOfWeek = i % 7;
          return (
            <CalendarDay
              key={value}
              value={value}
              dayOfWeek={dayOfWeek}
              rowStart={dayOfWeek === 0 || day === 1}
              rowEnd={dayOfWeek === 6 || day === lastDay}
              start={start}
              end={end}
              bandEnd={bandEnd}
              today={today}
              focusable={value === tabValue}
              disabled={isDisabledDate(value, min, max, maxEnd)}
              mobile={mobile}
              onClick={onClickDay}
              onHover={onHoverDay}
            />
          );
        })}
      </div>
    </div>
  );
}

/** `CalendarDay`의 props */
type CalendarDayProps = {
  /** 날짜 (`yyyyMMdd`) */
  value: string;

  /** 요일. 0 일요일 ~ 6 토요일 */
  dayOfWeek: number;

  /** 줄의 첫 칸인지 여부 (일요일, 1일). 기간 띠의 왼쪽을 둥글게 함 */
  rowStart: boolean;

  /** 줄의 끝 칸인지 여부 (토요일, 말일). 기간 띠의 오른쪽을 둥글게 함 */
  rowEnd: boolean;

  /** 고른 날짜. 기간이면 시작일 */
  start: string;

  /** 기간의 종료일 */
  end: string;

  /** 띠를 그릴 끝 날짜 */
  bandEnd: string;

  /** 오늘 */
  today: string;

  /** 키보드로 들어올 칸인지 여부 */
  focusable: boolean;

  /** 고를 수 없는지 여부 */
  disabled: boolean;

  /** 모바일 시트 안에 그리는지 여부 */
  mobile: boolean;

  /** 누를 때 */
  onClick: (value: string) => void;

  /** 마우스를 올리거나 내릴 때. 내리면 빈 문자열 */
  onHover: (value: string) => void;
};

/**
 * 날짜 칸 하나를 그린다.
 *
 * 글자색은 요일·공휴일을, 모양(테두리·채움·띠)은 오늘·선택을 나타낸다.
 * 공휴일 이름은 칸 아래에 따로 두어, 이름이 있든 없든 숫자가 같은 높이에 온다.
 *
 * @param props 칸 속성
 * @param props.value 날짜
 * @param props.dayOfWeek 요일
 * @param props.rowStart 줄의 첫 칸인지 여부
 * @param props.rowEnd 줄의 끝 칸인지 여부
 * @param props.start 고른 날짜. 기간이면 시작일
 * @param props.end 기간의 종료일
 * @param props.bandEnd 띠를 그릴 끝 날짜
 * @param props.today 오늘
 * @param props.focusable 키보드로 들어올 칸인지 여부
 * @param props.disabled 고를 수 없는지 여부
 * @param props.mobile 모바일 시트 안에 그리는지 여부
 * @param props.onClick 누를 때
 * @param props.onHover 마우스를 올리거나 내릴 때
 */
function CalendarDay({
  value,
  dayOfWeek,
  rowStart,
  rowEnd,
  start,
  end,
  bandEnd,
  today,
  focusable,
  disabled,
  mobile,
  onClick,
  onHover,
}: CalendarDayProps) {
  const holiday = findHoliday(value);
  const date = toDate(value);
  const isSelected = value === start || value === end;
  const isToday = value === today;
  const isInBand =
    start !== "" &&
    bandEnd !== "" &&
    start !== bandEnd &&
    value >= start &&
    value <= bandEnd;

  // 종료일을 아직 고르지 않았으면 띠는 미리보기
  const isPreview = isInBand && end === "";
  const isPreviewEnd = isPreview && value === bandEnd;

  const cellClass = mobile ? "h-12.5" : "h-11";
  const dayClass = mobile ? "h-11.5 w-11 pt-2.5" : "h-10 w-10 pt-2";
  const numberClass = mobile ? "text-control-xl" : "text-control";

  const ariaLabel = `${date.getFullYear()}년 ${date.getMonth() + 1}월 ${date.getDate()}일 ${WEEK_LABEL_LIST[dayOfWeek]}요일${holiday ? ` ${holiday.title}` : ""}`;

  const dayButton = (
    <button
      type="button"
      data-value={value}
      tabIndex={focusable ? 0 : -1}
      disabled={disabled}
      aria-label={ariaLabel}
      aria-pressed={isSelected}
      aria-current={isToday ? "date" : undefined}
      className={`relative z-1 flex flex-col items-center rounded-control tabular-nums focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-30 ${dayClass} ${getDayStateClass({ isSelected, isToday, isPreviewEnd, disabled })} ${getDayColorClass({ isSelected, dayOfWeek, holiday: !!holiday })}`}
      onClick={() => onClick(value)}
      onMouseEnter={() => onHover(value)}
      onMouseLeave={() => onHover("")}
    >
      <span
        className={`leading-none ${numberClass} ${isToday || isSelected ? "font-extrabold" : "font-medium"}`}
      >
        {date.getDate()}
      </span>

      {/* 공휴일 이름. 연휴의 전날·다음날은 이름 없이 빨간 글자만 */}
      {holiday && holiday.name && (
        <span className="absolute inset-x-0 bottom-1.5 flex justify-center">
          <span
            className={`max-w-full truncate text-calendar-holiday leading-none font-semibold tracking-tight ${getHolidayNameClass(holiday.kind === "alt", isSelected)}`}
          >
            {holiday.name}
          </span>
        </span>
      )}
    </button>
  );

  return (
    <div className={`relative flex items-center justify-center ${cellClass}`}>
      {/* 기간 띠. 시작일·종료일 칸은 반만 그려 채운 날짜에 이어 붙임 */}
      {isInBand && (
        <span
          aria-hidden="true"
          className={`absolute inset-y-0.5 ${getBandPositionClass(value, start, bandEnd)} ${rowStart ? "rounded-l-control" : ""} ${rowEnd ? "rounded-r-control" : ""} ${isPreview ? "border-y border-dashed border-primary/40 bg-primary/5" : "bg-primary-soft"}`}
        />
      )}

      {/* 공휴일은 마우스를 올리면 무슨 날인지 보여줌 (연휴, 대체공휴일 포함) */}
      {holiday ? (
        <Tooltip content={holiday.title} position="top" align="center">
          {dayButton}
        </Tooltip>
      ) : (
        dayButton
      )}
    </div>
  );
}

/**
 * 날짜 칸의 채움·테두리 클래스를 고른다.
 *
 * @param state 칸 상태
 * @param state.isSelected 고른 날짜인지 여부
 * @param state.isToday 오늘인지 여부
 * @param state.isPreviewEnd 미리보기 띠의 끝인지 여부
 * @param state.disabled 고를 수 없는지 여부
 * @returns 클래스
 */
function getDayStateClass({
  isSelected,
  isToday,
  isPreviewEnd,
  disabled,
}: {
  isSelected: boolean;
  isToday: boolean;
  isPreviewEnd: boolean;
  disabled: boolean;
}) {
  // 고른 날은 채움. 오늘이면 채움 안에 흰 테두리
  if (isSelected) {
    const todayRing = isToday ? "ring-2 ring-white/60 ring-inset" : "";
    return `bg-primary text-white shadow-primary ${todayRing}`;
  }

  // 미리보기 끝과 오늘은 강조색 테두리
  const ringClass =
    isToday || isPreviewEnd ? "ring-2 ring-primary ring-inset" : "";
  const backgroundClass = isPreviewEnd ? "bg-surface" : "";
  const hoverClass = disabled ? "" : "hover:bg-surface-strong";
  return `${ringClass} ${backgroundClass} ${hoverClass}`;
}

/**
 * 날짜 칸의 글자색 클래스를 고른다.
 *
 * @param state 칸 상태
 * @param state.isSelected 고른 날짜인지 여부
 * @param state.dayOfWeek 요일
 * @param state.holiday 공휴일(연휴, 대체공휴일 포함)인지 여부
 * @returns 클래스
 */
function getDayColorClass({
  isSelected,
  dayOfWeek,
  holiday,
}: {
  isSelected: boolean;
  dayOfWeek: number;
  holiday: boolean;
}) {
  // 고른 날은 채움 위라 흰 글자
  if (isSelected) return "";

  // 일요일·공휴일은 빨강, 토요일은 파랑. 토요일이 공휴일이면 빨강
  if (holiday || dayOfWeek === 0) return "text-holiday";
  if (dayOfWeek === 6) return "text-saturday";
  return "text-text";
}

/**
 * 공휴일 이름의 클래스를 고른다. 대체공휴일은 작은 꼬리표로 둔다.
 *
 * @param alt 대체공휴일인지 여부
 * @param selected 고른 날짜인지 여부
 * @returns 클래스
 */
function getHolidayNameClass(alt: boolean, selected: boolean) {
  // 대체공휴일이 아니면 글자만
  if (!alt) return "";

  // 고른 날은 채움 위라 흰 꼬리표
  const backgroundClass = selected ? "bg-white/20" : "bg-holiday-soft";
  return `-mb-0.5 rounded-sm px-0.75 py-0.5 ${backgroundClass}`;
}

/**
 * 기간 띠의 좌우 위치 클래스를 고른다.
 *
 * @param value 날짜
 * @param start 시작일
 * @param bandEnd 띠의 끝 날짜
 * @returns 클래스
 */
function getBandPositionClass(value: string, start: string, bandEnd: string) {
  // 시작일은 칸의 오른쪽 반, 끝 날짜는 왼쪽 반만 그려 채운 날짜에 이어 붙임
  if (value === start) return "right-0 left-1/2";
  if (value === bandEnd) return "right-1/2 left-0";
  return "inset-x-0";
}

/**
 * 연과 월로 그 달의 1일을 만든다.
 *
 * @param year 연도
 * @param month 월 (1~12)
 * @returns 그 달 1일 (`yyyyMM01`)
 */
function getYearMonthStart(year: number, month: number) {
  return `${year}${String(month).padStart(2, "0")}01`;
}

/** `CalendarYearMonth`의 props */
type CalendarYearMonthProps = {
  /** 보여줄 해 */
  year: number;

  /** 이 칸의 달력이 보여주던 달의 1일 (`yyyyMM01`). 채워서 표시 */
  selectedMonth: string;

  /** 오늘. 이번 달을 연한 강조로 표시 */
  today: string;

  /** 모바일 시트 안에 그리는지 여부 */
  mobile: boolean;

  /** 이전 해 버튼을 둘지 여부. 여러 칸 중 첫 칸만 */
  prev: boolean;

  /** 다음 해 버튼을 둘지 여부. 여러 칸 중 마지막 칸만 */
  next: boolean;

  /** 이전·다음 해 버튼을 누를 때. 옮길 해 수를 받음 */
  onMoveYear: (yearDelta: number) => void;

  /** 달을 누를 때. 누른 달의 1일(`yyyyMM01`)을 받음 */
  onSelect: (monthStart: string) => void;
};

/**
 * 연·월 고르기 한 칸을 그린다. 해를 넘기며 달을 골라 먼 날짜로 바로 간다.
 *
 * 여러 달을 나란히 보여줄 때는 달력 칸마다 하나씩 두고, 해 버튼은 양끝에만 둔다.
 *
 * @param props 연·월 고르기 속성
 * @param props.year 보여줄 해
 * @param props.selectedMonth 이 칸의 달력이 보여주던 달
 * @param props.today 오늘
 * @param props.mobile 모바일 시트 안에 그리는지 여부
 * @param props.prev 이전 해 버튼을 둘지 여부
 * @param props.next 다음 해 버튼을 둘지 여부
 * @param props.onMoveYear 이전·다음 해 버튼을 누를 때
 * @param props.onSelect 달을 누를 때
 */
function CalendarYearMonth({
  year,
  selectedMonth,
  today,
  mobile,
  prev,
  next,
  onMoveYear,
  onSelect,
}: CalendarYearMonthProps) {
  /**
   * 달 버튼의 모양을 고른다.
   *
   * @param month 달 (1~12)
   * @returns 버튼 모양
   */
  function getMonthVariant(month: number): ButtonVariantType {
    const monthStart = getYearMonthStart(year, month);

    // 달력이 보여주던 달은 채움, 이번 달은 연한 강조
    if (monthStart === selectedMonth) return "fill";
    if (monthStart === getMonthStart(today)) return "soft";
    return "ghost";
  }

  return (
    <div className={mobile ? "w-full" : "w-70"}>
      <div className="relative mb-1.5 flex h-8 items-center justify-center">
        <span
          // 여러 칸 중 첫 칸이 아니면 자리만 비워 둠
          className={`absolute top-0 left-0 ${prev ? "" : "invisible"}`}
        >
          <Button
            variant="ghost"
            size="sm"
            icon="chevron-left"
            aria-label="이전 해"
            onClick={() => onMoveYear(-1)}
          />
        </span>
        <span className="text-sm font-bold tabular-nums">{year}년</span>
        <span
          // 여러 칸 중 마지막 칸이 아니면 자리만 비워 둠
          className={`absolute top-0 right-0 ${next ? "" : "invisible"}`}
        >
          <Button
            variant="ghost"
            size="sm"
            icon="chevron-right"
            aria-label="다음 해"
            onClick={() => onMoveYear(1)}
          />
        </span>
      </div>

      <div className="grid grid-cols-4 gap-1.5 pt-1">
        {Array.from({ length: 12 }, (_, i) => i + 1).map((month) => (
          <Button
            key={month}
            size="lg"
            variant={getMonthVariant(month)}
            onClick={() => onSelect(getYearMonthStart(year, month))}
          >
            {month}월
          </Button>
        ))}
      </div>
    </div>
  );
}

/** `CalendarPopup`의 props */
type CalendarPopupProps = {
  /** 열렸는지 여부 */
  open: boolean;

  /** 모바일 시트로 열지 여부. 아니면 입력칸 아래에 띄움 */
  mobile: boolean;

  /** 모바일 시트의 제목 */
  title: string;

  /** 입력칸 상자. PC는 이 상자 아래에 띄움 */
  anchor: ReactNode;

  /** 입력칸 상자 요소. 상자를 누를 때 닫히지 않게 함 */
  anchorRef: RefObject<HTMLDivElement | null>;

  /** 닫힐 때 포커스를 돌려줄 입력 요소 */
  returnFocusRef: RefObject<HTMLInputElement | null>;

  /** 열리거나 닫힐 때 */
  onChangeOpen: (open: boolean) => void;

  /** 달력 */
  children: ReactNode;
};

/**
 * 달력을 띄운다. PC는 입력칸 아래에, 모바일은 화면 아래에서 올라오는 시트로 띄운다.
 *
 * 업무 팝업(Radix Dialog) 안에서도 포커스가 막히지 않도록 Radix로 만든다.
 *
 * @param props 팝업 속성
 * @param props.open 열렸는지 여부
 * @param props.mobile 모바일 시트로 열지 여부
 * @param props.title 모바일 시트의 제목
 * @param props.anchor 입력칸 상자
 * @param props.anchorRef 입력칸 상자 요소
 * @param props.returnFocusRef 닫힐 때 포커스를 돌려줄 입력 요소
 * @param props.onChangeOpen 열리거나 닫힐 때
 */
export function CalendarPopup({
  open,
  mobile,
  title,
  anchor,
  anchorRef,
  returnFocusRef,
  onChangeOpen,
  children,
}: CalendarPopupProps) {
  /**
   * 열릴 때 포커스를 옮기지 않는다. 입력칸에 계속 타이핑할 수 있게 한다.
   *
   * @param event 열릴 때의 포커스 이벤트
   */
  function handleOpenAutoFocus(event: Event) {
    event.preventDefault();
  }

  /**
   * 닫힐 때 포커스가 갈 곳을 잃었으면 입력칸으로 돌려준다.
   *
   * @param event 닫힐 때의 포커스 이벤트
   */
  function handleCloseAutoFocus(event: Event) {
    event.preventDefault();

    // 다른 곳을 눌러 닫았으면 그곳에 포커스를 두고, 달력 안에 있던 포커스만 돌려줌
    if (document.activeElement === document.body) {
      returnFocusRef.current?.focus();
    }
  }

  /**
   * 입력칸 상자를 누르거나 포커스할 때는 닫지 않는다. 입력칸을 눌러 연 직후 바로 닫히는 것을 막는다.
   *
   * @param event 팝업 밖을 누르거나 포커스한 이벤트
   */
  function handleInteractOutside(event: Event) {
    const target = event.target;
    if (target instanceof Node && anchorRef.current?.contains(target)) {
      event.preventDefault();
    }
  }

  // 모바일: 입력칸은 그대로 두고, 달력은 화면 아래에서 올라오는 시트로
  if (mobile) {
    return (
      <>
        {anchor}
        <Dialog.Root open={open} onOpenChange={onChangeOpen}>
          <Dialog.Portal>
            {/* 업무 팝업(z-90) 위, 툴팁(z-95) 아래 */}
            <Dialog.Overlay className="fixed inset-0 z-92 animate-fade-in bg-scrim" />

            <Dialog.Content
              // 시트는 설명 문구가 없으므로 Radix의 설명 연결을 끔
              aria-describedby={undefined}
              className="fixed inset-x-0 bottom-0 z-92 mx-auto max-w-120 animate-sheet-up rounded-t-layer bg-surface px-4 pt-2 pb-6 shadow-layer outline-none"
              onOpenAutoFocus={handleOpenAutoFocus}
              onCloseAutoFocus={handleCloseAutoFocus}
            >
              {/* 손잡이 모양. 시트임을 알려주는 표시 */}
              <div className="mx-auto mb-2.5 h-1 w-9.5 rounded-full bg-border-strong" />

              <div className="mb-3 flex items-center justify-between">
                <Dialog.Title className="text-base font-bold">
                  {title}
                </Dialog.Title>
                <Button
                  variant="ghost"
                  size="sm"
                  icon="x"
                  aria-label="닫기"
                  onClick={() => onChangeOpen(false)}
                />
              </div>
              {children}
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </>
    );
  }

  return (
    <Popover.Root open={open} onOpenChange={onChangeOpen}>
      <Popover.Anchor asChild>{anchor}</Popover.Anchor>

      <Popover.Portal>
        <Popover.Content
          align="start"
          sideOffset={4}
          collisionPadding={8}
          // 업무 팝업(z-90) 위, 툴팁(z-95) 아래
          className="z-92 animate-fade-in rounded-2xl border border-border bg-surface px-4 pt-3.5 pb-3 shadow-lg outline-none"
          onOpenAutoFocus={handleOpenAutoFocus}
          onCloseAutoFocus={handleCloseAutoFocus}
          onInteractOutside={handleInteractOutside}
        >
          {children}
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}

/** `DateTextInput`의 props */
type DateTextInputProps = {
  /** 입력 요소의 id. 라벨과 연결 */
  id?: string;

  /** 날짜 (`yyyyMMdd`). 없으면 빈 문자열 */
  value: string;

  /** 이 날짜(`yyyyMMdd`) 전은 받지 않음 */
  min?: string;

  /** 이 날짜(`yyyyMMdd`) 뒤는 받지 않음 */
  max?: string;

  /** 빈 값일 때 보여줄 글자 */
  placeholder?: string;

  /** 막는지 여부 */
  disabled?: boolean;

  /** 타이핑을 막는지 여부. 모바일은 눌러서 시트로만 고름 */
  readOnly?: boolean;

  /** 필수 입력 여부 */
  required?: boolean;

  /** 오류 상태 여부 */
  invalid?: boolean;

  /** 오류 문구 요소의 id */
  describedBy?: string;

  /** 화면 낭독기가 읽을 이름. 라벨이 없을 때 줌 */
  "aria-label"?: string;

  /** 입력 요소의 ref. 커서 위치를 맞추고 포커스를 돌려줄 때 씀 */
  inputRef: RefObject<HTMLInputElement | null>;

  /** 날짜를 끝까지 바르게 쳤거나 다 지웠을 때. `yyyyMMdd` 또는 빈 문자열 */
  onChange: (value: string) => void;

  /** 누를 때 */
  onClick?: () => void;

  /** 키를 누를 때 */
  onKeyDown?: (event: KeyboardEvent<HTMLInputElement>) => void;
};

/**
 * 날짜를 타이핑하는 입력칸을 그린다. 숫자만 받고 `yyyy-MM-dd`로 하이픈을 넣는다.
 *
 * 값은 날짜를 끝까지 바르게 쳤을 때만 넘긴다. 다 치지 못했거나 없는 날짜, 고를 수 없는 날짜를 치고 떠나면 원래 값으로 되돌린다.
 *
 * @param props 입력 속성
 * @param props.id 입력 요소의 id
 * @param props.value 날짜
 * @param props.min 받는 첫 날짜
 * @param props.max 받는 마지막 날짜
 * @param props.placeholder 빈 값일 때 보여줄 글자
 * @param props.disabled 막는지 여부
 * @param props.readOnly 타이핑을 막는지 여부
 * @param props.required 필수 입력 여부
 * @param props.invalid 오류 상태 여부
 * @param props.describedBy 오류 문구 요소의 id
 * @param props.inputRef 입력 요소의 ref
 * @param props.onChange 날짜를 끝까지 쳤거나 다 지웠을 때
 * @param props.onClick 누를 때
 * @param props.onKeyDown 키를 누를 때
 */
export function DateTextInput({
  id,
  value,
  min,
  max,
  placeholder,
  disabled = false,
  readOnly = false,
  required = false,
  invalid = false,
  describedBy,
  "aria-label": ariaLabel,
  inputRef,
  onChange,
  onClick,
  onKeyDown,
}: DateTextInputProps) {
  // 치는 중인 글자. 날짜를 끝까지 치기 전까지만 두고, 없으면 값을 보여줌
  const [typingText, setTypingText] = useState<string | null>(null);

  // 다음에 그린 뒤 커서를 둘 자리. 커서 앞의 숫자 수
  const caretCountRef = useRef<number | null>(null);

  const display = typingText ?? formatDate(value);

  // 하이픈을 다시 넣은 뒤 커서를 입력하던 숫자 뒤로 옮김
  useLayoutEffect(() => {
    const input = inputRef.current;
    const caretCount = caretCountRef.current;
    if (!input || caretCount === null) return;
    caretCountRef.current = null;

    const caretIndex = findCaretIndex(display, caretCount, "-");
    input.setSelectionRange(caretIndex, caretIndex);
  }, [display, inputRef]);

  /**
   * 숫자만 남겨 하이픈을 넣고, 날짜를 끝까지 바르게 쳤으면 값을 넘긴다.
   *
   * @param event 입력 이벤트
   */
  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const text = event.target.value;
    const digits = text.replace(/\D/g, "").slice(0, 8);

    const caret = event.target.selectionStart ?? text.length;
    const caretCount = text.slice(0, caret).replace(/\D/g, "").length;
    caretCountRef.current = Math.min(caretCount, digits.length);

    // 다 지우면 값도 비움
    if (digits === "") {
      setTypingText(null);
      onChange("");
      return;
    }

    const isInRange = (!min || digits >= min) && (!max || digits <= max);
    const isComplete = validateDate(digits) && isInRange;

    // 바른 날짜를 끝까지 쳤으면 값으로 넘기고, 아니면 치는 중인 글자로 둠
    if (isComplete) {
      setTypingText(null);
      onChange(digits);
      return;
    }
    setTypingText(formatDate(digits));
  }

  /**
   * 입력을 떠나면 치다 만 글자를 버리고 원래 값을 보여준다.
   *
   * @param event 포커스 이벤트
   */
  function handleBlur(event: FocusEvent<HTMLInputElement>) {
    // 버리는 글자가 없으면 그대로
    if (event.target.value === formatDate(value)) return;
    setTypingText(null);
  }

  return (
    <input
      ref={inputRef}
      id={id}
      type="text"
      inputMode={readOnly ? "none" : "numeric"}
      autoComplete="off"
      value={display}
      placeholder={placeholder}
      disabled={disabled}
      readOnly={readOnly}
      aria-required={required || undefined}
      aria-invalid={invalid}
      aria-describedby={describedBy}
      aria-label={ariaLabel}
      className={`${CONTROL_INPUT_CLASS} tabular-nums ${readOnly ? "cursor-pointer" : ""}`}
      onChange={handleChange}
      onBlur={handleBlur}
      onClick={onClick}
      onKeyDown={onKeyDown}
    />
  );
}

/** `DateInputButtons`의 props */
type DateInputButtonsProps = {
  /** 지우기 버튼을 둘지 여부. 값이 있을 때만 */
  clearable: boolean;

  /** 막는지 여부 */
  disabled: boolean;

  /** 달력이 열렸는지 여부. 달력 버튼을 강조색으로 */
  open: boolean;

  /** 지우기 버튼을 누를 때 */
  onClickClear: () => void;

  /** 달력 버튼을 누를 때 */
  onClickCalendar: () => void;
};

/**
 * 날짜 입력칸 끝의 지우기(×) 버튼과 달력 버튼을 그린다.
 *
 * 누를 때 입력칸의 포커스를 빼앗지 않아, 누른 뒤에도 바로 타이핑할 수 있다.
 *
 * @param props 버튼 속성
 * @param props.clearable 지우기 버튼을 둘지 여부
 * @param props.disabled 막는지 여부
 * @param props.open 달력이 열렸는지 여부
 * @param props.onClickClear 지우기 버튼을 누를 때
 * @param props.onClickCalendar 달력 버튼을 누를 때
 */
export function DateInputButtons({
  clearable,
  disabled,
  open,
  onClickClear,
  onClickCalendar,
}: DateInputButtonsProps) {
  const buttonClass =
    "flex h-full w-8 shrink-0 items-center justify-center rounded-[inherit] text-text-subtle hover:text-text focus-visible:outline-2 focus-visible:outline-primary disabled:cursor-not-allowed";

  return (
    <div className="flex h-full shrink-0 items-center pr-1">
      {/* 값이 있을 때만 지울 수 있음 */}
      {clearable && !disabled && (
        <button
          type="button"
          aria-label="지우기"
          className={buttonClass}
          onMouseDown={(event) => event.preventDefault()}
          onClick={onClickClear}
        >
          <Icon name="x" size="sm" />
        </button>
      )}

      <button
        type="button"
        disabled={disabled}
        aria-label={open ? "달력 닫기" : "달력 열기"}
        aria-expanded={open}
        className={`${buttonClass} ${open ? "text-primary" : ""}`}
        onMouseDown={(event) => event.preventDefault()}
        onClick={onClickCalendar}
      >
        <Icon name="calendar" />
      </button>
    </div>
  );
}
