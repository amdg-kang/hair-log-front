/**
 * 문자열을 다루는 함수를 제공한다.
 */

/**
 * 붙일 조사. 짝(은·는, 이·가, 을·를, 과·와) 중 어느 쪽을 넘겨도 말에 맞는 쪽을 고름.
 *
 * @example
 * "을" 또는 "를" → 이름을, 연락처를
 */
export type JosaType = "은" | "는" | "이" | "가" | "을" | "를" | "과" | "와";

/** 조사의 짝. 앞은 받침이 있는 말 뒤에, 뒤는 받침이 없는 말 뒤에 붙는 모양 */
const JOSA_PAIR_LIST: [JosaType, JosaType][] = [
  ["은", "는"],
  ["이", "가"],
  ["을", "를"],
  ["과", "와"],
];

/** 말의 끝소리. `closed` 받침 있음, `open` 받침 없음, `unknown` 알 수 없음 */
type FinalSoundType = "closed" | "open" | "unknown";

/** 끝에 붙은 괄호와 그 안의 말. 조사는 괄호 앞의 말에 맞춤 */
const TRAILING_BRACKET_PATTERN = /[([{][^()[\]{}]*[)\]}]$/;

/** 끝에 붙은, 소리 내어 읽지 않는 글자 (공백, 기호). 닫는 괄호는 괄호째 지워야 하므로 남겨 둠 */
const TRAILING_SYMBOL_PATTERN = /[^가-힣a-zA-Z0-9)\]}]+$/;

/** 한글로 읽으면 받침이 있는 숫자. 영(0), 일(1), 삼(3), 육(6), 칠(7), 팔(8) */
const CLOSED_DIGIT_LIST = "013678";

/** 알파벳 이름으로 읽으면 받침이 있는 대문자. 엘(L), 엠(M), 엔(N), 알(R) */
const CLOSED_UPPERCASE_LIST = "LMNR";

/**
 * 말에서 소리 내어 읽는 마지막 글자를 찾는다. 끝의 괄호와 기호는 건너뛴다.
 *
 * @param word 말 (예: `어제(1월 12일)`)
 * @returns 마지막 글자 (예: `제`). 읽을 글자가 없으면 빈 문자열
 */
function findLastSpokenChar(word: string) {
  let text = word;
  let previousText = "";

  // 괄호와 기호가 번갈아 붙어 있을 수 있어, 더 지울 것이 없을 때까지 반복함
  while (text !== previousText) {
    previousText = text;
    text = text
      .replace(TRAILING_BRACKET_PATTERN, "")
      .replace(TRAILING_SYMBOL_PATTERN, "");
  }

  return text.slice(-1);
}

/**
 * 말의 끝소리에 받침이 있는지 구한다.
 *
 * @param word 말
 * @returns 끝소리. 소문자로 끝나는 영어처럼 철자로 발음을 알 수 없으면 `unknown`
 */
function getFinalSound(word: string): FinalSoundType {
  const char = findLastSpokenChar(word);

  // 한글: 글자 코드에서 받침 번호를 꺼냄. 0이면 받침 없음
  if (/[가-힣]/.test(char)) {
    const finalIndex = (char.charCodeAt(0) - "가".charCodeAt(0)) % 28;
    return finalIndex === 0 ? "open" : "closed";
  }

  // 숫자: 한글로 읽은 소리. 10, 100처럼 0으로 끝나는 수(십, 백)도 받침이 있음
  if (/[0-9]/.test(char)) {
    return CLOSED_DIGIT_LIST.includes(char) ? "closed" : "open";
  }

  // 영어 대문자: 약어로 보고 알파벳 이름으로 읽음 (URL → 유알엘)
  if (/[A-Z]/.test(char)) {
    return CLOSED_UPPERCASE_LIST.includes(char) ? "closed" : "open";
  }

  // 영어 소문자(name → 네임, data → 데이터)나 읽을 글자가 없는 말
  return "unknown";
}

/**
 * 말 뒤에 붙일 조사를 고른다. 말의 마지막 글자를 읽은 소리에 받침이 있는지로 정한다.
 *
 * 조사는 짝 중 어느 쪽을 넘겨도 된다. (`을`을 넘기든 `를`을 넘기든 결과가 같음)
 * 끝의 괄호와 기호는 건너뛰고 그 앞의 말에 맞춘다. 발음을 알 수 없으면 두 모양을 함께 돌려준다.
 *
 * @param word 조사를 붙일 말. 값이 없으면(`null`, `undefined`) 빈 문자열로 봄
 * @param josa 붙일 조사. 짝 중 어느 쪽이든 (예: `을` 또는 `를`)
 * @returns 말에 맞는 조사 (예: `을`, `를`). 발음을 알 수 없으면 `을(를)`
 */
export function getJosa(word: string | null | undefined, josa: JosaType) {
  // 넘긴 조사가 든 짝을 찾음. JosaType의 값은 모두 짝 목록에 있어 늘 찾음
  const [closedJosa, openJosa] = JOSA_PAIR_LIST.find((pair) =>
    pair.includes(josa),
  ) ?? [josa, josa];
  const finalSound = getFinalSound(word ?? "");

  // 발음을 알 수 없으면 틀린 조사를 붙이지 않고 둘 다 적음
  if (finalSound === "unknown") return `${closedJosa}(${openJosa})`;

  return finalSound === "closed" ? closedJosa : openJosa;
}
