/**
 * 폼을 공통 검사하는 함수(`validateForm`)와, 입력 하나를 검사하는 함수, 글자 수 한도를 구하는 함수를 제공한다.
 *
 * 화면은 `validateForm`만 쓰고, 진입 파일 `@/components/common/form/Form`에서 가져온다. 나머지는 폼 입력 컴포넌트 안에서만 쓴다.
 */
import type { RefObject } from "react";
import type {
  DateFieldRuleType,
  DateRangeFieldRuleType,
  FieldRuleType,
  FormErrorType,
  FormHandleType,
  NumberFieldRuleType,
  PhoneFieldRuleType,
  TextFieldRuleType,
} from "@/components/common/form/formType";
import { formatDate, getDayCount } from "@/utils/dateUtil";
import {
  formatNumber,
  validateEmail,
  validatePhone,
  validateUrl,
} from "@/utils/formatUtil";
import { getJosa } from "@/utils/stringUtil";
import type { JosaType } from "@/utils/stringUtil";

/** 한글 한 글자의 byte 수 (UTF-8). 글자 입력의 `min`·`max`(byte)를 글자 수로 바꿀 때 씀 */
const BYTE_PER_CHAR = 3;

/**
 * 글자 입력의 `min`(byte)을 최소 글자 수로 바꾼다.
 *
 * @param min 최소 길이(byte)
 * @returns 최소 글자 수. 3으로 나누어떨어지지 않으면 올림 (10 → 4)
 */
export function getMinLength(min: number) {
  return Math.ceil(min / BYTE_PER_CHAR);
}

/**
 * 글자 입력의 `max`(byte)를 최대 글자 수로 바꾼다.
 *
 * 글자 수가 이 값 안이면 한글만 쳐도 byte가 `max`를 넘지 않는다.
 *
 * @param max 최대 길이(byte)
 * @returns 최대 글자 수. 3으로 나누어떨어지지 않으면 내림 (100 → 33)
 */
export function getMaxLength(max: number) {
  return Math.floor(max / BYTE_PER_CHAR);
}

/**
 * 오류 문구의 앞부분(이름 + 조사)을 만든다.
 *
 * @param label 입력의 이름
 * @param josa 이름 뒤에 붙일 조사
 * @returns 이름과 조사, 뒤에 공백 (예: `이름을 `). 이름이 없으면 빈 문자열
 */
function getSubject(label: string | undefined, josa: JosaType) {
  // 라벨이 없는 입력은 이름 없이 문구를 만듦
  if (!label) return "";

  return `${label}${getJosa(label, josa)} `;
}

/**
 * 입력이 비어 있는지 확인한다.
 *
 * @param rule 검사 규칙
 * @param rule.kind 입력 종류
 * @param rule.value 값
 * @returns 비어 있으면 `true`. 기간은 시작일과 종료일이 모두 비어 있을 때
 */
function isEmptyField(rule: FieldRuleType) {
  // 입력 종류마다 빈 값의 모양이 다름
  switch (rule.kind) {
    case "text":
    case "phone":
    case "date":
      return rule.value.trim() === "";
    case "number":
      return rule.value === null;
    case "dateRange":
      return rule.value.start === "" && rule.value.end === "";
    case "option":
      // 고르지 않은 값: 빈 문자열, null, false(체크 해제), 빈 배열
      if (Array.isArray(rule.value)) return rule.value.length === 0;
      return !rule.value;
  }
}

/**
 * 필수 입력이 비어 있을 때의 오류 문구를 만든다.
 *
 * @param rule 검사 규칙
 * @param rule.kind 입력 종류
 * @param rule.label 입력의 이름
 * @returns 오류 문구 (예: `이름을 입력해 주세요.`, `역할을 선택해 주세요.`)
 */
function getRequiredMessage(rule: FieldRuleType) {
  const subject = getSubject(rule.label, "을");

  // 고르는 입력은 "선택", 치는 입력은 "입력"
  if (rule.kind === "option") return `${subject}선택해 주세요.`;

  return `${subject}입력해 주세요.`;
}

/**
 * 오류 문구에 넣을 글자 수 한도를 만든다.
 *
 * @param minLength 최소 글자 수
 * @param maxLength 최대 글자 수
 * @returns 한도 (예: `4자 이상, 33자 이하로`, `4자 이상`, `33자 이하로`)
 */
function getLengthText(
  minLength: number | undefined,
  maxLength: number | undefined,
) {
  const minText = minLength === undefined ? "" : `${minLength}자 이상`;
  const maxText = maxLength === undefined ? "" : `${maxLength}자 이하로`;

  // 한도가 둘 다 있으면 쉼표로 이음
  return [minText, maxText].filter(Boolean).join(", ");
}

