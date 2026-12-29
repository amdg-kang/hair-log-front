/**
 * 폼 입력 가이드의 스위치 켜짐 값(checkedValue) 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { Switch } from "@/components/common/form/Form";
import type { OptionType } from "@/components/common/form/Form";

/** 표시 여부 선택지. 공통코드 순서대로 N이 먼저 옴 */
const DISPLAY_YN_OPTION_LIST: OptionType[] = [
  { value: "N", label: "숨김" },
  { value: "Y", label: "표시" },
];
// @guide-end

/**
 * 두 번째 선택지(Y)를 켜짐으로 쓰는 스위치와 지금 값을 그린다.
 */
export function SwitchCheckedValueExample() {
  // @guide-start
  const [displayYn, setDisplayYn] = useState<string | null>("N");
  // @guide-end

  return (
    <div className="flex flex-col gap-3">
      {/* @guide-start */}
      <Switch
        name="displayYn"
        label="표시 여부"
        checkedValue="Y"
        options={DISPLAY_YN_OPTION_LIST}
        value={displayYn}
        onChange={setDisplayYn}
      />

      {/* @guide-end */}
      <p className="text-sm text-text-muted">
        displayYn: {JSON.stringify(displayYn)}
      </p>
    </div>
  );
}
