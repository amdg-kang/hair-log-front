/**
 * 날짜 계산과 표시용 서식 함수를 제공한다.
 *
 * 날짜 값은 모두 `yyyyMMdd` 문자열이다. 같은 길이라 문자열 그대로 크기를 비교할 수 있다.
 * 개월 계산(`addMonths`)은 DB의 `ADD_MONTHS`와 결과가 같다.
 */

/**
 * 날짜 값을 `Date`로 바꾼다.
 *
 * @param value 날짜 (`yyyyMMdd`)
 * @returns 그 날 0시의 `Date`
 */
export function toDate(value: string) {
  const year = Number(value.slice(0, 4));
  const monthIndex = Number(value.slice(4, 6)) - 1;
  const day = Number(value.slice(6, 8));
  return new Date(year, monthIndex, day);
}

/**
 * `Date`를 날짜 값으로 바꾼다.
 *
 * @param date 날짜
 * @returns 날짜 (`yyyyMMdd`)
 */
export function toDateValue(date: Date) {
  const year = String(date.getFullYear());
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}${month}${day}`;
}

/**
 * 오늘의 날짜 값을 구한다.
 *
 * @returns 오늘 (`yyyyMMdd`)
 */
export function today() {
  return toDateValue(new Date());
}

/**
 * 있는 날짜인지 확인한다. (`20260230` ✕)
 *
 * @param value 숫자 8자리. 값이 없으면(`null`, `undefined`) 없는 날짜로 봄
 * @returns 있는 날짜면 `true`
 */
export function validateDate(value: string | null | undefined) {
  // 값이 없거나 8자리 숫자가 아니면 날짜가 아님
  if (!value || !/^\d{8}$/.test(value)) return false;

  // Date는 없는 날짜를 다음 달로 넘기므로, 다시 바꿨을 때 같은지로 확인함
  return toDateValue(toDate(value)) === value;
}

/** 날짜 서식의 숫자 자리 기호별로, `yyyyMMdd`에서 꺼낼 자리 (시작 위치, 자릿수) */
const DATE_FORMAT_TOKEN_RANGE: Record<string, [number, number]> = {
  yyyy: [0, 4],
  MM: [4, 2],
  dd: [6, 2],
};

/**
 * 날짜 숫자를 서식에 맞춰 보여준다. 입력 중인 짧은 숫자도 받는다.
 *
 * 서식의 `yyyy`, `MM`, `dd` 자리에 연·월·일을 넣고, 그 사이의 글자(`-`, `.`, `년` 등)는 그대로 둔다.
 * 사이 글자는 그 뒤 자리의 숫자를 친 뒤에 넣어, 입력 중에 지울 때 사이 글자에 걸리지 않게 한다.
 *
 * @param date 숫자만 있는 날짜 (`yyyyMMdd`). 8자리보다 짧아도 됨 (예: `20261`). 값이 없으면(`null`, `undefined`) 빈 문자열을 돌려줌
 * @param format 서식. 기본 `yyyy-MM-dd` (예: `yyyy.MM.dd`, `yyyy년 MM월 dd일`, `MM/dd/yyyy`)
 * @returns 표시용 문자열 (예: `2026-1`, `2026-12-08`, `2026.12.08`)
 */
export function formatDate(
  date: string | null | undefined,
  format = "yyyy-MM-dd",
) {
  // 서버가 빈 컬럼을 null로 내려주므로 값이 없으면 보여줄 것이 없음
  if (!date) return "";

  const tokenList = format.match(/yyyy|MM|dd|[^yMd]+/g) ?? [];
  let text = "";

  tokenList.forEach((token, i) => {
    const range = DATE_FORMAT_TOKEN_RANGE[token];

    // 숫자 자리: 그 자리의 숫자를 넣음. 아직 치지 않았으면 빈 문자열
    if (range) {
      const [start, length] = range;
      text += date.slice(start, start + length);
      return;
    }

    // 사이 글자: 뒤에 숫자 자리가 있으면 그 자리를 쳤을 때, 끝의 글자("일" 등)면 날짜를 끝까지 쳤을 때 넣음
    const nextToken = tokenList
      .slice(i + 1)
      .find((restToken) => restToken in DATE_FORMAT_TOKEN_RANGE);
    const isNextTyped = nextToken
      ? date.length > DATE_FORMAT_TOKEN_RANGE[nextToken][0]
      : date.length >= 8;
    if (isNextTyped) text += token;
  });

  return text;
}

/**
 * 날짜에 날 수를 더한다.
 *
 * @param value 날짜 (`yyyyMMdd`)
 * @param dayCount 더할 날 수. 음수면 뺌
 * @returns 더한 날짜 (`yyyyMMdd`)
 */
export function addDays(value: string, dayCount: number) {
  const date = toDate(value);
  date.setDate(date.getDate() + dayCount);
  return toDateValue(date);
}

/**
 * 그 달의 마지막 날을 구한다.
 *
 * @param year 연도
 * @param monthIndex 월. 0부터 (1월 = 0). 범위를 넘으면 앞뒤 해의 달
 * @returns 마지막 날 (28~31)
 */
function getLastDayOfMonth(year: number, monthIndex: number) {
  // 다음 달의 0일은 이번 달의 마지막 날
  return new Date(year, monthIndex + 1, 0).getDate();
}

/**
 * 날짜에 개월 수를 더한다. DB의 `ADD_MONTHS`와 같은 결과를 낸다.
 *
 * - 결과 달에 같은 날이 없으면 그 달의 마지막 날 (03-31의 1개월 전 → 02-28)
 * - 원래 날짜가 그 달의 마지막 날이면 결과도 마지막 날 (02-28의 1개월 전 → 01-31)
 *
 * @param value 날짜 (`yyyyMMdd`)
 * @param monthCount 더할 개월 수. 음수면 뺌
 * @returns 더한 날짜 (`yyyyMMdd`)
 */
export function addMonths(value: string, monthCount: number) {
  const date = toDate(value);
  const year = date.getFullYear();
  const monthIndex = date.getMonth();
  const day = date.getDate();

  const targetLastDay = getLastDayOfMonth(year, monthIndex + monthCount);
  const isLastDay = day === getLastDayOfMonth(year, monthIndex);

  // 말일은 말일로, 그 밖은 같은 날. 결과 달에 그 날이 없으면 말일
  const targetDay = isLastDay ? targetLastDay : Math.min(day, targetLastDay);
  return toDateValue(new Date(year, monthIndex + monthCount, targetDay));
}

/**
 * 그 날이 든 달의 1일을 구한다.
 *
 * @param value 날짜 (`yyyyMMdd`)
 * @returns 그 달 1일 (`yyyyMM01`)
 */
export function getMonthStart(value: string) {
  return `${value.slice(0, 6)}01`;
}

/**
 * 기간의 날 수를 센다. 시작일과 종료일을 모두 셈.
 *
 * @param start 시작일 (`yyyyMMdd`)
 * @param end 종료일 (`yyyyMMdd`)
 * @returns 날 수 (같은 날이면 1)
 */
export function getDayCount(start: string, end: string) {
  const dayMs = 24 * 60 * 60 * 1000;

  // 서머타임이 있는 지역에서도 하루 차이가 정수가 되도록 반올림
  const diff = Math.round(
    (toDate(end).getTime() - toDate(start).getTime()) / dayMs,
  );
  return diff + 1;
}

/** 요일 이름. `Date.getDay()`의 순서(일요일이 0) */
const DAY_NM_LIST = ["일", "월", "화", "수", "목", "금", "토"];

/**
 * 날짜의 요일 이름을 구한다.
 *
 * @param value 날짜 (`yyyyMMdd`)
 * @returns 요일 이름 (예: `수`)
 */
export function getDayNm(value: string) {
  return DAY_NM_LIST[toDate(value).getDay()];
}

/**
 * 그 날이 든 주의 월요일을 구한다.
 *
 * @param value 날짜 (`yyyyMMdd`)
 * @returns 그 주 월요일 (`yyyyMMdd`)
 */
export function getWeekStart(value: string) {
  // 한 주를 월요일에 시작하므로 일요일(0)은 월요일에서 6일 지난 날
  const dayCount = (toDate(value).getDay() + 6) % 7;
  return addDays(value, -dayCount);
}

/**
 * 날짜를 요일까지 붙인 문장으로 보여준다. 월·일 앞의 0은 뺀다.
 *
 * @param value 날짜 (`yyyyMMdd`). 값이 없으면(`null`, `undefined`) 빈 문자열을 돌려줌
 * @param year 연도를 붙일지 여부. 기본 `true`
 * @returns 표시용 문자열 (예: `2027년 2월 3일 (수)`, 연도를 빼면 `2월 3일 (수)`)
 */
export function formatDateLong(value: string | null | undefined, year = true) {
  // 서버가 빈 컬럼을 null로 내려주므로 값이 없으면 보여줄 것이 없음
  if (!value) return "";

  const yearText = year ? `${value.slice(0, 4)}년 ` : "";
  const month = Number(value.slice(4, 6));
  const day = Number(value.slice(6, 8));
  return `${yearText}${month}월 ${day}일 (${getDayNm(value)})`;
}

/**
 * 시각에 콜론을 넣어 보여준다.
 *
 * @param value 시각 (`HHmm`). 값이 없으면(`null`, `undefined`) 빈 문자열을 돌려줌
 * @returns 표시용 문자열 (예: `14:00`)
 */
export function formatTime(value: string | null | undefined) {
  // 서버가 빈 컬럼을 null로 내려주므로 값이 없으면 보여줄 것이 없음
  if (!value) return "";

  return `${value.slice(0, 2)}:${value.slice(2, 4)}`;
}

/**
 * 초를 분과 초로 보여준다. 60분이 넘어도 시간으로 올리지 않는다.
 *
 * @param second 초. 값이 없으면(`null`, `undefined`) 빈 문자열을 돌려줌
 * @returns 표시용 문자열 (예: `08:45`)
 */
export function formatSecond(second: number | null | undefined) {
  // 0초는 보여줄 값이므로 값이 없을 때만 거름
  if (second === null || second === undefined) return "";

  const minuteText = String(Math.floor(second / 60)).padStart(2, "0");
  const secondText = String(second % 60).padStart(2, "0");
  return `${minuteText}:${secondText}`;
}
