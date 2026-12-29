/**
 * 화면에서 다루는 값(폼 값, API 응답 등)을 비교하고 정리하는 함수를 제공한다.
 */

/**
 * 현재 값이 원본과 내용이 다른지 비교한다.
 *
 * 원시값, 배열, 일반 객체, `Date`를 비교하고, 객체와 배열은 안쪽 값까지 비교한다.
 * 순환 참조는 지원하지 않는다. 업무별 정리(앞뒤 공백 제거 등)는 부르기 전에 한다.
 *
 * - 원시값: `Object.is`로 비교. `1`과 `"1"`은 다름
 * - 배열: 길이와 같은 자리의 값을 비교. 순서만 바뀌어도 변경
 * - `Date`: 시각을 비교. 객체가 달라도 시각이 같으면 변경 아님
 * - 일반 객체: 키와 값을 비교. 키 순서는 보지 않음
 * - 그 밖의 객체(`Map`, `File` 등): 같은 객체가 아니면 변경
 *
 * @param values 현재 값
 * @param original 원본 값. 조회했을 때나 저장을 마쳤을 때의 값
 * @returns 내용이 다르면 `true`
 *
 * @example
 * const isDirty = hasChanges(form, initialUser);
 */
export function hasChanges(values: unknown, original: unknown): boolean {
  // 같은 원시값이거나 같은 객체
  if (Object.is(values, original)) return false;

  const isValuesObject = typeof values === "object" && values !== null;
  const isOriginalObject = typeof original === "object" && original !== null;

  // 한쪽이라도 원시값(null 포함)이면 위에서 같지 않았으므로 다른 값
  if (!isValuesObject || !isOriginalObject) return true;

  // 배열은 같은 자리의 값끼리 비교
  if (Array.isArray(values) || Array.isArray(original)) {
    return hasArrayChanges(values, original);
  }

  // 날짜는 객체가 달라도 같은 시각이면 같은 값
  if (values instanceof Date || original instanceof Date) {
    return hasDateChanges(values, original);
  }

  // 클래스로 만든 객체는 안을 비교할 방법이 정해져 있지 않으므로 같은 객체가 아니면 변경
  if (!isPlainObject(values) || !isPlainObject(original)) return true;

  return hasObjectChanges(values, original);
}

/**
 * 두 배열의 내용이 다른지 비교한다.
 *
 * @param values 현재 값. 둘 중 하나 이상이 배열
 * @param original 원본 값
 * @returns 한쪽만 배열이거나, 길이나 같은 자리의 값이 다르면 `true`
 */
function hasArrayChanges(values: object, original: object) {
  // 한쪽만 배열이면 형태가 다름
  if (!Array.isArray(values) || !Array.isArray(original)) return true;

  // 개수가 다르면 항목이 더해지거나 빠짐
  if (values.length !== original.length) return true;

  return values.some((value, i) => hasChanges(value, original[i]));
}

/**
 * 두 날짜의 시각이 다른지 비교한다.
 *
 * @param values 현재 값. 둘 중 하나 이상이 `Date`
 * @param original 원본 값
 * @returns 한쪽만 `Date`이거나 시각이 다르면 `true`
 */
function hasDateChanges(values: object, original: object) {
  // 한쪽만 날짜면 형태가 다름
  if (!(values instanceof Date) || !(original instanceof Date)) return true;

  // 잘못된 날짜(NaN)끼리도 같은 값으로 보도록 Object.is로 비교
  return !Object.is(values.getTime(), original.getTime());
}

/**
 * `{}`로 만든 일반 객체인지 확인한다.
 *
 * @param value 확인할 객체
 * @returns 일반 객체면 `true`. 배열, `Date`, 클래스로 만든 객체는 `false`
 */
function isPlainObject(value: object): value is Record<string, unknown> {
  return Object.getPrototypeOf(value) === Object.prototype;
}

/**
 * 두 일반 객체의 키와 값이 다른지 비교한다.
 *
 * @param values 현재 값. 키는 항목 이름, 값은 항목 값
 * @param original 원본 값. 키는 항목 이름, 값은 항목 값
 * @returns 키가 다르거나 같은 키의 값이 다르면 `true`
 */
function hasObjectChanges(
  values: Record<string, unknown>,
  original: Record<string, unknown>,
) {
  const keyList = Object.keys(values);

  // 키 개수가 다르면 항목이 더해지거나 빠짐
  if (keyList.length !== Object.keys(original).length) return true;

  return keyList.some(
    (key) =>
      !Object.hasOwn(original, key) || hasChanges(values[key], original[key]),
  );
}
