/**
 * 입력 화면 템플릿의 묶기 예제(줄마다 칸 수 바꾸기, 여러 입력 묶기, 선택지 묶기)를 정의한다.
 */
// @guide-start
import { useId, useRef, useState } from "react";
import {
  Checkbox,
  Field,
  Form,
  FormRow,
  Input,
  InputNumber,
  InputPhone,
  Select,
  validateForm,
} from "@/components/common/form/Form";
import type {
  FormErrorType,
  FormHandleType,
  OptionType,
} from "@/components/common/form/Form";
import { toast } from "@/components/common/toast/Toast";
import { Page } from "@/components/layout/Page";

/** 거래처. 칸은 모두 `?`로 선언해 비어 있을 수 있게 함 */
type PartnerType = {
  /** 거래처 이름 */
  partnerNm?: string;

  /** 담당자 이름 */
  managerNm?: string;

  /** 담당자 통신사 코드 */
  carrierCd?: string;

  /** 담당자 휴대전화 */
  telNo?: string;

  /** 우편번호 */
  zipNo?: string;

  /** 시·도 */
  sidoNm?: string;

  /** 시·군·구 */
  sigunguNm?: string;

  /** 상세 주소 */
  detailAddr?: string;

  /** 최소 주문 금액 */
  minOrderAmt?: number | null;

  /** 최대 주문 금액 */
  maxOrderAmt?: number | null;

  /** 이메일 수신 여부 */
  emailRcvYn?: string | null;

  /** 문자 수신 여부 */
  smsRcvYn?: string | null;
};

/** 거래처 입력의 처음 값. 기본값이 있는 칸만 적음 */
const INITIAL_PARTNER_FORM: PartnerType = {
  carrierCd: "SKT",
  emailRcvYn: "Y",
};

/** 통신사 선택지 */
const CARRIER_OPTION_LIST: OptionType[] = [
  { value: "SKT", label: "SKT" },
  { value: "KT", label: "KT" },
  { value: "LGU", label: "LG U+" },
];
// @guide-end

/**
 * 줄마다 칸 수를 바꾸고, 여러 입력과 선택지를 라벨 하나로 묶은 거래처 등록 화면을 그린다.
 */
export function TemplateFormGroupExample() {
  // @guide-start
  const telNoId = useId();
  const minOrderAmtId = useId();
  const formRef = useRef<FormHandleType>(null);
  const [form, setForm] = useState<PartnerType>(INITIAL_PARTNER_FORM);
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
    // 공통 검사. 입력에 준 required, max를 검사함
    const error = validateForm(formRef);
    setFormError(error);

    // 오류가 하나라도 있으면 저장하지 않음. 첫 번째 오류 칸으로는 입력이 알아서 옮겨 감
    if (Object.values(error).some(Boolean)) return;

    toast("저장했습니다.");
  }

  /**
   * 취소를 누르면 이전 화면으로 돌아간다.
   */
  function handleCancel() {
    toast("이전 화면으로 돌아갑니다.");
  }
  // @guide-end

  return (
    // @guide-start
    <Page
      footerButtons={[
        {
          id: "cancel",
          label: "취소",
          action: "cancel",
          onClick: handleCancel,
        },
        { id: "save", label: "저장", action: "save", onClick: handleSave },
      ]}
    >
      <Form ref={formRef} cols={2} onChange={handleChangeForm}>
        <FormRow>
          <Input
            name="partnerNm"
            label="거래처 이름"
            required
            max={150}
            value={form.partnerNm}
            error={formError.partnerNm}
          />
          <Input
            name="managerNm"
            label="담당자 이름"
            max={30}
            value={form.managerNm}
            error={formError.managerNm}
          />
        </FormRow>

        {/* 여러 입력 묶기: 통신사 + 번호를 라벨 하나로. 라벨은 첫 입력의 id와 이음 */}
        <FormRow>
          <Field id={telNoId} label="담당자 휴대전화" required>
            <div className="flex gap-2">
              <Select
                name="carrierCd"
                id={telNoId}
                width={110}
                options={CARRIER_OPTION_LIST}
                value={form.carrierCd}
              />
              <InputPhone
                name="telNo"
                className="flex-1"
                aria-label="담당자 휴대전화 번호"
                required
                value={form.telNo}
                error={formError.telNo}
              />
            </div>
          </Field>

          {/* 범위 묶기: 최소 ~ 최대를 라벨 하나로 */}
          <Field id={minOrderAmtId} label="주문 금액 범위(원)">
            <div className="flex items-center gap-2">
              <InputNumber
                name="minOrderAmt"
                id={minOrderAmtId}
                className="flex-1"
                min={0}
                value={form.minOrderAmt}
              />
              <span className="text-text-subtle">~</span>
              <InputNumber
                name="maxOrderAmt"
                className="flex-1"
                aria-label="최대 주문 금액"
                min={0}
                value={form.maxOrderAmt}
              />
            </div>
          </Field>
        </FormRow>

        {/* 이 줄만 PC 3칸. 모바일은 Form의 colsMO(1칸) 그대로 */}
        <FormRow cols={3}>
          <Input
            name="zipNo"
            label="우편번호"
            required
            max={15}
            value={form.zipNo}
            error={formError.zipNo}
          />
          <Input
            name="sidoNm"
            label="시·도"
            required
            max={60}
            value={form.sidoNm}
            error={formError.sidoNm}
          />
          <Input
            name="sigunguNm"
            label="시·군·구"
            required
            max={60}
            value={form.sigunguNm}
            error={formError.sigunguNm}
          />
        </FormRow>

        {/* full: 줄의 남은 칸을 모두 씀 */}
        <FormRow>
          <Input
            name="detailAddr"
            label="상세 주소"
            max={300}
            full
            value={form.detailAddr}
            error={formError.detailAddr}
          />
        </FormRow>

        {/* 선택지 묶기: 켜고 끄는 체크박스 여러 개를 라벨 하나로 */}
        <FormRow>
          <Field label="알림 수신" group>
            <div className="flex gap-6">
              <Checkbox
                name="emailRcvYn"
                options={[{ value: "Y", label: "이메일" }]}
                value={form.emailRcvYn}
              />
              <Checkbox
                name="smsRcvYn"
                options={[{ value: "Y", label: "문자" }]}
                value={form.smsRcvYn}
              />
            </div>
          </Field>
        </FormRow>
      </Form>
    </Page>
    // @guide-end
  );
}
