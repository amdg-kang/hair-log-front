/**
 * 폼 입력이 자기 검사 규칙을 감싼 `Form`에 올려 두는 훅과, `Form`이 규칙을 모아 두는 곳을 입력에 알리는 context를 정의한다.
 *
 * 폼 입력 컴포넌트 안에서만 쓴다. 화면은 `validateForm(formRef)`를 부른다.
 */
import { createContext, useContext, useEffect, useId } from "react";
import type { FieldRuleType } from "@/components/common/form/formType";

/** `Form` 안의 입력들이 올려 둔 검사 규칙. 키는 입력마다 만든 id, 값은 그 입력의 검사 규칙 */
export type FieldRuleMapType = Map<string, FieldRuleType>;

/** 감싼 `Form`이 검사 규칙을 모아 두는 곳. `Form` 밖이면 `undefined` */
export const FieldRuleMapContext = createContext<FieldRuleMapType | undefined>(
  undefined,
);

/**
 * 입력의 검사 규칙을 감싼 `Form`에 올려 둔다. 입력이 사라지면 뺀다.
 *
 * `Form`은 화면이 `validateForm(formRef)`를 부를 때 올려 둔 규칙으로 검사한다.
 *
 * @param rule 검사 규칙. 입력이 받은 props에서 검사에 쓰는 것만 모은 것
 * @param rule.kind 입력 종류
 * @param rule.name 폼 필드 이름
 * @param rule.label 오류 문구에 쓸 이름
 * @param rule.required 필수 입력 여부
 * @param rule.disabled 막혀 있는지 여부
 * @param rule.value 값
 */
export function useFieldRule(rule: FieldRuleType) {
  const fieldRuleMap = useContext(FieldRuleMapContext);
  const key = useId();

  // 값과 props가 바뀔 때마다 다시 올려야 하므로 그릴 때마다 실행함
  useEffect(() => {
    // Form 밖의 입력은 올려 둘 곳이 없음
    if (!fieldRuleMap) return;

    fieldRuleMap.set(key, rule);
    return () => {
      fieldRuleMap.delete(key);
    };
  });
}
