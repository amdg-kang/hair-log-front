/**
 * 폼 입력 가이드의 읽기 전용·비활성(readOnly, disabled) 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { Checkbox, Input, Select, Switch } from "@/components/common/form/Form";
import type { OptionType } from "@/components/common/form/Form";

/** 역할 선택지 */
const ROLE_OPTION_LIST: OptionType[] = [
  { value: "ADMIN", label: "시스템 관리자" },
  { value: "OPER", label: "운영자" },
];
// @guide-end

/**
 * 읽기 전용 입력과 비활성 입력들을 그린다.
 */
export function FormStateExample() {
  // @guide-start
  const [userId, setUserId] = useState("hong.gd");
  const [userNm, setUserNm] = useState("홍길동");
  const [roleCd, setRoleCd] = useState("OPER");
  const [isLocked, setIsLocked] = useState(true);
  // @guide-end

  return (
    <div className="flex max-w-md flex-col gap-2">
      {/* @guide-start */}
      <Input
        name="userId"
        label="아이디"
        readOnly
        value={userId}
        onChange={setUserId}
      />

      <Input
        name="userNm"
        label="이름"
        disabled
        value={userNm}
        onChange={setUserNm}
      />

      <Select
        name="roleCd"
        label="역할"
        disabled
        options={ROLE_OPTION_LIST}
        value={roleCd}
        onChange={setRoleCd}
      />

      <Checkbox
        name="isLocked"
        disabled
        options={[{ label: "계정 잠금" }]}
        value={isLocked}
        onChange={setIsLocked}
      />

      <Switch
        name="isLocked"
        disabled
        options={[{ label: "계정 잠금" }]}
        value={isLocked}
        onChange={setIsLocked}
      />

      {/* @guide-end */}
    </div>
  );
}
