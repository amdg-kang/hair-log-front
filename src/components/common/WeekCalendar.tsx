/**
 * 한 주에서 날짜 하나를 고르는 공통 달력(`WeekCalendar`)을 정의한다.
 *
 * 날짜를 입력하는 칸이 아니라 화면에 펼쳐 두고 그 날의 내용을 바꿔 보는 데 쓴다. 폼의 날짜는 `DatePicker`를 쓴다.
 */
import { Button } from "@/components/common/Button";
import {
  addDays,
  formatDateLong,
  getDayNm,
  getWeekStart,
  today,
} from "@/utils/dateUtil";

/** `WeekCalendar`의 props */
type WeekCalendarProps = {
  /** 고른 날짜 (`yyyyMMdd`). 이 날이 든 주(월~일)를 보여줌 */
  value: string;

  /** 위에 연월, 이전 주·다음 주 버튼, 오늘 버튼을 둘지 여부. 기본 `false` */
  nav?: boolean;

  /**
   * 날짜 아래에 작게 둘 문구를 정하는 함수 (예: `4건`, `휴무`). 없으면 문구를 두지 않음
   *
   * @param date 날짜 (`yyyyMMdd`)
   * @returns 문구
   */
  getDayText?: (date: string) => string;

  /** 이 날짜(`yyyyMMdd`) 전은 고를 수 없음. 없으면 지난 날도 고를 수 있음 */
  min?: string;

  /** 고를 수 없는 날짜 목록 (`yyyyMMdd`). 휴무일 등 */
  disabledDtList?: string[];

  /** `nav`의 오른쪽 버튼을 눌렀을 때 갈 날짜 (`yyyyMMdd`). 기본 오늘 */
  baseDt?: string;

  /** `nav`의 오른쪽 버튼 글자. 기본 `오늘` */
  baseText?: string;

  /** 배치(바깥 여백, 너비)에 쓸 클래스 */
  className?: string;

  /** 날짜를 골랐을 때. 고른 날짜(`yyyyMMdd`)를 넘김 */
  onChange: (value: string) => void;
};

/** 한 주의 날짜가 월요일에서 떨어진 날 수 */
const DAY_OFFSET_LIST = [0, 1, 2, 3, 4, 5, 6];

/** 한 주에서 일요일의 자리 */
const SUNDAY_OFFSET = 6;

/**
 * 날짜의 색 클래스를 고른다.
 *
 * @param isSelected 고른 날짜인지 여부
 * @param isSunday 일요일인지 여부
 * @returns 바탕색과 글자색 클래스
 */
function getDayClass(isSelected: boolean, isSunday: boolean) {
  // 고른 날짜는 요일과 상관없이 강조색으로 채움
  if (isSelected) return "bg-primary text-white";

  // 일요일만 글자색으로 구분함
  if (isSunday) return "text-holiday hover:bg-surface-soft";

  return "hover:bg-surface-soft";
}

/**
 * 주간 달력을 그린다.
 *
 * @example
 * <WeekCalendar value={selectedDt} onChange={setSelectedDt} />
 * <WeekCalendar nav value={selectedDt} getDayText={(date) => `${getCount(date)}건`} onChange={setSelectedDt} />
 */
export function WeekCalendar({
  value,
  nav = false,
  getDayText,
  min = "",
  disabledDtList = [],
  baseDt = today(),
  baseText = "오늘",
  className = "",
  onChange,
}: WeekCalendarProps) {
  const weekStart = getWeekStart(value);
  const prevDt = addDays(value, -7);

  // 문구가 있으면 날짜 칸을 그만큼 높게 둠
  const heightClass = getDayText ? "h-22" : "h-16";

  return (
    <div className={className}>
      {/* 주를 옮기는 달력만 위에 버튼 줄을 둠 */}
      {nav && (
        <div className="mb-4 flex items-center gap-1">
          <Button
            variant="ghost"
            icon="chevron-left"
            aria-label="이전 주"
            disabled={weekStart <= min}
            // 고를 수 없는 지난 날로 가지 않게 첫 날짜에서 멈춤
            onClick={() => onChange(prevDt < min ? min : prevDt)}
          />
          <b className="text-lg tracking-title lg:text-xl">
            {value.slice(0, 4)}년 {Number(value.slice(4, 6))}월
          </b>
          <Button
            variant="ghost"
            icon="chevron-right"
            aria-label="다음 주"
            onClick={() => onChange(addDays(value, 7))}
          />
          <Button
            variant="ghost"
            size="sm"
            className="ml-auto"
            onClick={() => onChange(baseDt)}
          >
            <span className="text-primary-ink">{baseText}</span>
          </Button>
        </div>
      )}

      <div
        role="group"
        aria-label="날짜 선택"
        className="grid grid-cols-7 gap-1"
      >
        {DAY_OFFSET_LIST.map((offset) => {
          const date = addDays(weekStart, offset);
          const isSelected = date === value;

          return (
            <button
              key={date}
              type="button"
              aria-label={formatDateLong(date)}
              aria-pressed={isSelected}
              disabled={date < min || disabledDtList.includes(date)}
              className={`mx-auto flex ${heightClass} w-full max-w-21 flex-col items-center justify-center gap-0.5 rounded-control transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary disabled:pointer-events-none ${isSelected ? "" : "disabled:opacity-40"} ${getDayClass(isSelected, offset === SUNDAY_OFFSET)}`}
              onClick={() => onChange(date)}
            >
              <span
                className={`text-xs ${isSelected || offset === SUNDAY_OFFSET ? "" : "text-text-muted"}`}
              >
                {getDayNm(date)}
              </span>
              <span className="text-lg font-bold tabular-nums">
                {Number(date.slice(6))}
              </span>

              {/* 문구를 넘긴 달력만 날짜 아래에 둠 */}
              {getDayText && (
                <span className="text-xs">{getDayText(date)}</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
