/**
 * 메뉴에 속하지 않는 고정 화면(홈 등)의 경로 상수를 제공한다.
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
} as const;
