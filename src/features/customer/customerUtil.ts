/**
 * 고객 화면의 문구를 만드는 함수를 제공한다.
 */

/** 일주일의 날 수 */
const WEEK_DAY_CNT = 7;

/**
 * 다시 방문하기를 권하는 기간을 문구로 바꾼다.
 *
 * @param revisitDay 기간 (일)
 * @returns 주로 나누어떨어지면 주, 아니면 일 (예: `6주 뒤`, `90일 뒤`)
 */
export function getRevisitText(revisitDay = 0) {
  // 42일처럼 딱 떨어지면 주로 읽는 편이 쉬움
  if (revisitDay % WEEK_DAY_CNT === 0) {
    return `${revisitDay / WEEK_DAY_CNT}주 뒤`;
  }

  return `${revisitDay}일 뒤`;
}
