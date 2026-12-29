/**
 * 날짜 유틸 가이드의 formatDate 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { Input } from "@/components/common/form/Form";
import { formatDate } from "@/utils/dateUtil";

/** 보여줄 날짜 서식 목록 */
const DATE_FORMAT_LIST = [
  "yyyy-MM-dd",
  "yyyy.MM.dd",
  "yyyy년 MM월 dd일",
  "MM/dd/yyyy",
];
// @guide-end

/**
 * 친 숫자를 여러 서식으로 바꿔 그린다.
 */
export function FormatDateExample() {
  // @guide-start
  const [regDt, setRegDt] = useState("20261209");
  // @guide-end

  /**
   * 날짜를 치면 숫자 8자리까지만 받는다.
   *
   * @param value 친 값
   */
  function handleChangeRegDt(value: string) {
    setRegDt(value.replace(/\D/g, "").slice(0, 8));
  }

  return (
    <div className="flex max-w-md flex-col gap-2">
      <Input
        name="regDt"
        label="날짜 숫자"
        value={regDt}
        onChange={handleChangeRegDt}
      />

      {/* @guide-start */}
      <ul className="flex flex-col gap-1 text-sm">
        {DATE_FORMAT_LIST.map((format) => (
          <li key={format}>
            <code>{format}</code> → {formatDate(regDt, format)}
          </li>
        ))}
      </ul>

      {/* @guide-end */}
    </div>
  );
}
