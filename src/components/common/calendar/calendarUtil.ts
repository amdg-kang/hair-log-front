/**
 * 날짜 입력이 쓰는 달력 계산(빠른 기간, 공휴일) 함수를 제공한다.
 *
 * 날짜 값은 모두 `yyyyMMdd` 문자열이다. 일반 날짜 계산은 `@/utils/dateUtil`에 있다.
 * 날짜 입력 컴포넌트 안에서만 쓴다.
 */
import type {
  DateQuickType,
  DateRangeValueType,
  HolidayCodeType,
  HolidayType,
} from "@/components/common/calendar/calendarType";
import { HOLIDAY_CODE_LIST } from "@/temp/data/holidays";
import { addDays, addMonths, toDate, toDateValue } from "@/utils/dateUtil";

/** 음력 월·일을 꺼내는 서식. 브라우저에 내장된 한국 음력(dangi) 달력을 씀 */
const LUNAR_FORMAT = new Intl.DateTimeFormat("ko-KR-u-ca-dangi", {
  month: "numeric",
  day: "numeric",
});

/** 해마다 한 번만 계산하도록 받아 둔 공휴일. 키는 연도, 값은 날짜(`yyyyMMdd`) → 공휴일 */
const holidayMapByYear = new Map<number, Map<string, HolidayType>>();

/**
 * 빠른 기간 하나를 실제 기간으로 바꾼다. 종료일은 오늘이고, 시작일은 DB 계산과 같다.
 *
 * - 일: `SYSDATE - n`, 주: `SYSDATE - 7 * n`
 * - 월: `ADD_MONTHS(SYSDATE, -n)`, 년: `ADD_MONTHS(SYSDATE, -12 * n)`
 *
 * @param quick 빠른 기간
 * @param quick.count 기간의 수
 * @param quick.unit 기간의 단위
 * @param todayValue 오늘 (`yyyyMMdd`)
 * @returns 기간
 * - `start`: 시작일
 * - `end`: 종료일 (오늘)
 */
export function buildQuickRange(
  quick: DateQuickType,
  todayValue: string,
): DateRangeValueType {
  const { count, unit } = quick;

  // 일·주는 날 수를 빼고, 월·년은 ADD_MONTHS 규칙으로 뺌
  switch (unit) {
    case "D":
      return { start: addDays(todayValue, -count), end: todayValue };
    case "W":
      return { start: addDays(todayValue, -7 * count), end: todayValue };
    case "M":
      return { start: addMonths(todayValue, -count), end: todayValue };
    case "Y":
      return { start: addMonths(todayValue, -12 * count), end: todayValue };
  }
}

/**
 * 빠른 기간의 칩 이름을 만든다.
 *
 * @param quick 빠른 기간
 * @param quick.count 기간의 수
 * @param quick.unit 기간의 단위
 * @returns 칩 이름 (예: `당일`, `7일`, `1주일`, `3개월`, `1년`)
 */
export function formatQuickLabel(quick: DateQuickType) {
  const { count, unit } = quick;

  switch (unit) {
    case "D":
      // 0일 전부터 오늘까지는 오늘 하루
      return count === 0 ? "당일" : `${count}일`;
    case "W":
      return `${count}주일`;
    case "M":
      return `${count}개월`;
    case "Y":
      return `${count}년`;
  }
}

/**
 * 양력 날짜의 음력 월·일을 구한다.
 *
 * @param date 양력 날짜
 * @returns 음력 `MMdd`. 윤달이면 빈 문자열 (윤달에는 공휴일이 없음)
 */
function getLunarMmdd(date: Date) {
  const partList = LUNAR_FORMAT.formatToParts(date);
  const month = partList.find((part) => part.type === "month")?.value ?? "";
  const day = partList.find((part) => part.type === "day")?.value ?? "";

  // 윤달은 "윤4"처럼 숫자가 아닌 글자가 붙음
  if (!/^\d+$/.test(month)) return "";
  return `${month.padStart(2, "0")}${day.padStart(2, "0")}`;
}

/**
 * 한 해의 공휴일 당일을 찾는다.
 *
 * @param year 연도
 * @returns 날짜(`yyyyMMdd`) → 그 날의 공휴일 공통코드 목록. 같은 날 공휴일이 겹치면 여러 개
 */
function buildHolidayDayMap(year: number) {
  const dayMap = new Map<string, HolidayCodeType[]>();
  const date = new Date(year, 0, 1);

  while (date.getFullYear() === year) {
    const value = toDateValue(date);
    const solarMmdd = value.slice(4);
    const lunarMmdd = getLunarMmdd(date);

    const codeList = HOLIDAY_CODE_LIST.filter((code) => {
      // 양력·음력에 따라 비교할 날짜가 다름
      const mmdd = code.etc1 === "L" ? lunarMmdd : solarMmdd;
      return code.cd === mmdd;
    });

    // 공휴일이 있는 날만 넣음
    if (codeList.length > 0) dayMap.set(value, codeList);
    date.setDate(date.getDate() + 1);
  }

  return dayMap;
}