/**
 * 글자 입력의 길이와 형식을 검사한다.
 *
 * @param rule 검사 규칙
 * @param rule.label 입력의 이름
 * @param rule.value 값
 * @param rule.format 검사할 형식
 * @param rule.min 최소 길이(byte)
 * @param rule.max 최대 길이(byte)
 * @returns 오류 문구. 오류가 없으면 빈 문자열
 */
function validateTextField({
  label,
  value,
  format,
  min,
  max,
}: TextFieldRuleType) {
  const minLength = min === undefined ? undefined : getMinLength(min);
  const maxLength = max === undefined ? undefined : getMaxLength(max);
  const isTooShort = minLength !== undefined && value.length < minLength;
  const isTooLong = maxLength !== undefined && value.length > maxLength;

  // 글자 수가 모자라거나 넘친 경우. 어느 쪽이든 받은 한도를 모두 알려 줌
  if (isTooShort || isTooLong) {
    const subject = getSubject(label, "은");
    return `${subject}${getLengthText(minLength, maxLength)} 입력해 주세요.`;
  }

  // 이메일 형식이 아닌 경우
  if (format === "email" && !validateEmail(value)) {
    return `${label ?? "이메일"} 형식을 확인해 주세요. 예) name@example.com`;
  }

  // 주소 형식이 아닌 경우
  if (format === "url" && !validateUrl(value)) {
    return `${label ?? "주소"} 형식을 확인해 주세요. 예) https://example.com`;
  }

  return "";
}

/**
 * 전화번호를 끝까지 쳤는지 검사한다.
 *
 * @param rule 검사 규칙
 * @param rule.label 입력의 이름
 * @param rule.value 값. 숫자만 있는 문자열
 * @returns 오류 문구. 오류가 없으면 빈 문자열
 */
function validatePhoneField({ label, value }: PhoneFieldRuleType) {
  // 입력이 최대 자릿수에서 막으므로, 자릿수가 맞지 않으면 다 치지 않은 것
  if (!validatePhone(value)) {
    return `${getSubject(label, "을")}끝까지 입력해 주세요.`;
  }

  return "";
}

/**
 * 숫자가 범위 안인지 검사한다.
 *
 * @param rule 검사 규칙
 * @param rule.label 입력의 이름
 * @param rule.value 값
 * @param rule.min 최솟값
 * @param rule.max 최댓값
 * @returns 오류 문구. 오류가 없으면 빈 문자열
 */
function validateNumberField({ label, value, min, max }: NumberFieldRuleType) {
  const subject = getSubject(label, "은");

  // 비어 있는 값은 범위를 볼 수 없음. 필수 여부는 먼저 검사함
  if (value === null) return "";

  // 최솟값보다 작은 경우
  if (min !== undefined && value < min) {
    return `${subject}${formatNumber(min)} 이상으로 입력해 주세요.`;
  }

  // 최댓값보다 큰 경우
  if (max !== undefined && value > max) {
    return `${subject}${formatNumber(max)} 이하로 입력해 주세요.`;
  }

  return "";
}

/**
 * 날짜 하나가 범위 안인지 검사한다. 날짜와 기간이 함께 쓴다.
 *
 * @param label 입력의 이름
 * @param value 날짜 (`yyyyMMdd`). 비어 있으면 검사하지 않음
 * @param min 고를 수 있는 첫 날짜
 * @param max 고를 수 있는 마지막 날짜
 * @returns 오류 문구. 오류가 없으면 빈 문자열
 */
function validateDateInRange(
  label: string | undefined,
  value: string,
  min: string | undefined,
  max: string | undefined,
) {
  const subject = getSubject(label, "은");

  // 기간의 한쪽만 친 경우 빈 쪽은 범위를 볼 수 없음
  if (value === "") return "";

  // 첫 날짜보다 이른 경우. 같은 길이의 숫자라 문자열 그대로 비교함
  if (min && value < min) {
    return `${subject}${formatDate(min)}부터 입력할 수 있습니다.`;
  }

  // 마지막 날짜보다 늦은 경우
  if (max && value > max) {
    return `${subject}${formatDate(max)}까지 입력할 수 있습니다.`;
  }

  return "";
}

/**
 * 날짜가 범위 안인지 검사한다.
 *
 * @param rule 검사 규칙
 * @param rule.label 입력의 이름
 * @param rule.value 값
 * @param rule.min 고를 수 있는 첫 날짜
 * @param rule.max 고를 수 있는 마지막 날짜
 * @returns 오류 문구. 오류가 없으면 빈 문자열
 */
