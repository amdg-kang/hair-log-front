/**
 * 실행 환경 값과, 환경을 구분하는 상수를 제공한다.
 */

/**
 * 실행 환경. 환경 파일(`.env.*`)의 `VITE_APP_ENV` 값.
 *
 * `local`(로컬) / `dev`(개발) / `prod`(운영)
 */
export const APP_ENV = import.meta.env.VITE_APP_ENV;

/** 로컬 환경 여부 */
export const IS_LOCAL = APP_ENV === "local";

/** 개발 서버 환경 여부 */
export const IS_DEV = APP_ENV === "dev";

/** 운영 서버 환경 여부 */
export const IS_PROD = APP_ENV === "prod";
