/**
 * 폼 입력 가이드의 값 받기(Form onChange, 입력의 name) 예제를 정의한다.
 */
// @guide-start
import { useState } from "react";
import {
  Checkbox,
  Form,
  FormRow,
  Input,
  Select,
} from "@/components/common/form/Form";
import type { OptionType } from "@/components/common/form/Form";

/** 사용자. 칸은 모두 `?`로 선언해 비어 있을 수 있게 함 */
type UserType = {
  /** 이름 */
  userNm?: string;

  /** 역할 코드 */
  roleCd?: string;

  /** 권한 코드 목록 */
  authCdList?: string[];
};

/** 역할 선택지 */
const ROLE_OPTION_LIST: OptionType[] = [
  { value: "ADMIN", label: "시스템 관리자" },
  { value: "OPER", label: "운영자" },
  { value: "VIEW", label: "조회 전용" },
];

/** 권한 선택지 */
const AUTH_OPTION_LIST: OptionType[] = [
  { value: "READ", label: "조회" },
  { value: "REGISTER", label: "등록" },
  { value: "UPDATE", label: "수정" },
  { value: "DELETE", label: "삭제" },
];
// @guide-end

/**
 * 입력값이 바뀔 때마다 Form의 onChange로 받아 넣는 폼과, 지금 값을 그린다.
 */
export function FormBasicExample() {
  // @guide-start
  const [form, setForm] = useState<UserType>({});

  /**
   * 입력값이 바뀌면 값을 넣는다. 역할을 바꾸면 권한을 비운다.
   *
   * @param name 바뀐 입력의 `name`
   * @param value 바뀐 값
   */
  function handleChangeForm(name: string, value: unknown) {
    const nextForm: UserType = { ...form, [name]: value };

    // 역할마다 줄 수 있는 권한이 달라, 역할을 바꾸면 권한을 다시 고르게 함
    if (name === "roleCd") nextForm.authCdList = [];

    setForm(nextForm);
  }
  // @guide-end

  return (
    <div className="flex max-w-2xl flex-col gap-2">
      {/* @guide-start */}
      <Form cols={2} onChange={handleChangeForm}>
        <FormRow>
          <Input name="userNm" label="이름" value={form.userNm} />
          <Select
            name="roleCd"
            label="역할"
            placeholder="선택하세요"
            options={ROLE_OPTION_LIST}
            value={form.roleCd}
          />
        </FormRow>

        <FormRow>
          <Checkbox
            name="authCdList"
            label="권한"
            multiple
            options={AUTH_OPTION_LIST}
            value={form.authCdList}
            full
          />
        </FormRow>
      </Form>

      {/* @guide-end */}
      <p className="text-sm text-text-muted">
        form: <code>{JSON.stringify(form)}</code>
      </p>
    </div>
  );
}
