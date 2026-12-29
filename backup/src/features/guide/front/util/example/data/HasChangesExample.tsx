/**
 * 데이터 유틸 가이드의 hasChanges 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import { Button, ButtonGroup } from "@/components/common/Button";
import { Checkbox, Input } from "@/components/common/form/Form";
import type { OptionType } from "@/components/common/form/Form";
import { hasChanges } from "@/utils/dataUtil";

/** 사용자 입력 폼의 값 */
type UserFormType = {
  /** 이름 */
  userNm: string;

  /** 역할 코드 목록 */
  roleCdList: string[];
};

/** 역할 선택지 */
const ROLE_OPTION_LIST: OptionType[] = [
  { value: "ADMIN", label: "시스템 관리자" },
  { value: "OPER", label: "운영자" },
  { value: "VIEW", label: "조회자" },
];
// @guide-end

/**
 * 원본과 달라졌을 때만 저장·되돌리기를 누를 수 있는 사용자 입력을 그린다.
 */
export function HasChangesExample() {
  // @guide-start
  const [initialUser, setInitialUser] = useState<UserFormType>({
    userNm: "홍길동",
    roleCdList: ["OPER"],
  });
  const [form, setForm] = useState<UserFormType>(initialUser);
  const isDirty = hasChanges(form, initialUser);

  /**
   * 이름을 고치면 폼에 넣는다.
   *
   * @param userNm 고친 이름
   */
  function handleChangeUserNm(userNm: string) {
    setForm({ ...form, userNm });
  }

  /**
   * 역할을 고르면 폼에 넣는다.
   *
   * @param roleCdList 고른 역할 코드 목록
   */
  function handleChangeRoleCdList(roleCdList: string[]) {
    setForm({ ...form, roleCdList });
  }

  /**
   * 되돌리기를 누르면 폼을 원본으로 되돌린다.
   */
  function handleReset() {
    setForm(initialUser);
  }

  /**
   * 저장을 누르면 저장한 값을 새 원본으로 삼는다. (예제라 API는 부르지 않음)
   */
  function handleSave() {
    setInitialUser(form);
  }
  // @guide-end

  return (
    <div className="flex max-w-md flex-col gap-2">
      {/* @guide-start */}
      <Input
        name="userNm"
        label="이름"
        value={form.userNm}
        onChange={handleChangeUserNm}
      />

      <Checkbox
        name="roleCdList"
        multiple
        label="역할"
        options={ROLE_OPTION_LIST}
        value={form.roleCdList}
        onChange={handleChangeRoleCdList}
      />

      <ButtonGroup align="right">
        <Button action="reset" disabled={!isDirty} onClick={handleReset}>
          되돌리기
        </Button>
        <Button action="save" disabled={!isDirty} onClick={handleSave}>
          저장
        </Button>
      </ButtonGroup>

      {/* @guide-end */}
      <p className="text-sm text-text-muted">
        isDirty: <code>{JSON.stringify(isDirty)}</code>
      </p>
    </div>
  );
}
