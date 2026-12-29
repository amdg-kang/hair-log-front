/**
 * 형식이 정해진 값(숫자, 전화번호, 이메일, URL)을 화면에 보여주는 함수와 형식을 검사하는 함수를 제공한다.
 *
 * 날짜는 `@/utils/dateUtil`에 있다. 새로운 형식의 값(사업자번호 등)이 생기면 이 파일에 더한다.
 */

/** 이메일 형식. `이름@도메인.최상위` */
const EMAIL_PATTERN = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

/** URL 형식. `http://` 또는 `https://`로 시작 */
const URL_PATTERN = /^https?:\/\/\S+$/;

/** 대표번호(15xx·16xx·18xx)의 앞자리 */
const REPRESENTATIVE_PHONE_PATTERN = /^1[568]/;

/**
 * 숫자에 천 단위 콤마를 넣어 보여준다.
 *
 * @param value 숫자. 값이 없으면(`null`, `undefined`) 빈 문자열을 돌려줌
 * @returns 표시용 문자열 (예: `12,345`). 소수는 셋째 자리까지 반올림
 */
export function formatNumber(value: number | null | undefined) {
  // 서버가 빈 컬럼을 null로 내려주므로 값이 없으면 보여줄 것이 없음
  if (value === null || value === undefined) return "";

  return value.toLocaleString("ko-KR");
}

/**
 * 전화번호로 쓸 수 있는 숫자의 최대 길이를 구한다.
 *
 * @param digits 숫자만 있는 전화번호
 * @returns 최대 길이. 서울(02)은 10, 대표번호(15xx·16xx·18xx)는 8, 그 밖은 11
 */
export function getPhoneMaxLength(digits: string) {
  if (digits.startsWith("02")) return 10;
  if (REPRESENTATIVE_PHONE_PATTERN.test(digits)) return 8;
  return 11;
}

/**
 * 전화번호에 하이픈을 넣어 보여준다. 입력 중인 짧은 숫자도 받는다.
 *
 * @param value 전화번호 (예: `01012345678`). 숫자가 아닌 글자는 빼고 다룸. 값이 없으면(`null`, `undefined`) 빈 문자열을 돌려줌
 * @returns 표시용 문자열 (예: `010-1234-5678`, `02-123-4567`, `1588-1234`)
 */
export function formatPhone(value: string | null | undefined) {
  const digits = (value ?? "").replace(/\D/g, "");

  // 대표번호는 네 자리씩 나눔
  if (REPRESENTATIVE_PHONE_PATTERN.test(digits)) {
    if (digits.length <= 4) return digits;
    return `${digits.slice(0, 4)}-${digits.slice(4)}`;
  }

  // 지역번호: 서울은 두 자리, 그 밖(휴대전화 포함)은 세 자리
  const prefixLength = digits.startsWith("02") ? 2 : 3;
  const prefix = digits.slice(0, prefixLength);
  const local = digits.slice(prefixLength);

  // 지역번호 뒤가 네 자리 이하면 한 번만 나눔
  if (!local) return prefix;
  if (local.length <= 4) return `${prefix}-${local}`;

  // 가운데 자리는 뒤가 여덟 자리면 넷, 아니면 셋
  const middleLength = local.length >= 8 ? 4 : 3;
  return `${prefix}-${local.slice(0, middleLength)}-${local.slice(middleLength)}`;
}

/**
 * 전화번호의 자릿수가 맞는지 확인한다.
 *
 * @param value 전화번호. 하이픈이 있어도 됨. 값이 없으면(`null`, `undefined`) 맞지 않는 것으로 봄
 * @returns 자릿수가 맞으면 `true`. 대표번호는 8자리, 서울(02)은 9~10자리, 그 밖은 10~11자리
 */
export function validatePhone(value: string | null | undefined) {
  // 숫자와 하이픈 말고 다른 글자가 있으면 전화번호가 아님
  if (!value || !/^[\d-]+$/.test(value)) return false;

  const digits = value.replace(/-/g, "");
  const maxLength = getPhoneMaxLength(digits);

  // 대표번호는 8자리뿐이고, 그 밖은 가운데 자리가 셋이나 넷이라 한 자리 짧아도 됨
  const minLength = maxLength === 8 ? maxLength : maxLength - 1;
  return digits.length >= minLength && digits.length <= maxLength;
}

/**
 * 이메일 형식인지 확인한다.
 *
 * @param value 이메일. 값이 없으면(`null`, `undefined`) 맞지 않는 것으로 봄
 * @returns `이름@도메인.최상위` 형식이면 `true`
 */
export function validateEmail(value: string | null | undefined) {
  // 값이 없으면 확인할 것이 없음
  if (!value) return false;

  return EMAIL_PATTERN.test(value);
}

/**
 * URL 형식인지 확인한다.
 *
 * @param value URL. 값이 없으면(`null`, `undefined`) 맞지 않는 것으로 봄
 * @returns `http://` 또는 `https://`로 시작하고 공백이 없으면 `true`
 */
export function validateUrl(value: string | null | undefined) {
  // 값이 없으면 확인할 것이 없음
  if (!value) return false;

  return URL_PATTERN.test(value);
}
