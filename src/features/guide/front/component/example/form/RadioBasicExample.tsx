/**
 * 폼 입력 가이드의 라디오(Radio) 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { Radio } from "@/components/common/form/Form";
import type { OptionType } from "@/components/common/form/Form";

/** 상태 선택지 */
const STATUS_OPTION_LIST: OptionType[] = [
  { value: "ACTIVE", label: "활성" },
  { value: "DORMANT", label: "휴면" },
  { value: "STOP", label: "정지" },
];

/** 공개 범위 선택지 */
const OPEN_OPTION_LIST: OptionType[] = [
  { value: "ALL", label: "전체 공개" },
  { value: "DEPT", label: "부서 공개" },
  { value: "NONE", label: "비공개", disabled: true },
];
// @guide-end

/**
 * 가로로 놓은 라디오와 세로로 놓은 라디오, 지금 값을 그린다.
 */
export function RadioBasicExample() {
  // @guide-start
  const [statusCd, setStatusCd] = useState("ACTIVE");
  const [openCd, setOpenCd] = useState("");
  // @guide-end

  return (
    <div className="flex flex-col gap-3">
      {/* @guide-start */}
      <Radio
        label="상태"
        name="statusCd"
        options={STATUS_OPTION_LIST}
        value={statusCd}
        onChange={setStatusCd}
      />

      <Radio
        name="openCd"
        label="공개 범위"
        direction="V"
        options={OPEN_OPTION_LIST}
        value={openCd}
        onChange={setOpenCd}
      />

      {/* @guide-end */}
      <p className="text-sm text-text-muted">
        statusCd: {JSON.stringify(statusCd)} / openCd: {JSON.stringify(openCd)}
      </p>
    </div>
  );
}
