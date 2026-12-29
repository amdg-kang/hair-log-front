/**
 * 폼 입력 가이드의 스위치(Switch) 값의 타입 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { Switch } from "@/components/common/form/Form";
import type { OptionType } from "@/components/common/form/Form";

/** 사용 여부 선택지. 첫 번째가 켜짐 */
const USE_YN_OPTION_LIST: OptionType[] = [
  { value: "Y", label: "사용" },
  { value: "N", label: "미사용" },
];
// @guide-end

/**
 * Y/N 값을 받는 스위치, 켜짐 여부를 받는 스위치, 옆 글자가 없는 스위치와 지금 값을 그린다.
 */
export function SwitchValueExample() {
  // @guide-start
  const [useYn, setUseYn] = useState<string | null>("Y");
  const [isPushOn, setIsPushOn] = useState(false);
  // @guide-end

  return (
    <div className="flex flex-col gap-3">
      {/* @guide-start */}
      <Switch
        name="useYn"
        label="사용 여부"
        options={USE_YN_OPTION_LIST}
        value={useYn}
        onChange={setUseYn}
      />

      <Switch
        name="isPushOn"
        options={[{ label: "푸시 알림" }]}
        value={isPushOn}
        onChange={setIsPushOn}
      />

      <Switch
        name="useYn"
        showLabel={false}
        aria-label="사용 여부"
        options={USE_YN_OPTION_LIST}
        value={useYn}
        onChange={setUseYn}
      />

      {/* @guide-end */}
      <p className="text-sm text-text-muted">
        useYn: {JSON.stringify(useYn)} / isPushOn: {JSON.stringify(isPushOn)}
      </p>
    </div>
  );
}