/**
 * 한 해의 공휴일을 모두 계산한다. 당일, 연휴의 전날·다음날, 대체공휴일을 채운다.
 *
 * @param year 연도
 * @returns 날짜(`yyyyMMdd`) → 공휴일
 */
function buildHolidayMap(year: number) {
  const dayMap = buildHolidayDayMap(year);

  // 날짜마다 그 날을 쉬게 만든 공통코드. 연휴의 전날·다음날도 그 공휴일로 넣음
  const offMap = new Map<string, HolidayCodeType[]>();

  /**
   * 그 날을 쉬게 만든 공통코드를 하나 더한다.
   *
   * @param value 날짜 (`yyyyMMdd`)
   * @param code 공휴일 공통코드
   */
  function addOffCode(value: string, code: HolidayCodeType) {
    const codeList = offMap.get(value) ?? [];
    offMap.set(value, [...codeList, code]);
  }

  // 연휴의 끝날. 대체공휴일은 연휴가 끝난 다음부터 찾음. 키는 연휴 날짜, 값은 끝날
  const longEndMap = new Map<string, string>();

  for (const [value, codeList] of dayMap) {
    for (const code of codeList) {
      addOffCode(value, code);

      // 연휴는 당일 앞뒤 하루씩 3일
      if (code.etc2 === "Y") {
        const before = addDays(value, -1);
        const after = addDays(value, 1);
        addOffCode(before, code);
        addOffCode(after, code);
        longEndMap.set(before, after);
        longEndMap.set(value, after);
        longEndMap.set(after, after);
      }
    }
  }

  // 대체공휴일. 쉬는 날을 날짜 순서대로 보며, 앞에서 정한 대체공휴일을 피해 다음 평일에 둠
  const altMap = new Map<string, HolidayCodeType[]>();
  const offValueList = [...offMap.keys()].sort();

  for (const value of offValueList) {
    const codeList = offMap.get(value) ?? [];
    const altCodeList = codeList.filter((code) => code.etc3 === "Y");

    // 대체공휴일이 없는 공휴일(새해, 현충일)만 있는 날
    if (altCodeList.length === 0) continue;

    const dayOfWeek = toDate(value).getDay();
    const isWeekendOverlap = altCodeList.some((code) => {
      // 연휴는 일요일과 겹칠 때만, 그 밖은 토요일·일요일과 겹칠 때
      if (code.etc2 === "Y") return dayOfWeek === 0;
      return dayOfWeek === 0 || dayOfWeek === 6;
    });

    // 주말과 겹치면 하루, 다른 공휴일과 겹치면 겹친 수만큼
    const weekendCount = isWeekendOverlap ? 1 : 0;
    const altCount = weekendCount + codeList.length - 1;

    // 연휴의 날이면 연휴가 끝난 뒤부터 찾음
    let cursor = longEndMap.get(value) ?? value;

    for (let i = 0; i < altCount; i++) {
      cursor = addDays(cursor, 1);

      // 주말, 공휴일, 이미 정한 대체공휴일은 건너뜀
      while (true) {
        const cursorDayOfWeek = toDate(cursor).getDay();
        const isWeekend = cursorDayOfWeek === 0 || cursorDayOfWeek === 6;
        const isOff = offMap.has(cursor) || altMap.has(cursor);
        if (!isWeekend && !isOff) break;
        cursor = addDays(cursor, 1);
      }

      altMap.set(cursor, altCodeList);
    }
  }

  const holidayMap = new Map<string, HolidayType>();

  for (const [value, codeList] of offMap) {
    const dayCodeList = dayMap.get(value) ?? [];

    // 당일 공휴일이 있으면 그 이름. 연휴의 전날·다음날만이면 이름 없이 빨간 글자만
    if (dayCodeList.length > 0) {
      const nameList = dayCodeList.map((code) => code.cdNm);
      holidayMap.set(value, {
        kind: "holiday",
        name: nameList[0],
        title: nameList.join(" · "),
      });
    } else {
      holidayMap.set(value, {
        kind: "long",
        name: "",
        title: `${codeList[0].cdNm} 연휴`,
      });
    }
  }

  for (const [value, codeList] of altMap) {
    const nameList = codeList.map((code) => code.cdNm);
    holidayMap.set(value, {
      kind: "alt",
      name: "대체",
      title: `대체공휴일 (${nameList.join(" · ")})`,
    });
  }

  return holidayMap;
}

/**
 * 그 날의 공휴일을 찾는다.
 *
 * @param value 날짜 (`yyyyMMdd`)
 * @returns 공휴일. 공휴일이 아니면 `undefined`
 * - `kind`: 종류 (`holiday` 당일, `long` 연휴의 전날·다음날, `alt` 대체공휴일)
 * - `name`: 칸에 보여줄 이름
 * - `title`: 마우스를 올리면 보여줄 설명
 */
export function findHoliday(value: string) {
  const year = Number(value.slice(0, 4));
  let holidayMap = holidayMapByYear.get(year);

  // 그 해를 처음 그릴 때 한 번만 계산함
  if (!holidayMap) {
    holidayMap = buildHolidayMap(year);
    holidayMapByYear.set(year, holidayMap);
  }

  return holidayMap.get(value);
}
