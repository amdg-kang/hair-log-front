/**
 * 날짜 유틸 가이드의 today 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { DatePicker } from "@/components/common/form/Form";
import { today } from "@/utils/dateUtil";
// @guide-end

/**
 * 오늘을 기본값으로 둔 신청일과, 오늘부터 고를 수 있는 희망일을 그린다.
 */
export function TodayExample() {
  // @guide-start
  const todayValue = today();
  const [reqDt, setReqDt] = useState(todayValue);
  const [hopeDt, setHopeDt] = useState("");
  // @guide-end

  return (
    <div className="flex flex-col gap-2">
      {/* @guide-start */}
      <DatePicker
        name="reqDt"
        label="신청일"
        value={reqDt}
        onChange={setReqDt}
      />

      <DatePicker
        name="hopeDt"
        label="희망일"
        min={todayValue}
        value={hopeDt}
        onChange={setHopeDt}
      />

      {/* @guide-end */}
      <p className="text-sm text-text-muted">
        reqDt: <code>{JSON.stringify(reqDt)}</code> / hopeDt:{" "}
        <code>{JSON.stringify(hopeDt)}</code>
      </p>
    </div>
  );
}
