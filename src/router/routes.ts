/**
 * 메뉴에 속하지 않는 고정 화면(홈, 고객 화면)의 경로 상수를 제공한다.
 *
 * 업무 화면의 경로는 메뉴 데이터에 있으므로 여기에 두지 않는다.
 */

/**
 * 고정 화면의 경로 모음.
 *
 * `as const`는 값을 `string`이 아니라 `"/"` 같은 고정된 문자열 타입으로 만드는 표시.
 *
 * @example
 * <Link to={ROUTES.HOME}>홈으로</Link>
 */
export const ROUTES = {
  /** 홈 */
  HOME: "/",

  /** 고객이 보는 헤어 기록 */
  CUSTOMER_HAIR_LOG: "/customer/hair-log",

  /** 고객이 하는 다음 방문 예약 */
  CUSTOMER_RESERVATION: "/customer/reservation",

  /** 고객의 다음 방문 예약 내역 */
  CUSTOMER_RESERVATION_DONE: "/customer/reservation-done",
} as const;
