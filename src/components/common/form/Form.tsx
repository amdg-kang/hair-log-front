/**
 * 폼(`Form`)을 정의하고, 폼 입력 컴포넌트와 타입을 한곳에서 내보낸다.
 *
 * 화면은 폼 입력을 이 파일에서만 가져온다. (`components/common/form/` 안의 다른 파일을 직접 가져오면 린트 에러)
 * 날짜 입력(`components/common/calendar/`)도 폼 입력이므로 여기서 함께 내보낸다.
 *
 * 공통 검사 함수(`validateForm`)도 여기서 함께 내보낸다.
 *
 * @example
 * import { Form, Input, Select, validateForm } from "@/components/common/form/Form";
 * import type { FormErrorType, FormHandleType, OptionType } from "@/components/common/form/Form";
 */
import { useImperativeHandle, useState } from "react";
import type { ComponentProps, FormEvent, Ref } from "react";
import {
  FormColsContext,
  FormColsMOContext,
} from "@/components/common/form/FormRow";
import type {
  FormColsMOType,
  FormColsType,
} from "@/components/common/form/FormRow";
import type {
  FormErrorType,
  FormHandleType,
} from "@/components/common/form/formType";
import { FormChangeContext } from "@/components/common/form/useFieldChange";
import type { FormChangeType } from "@/components/common/form/useFieldChange";
import { FieldRuleMapContext } from "@/components/common/form/useFieldRule";
import type { FieldRuleMapType } from "@/components/common/form/useFieldRule";
import { validateField } from "@/components/common/form/validateUtil";

export { DatePicker } from "@/components/common/calendar/DatePicker";
export { DateRangePicker } from "@/components/common/calendar/DateRangePicker";
export type {
  DateQuickType,
  DateQuickUnitType,
  DateRangeValueType,
} from "@/components/common/calendar/calendarType";
export { Checkbox } from "@/components/common/form/Checkbox";
export { Field } from "@/components/common/form/Field";
export { FormRow } from "@/components/common/form/FormRow";
export type {
  FormColsMOType,
  FormColsType,
} from "@/components/common/form/FormRow";
export { Input } from "@/components/common/form/Input";
export type { InputTypeType } from "@/components/common/form/Input";
export { InputNumber } from "@/components/common/form/InputNumber";
export { InputPassword } from "@/components/common/form/InputPassword";
export { InputPhone } from "@/components/common/form/InputPhone";
export { Radio } from "@/components/common/form/Radio";
export { Select } from "@/components/common/form/Select";
export { Switch } from "@/components/common/form/Switch";
export { Textarea } from "@/components/common/form/Textarea";
export { validateForm } from "@/components/common/form/validateUtil";
export type {
  FormErrorType,
  FormFieldProps,
  FormHandleType,
  FormSizeType,
  OptionDirectionType,
  OptionItemWidthType,
  OptionType,
} from "@/components/common/form/formType";

/** `Form`의 props. 그 밖의 `<form>` 속성도 그대로 받음 */
type FormProps = Omit<
  ComponentProps<"form">,
  "ref" | "onChange" | "onSubmit" | "noValidate"
> & {
  /**
   * 공통 검사에 쓸 ref. `<form>` 요소가 아니라 검사 함수를 받음.
   *
   * 화면은 `useRef<FormHandleType>(null)`로 만들어 넘기고, 저장할 때 `validateForm(formRef)`를 부름
   */
  ref?: Ref<FormHandleType>;

  /**
   * 안의 입력값이 바뀔 때. 바뀐 입력의 `name`과 바뀐 값을 받음.
   *
   * 입력에 `onChange`를 직접 주면 그 입력은 이 함수 대신 그 함수를 부름
   */
  onChange?: FormChangeType;

  /**
   * 안의 줄(`FormRow`)의 PC 칸 수(1~5). 기본 3. 줄에 `cols`를 주면 그 줄만 그 값을 씀.
   *
   * 입력이 모바일 칸 수보다 많으면 넘치는 입력은 모바일에서 다음 줄로 내려감
   */
  cols?: FormColsType;

  /**
   * 안의 줄(`FormRow`)의 모바일 칸 수(1~2). 기본 1. 줄에 `colsMO`를 주면 그 줄만 그 값을 씀.
   *
   * PC 칸 수보다 클 수 없어, `cols`가 1이면 모바일도 1칸
   */
  colsMO?: FormColsMOType;

  /** 입력칸에서 Enter를 누를 때 (조회 조건에서 조회 등). 페이지는 새로 고쳐지지 않음 */
  onSubmit?: () => void;
};

