/**
 * 폼 입력 가이드의 여러 입력 묶기(Field) 예제를 정의한다.
 */
// @guide-start
import { useId, useState } from "react";
import {
  Field,
  InputNumber,
  InputPhone,
  Select,
} from "@/components/common/form/Form";
import type { OptionType } from "@/components/common/form/Form";

/** 통신사 선택지 */
const CARRIER_OPTION_LIST: OptionType[] = [
  { value: "SKT", label: "SKT" },
  { value: "KT", label: "KT" },
  { value: "LGU", label: "LG U+" },
];
// @guide-end

/**
 * 통신사와 번호를 묶은 휴대전화 입력과, 최소·최대를 묶은 금액 범위 입력을 그린다.
 */
export function FieldGroupExample() {
  // @guide-start
  const carrierId = useId();
  const minAmtId = useId();
  const [carrierCd, setCarrierCd] = useState("SKT");
  const [telNo, setTelNo] = useState("");
  const [minAmt, setMinAmt] = useState<number | null>(null);
  const [maxAmt, setMaxAmt] = useState<number | null>(null);
  // @guide-end

  return (
    <div className="flex max-w-md flex-col gap-2">
      {/* @guide-start */}
      <Field
        id={carrierId}
        label="휴대전화"
        required
        help="본인 명의의 번호만 입력합니다."
      >
        <div className="flex gap-2">
          <Select
            name="carrierCd"
            id={carrierId}
            width={110}
            options={CARRIER_OPTION_LIST}
            value={carrierCd}
            onChange={setCarrierCd}
          />
          <InputPhone
            name="telNo"
            className="flex-1"
            aria-label="휴대전화 번호"
            value={telNo}
            onChange={setTelNo}
          />
        </div>
      </Field>

      <Field id={minAmtId} label="금액 범위">
        <div className="flex items-center gap-2">
          <InputNumber
            name="minAmt"
            id={minAmtId}
            className="flex-1"
            min={0}
            value={minAmt}
            onChange={setMinAmt}
          />
          <span className="text-text-subtle">~</span>
          <InputNumber
            name="maxAmt"
            className="flex-1"
            aria-label="최대 금액"
            min={0}
            value={maxAmt}
            onChange={setMaxAmt}
          />
        </div>
      </Field>

      {/* @guide-end */}
    </div>
  );
}