function validateDateField({ label, value, min, max }: DateFieldRuleType) {
  return validateDateInRange(label, value, min, max);
}

/**
 * 기간의 빈 날짜, 순서, 범위, 최대 일수를 검사한다.
 *
 * @param rule 검사 규칙
 * @param rule.label 입력의 이름
 * @param rule.required 필수 입력 여부
 * @param rule.value 값
 * @param rule.min 고를 수 있는 첫 날짜
 * @param rule.max 고를 수 있는 마지막 날짜
 * @param rule.maxDays 기간의 최대 일수
 * @returns 오류 문구. 오류가 없으면 빈 문자열
 */
function validateDateRangeField(rule: DateRangeFieldRuleType) {
  const { label, required, value, min, max, maxDays } = rule;
  const { start, end } = value;
  const isComplete = start !== "" && end !== "";

  // 필수인 기간은 시작일과 종료일이 모두 있어야 함
  if (required && !isComplete) return getRequiredMessage(rule);

  // 시작일이 종료일보다 늦은 경우. 직접 치면 순서가 바뀔 수 있음
  if (isComplete && start > end) {
    const owner = label ? `${label}의 ` : "";
    return `${owner}시작일이 종료일보다 늦습니다.`;
  }

  const rangeMessage =
    validateDateInRange(label, start, min, max) ||
    validateDateInRange(label, end, min, max);

  // 시작일이나 종료일이 범위 밖인 경우
  if (rangeMessage) return rangeMessage;

  // 최대 일수를 넘는 경우. 달력에서는 못 고르지만 직접 치면 넘을 수 있음
  if (
    isComplete &&
    maxDays !== undefined &&
    getDayCount(start, end) > maxDays
  ) {
    return `${getSubject(label, "은")}${maxDays}일까지 선택할 수 있습니다.`;
  }

  return "";
}

/**
 * 입력 하나를 공통 검사한다. 입력이 받은 `required`, `min`, `max`, `type`, `maxDays`를 본다.
 *
 * @param rule 검사 규칙. 입력이 받은 props에서 검사에 쓰는 것만 모은 것
 * @param rule.kind 입력 종류
 * @param rule.name 폼 필드 이름
 * @param rule.label 오류 문구에 쓸 이름
 * @param rule.required 필수 입력 여부
 * @param rule.disabled 막혀 있는지 여부
 * @param rule.value 값
 * @returns 오류 문구. 오류가 없으면 빈 문자열
 */
export function validateField(rule: FieldRuleType) {
  // 막힌 입력은 사용자가 고칠 수 없으므로 검사하지 않음
  if (rule.disabled) return "";

  // 비어 있으면 필수일 때만 오류. 필수가 아니면 나머지 검사를 하지 않음
  if (isEmptyField(rule)) {
    return rule.required ? getRequiredMessage(rule) : "";
  }

  // 입력 종류마다 검사할 것이 다름
  switch (rule.kind) {
    case "text":
      return validateTextField(rule);
    case "phone":
      return validatePhoneField(rule);
    case "number":
      return validateNumberField(rule);
    case "date":
      return validateDateField(rule);
    case "dateRange":
      return validateDateRangeField(rule);
    case "option":
      // 고르는 입력은 빈 값 말고 검사할 것이 없음
      return "";
  }
}

/**
 * 폼 안의 입력을 공통 검사한다. 입력이 받은 `required`, `min`, `max`, `type`, `maxDays`를 본다.
 *
 * 저장(조회) 버튼을 누를 때 부르고, 결과를 `setFormError()`에 넣는다. 이 화면만의 검사는 결과에 더한다.
 *
 * @param formRef `Form`이나 `SearchPanel`의 `ref`에 넘긴 ref
 * @returns 검사 결과. 키는 필드 이름, 값은 오류 문구. 오류가 없는 필드는 키가 없음
 *
 * @example
 * const error = validateForm(formRef);
 *
 * // 공통 검사를 통과한 칸만 이 화면의 규칙을 검사
 * if (!error.userId && form.userId === "admin") {
 *   error.userId = "쓸 수 없는 아이디입니다.";
 * }
 *
 * setFormError(error);
 */
export function validateForm(
  formRef: RefObject<FormHandleType | null>,
): FormErrorType {
  // 폼이 아직 그려지지 않았으면 검사할 입력이 없음
  if (!formRef.current) return {};

  return formRef.current.validate();
}
