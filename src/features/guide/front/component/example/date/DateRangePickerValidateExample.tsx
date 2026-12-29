/**
 * 날짜 입력 가이드의 검사(Form ref, validateForm, 입력의 required·maxDays·min·error) 예제를 정의한다.
 */
// @guide-start
import { useRef, useState } from "react";
import { Button, ButtonGroup } from "@/components/common/Button";
import {
  DatePicker,
  DateRangePicker,
  Form,
  FormRow,
  validateForm,
} from "@/components/common/form/Form";
import type {
  DateRangeValueType,
  FormErrorType,
  FormHandleType,
} from "@/components/common/form/Form";
import { toast } from "@/components/common/toast/Toast";

/** 행사. 칸은 모두 `?`로 선언해 비어 있을 수 있게 함 */
type EventType = {
  /** 행사 기간 */
  eventPeriod?: DateRangeValueType;

  /** 발표일 (yyyyMMdd) */
  announceDt?: string;
};

/** 행사 등록 폼의 처음 값. 직접 쳐서 순서가 바뀐 기간 */
const INITIAL_EVENT_FORM: EventType = {
  eventPeriod: { start: "20261220", end: "20261210" },
};
// @guide-end

/**
 * 저장할 때 공통 검사로 기간의 순서, 최대 일수, 필수 입력을 검사하는 폼을 그린다.
 */
export function DateRangePickerValidateExample() {
  // @guide-start
  const formRef = useRef<FormHandleType>(null);
  const [form, setForm] = useState<EventType>(INITIAL_EVENT_FORM);
  const [formError, setFormError] = useState<FormErrorType>({});

  /**
   * 입력값이 바뀌면 값을 넣고, 고친 칸의 오류를 지운다. 검사는 하지 않는다.
   *
   * @param name 바뀐 입력의 `name`
   * @param value 바뀐 값
   */
  function handleChangeForm(name: string, value: unknown) {
    setForm({ ...form, [name]: value });
    setFormError({ ...formError, [name]: "" });
  }

  /**
   * 저장을 누르면 검사하고, 오류가 없으면 저장한다.
   */
  function handleSave() {
    // 공통 검사. 기간의 빈 날짜·순서·최대 일수, 발표일의 빈 값을 검사함
    const error = validateForm(formRef);
    setFormError(error);

    // 오류가 하나라도 있으면 저장하지 않음. 첫 번째 오류 칸으로는 입력이 알아서 옮겨 감
    if (Object.values(error).some(Boolean)) return;

    toast("저장했습니다.");
  }
  // @guide-end

  return (
    // @guide-start
    <div className="flex max-w-2xl flex-col gap-3">
      <Form ref={formRef} cols={2} onChange={handleChangeForm}>
        <FormRow>
          <DateRangePicker
            name="eventPeriod"
            label="행사 기간"
            required
            maxDays={14}
            quick={false}
            value={form.eventPeriod}
            error={formError.eventPeriod}
          />
          <DatePicker
            name="announceDt"
            label="발표일"
            required
            value={form.announceDt}
            error={formError.announceDt}
          />
        </FormRow>
      </Form>

      <ButtonGroup align="right">
        <Button action="save" onClick={handleSave}>
          저장
        </Button>
      </ButtonGroup>
    </div>
    // @guide-end
  );
}
