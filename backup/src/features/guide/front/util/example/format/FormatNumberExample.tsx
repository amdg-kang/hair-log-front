/**
 * 형식 유틸 가이드의 formatNumber 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { InputNumber } from "@/components/common/form/Form";
import { formatNumber } from "@/utils/formatUtil";
// @guide-end

/**
 * 친 금액을 콤마를 넣어 그린다.
 */
export function FormatNumberExample() {
  // @guide-start
  const [amount, setAmount] = useState<number | null>(1234567);
  // @guide-end

  return (
    <div className="flex max-w-md flex-col gap-2">
      <InputNumber
        name="amount"
        label="금액"
        value={amount}
        onChange={setAmount}
      />

      {/* @guide-start */}
      <p className="text-sm">주문 금액: {formatNumber(amount)}원</p>

      {/* @guide-end */}
    </div>
  );
}
