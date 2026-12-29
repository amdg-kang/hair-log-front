/**
 * InputNumber·InputPhone·날짜 입력이 입력 중에 쓰는 함수(콤마 서식, 커서 위치 계산)를 제공한다.
 *
 * 폼 입력 컴포넌트 안에서만 쓴다. 화면에 값을 보여주는 함수는 `@/utils/formatUtil`에 있다.
 */

/**
 * 입력 중인 숫자 문자열의 정수 부분에 천 단위 콤마를 넣는다.
 *
 * @param raw 콤마 없는 숫자 문자열 (예: `-1234.5`). 입력 중인 `-`, `1.`도 받음
 * @param comma 콤마를 넣는지 여부
 * @returns 표시용 문자열 (예: `-1,234.5`)
 */
export function formatNumberText(raw: string, comma: boolean) {
  // 콤마를 끄면 입력한 그대로
  if (!comma) return raw;

  const [integer, fraction] = raw.split(".");
  const groupedInteger = integer.replace(/\B(?=(\d{3})+(?!\d))/g, ",");

  // 소수점을 쳤으면 소수 부분이 비어 있어도 점을 남김
  if (fraction === undefined) return groupedInteger;
  return `${groupedInteger}.${fraction}`;
}

/**
 * 서식 기호(콤마, 하이픈)를 넣은 뒤에도 커서가 같은 글자 뒤에 오도록 위치를 찾는다.
 *
 * @param display 서식을 넣은 표시용 문자열
 * @param countBefore 커서 앞에 있던, 서식 기호가 아닌 글자 수
 * @param separator 서식 기호 (`,` 또는 `-`)
 * @returns 커서를 둘 위치
 */
export function findCaretIndex(
  display: string,
  countBefore: number,
  separator: string,
) {
  let count = 0;
  let index = 0;
  while (index < display.length && count < countBefore) {
    if (display[index] !== separator) count++;
    index++;
  }
  return index;
}