/**
 * 폼 입력을 감싸는 폼을 그린다.
 *
 * 브라우저 기본 검증(말풍선)은 쓰지 않는다. 검사는 화면이 저장할 때 `validateForm(formRef)`로 하고, 결과를 각 입력의 `error`로 넘긴다.
 * 값이 바뀔 때(`onChange`)는 검사하지 않는다.
 *
 * @param props 폼 속성
 * @param props.ref 공통 검사에 쓸 ref
 * @param props.onChange 안의 입력값이 바뀔 때
 * @param props.cols 안의 줄의 PC 칸 수. 기본 3
 * @param props.colsMO 안의 줄의 모바일 칸 수. 기본 1
 * @param props.onSubmit 입력칸에서 Enter를 누를 때
 *
 * @example
 * const formRef = useRef<FormHandleType>(null);
 * const [form, setForm] = useState<UserType>({ useYn: "Y" });
 * const [formError, setFormError] = useState<FormErrorType>({});
 *
 * function handleChangeForm(name: string, value: unknown) {
 *   setForm({ ...form, [name]: value });
 *   setFormError({ ...formError, [name]: "" });
 * }
 *
 * function handleSave() {
 *   const error = validateForm(formRef);
 *   setFormError(error);
 *   if (Object.values(error).some(Boolean)) return;
 *   // 저장
 * }
 *
 * <Form ref={formRef} cols={2} onChange={handleChangeForm}>
 *   <FormRow>
 *     <Input name="userNm" label="이름" required max={90} value={form.userNm} error={formError.userNm} />
 *     <Input name="email" label="이메일" type="email" value={form.email} error={formError.email} />
 *   </FormRow>
 * </Form>
 */
export function Form({
  ref,
  onChange,
  cols,
  colsMO,
  onSubmit,
  children,
  ...props
}: FormProps) {
  // 안의 입력들이 자기 검사 규칙을 올려 두는 곳. 다시 그려도 같은 Map을 씀
  const [fieldRuleMap] = useState<FieldRuleMapType>(() => new Map());

  /**
   * 안의 입력을 공통 검사한다. 입력이 받은 `required`, `min`, `max` 등을 본다.
   *
   * @returns 검사 결과. 키는 필드 이름, 값은 오류 문구. 오류가 없는 필드는 키가 없음
   */
  function validate() {
    const error: FormErrorType = {};

    fieldRuleMap.forEach((rule) => {
      const message = validateField(rule);

      // 오류가 있는 칸만 넣음. 같은 name의 입력이 여럿이면 먼저 나온 오류를 남김
      if (message && !error[rule.name]) error[rule.name] = message;
    });

    return error;
  }

  // 화면이 넘긴 ref에 검사 함수를 넘김. 화면은 validateForm(formRef)로 부름
  useImperativeHandle(ref, () => ({ validate }));

  /**
   * Enter로 제출하면 페이지를 새로 고치지 않고 `onSubmit`을 부른다.
   *
   * @param event 제출 이벤트
   */
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit?.();
  }

  return (
    <form {...props} noValidate onSubmit={handleSubmit}>
      <FormChangeContext value={onChange}>
        <FieldRuleMapContext value={fieldRuleMap}>
          <FormColsContext value={cols}>
            <FormColsMOContext value={colsMO}>{children}</FormColsMOContext>
          </FormColsContext>
        </FieldRuleMapContext>
      </FormChangeContext>

      {/* 입력칸이 여러 개면 브라우저는 제출 버튼이 있어야 Enter로 제출하므로 보이지 않는 버튼을 둠 */}
      {onSubmit && (
        <button
          type="submit"
          tabIndex={-1}
          aria-hidden="true"
          className="sr-only"
        />
      )}
    </form>
  );
}
