/**
 * 폼 입력 가이드의 줄과 칸 수(FormRow, Form cols·colsMO, FormRow cols·colsMO, full) 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import {
  Form,
  FormRow,
  Input,
  InputPhone,
  Textarea,
} from "@/components/common/form/Form";

/** 배송지. 칸은 모두 `?`로 선언해 비어 있을 수 있게 함 */
type AddressType = {
  /** 받는 사람 이름 */
  receiverNm?: string;

  /** 연락처 */
  telNo?: string;

  /** 우편번호 */
  zipNo?: string;

  /** 시·도 이름 */
  sidoNm?: string;

  /** 시·군·구 이름 */
  sigunguNm?: string;

  /** 상세 주소 */
  detailAddr?: string;

  /** 배송 메모 */
  memo?: string;
};
// @guide-end

/**
 * 줄마다 칸 수가 다른 배송지 입력 폼을 그린다.
 */
export function FormRowColsExample() {
  // @guide-start
  const [form, setForm] = useState<AddressType>({});

  /**
   * 입력값이 바뀌면 값을 넣는다.
   *
   * @param name 바뀐 입력의 `name`
   * @param value 바뀐 값
   */
  function handleChangeForm(name: string, value: unknown) {
    setForm({ ...form, [name]: value });
  }
  // @guide-end

  return (
    // @guide-start
    <Form cols={2} colsMO={2} onChange={handleChangeForm}>
      {/* Form의 cols·colsMO대로 PC 2칸, 모바일 2칸 */}
      <FormRow>
        <Input name="receiverNm" label="받는 사람" value={form.receiverNm} />
        <InputPhone name="telNo" label="연락처" value={form.telNo} />
      </FormRow>

      {/* 이 줄만 PC 3칸, 모바일 1칸 */}
      <FormRow cols={3} colsMO={1}>
        <Input name="zipNo" label="우편번호" value={form.zipNo} />
        <Input name="sidoNm" label="시·도" value={form.sidoNm} />
        <Input name="sigunguNm" label="시·군·구" value={form.sigunguNm} />
      </FormRow>

      {/* full을 준 입력이 줄의 남은 칸을 채움 */}
      <FormRow>
        <Input
          name="detailAddr"
          label="상세 주소"
          value={form.detailAddr}
          full
        />
      </FormRow>

      <FormRow>
        <Textarea name="memo" label="배송 메모" value={form.memo} full />
      </FormRow>
    </Form>
    // @guide-end
  );
}
